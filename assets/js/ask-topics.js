const home = ["Profile", "index.html", "个人简介"];
const research = ["Research", "index.html#nnl", "研究成果"];
const email = ["wyu3@andrew.cmu.edu", "mailto:wyu3@andrew.cmu.edu"];
const harmony = ["Harmony Harness", "https://arxiv.org/abs/2610.15150"];
const mopd = ["MOPD", "https://arxiv.org/abs/2605.12652"];
const vision = ["The Vision Wormhole", "https://arxiv.org/abs/2602.15382"];
const agentArk = ["AgentArk", "https://arxiv.org/abs/2602.03955"];
const omni = ["Omni-Attack", "https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_Omni-Attack_Adversarial_Attacks_on_Open-Ended_VQA_in_Black-Box_Multimodal_LLMs_CVPR_2026_paper.pdf"];
export const fallback = {
	en: "I couldn’t find that in the FAQ. Try asking about Weichen’s research, education, internships, or posts.",
	zh: "常见问答中没有找到这个问题的答案。可以试着问问 Weichen 的研究、教育经历、实习或文章。",
	links: [email]
};

export const topics = [
	{
		id: "contact",
		faq: /^(?:contact( information| details| info)?|reach( out to)?|e-?mail( address)?|linkedin|collaborate with|connect with|get in touch( with)?|联系方式|联系|邮箱(地址)?|邮件|合作|联络)$/i,
		match: /\b(contact|reach (you|him|weichen|out)|e-?mail|linkedin|collaborat\w*|connect|get in touch)\b|联系|邮箱|邮件|合作|联络/i,
		en: "You can reach Weichen at wyu3@andrew.cmu.edu or connect on LinkedIn.",
		zh: "可以发邮件到 wyu3@andrew.cmu.edu，也可以通过 LinkedIn 联系 Weichen。",
		links: [email, ["LinkedIn", "https://www.linkedin.com/in/weichen-yu-8672a628a"]]
	},
	{
		id: "advisors",
		faq: /^(?:(ph\.?d\.? )?(advisor|adviser|supervisor|mentor)s?|work(ing)? with|matt fredrikson|corina (s[.]? )?pasareanu|导师|指导老师|跟谁做研究|博士导师)$/i,
		match: /\b(advis[eo]rs?|supervis\w*|mentors?|work(?:s|ing)? (?:closely )?with|fredrikson|pasareanu)\b|导师|指导老师|跟谁/i,
		en: "At CMU, Weichen works with Prof. Matt Fredrikson and closely with Prof. Corina S. Pasareanu. During his master’s, he worked with Prof. Liang Wang and Prof. Yan Huang.",
		zh: "在卡内基梅隆大学，Weichen 跟随 Matt Fredrikson 教授做研究，也与 Corina S. Pasareanu 教授密切合作。硕士期间，他与 Liang Wang 教授和 Yan Huang 教授合作。",
		links: [home, ["Matt Fredrikson", "https://mattfredrikson.com/"]]
	},
	{
		id: "internships",
		faq: /^(?:intern(ed|ships?)?|industry experience|companies|work experience|worked|实习(过|经历|经验|的公司)?|工作经历|工业界经历)$/i,
		match: /\b(intern\w*|industry|companies|work experience|worked at|google(?! scholar)|aws|bytedance|microsoft|gray swan|sea ai)\b|实习|工业界|工作经历|字节|微软|谷歌/i,
		en: "Weichen has interned at Google, Gray Swan, Microsoft Copilot, AWS Agentic AI Lab, ByteDance Seed, and Sea AI Lab. At Gray Swan, his work included a prompt injection benchmark.",
		zh: "Weichen 曾在 Google、Gray Swan、Microsoft Copilot、AWS Agentic AI Lab、ByteDance Seed 和 Sea AI Lab 实习。他在 Gray Swan 参与了提示注入评测工作。",
		links: [home]
	},
	{
		id: "education",
		faq: /^(?:education(al background)?|academic background|study|studied|schools?|college|degrees?|masters?|bachelors?|undergrad(uate)?|berkeley|ucas|学历|教育(经历|背景)?|学习经历|本科|硕士|上学|读书|毕业|大学|读博)$/i,
		match: /\b(education\w*|studied|where.*study|academic background|schools?|universit\w*|college|degrees?|master\w*|bachelor\w*|undergrad\w*|berkeley|ucas|graduate[ds]?)\b|学历|教育|研究生|上学|大学|学校|本科|硕士|毕业|读书|在哪.*读|留学/i,
		en: "Weichen is a PhD student in Electrical and Computer Engineering at Carnegie Mellon University. He earned a bachelor’s in electrical engineering at UCAS (2020) and a master’s in computer science at the Institute of Automation, Chinese Academy of Sciences (2023). He also visited UC Berkeley in 2019.",
		zh: "Weichen 在卡内基梅隆大学电子与计算机工程系读博。他于 2020 年在中国科学院大学获得电子工程学士学位，2023 年在中国科学院自动化研究所获得计算机科学硕士学位。2019 年，他还曾在加州大学伯克利分校访学。",
		links: [["Education", "education.html", "教育经历"], home]
	},
	{
		id: "demo",
		faq: /^(?:demos?|videos?|giga|演示|视频)$/i,
		match: /\b(demos?|videos?|giga|infecting)\b|演示|视频|传播/i,
		en: "The 44-second demo follows eight AI agents. It shows how one intervention can spread through messages and memory, based on the paper “Infecting LLM Agents via Generalizable Adversarial Attack.”",
		zh: "这段 44 秒的演示展示了一次干预如何通过消息和记忆在八个智能体之间传播，改编自 GIGA 论文中的例子。",
		links: [["Watch demo", "demo.html", "观看演示"], ["Paper", "https://openreview.net/forum?id=udsmFGMwlp", "论文"]]
	},
	{
		id: "omni-attack",
		faq: /^(?:omni[- ]?attack|视觉问答)$/i,
		match: /omni[- ]?attack|visual question answering|视觉问答/i,
		en: "Omni-Attack studies how vulnerable multimodal language models are to adversarial images in open-ended visual question answering.",
		zh: "Omni-Attack 研究多模态语言模型在开放式视觉问答中面对对抗图像时的脆弱性。",
		links: [omni, ["Code", "https://github.com/hukkai/transferable_mllm_attack", "代码"]]
	},
	{
		id: "harmony",
		faq: /^(?:harmony( harness)?|self[- ]evolving ai|智能体自我进化)$/i,
		match: /harmony|harness|self[- ](?:evol|improv)|自我?(?:进化|演化|改进)/i,
		en: "Harmony Harness explores how an agent can improve the software that guides its behavior. It evaluates changes against multiple goals, including safety, functionality, and transfer to other tasks.",
		zh: "Harmony Harness 研究如何让智能体改进引导自身行为的软件框架。它同时评估多项目标，包括安全性、功能表现和跨任务迁移能力。",
		links: [harmony]
	},
	{
		id: "agentark",
		faq: /^(?:agent\s?ark|multi[- ]agent distillation|多智能体蒸馏)$/i,
		match: /agent\s?ark|multi[- ]agent distillation|多智能体蒸馏/i,
		en: "AgentArk studies how to transfer what a team of agents knows into a single language model through distillation.",
		zh: "AgentArk 研究如何通过蒸馏，把多个智能体的集体知识迁移到一个语言模型中。",
		links: [agentArk, ["Code", "https://github.com/AIFrontierLab/AgentArk", "代码"]]
	},
	{
		id: "vision-wormhole",
		faq: /^(?:(vision )?wormhole|latent[- ]space communication|智能体通信)$/i,
		match: /wormhole|latent[- ]space|agent communication|虫洞|智能体通信/i,
		en: "The Vision Wormhole studies how agents built on different models can communicate through internal representations.",
		zh: "The Vision Wormhole 研究基于不同模型的智能体如何利用内部表示进行通信。",
		links: [vision, ["Code", "https://github.com/xz-liu/heterogeneous-latent-mas", "代码"]]
	},
	{
		id: "mopd",
		faq: /^(?:mopd|multi[- ]rollout on[- ]policy distillation|多轨迹蒸馏)$/i,
		match: /\bmopd\b|multi[- ]rollout|多轨迹/i,
		en: "MOPD uses several attempts at the same task. Both successful and failed attempts by peers help the teacher give the student model a better learning signal.",
		zh: "MOPD 对同一任务进行多次采样。教师模型利用其他尝试中的成功与失败，为学生模型提供更有针对性的学习信号。",
		links: [mopd, ["Code", "https://github.com/viviable/mopd_code", "代码"]]
	},
	{
		id: "opd",
		faq: /^(?:opd|on[- ]policy distillation|同策略蒸馏|在线策略蒸馏|在策略蒸馏)$/i,
		match: /\bopd\b|on[- ]policy distillation|同策略蒸馏|在线策略蒸馏|在策略蒸馏/i,
		en: "Weichen’s post looks at two terms often left out of on-policy distillation, future credit and local normalization. He explains when leaving them out changes the optimization path or even the target.",
		zh: "Weichen 的文章讨论了 On-Policy Distillation 中经常被省略的未来信用分配和局部归一化，并分析省略它们何时会改变优化路径，甚至改变优化目标。",
		links: [["Read the post", "posts/opd-omissions-en.html", "阅读文章", "posts/opd-omissions-zh.html"], mopd]
	},
	{
		id: "weight-space",
		faq: /^(?:weight[- ]space programming|权重(空间)?编程)$/i,
		match: /weight[- ]space|权重编程|权重空间/i,
		en: "Weichen’s post examines eight experiments in weight-space programming. It separates reading a model’s structure, compiling programs into weights, and editing a specific failure mode.",
		zh: "Weichen 的文章分析了权重空间编程中的八个实验，分别讨论读取模型结构、把程序编译进权重，以及修正特定的失败模式。",
		links: [["Read the post", "posts/weight-space-programming-reality.html", "阅读文章", "posts/weight-space-programming-reality-zh.html"]]
	},
	{
		id: "posts",
		faq: /^(?:blogs?|posts?|articles?|written about|write about|writing|博客|博文|文章|写过)$/i,
		match: /\b(blog\w*|posts?|articles?|written|writing|write)\b|博客|博文|文章|写过/i,
		en: "Weichen has written about what weight-space programming experiments actually show and how two common omissions affect on-policy distillation. Both posts are available in English and Chinese.",
		zh: "Weichen 写过两篇中英双语文章，一篇分析权重空间编程的实验，另一篇讨论 On-Policy Distillation 中两项常见省略的影响。",
		links: [
			["Weight-space programming", "posts/weight-space-programming-reality.html", "权重空间编程", "posts/weight-space-programming-reality-zh.html"],
			["On-policy distillation", "posts/opd-omissions-en.html", "On-Policy Distillation", "posts/opd-omissions-zh.html"]
		]
	},
	{
		id: "code-security",
		faq: /^(?:seccodeprm|moc|secure code|code security|代码安全|安全代码)$/i,
		match: /seccodeprm|\bmoc\b|secure code|code security|代码安全|安全代码/i,
		en: "SecCodePRM evaluates code generation step by step with a focus on security. A related project, MoC, steers the model’s internal states to help it produce more secure code.",
		zh: "SecCodePRM 从安全角度逐步评估代码生成过程。另一项工作 MoC 通过引导模型的内部状态，让它生成更安全的代码。",
		links: [["SecCodePRM", "https://arxiv.org/abs/2602.10418"], ["MoC", "https://arxiv.org/abs/2507.09508"]]
	},
	{
		id: "benchmarks",
		faq: /^(?:saferbench|safety benchmarks?|评测|安全评测|基准)$/i,
		match: /saferbench|benchmark|评测|基准/i,
		en: "SafeRBench evaluates the safety of large reasoning models. Weichen also worked on a benchmark for prompt injection at Gray Swan.",
		zh: "SafeRBench 用于评测大型推理模型的安全性。Weichen 也在 Gray Swan 参与了提示注入基准的研究。",
		links: [["SafeRBench", "https://arxiv.org/abs/2511.15169"], research]
	},
	{
		id: "multi-agent",
		faq: /^(?:multi[- ]?agent( learning)?|distillation|多智能体(学习)?|蒸馏)$/i,
		match: /multi[- ]?agent|distill|多智能体|蒸馏/i,
		en: "Weichen studies how agents learn from each other. AgentArk transfers a team’s knowledge into one model, The Vision Wormhole explores communication between different models, and MOPD learns from peers’ successes and failures.",
		zh: "Weichen 研究智能体如何相互学习。AgentArk 把团队知识蒸馏给单个模型，The Vision Wormhole 探索不同模型之间的通信，MOPD 则利用同伴的成功和失败来学习。",
		links: [agentArk, vision, mopd]
	},
	{
		id: "papers",
		faq: /^(?:(latest |recent |newest |selected )?(papers?|publications?|published|publish)|google scholar|dblp|(最近|最新|近期|发表过|发表)?(论文|学术成果)|发表)$/i,
		match: /\b(papers?|publications?|published|publish|scholar|dblp|latest papers?|recent papers?|newest papers?)\b|论文|发表|学术成果/i,
		en: "Recent papers include Harmony Harness on improving agent frameworks, Omni-Attack on vision-language model vulnerabilities, and MOPD on learning from peers’ successes and failures.",
		zh: "近期论文包括研究智能体框架自我进化的 Harmony Harness、研究视觉语言模型漏洞的 Omni-Attack，以及利用同伴成败经验进行蒸馏的 MOPD。",
		links: [harmony, omni, mopd, research, ["Google Scholar", "https://scholar.google.com/citations?user=LeCleC4AAAAJ&hl=en&sortby=pubdate"]]
	},
	{
		id: "research",
		faq: /^(?:(main |current )?(research( about| interests?| areas?| directions?| topics?| focus)?|interests?|focus|ai safety|llms?|agents?|projects?|study|working on|work on|do)|研究(兴趣|方向|领域|内容)?|方向|做|在做|人工智能安全|项目)$/i,
		match: /\b(research\w*|interests?|focus|safety|alignment|llms?|agents?|projects?|study|working on|work on|what do you do)\b|研究|方向|做什么|在做|安全|模型|智能体|项目|对齐/i,
		en: "Weichen studies how to make language models and AI agents safer and more capable. His work covers attacks, alignment, safety evaluation, and agents that improve their own software. He also studies how models learn from one another.",
		zh: "Weichen 研究如何提高大语言模型和智能体的安全性与能力，主要方向包括攻击、对齐、安全评测和智能体自我进化。他也研究模型之间如何相互学习。",
		links: [research, harmony, agentArk]
	},
	{
		id: "profile",
		faq: /^(?:who are|who is|introduce yourself|yourself|background|bio|affiliation|ph\.?d|cmu|career|on the job market|based|work|hello|hi|hey|weichen yu|你好|你是谁|谁|是谁|个人简介|自己|背景|博士|读博|求职|找工作|工作)$/i,
		match: /\b(who (are you|is weichen)|introduce|about (you|weichen)|background|bio|affiliation|ph\.?d|cmu|career|jobs?|based|where do you work)\b|^(hi|hello|hey|weichen yu)[!.? ]*$|^你好[！!。 ]*$|你是谁|简介|介绍一下自己|背景|博士|读博|求职|找工作|你在哪里工作/i,
		en: "Weichen Yu is a final-year PhD student in Electrical and Computer Engineering at Carnegie Mellon University. He studies language model and AI agent safety and is on the job market.",
		zh: "Weichen Yu 是卡内基梅隆大学电子与计算机工程系的博士生，目前处于博士最后一年，正在求职。他的研究聚焦于大语言模型和智能体的安全性。",
		links: [home, research]
	}
];

