import { classify, topics, fallback } from "./ask-topics.js?v=3";

const wrapper = document.querySelector("#wrapper");
const form = document.querySelector("#composer");
const input = document.querySelector("#question");
const messages = document.querySelector("#messages");
const reset = document.querySelector("#reset");
const send = form.querySelector("button");
const challenge = document.querySelector("#challenge");
const { api, sitekey } = form.dataset;
const hybrid = Boolean(api && sitekey);
document.querySelector("#privacy").hidden = !hybrid;
if (hybrid) input.setAttribute("aria-describedby", "privacy");

let pending;
let loading;

function loadTurnstile() {
	if (!loading) {
		loading = new Promise((resolve, reject) => {
			const script = document.createElement("script");
			window.onAmaTurnstileLoad = () => {
				delete window.onAmaTurnstileLoad;
				resolve();
			};
			script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onAmaTurnstileLoad";
			script.onerror = () => {
				delete window.onAmaTurnstileLoad;
				loading = null;
				script.remove();
				reject(new Error("Verification unavailable"));
			};
			document.head.append(script);
		});
	}
	return loading;
}

async function requestAnswer(question, mode, signal) {
	const token = await new Promise((resolve, reject) => {
		signal.addEventListener("abort", () => reject(signal.reason), { once: true });
		loadTurnstile().then(() => {
			signal.throwIfAborted();
			const widget = window.turnstile.render(challenge, {
				sitekey,
				action: "ask",
				appearance: "interaction-only",
				size: "flexible",
				retry: "never",
				callback: resolve,
				"error-callback": () => reject(new Error("Verification failed")),
				"expired-callback": () => reject(new Error("Verification expired"))
			});
			signal.addEventListener("abort", () => window.turnstile.remove(widget), { once: true });
		}).catch(reject);
	});
	const response = await fetch(api, {
		method: "POST",
		signal,
		credentials: "omit",
		referrerPolicy: "no-referrer",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ question, mode, token })
	});
	if (response.status === 429) return { reason: "rate" };
	if (!response.ok) throw new Error("Request failed");
	return response.json();
}

function render(answer, text, links, note = "") {
	const copy = document.createElement("p");
	copy.textContent = text;
	answer.replaceChildren(copy);
	const chinese = answer.lang === "zh-CN";
	for (const [label, href, zhLabel, zhHref] of links) {
		const link = document.createElement("a");
		link.textContent = chinese && zhLabel ? zhLabel : label;
		link.href = chinese && zhHref ? zhHref : href;
		if (!href.startsWith("mailto:")) {
			link.target = "_blank";
			link.rel = "noopener";
		}
		answer.append(link);
	}
	if (note) {
		const status = document.createElement("small");
		status.textContent = note;
		answer.append(status);
	}
	messages.scrollTop = messages.scrollHeight;
}

function clearInput() {
	input.value = "";
	input.style.height = "";
}

async function ask(question) {
	if (!question || pending) return;
	const chinese = /\p{Script=Han}/u.test(question);
	const lang = chinese ? "zh" : "en";
	const { local, topic } = classify(question);
	const prompt = document.createElement("p");
	prompt.className = "question";
	prompt.textContent = question;
	const answer = document.createElement("div");
	answer.className = "answer";
	answer.lang = chinese ? "zh-CN" : "en";
	wrapper.classList.add("chat");
	reset.hidden = false;
	messages.append(prompt, answer);
	clearInput();
	input.focus();

	if (!hybrid) {
		const item = local || topic || fallback;
		render(answer, item[lang], item.links);
		return;
	}

	const controller = new AbortController();
	pending = controller;
	send.disabled = true;
	const timeout = setTimeout(() => controller.abort(), 45000);
	render(answer, local?.[lang] || (chinese ? "正在查询…" : "Checking the site…"),
		local?.links || []);

	const result = await requestAnswer(question, local ? "local" : "ask", controller.signal)
		.catch(() => ({ reason: "unavailable" }));
	clearTimeout(timeout);
	controller.abort(); // Dispose of the single-use verification widget.
	if (pending !== controller) return;
	pending = null;
	send.disabled = false;

	const notes = [];
	const item = local || topics.find(entry => entry.id === result.localId) || topic || fallback;
	if (result.answer) {
		notes.push(chinese ? "AI 生成，请核对原文。" : "AI-generated. Check the original sources.");
	} else if (result.reason === "rate") {
		notes.push(chinese ? "请求过于频繁，请稍后再试。" : "Too many requests. Try again in a minute.");
	} else if (result.reason === "quota") {
		notes.push(chinese ? "今天的 AI 额度已用完。" : "Today’s AI limit has been reached.");
	} else if (!local && result.reason) {
		notes.push(chinese ? "AI 暂时不可用，请稍后再试。" : "AI is unavailable. Please try again later.");
	}
	if (!result.saved && result.reason !== "rate") {
		notes.push(chinese ? "未能确认问答已保存。" : "Couldn’t confirm that this Q&A was saved.");
	}
	render(answer, result.answer || item[lang], result.answer && !topic ? [] : item.links, notes.join(" "));
}

form.addEventListener("submit", event => {
	event.preventDefault();
	ask(input.value.trim());
});

input.addEventListener("keydown", event => {
	if (event.key === "Enter" && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
		event.preventDefault();
		if (!pending) form.requestSubmit();
	}
});

input.addEventListener("input", () => {
	input.style.height = "auto";
	input.style.height = input.scrollHeight + "px";
});

document.querySelectorAll("#suggestions button").forEach(button => {
	button.addEventListener("click", () => ask(button.textContent.trim()));
});

reset.addEventListener("click", () => {
	pending?.abort();
	pending = null;
	send.disabled = false;
	messages.replaceChildren();
	wrapper.classList.remove("chat");
	reset.hidden = true;
	clearInput();
	input.focus();
});
