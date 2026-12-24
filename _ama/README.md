# Ask Me Anything

静态页面在 `../ask.html`。浏览器和 Worker 共用 `../assets/js/ask-topics.js` 中的中英文答案与匹配规则。未填写公开配置时，页面只提供本地问答，不加载 Turnstile，也不会上传问题。请用 HTTP 服务器预览，直接用 file:// 打开会受浏览器的模块加载限制。

| 问题类型 | 未勾选分享 | 勾选分享 |
| --- | --- | --- |
| 常见问题 | 浏览器直接回答，不请求 Worker | 浏览器直接回答，Worker 仅保存问题 |
| 其他问题 | 只把当前问题交给 Workers AI，不写入问题表 | 请求 Workers AI，另存本次问题及回答来源 |

勾选仅适用于当前问题。新会话会清空页面，已经提交的分享记录仍按保留期清理。模型只读公开资料摘要和当前问题，不读取访客记录或聊天历史。模型回答可能有误。更新研究资料时请同步检查 `ask-topics.js` 和 `worker.mjs` 开头的公开摘要，并重新部署 Worker。

## 首次启用

需要有 Workers AI、Workers、D1、Turnstile 权限的 Cloudflare 账户。下面命令在仓库根目录开始，使用 Node.js 22.22 或更新版本。远程操作可能产生费用。先确认 [Workers AI 用量与价格](https://developers.cloudflare.com/workers-ai/platform/pricing/)。

1. 创建 [Turnstile](https://dash.cloudflare.com/?to=/:account/turnstile) 小组件，选择 Managed，允许主机 `weichen-yu.github.io`。保留公开的 site key 和私密的 secret key。使用自定义域名时，同时修改 `wrangler.toml` 中的 `SITE_ORIGIN`，包含 https 且不带尾部斜杠。
2. 登录并创建私有数据库。

   ```sh
   cd _ama
   npx wrangler@4.177.0 login
   npx wrangler@4.177.0 d1 create weichen-ama
   ```

3. 在 `wrangler.toml` 已有的 DB 绑定中，用创建结果中的 UUID 替换全零的 `database_id`。初始化数据表并部署。首次部署在设置密钥前会拒绝问答请求。

   ```sh
   npx wrangler@4.177.0 d1 execute weichen-ama --remote --file=schema.sql
   npx wrangler@4.177.0 deploy
   npx wrangler@4.177.0 secret put TURNSTILE_SECRET
   ```

   仅在最后一个命令的交互提示中粘贴 **secret key**。不要把密钥写到 HTML、脚本、Git 或聊天中。模型通过 [Workers AI 绑定](https://developers.cloudflare.com/workers-ai/get-started/workers-wrangler/) 调用。

4. 在 `../ask.html` 的 `#composer` 上填写 `data-api` 和 `data-sitekey`。前者为部署输出的 HTTPS 地址加上 `/ask`，例如 `https://weichen-ama.example.workers.dev/ask`，后者为 Turnstile **公开 site key**。通过原有 GitHub Pages 流程发布网站。移除这两个值可恢复本地模式。若要同时停用公开 API，请在 Cloudflare 禁用该 Worker 的路由或撤销 Turnstile 密钥。

5. 在正式域名分别测试 “Where did you study?” 和 “How does AgentArk differ from MOPD?”。前者默认不请求接口，后者应标注 AI 生成。再各勾选分享一次，确认问题表中只新增两行。若网页脚本和 Worker 版本不同，请一并更新两端。

## 查看提问

在 Cloudflare 的 D1 控制台打开 `weichen-ama`，分别执行以下只读 SQL。也可以在 `_ama` 目录运行 `npx wrangler@4.177.0 d1 execute weichen-ama --remote --command="SELECT * FROM questions ORDER BY id DESC LIMIT 50"`。Worker 没有公开查询接口。

```sql
-- 最近收到的授权问题，时间为 UTC
SELECT created_at, question, source, topic
FROM questions ORDER BY id DESC LIMIT 50;

-- 最近 30 天获授权的问题按主题统计，主题来自关键词匹配
SELECT topic, COUNT(*) AS questions, SUM(source = 'unanswered') AS unanswered
FROM questions WHERE created_at >= datetime('now', '-30 days')
GROUP BY topic ORDER BY questions DESC;

-- 今天已预留的模型调用次数，包括失败调用
SELECT COALESCE(SUM(calls), 0) AS calls FROM daily_usage WHERE day = date('now');
```

`local` 表示本地回答，`ai` 表示模型返回了文本，`unanswered` 表示没有取得模型回复。主题为估计值，可能存在误判。问题可能包含访客主动输入的个人信息，请限制数据库访问。问题表不保存 IP、模型回复或其他轮次。定时任务每天 00:15 UTC 删除超过 30 天的记录。服务提供商的日志和备份有各自的留存策略。

## 限额与验证

- [Turnstile 服务端校验](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)检查成功标志、主机名和动作。所有 API 请求均需要通过验证，包括单纯分享问题。
- [Workers 限流](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)按节点、每个 IP 每分钟约 5 次。全站模型请求另由 D1 单条条件写入限制为每个 UTC 日 200 次。额度用尽或数据库无法确认预留时不调用模型。模型输入限制为 600 个 UTF-16 代码单元，输出上限 500 tokens。这不是整个 Cloudflare 账户的费用上限。
- 运行 `node --test worker.test.mjs` 验证路由、授权、输入检查、配额和清理。测试使用内存 SQLite 和模拟的 AI、限流和 Turnstile，不连接生产账户。运行 `npx wrangler@4.177.0 deploy --dry-run` 可检查打包与绑定。
