// Copy for every section except the Copilot demonstrations and the library.

export const person = {
  name: 'Haris Aamir',
  role: 'Microsoft Copilot Trainer & AI Systems Engineer',
  email: 'harisaamir20@gmail.com',
  city: 'Karachi',
}

export const chapters = [
  { id: 'opening', marker: 'INTRODUCTION', nav: null },
  { id: 'training', marker: 'COPILOT TRAINING', nav: 'Training' },
  { id: 'workplace', marker: 'COPILOT IN ACTION', nav: 'Copilot' },
  { id: 'record', marker: 'EXPERIENCE', nav: 'Experience' },
  { id: 'studio', marker: 'HOW I TEACH', nav: 'Teaching' },
  { id: 'systems', marker: 'ENGINEERING', nav: 'Engineering' },
  { id: 'library', marker: 'LIBRARY', nav: 'Library' },
  { id: 'engagement', marker: 'CONTACT', nav: null },
]

export const opening = {
  kicker: 'MICROSOFT COPILOT TRAINER · AI SYSTEMS ENGINEER',
  role: 'Microsoft Copilot Trainer',
  line: 'I teach teams to use Microsoft 365 Copilot with confidence, and I build the kind of AI systems Copilot is made of.',
  badgesLabel: 'TRAINING FOCUS',
  badges: [
    { icon: 'copilot', title: 'Microsoft 365 Copilot', sub: 'Everyday work' },
    { icon: 'chat', title: 'Copilot Chat', sub: 'Adoption' },
    { icon: 'agent', title: 'Copilot Studio', sub: 'Agents' },
    { icon: 'shield', title: 'Responsible use', sub: 'Data & checking' },
  ],
  proof: [
    { value: '1000+', label: 'People trained' },
    { value: '170+', label: 'Sessions delivered' },
    { value: 'Lincoln School', label: 'Senior AI Systems Engineer & Technical Trainer' },
  ],
  primary: 'Discuss Copilot training',
  secondary: 'See a session in action',
  question: 'What does useful AI actually look like at work?',
  identify: ['MATCH FOUND', 'HARIS AAMIR', 'MICROSOFT COPILOT TRAINER', 'AI SYSTEMS ENGINEER'],
}

export const training = {
  label: 'COPILOT TRAINING',
  headline: 'Copilot training that changes how people work.',
  intro: 'Hands-on Copilot adoption and AI literacy training, built around your team’s real work. People leave knowing what to ask, what to check, and where Copilot actually earns its place in their day.',
  modules: [
    { title: 'Copilot foundations', outcome: 'AI literacy for everyone: what Copilot is, where it lives in Microsoft 365, and what it can and can’t see.' },
    { title: 'Prompt engineering for work', outcome: 'Goal, context, source, expectations. The difference between a wish and an instruction.' },
    { title: 'Copilot in the flow of work', outcome: 'Drafting, summarising, analysing and meeting follow-up, practised on the team’s own files.' },
    { title: 'Trust but verify', outcome: 'Spotting hallucinations, checking sources and numbers: a two-minute habit before anything goes out.' },
    { title: 'Responsible AI & governance', outcome: 'Data protection, permissions and oversharing, so security teams sleep at night.' },
    { title: 'Copilot Studio agents', outcome: 'Low-code agents with clear instructions, grounded knowledge, testing and an owner before go-live.' },
  ],
  format: [
    ['Delivery', 'Live, remote sessions'],
    ['Style', 'Hands-on labs, live demos, Q&A'],
    ['Practice', 'On the team’s own work'],
    ['Between sessions', 'Questions, preparation and follow-up'],
  ],
  credential: {
    label: 'WHERE I TEACH',
    org: 'Lincoln School · Lincoln Method',
    role: 'Senior AI Systems Engineer & Technical Trainer',
    since: 'Since May 2025',
    subjects: ['Generative AI', 'LLM engineering', 'Python for data science', 'Applied machine learning'],
    note: 'Learners range from complete beginners to working engineers.',
  },
}

