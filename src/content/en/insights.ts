import type { InsightsContent } from "@/content/types";

export const insights: InsightsContent = {
  hub: {
    eyebrow: "Insights",
    title: "Insights from the field.",
    lead: "Analysis, guides and news on AI, data, cybersecurity and sovereignty.",
  },
  home: {
    eyebrow: "Insights",
    title: "From the field.",
    cta: "All insights",
  },
  articles: {
    "new-website": {
      title: "A new website for a new chapter",
      lead: "Digital House Company unveils a website that reflects the firm it has become: one team, five practices, from strategy to production.",
      blocks: [
        {
          type: "p",
          text: "Digital House Company has a new website. It reflects what the firm has become: an independent AI transformation firm, rooted in Europe and Africa, that takes organisations from strategy to production.",
        },
        { type: "h2", text: "One team, five practices" },
        {
          type: "p",
          text: "The site is organised around our five practices: Advise, Build, Operate, Train and Invest. Each one has its own page, with its practices, engagement formats and related products, so you can see exactly how we work and where to start.",
        },
        { type: "h2", text: "Products born in the field" },
        {
          type: "p",
          text: "Jurisis, Indibot and FormIA, along with our open hubs ia4africa, Figmani and UXDesign.cm, now have dedicated pages that explain the problem they solve, how they work and who they are for.",
        },
        { type: "h2", text: "Sovereignty, front and centre" },
        {
          type: "p",
          text: "Our approach to sovereignty and trust has its own page: the risks we see most often, the levers we use to address them, and the five-step path we follow with our clients.",
        },
        { type: "h2", text: "In English and in French" },
        {
          type: "p",
          text: "The site is available in English and in French, to serve our clients across Europe, Africa and beyond.",
        },
        {
          type: "p",
          text: "We’d love to hear what you think, and to talk about your next project.",
        },
      ],
    },
    "generative-ai-smbs": {
      title: "Generative AI for SMBs: where to start?",
      lead: "Generative AI is everywhere in the conversation. For a small or mid-sized business, the real question is how to adopt it in practice, one step at a time.",
      blocks: [
        {
          type: "p",
          text: "Generative AI is everywhere: in the headlines, in vendor pitches, in board discussions. For the leader of a small or mid-sized business, the question is more down to earth. Where do you actually start, and how do you make sure it pays off? Our answer is simple: start with the work your team already does every day, start small, and invest in people as much as in tools.",
        },
        { type: "h2", text: "1. Identify repetitive tasks" },
        {
          type: "p",
          text: "Begin with an inventory of the repetitive, text-heavy tasks in your business. These are the tasks where generative AI delivers the fastest gains, and they are rarely hard to find:",
        },
        {
          type: "list",
          items: [
            "replies to the same kinds of emails and customer requests;",
            "product and service descriptions, written and rewritten;",
            "summaries of meetings and calls.",
          ],
        },
        {
          type: "p",
          text: "Why these first? Because they are frequent, easy to describe and easy to check. Your team knows what a good answer looks like, so it can judge the output straight away. The risk is low, the time saved is visible, and the first results build the confidence you need for what comes next.",
        },
        {
          type: "p",
          text: "Keep the list short: three or four tasks are enough to begin. For each one, note who does it today, how often, and what a good result looks like. That becomes your starting point, and the yardstick for everything that follows.",
        },
        { type: "h2", text: "2. Equip a pilot team" },
        {
          type: "p",
          text: "There is no need to roll AI out across the whole company at once. A pilot team is a better start: a handful of motivated people, working on the tasks you have identified, with a clear scope and a short timeframe.",
        },
        {
          type: "p",
          text: "Give that team proven tools rather than the latest experiment, and invest in the quality of the prompts. A well-written prompt, tested on real cases and shared with colleagues, is worth more than a new tool nobody knows how to use. A shared library of tested prompts turns individual know-how into a team asset, and spares everyone the blank page.",
        },
        {
          type: "p",
          text: "The pilot is also where you learn what does not work: tasks that need more context than expected, outputs that need a human check every time, habits that are harder to change than planned. Those lessons are part of the value. They tell you where AI helps, and where it should stay out of the way.",
        },
        { type: "h2", text: "3. Train, then scale" },
        {
          type: "p",
          text: "Lasting adoption comes through training. Access to a tool is not enough: people need to understand what it can and cannot do, how to write a good request, and how to review what comes back before it reaches a client.",
        },
        {
          type: "p",
          text: "That is why our workshops are hands-on. Participants work on their own tasks and their own documents, and leave with prompts and routines they can reuse the next morning. The goal is to turn curious colleagues into daily users.",
        },
        {
          type: "p",
          text: "Once the pilot team has adopted new habits and the gains are visible, extend the approach to other teams and other tasks, building on the prompts, the rules and the lessons you have already gathered.",
        },
        { type: "h2", text: "Where to begin this week" },
        {
          type: "p",
          text: "List your repetitive text tasks, choose a small pilot team and plan a first training session. If you would like support at any of these steps, from choosing the first use cases to training your teams, we would be glad to help.",
        },
      ],
    },
    "cybersecurity-five-habits": {
      title:
        "Cybersecurity: five habits that already protect 80% of organisations",
      lead: "Most security incidents exploit basic oversights. Here are five habits to put in place today, long before any large investment.",
      blocks: [
        {
          type: "p",
          text: "When an organisation suffers a security incident, the cause is rarely a sophisticated attack. Most incidents exploit basic oversights: a password reused across services, a system left without updates, a backup nobody ever tried to restore. The good news is that these weaknesses are also the easiest to fix. Here are the five habits we recommend putting in place today.",
        },
        {
          type: "h2",
          text: "1. Multi-factor authentication on every critical account",
        },
        {
          type: "p",
          text: "A password alone is no longer enough. Turn on multi-factor authentication for every critical account: email, finance tools, administration consoles, cloud services. If a password leaks, the second factor still stands between the attacker and your data. Start with the accounts that would hurt most if they were compromised, then extend it to everyone.",
        },
        { type: "h2", text: "2. Automatic updates for systems and software" },
        {
          type: "p",
          text: "Updates close known security holes, and every delay leaves open a door that attackers already know about. Turn on automatic updates for operating systems, browsers and business software wherever you can, and keep an eye on the devices and applications that cannot update themselves.",
        },
        { type: "h2", text: "3. Backups you have actually tested" },
        {
          type: "p",
          text: "A backup that has never been restored is not a backup. Backing up is only half of the job; the other half is checking, regularly, that you can get your data back, how long it takes and whether anything is missing. Keep at least one copy out of reach of your everyday systems, so that an incident on your network cannot reach it as well.",
        },
        { type: "h2", text: "4. A password manager for the whole team" },
        {
          type: "p",
          text: "A password manager lets everyone use long, unique passwords without having to remember them. It removes the reflex of reusing the same password everywhere, and it makes shared access easier to manage, and to withdraw when someone leaves.",
        },
        { type: "h2", text: "5. Phishing awareness" },
        {
          type: "p",
          text: "The first line of defence is human. Many attacks start with a message: an email, a text or a call that asks someone to click, to pay or to log in. Train your teams to recognise the signs, to take a moment before acting, and to report anything that looks suspicious without fear of being blamed.",
        },
        { type: "h2", text: "The essentials, in one list" },
        {
          type: "list",
          items: [
            "Multi-factor authentication on every critical account.",
            "Automatic updates for systems and software.",
            "Backups that are regularly tested.",
            "A password manager for the whole team.",
            "Phishing awareness for everyone.",
          ],
        },
        {
          type: "p",
          text: "None of these habits requires a large budget, and together they close the doors that most incidents go through. The next step is to know where your own organisation stands. Our security audit identifies your real vulnerabilities and ranks them by priority, so you know what to fix first.",
        },
      ],
    },
    "jurisis-updates": {
      title:
        "Jurisis gets better: sourced answers and a broader knowledge base",
      lead: "Jurisis, our AI assistant for legal professionals, keeps improving. Two changes stand out: every answer now cites its sources, and the knowledge base covers more areas of law.",
      blocks: [
        {
          type: "p",
          text: "Jurisis is the AI assistant we built for legal professionals. It helps them research, analyse and organise legal content, and it keeps improving with the feedback of the people who use it every day. This update brings two changes that matter for professional use.",
        },
        { type: "h2", text: "Answers that always cite their sources" },
        {
          type: "p",
          text: "Every answer now cites its sources. Users can check the legal basis of what they read immediately, without leaving their work to look for it elsewhere.",
        },
        {
          type: "p",
          text: "For a legal professional, this is not a nice-to-have. An answer that cannot be traced back to a text, a decision or a reference cannot be used in a note, an opinion or a case file. Sourcing is a non-negotiable requirement for professional use, and it is now built into every answer.",
        },
        {
          type: "p",
          text: "It also changes the way people work with the assistant. Instead of taking an answer at face value, users open the source, read it in context and decide for themselves. The AI speeds up the research; the professional keeps the judgement.",
        },
        { type: "h2", text: "A broader knowledge base" },
        {
          type: "p",
          text: "Coverage now extends to new areas of law, and the knowledge base is updated continuously. The current version covers Belgian law, and the architecture can be extended to other jurisdictions on request.",
        },
        {
          type: "p",
          text: "A broader base means fewer dead ends: more questions find a relevant answer, and more answers rest on the right texts. Continuous updates mean the assistant keeps pace with the law it describes, rather than freezing it at a given date.",
        },
        { type: "h2", text: "What it changes day to day" },
        {
          type: "p",
          text: "Law firms, in-house legal teams and regulated professions use Jurisis for the same everyday tasks, now with more to rely on:",
        },
        {
          type: "list",
          items: [
            "searching a legal knowledge base;",
            "preparing a legal note or summary;",
            "qualifying and classifying documents;",
            "exploring regulatory content.",
          ],
        },
        {
          type: "p",
          text: "In each case, the answer comes with its sources, and the ground it covers keeps growing.",
        },
        { type: "h2", text: "Confidentiality, by design" },
        {
          type: "p",
          text: "Legal work involves sensitive information, and Jurisis is designed with that in mind. Its architecture is built for confidentiality, with no data sharing between users and GDPR-compliant hosting.",
        },
        { type: "h2", text: "See it on your own cases" },
        {
          type: "p",
          text: "The best way to judge an assistant is to test it on the questions you actually handle. Bring a few real questions from your practice: a recent file, a regulatory point you had to research, a note you prepared last month. Request a demo, and we will show you how Jurisis finds the texts, cites them and helps you structure the answer, on your own use cases.",
        },
      ],
    },
  },
};