// Only answer a complete FAQ locally. A loose keyword can still identify the
// topic for statistics and suggest reading when the model is unavailable.
export function classify(question) {
	const normalized = question.trim().toLowerCase()
		.replace(/[?？!！。.,，]+$/u, "")
		.replace(/^(hi|hello|你好)[,， ]+/, "")
		.replace(/^(please |can you |could you |would you )+/, "")
		.replace(/^(tell me about|explain|describe|show me|list|what (?:is|are|do|does|have|did)|what['’]s|where (?:did|do|have|are)|how (?:do|can) i|who (?:is|are) your) /, "")
		.replace(/\b(weichen(?: yu)?|you)(?:['’]s)?\b|\b(your|his|the|a)\b/g, " ")
		.replace(/\s+/g, " ").trim()
		.replace(/^(?:请问|请|能否|可以|介绍一下|介绍下|介绍|说说|讲讲|怎么|如何|在哪儿|在哪里|在哪|你的|你|的|主要|是)+/, "")
		.replace(/(?:是什么|有哪些|什么|是谁|在哪儿|在哪里|在哪|你|的|呢|吗|过)+$/, "");
	const subject = normalized || question.trim().replace(/[?？!！。.,，]+$/u, "");
	const local = topics.find(item => item.faq.test(subject));
	return { local, topic: local || topics.find(item => item.match.test(question)) };
}