export const systems = {
  label: 'ENGINEERING',
  headline: "I don't just use AI systems. I build them.",
  intro:
    'That is why I can answer the hard questions in a Copilot session. Pick a system and follow a question through it.',
  note: 'Case studies from my own engineering roles. Figures are approximate, as measured on those projects.',
  cases: [
    {
      id: 'tutor',
      tab: 'AI tutor',
      title: 'A curriculum-aware multimodal tutor',
      org: 'Talent Bridge Oy · 2025 – now',
      role: 'Built and deployed the system: RAG pipelines, retrieval infrastructure, evaluation, security and deployment.',
      metric: { value: 20, suffix: '%', label: 'better retrieval fidelity (approx.)' },
      question: '“Why does the moon have phases?” — asked by voice, with a photo of a textbook page.',
      stages: [
        { name: 'Ask', plain: 'A learner asks by text, voice or image.', tech: 'Unified streaming input; speech and image converted to text queries.', risk: 'A blurry photo or a noisy recording.', fix: 'Confidence checks; ask the learner to confirm what was heard.' },
        { name: 'Understand', plain: 'The question is placed in the learner’s course and grade.', tech: 'Curriculum metadata filters (tenant, grade, subject); Redis conversation memory.', risk: 'Answers from the wrong syllabus.', fix: 'Metadata filters applied before any search.' },
        { name: 'Search', plain: 'Several versions of the question search the course material at once.', tech: 'Multi-query retrieval over the vector store.', risk: 'One phrasing misses the right passage.', fix: 'Query variants widen recall.' },
        { name: 'Combine', plain: 'The best passages from every search are merged into one ranked list.', tech: 'Reciprocal Rank Fusion across result sets.', risk: 'Duplicates and noise crowd out the answer.', fix: 'Fusion rewards passages several searches agree on.' },
        { name: 'Answer', plain: 'The model explains using only those passages.', tech: 'LangGraph flow; grounded generation with hallucination guardrails.', risk: 'A fluent answer the material doesn’t support.', fix: 'Low-support answers are refused or flagged.' },
        { name: 'Check', plain: 'Answers are measured, and people review the hard cases.', tech: 'RAGAS, LangSmith evals, prompt A/B tests, human review.', risk: 'Quality drifts quietly.', fix: 'Evaluation runs on every change.' },
      ],
    },
    {
      id: 'agent',
      tab: 'Business agent',
      title: 'An agent that works across business tools',
      org: 'Liquid Technologies · 2024 – 2025',
      role: 'Worked on the production agent “Sally”: multi-LLM pipelines, tool calling, async orchestration and RAG.',
      metric: { value: 35, suffix: '%', label: 'less customer-support workload (approx.)' },
      question: 'A customer messages on WhatsApp: “Can we move tomorrow’s call to Friday?”',
      stages: [
        { name: 'Event', plain: 'A message arrives on Slack, WhatsApp, GoHighLevel or Google Meet.', tech: 'Event-driven intake; async workers.', risk: 'Lost or duplicated events.', fix: 'Idempotent handlers and retries.' },
        { name: 'Context', plain: 'The agent gathers who this is and what has happened so far.', tech: 'CRM lookup and conversation history.', risk: 'Acting on the wrong customer.', fix: 'Identity matched before any action.' },
        { name: 'Decide', plain: 'The agent decides whether it needs a tool, or just a reply.', tech: 'Multi-LLM routing; function calling.', risk: 'A tool called when a reply would do.', fix: 'Explicit tool schemas and narrow permissions.' },
        { name: 'Act', plain: 'It reschedules the meeting through the calendar integration.', tech: 'Tool execution against the integration API.', risk: 'The action fails halfway.', fix: 'Results checked; failures reported, not hidden.' },
        { name: 'Confirm', plain: 'It confirms back to the customer, or hands over to a person.', tech: 'Human-in-the-loop escalation path.', risk: 'A confident message about an action that didn’t happen.', fix: 'Confirmation only after the tool reports success.' },
      ],
    },
  ],
  toolkit: [
    ['Copilot', 'Microsoft 365 Copilot, Copilot Chat, Copilot Studio'],
    ['AI systems', 'LLMs, agentic workflows, multi-LLM routing'],
    ['Retrieval', 'RAG, embeddings, vector search, metadata, ranking'],
    ['Orchestration', 'LangGraph, LangChain, tool and function calling'],
    ['Engineering', 'Python, FastAPI, REST APIs, async services'],
    ['Data', 'PostgreSQL, pgvector, Redis'],
    ['Evaluation', 'RAGAS, LangSmith, retrieval metrics, output validation'],
    ['Delivery', 'Docker, GitHub Actions CI/CD, AWS, GCP Vertex AI'],
  ],
}

