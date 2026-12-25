import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { classify } from "../assets/js/ask-topics.js";
import worker from "./worker.mjs";

function fixture(t) {
	const sql = new DatabaseSync(":memory:");
	sql.exec(readFileSync(new URL("schema.sql", import.meta.url), "utf8"));
	t.after(() => sql.close());
	const DB = {
		prepare(query) {
			const stmt = sql.prepare(query);
			const bind = (...params) => ({ run: () => ({ meta: stmt.run(...params) }) });
			return { bind, ...bind() };
		},
		batch: statements => statements.map(stmt => stmt.run())
	};
	const verify = { success: true, action: "ask", hostname: "example.org" };
	t.mock.method(globalThis, "fetch", async () => Response.json(verify));
	const calls = [];
	const env = {
		SITE_ORIGIN: "https://example.org", TURNSTILE_SECRET: "test", DB,
		LIMITER: { limit: async () => ({ success: true }) },
		AI: { run: async (_, options) => { calls.push(options); return { response: "Test answer" }; } }
	};
	function post(data = {}, headers = {}) {
		const body = JSON.stringify({ question: "What is PrivCode?", mode: "ask", token: "test", ...data });
		return worker.fetch(new Request("https://worker.example.org/ask", {
			method: "POST", body, headers: {
				"Content-Type": "application/json", "Content-Length": String(Buffer.byteLength(body)),
				Origin: env.SITE_ORIGIN, "CF-Connecting-IP": "192.0.2.1", ...headers
			}
		}), env);
	}
	const rows = () => sql.prepare("SELECT * FROM questions").all();
	return { post, sql, env, verify, calls, rows };
}

test("FAQ routing in both languages leaves specific questions to AI", () => {
	for (const [question, id] of [
		["What do you research?", "research"], ["Where did you study?", "education"],
		["What are your latest papers?", "papers"], ["What have you written about?", "posts"],
		["你主要研究什么？", "research"], ["你在哪里实习过？", "internships"], ["怎么联系你？", "contact"],
		["你的导师是谁？", "advisors"], ["What is MOPD?", "mopd"]
	]) assert.equal(classify(question).local?.id, id, question);
	for (const question of ["你本科做过什么研究？", "How does AgentArk differ from MOPD?", "What is your work on PrivCode?"]) {
		assert.equal(classify(question).local, undefined);
	}
});

test("the default FAQ path stores one localized answer without invoking AI", async t => {
	const { post, calls, rows } = fixture(t);
	const question = "你研究什么？";
	const result = await (await post({ question, mode: "local" })).json();
	assert.equal(result.source, "local");
	assert.equal(result.saved, true);
	assert.equal(rows().length, 1);
	assert.equal(rows()[0].question, question);
	assert.equal(rows()[0].answer, classify(question).local.zh);
	assert.equal(rows()[0].topic, "research");
	await post({ question: "Unrecognized FAQ after a site update", mode: "local" });
	assert.equal(calls.length, 0);
});

test("the default AI path saves the reply and never adds requester identifiers", async t => {
	const { post, calls, rows } = fixture(t);
	const question = "What's the difference between AgentArk and MOPD?";
	const result = await (await post({ question, answer: "forged", user: "ignored" })).json();
	assert.equal(result.saved, true);
	assert.equal(rows().length, 1);
	assert.deepEqual(Object.keys(rows()[0]).sort(), ["answer", "created_at", "id", "question", "source", "topic"]);
	assert.equal(rows()[0].question, question);
	assert.equal(rows()[0].source, "ai");
	assert.equal(rows()[0].answer, "Test answer");
	assert.equal(rows()[0].answer, result.answer);
	assert.equal(calls[0].max_tokens, 500);
	assert.deepEqual(calls[0].messages.slice(1), [{ role: "user", content: question }]);
});

test("cached pages retain their previous question-only opt-in behavior", async t => {
	const { post, rows } = fixture(t);
	assert.equal((await (await post({ share: false })).json()).saved, false);
	assert.equal(rows().length, 0);
	await post({ share: true, mode: "share", question: "What is MOPD?" });
	assert.equal(rows().length, 1);
	assert.equal(rows()[0].answer, null);
});

test("invalid flags, oversized requests, unauthorized origins, failed verification and rate limits fail closed", async t => {
	const { post, verify, env, calls, rows } = fixture(t);
	assert.equal((await post({ share: "false" })).status, 400);
	assert.equal((await post({ question: "x".repeat(601) })).status, 400);
	assert.equal((await post({}, { Origin: "https://example.net" })).status, 403);
	assert.equal((await post({}, { "Content-Length": "9000" })).status, 413);
	for (const invalid of [{ hostname: "bad.example.org" }, { action: "other" }, { success: false }]) {
		Object.assign(verify, { hostname: "example.org", action: "ask", success: true }, invalid);
		assert.equal((await post()).status, 403);
	}
	env.LIMITER.limit = () => ({ success: false });
	assert.equal((await post()).status, 429);
	assert.equal(calls.length + rows().length, 0);
});

test("only one concurrent request can take the last daily slot", async t => {
	const { post, calls, sql } = fixture(t);
	sql.exec("INSERT INTO daily_usage VALUES(date('now'), 199)");
	const results = await Promise.all(Array.from({ length: 8 }, () => post().then(r => r.json())));
	assert.equal(calls.length, 1);
	assert.equal(results.filter(r => r.reason === "quota").length, 7);
	assert.equal(sql.prepare("SELECT calls FROM daily_usage").get().calls, 200);
});

test("delivery survives a log failure, model calls stop if quota storage fails", async t => {
	const { post, calls, sql } = fixture(t);
	sql.exec("DROP TABLE questions");
	const result = await (await post()).json();
	assert.equal(result.saved, false);
	assert.equal(result.answer, "Test answer");
	sql.exec("DROP TABLE daily_usage");
	assert.equal((await (await post()).json()).reason, "unavailable");
	assert.equal(calls.length, 1);
});

test("daily cleanup removes expired questions", async t => {
	const { post, sql, rows, env } = fixture(t);
	sql.exec("INSERT INTO questions(created_at,question,source,topic) VALUES(datetime('now','-31 days'),'old','ai','other')");
	await post();
	await worker.scheduled({}, env);
	assert.equal(rows().length, 1);
	assert.equal(rows()[0].question, "What is PrivCode?");
});