export const studio = {
  label: 'HOW I TEACH',
  headline: "The real test is whether someone can use what they've learned.",
  intro: 'A good session leaves people more confident, more capable, and more aware of when to question an AI result.',
  method: [
    { word: 'Understand', line: 'Who is in the room, what they do all day, and what they are worried about.' },
    { word: 'Demonstrate', line: 'One real task, shown start to finish, with the mistakes left in.' },
    { word: 'Practise', line: 'Everyone does it on their own work, with help at hand.' },
    { word: 'Review', line: 'Compare results, find the errors, fix the prompts, talk about limits.' },
    { word: 'Apply', line: 'Each person names one task they will use it on tomorrow.' },
  ],
  levelsHeading: 'One concept, three levels.',
  levelsIntro: 'The same idea has to land with a first-timer, a manager and an engineer. Pick a concept, then a level.',
  levels: ['First-timer', 'Workplace', 'Technical'],
  concepts: [
    {
      name: 'Grounding',
      texts: [
        'Picture a very fast new assistant. Before answering, they run to the filing cabinet and grab what looks relevant. They only have your keys, and if the cabinet holds last year’s version, that’s what they read.',
        'Copilot looks through the files, emails and chats you can already open, and writes from what it finds. Messy or outdated shared drives mean messy answers. Tidy sources are part of the rollout.',
        'Retrieval-augmented generation: Microsoft 365 Copilot searches content you’re permitted to see via Microsoft Graph, adds the passages to the prompt, and the model answers from them. Quality depends on retrieval as much as on the model.',
      ],
    },
    {
      name: 'Hallucinations',
      texts: [
        'Sometimes the assistant fills a gap with something that sounds right. It isn’t lying; it’s guessing confidently. Your job is to notice the guess.',
        'Fluent isn’t the same as correct. Ask for sources, check numbers and names, and treat anything without a source as unverified.',
        'Language models generate likely text. With weak grounding they produce plausible but unsupported content. Mitigations: grounding, citations, refusal behaviour and evaluation.',
      ],
    },
    {
      name: 'Prompting',
      texts: [
        'Talk to it like a capable colleague on their first day: say what you need, who it’s for, and what “done” looks like.',
        'Goal, context, source, expectations. “Summarise this” is a wish. “Summarise this contract for finance in five points with clause numbers” is an instruction.',
        'Instructions condition the output. Clear constraints, examples and formats reduce variance; iterating against real cases beats writing longer prompts.',
      ],
    },
    {
      name: 'Copilot agents',
      texts: [
        'An agent doesn’t just answer; it can do something, like file a request, within limits you set.',
        'In Copilot Studio an agent has instructions, knowledge and actions. It’s useful when the task repeats, the sources are reliable and someone owns it.',
        'An LLM loop that selects tools, executes them and observes results. Needs narrow permissions, validation, failure handling and human escalation.',
      ],
    },
  ],
  questionsHeading: 'Ask the trainer.',
  questionsIntro: 'The questions every room asks, answered the way I answer them in a session.',
  questions: [
    { q: 'Can Copilot make mistakes?', a: 'Yes, and it sounds confident when it does. It writes fluent text from what it finds, and fluent isn’t correct. That’s why every exercise in my sessions ends with checking, not with the output.' },
    { q: 'Can it see every company document?', a: 'No. It works within your permissions, so it only uses what you could already open yourself. That’s also the risk: if a folder is shared too widely, Copilot finds it faster than anyone did before.' },
    { q: 'Why did it give a different answer this time?', a: 'It generates text rather than looking up a fixed answer, and it may pick up different sources. Ask it to cite sources and the difference becomes visible.' },
    { q: 'Is it safe to share confidential information?', a: 'In Microsoft 365 Copilot, signed in with your work account, your organisation’s protections apply. In a free consumer chatbot, treat what you paste as public. Know which one you’re in, and follow your company’s policy.' },
    { q: 'How do we verify a result?', a: 'Three checks: source (where did this come from?), numbers (do they match the file?), gaps (what’s missing?). Two minutes, every time it matters.' },
  ],
}

export const record = {
  label: 'EXPERIENCE',
  headline: 'Years of applied AI, from foundations to the front of the room.',
  intro: 'Newest first. Engineering and teaching, side by side.',
  progression: [
    { year: '2022', title: 'Foundations', line: 'Independent AI projects and automation' },
    { year: '2023', title: 'Digital strategy', line: 'AI-assisted content and SEO' },
    { year: '2024–25', title: 'Engineering', line: 'Production AI agents, RAG and ML' },
    { year: '2025–26', title: 'Teaching', line: 'AI systems engineering and technical training' },
    { year: 'Now', title: 'Dual focus', line: 'Building AI and teaching people to use it' },
  ],
  entries: [
    {
      dates: 'Sep 2025 – present',
      org: 'Talent Bridge Oy',
      role: 'AI Systems Engineer',
      points: [
        'Built multimodal, curriculum-aware AI tutoring systems.',
        'LangGraph-based RAG architecture, Redis memory and streaming.',
        'Multi-tenant retrieval, RRF fusion and evaluation.',
        'Secure AI infrastructure, asynchronous services and deployment.',
      ],
      metric: '~20% better retrieval fidelity',
    },
    {
      dates: 'May 2025 – present',
      org: 'Lincoln School · Lincoln Method',
      role: 'Senior AI Systems Engineer & Technical Trainer',
      points: [
        'AI education and technical training programmes.',
        'Generative AI, LLM engineering, Python for data science and applied machine learning.',
        'Connecting engineering concepts with practical instruction.',
        'Curriculum development and applied learning.',
      ],
      note: 'Runs alongside Liquid Technologies at first, then Talent Bridge Oy, part of the same group.',
    },
    {
      dates: 'Jan 2024 – Aug 2025',
      org: 'Liquid Technologies',
      role: 'AI Engineer',
      points: [
        'Production AI agents and multi-LLM workflows, including the “Sally” agent.',
        'Tool calling and asynchronous integrations.',
        'RAG pipelines, semantic search and retrieval optimisation.',
        'Machine-learning pipelines and computer-vision applications.',
      ],
      metric: '~35% less customer-support workload',
    },
    {
      dates: 'Jan 2023 – Jan 2024',
      org: 'Crystal Facilities Management Services · UK',
      role: 'AI Content Strategist',
      points: [
        'AI-assisted content production workflows.',
        'SEO strategy, NLP-based ideation and data-driven content planning.',
        'Conversion-focused digital content.',
      ],
      metric: '20%+ organic search growth',
    },
    {
      dates: 'Aug 2022 – Sep 2023',
      org: 'Independent AI & digital technology projects',
      role: 'AI Research & Automation Consultant',
      points: [
        'Applied AI tools, automation and digital workflows.',
        'Machine learning, Python applications and early LLM use cases.',
        'Technical research and practical implementation.',
      ],
    },
  ],
  education: "Bachelor's degree in Artificial Intelligence",
  footnote: 'Figures are approximate, each in the context of its own project.',
}

export const engagement = {
  label: 'CONTACT',
  headline: "Let's make Copilot useful for your people.",
  intro:
    'If your team is ready to move beyond AI awareness into confident, practical use, let’s talk about the people, the workflows and the outcomes that matter to you.',
  closingLine: 'Good technology should make people more capable.',
}

export const credits = [
  ['Copilot training', ['Microsoft 365 Copilot', 'Copilot Chat', 'Copilot Studio']],
  ['Teaching', ['Lincoln School · Lincoln Method']],
  ['AI engineering', ['Talent Bridge Oy', 'Liquid Technologies']],
  ['Content & AI workflows', ['Crystal Facilities Management (UK)']],
  ['Engineering', ['Python · FastAPI', 'LangGraph · LangChain', 'RAG · RAGAS · LangSmith', 'PostgreSQL · pgvector · Redis']],
  ['Education', ["Bachelor's degree in Artificial Intelligence"]],
  ['Based in', ['Karachi · GMT+5']],
  ['A note on the assistant', ['It was scripted. The work was not.']],
]

export const keywords = [
  'Microsoft 365 Copilot', 'Copilot adoption', 'AI literacy', 'Prompt engineering', 'Copilot Studio',
  'Responsible AI', 'Change management', 'Upskilling', 'Digital workplace', 'AI agents',
  'Data governance', 'Hands-on labs', 'Productivity', 'Copilot Chat',
]

export const roomQuotes = {
  heading: 'HEARD IN ALMOST EVERY FIRST SESSION',
  quotes: [
    { line: 'Will this replace my job?', when: 'usually minute ten' },
    { line: 'Wait, it can read my calendar?', when: 'minute twenty' },
    { line: 'Why did it tell my colleague something different?', when: 'after the first exercise' },
    { line: 'Can I use it on the client file?', when: 'always, eventually' },
    { line: 'Okay. That just saved me an hour.', when: 'usually day three' },
  ],
}
