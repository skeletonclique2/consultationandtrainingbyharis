// The Desk Assistant: a scripted host, not an AI. Runs entirely in the browser.
// Intents are checked in order of `priority` (higher first) when scores tie.

export const VISITOR_ALLOWANCE = 6

// Greets by the time of day in Karachi, where Haris is.
const karachiHour = () => Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', hour12: false }).format(new Date())) % 24
export const greeting = (name) => {
  const h = karachiHour()
  const part = h < 5 ? 'It’s the middle of the night in Karachi' : h < 12 ? 'Good morning from Karachi' : h < 17 ? 'Good afternoon from Karachi' : 'Good evening from Karachi'
  return [
    name ? `${part}, and welcome back, ${name.split(' ')[0]}.` : `${part}. I’m Penny, Haris’s assistant.`,
    'I can tell you about his Copilot training, his engineering and his experience, or point you to a live demo. I took very thorough notes.',
  ]
}

export const starters = ['whyhire', 'microsoft', 'training', 'experience']

export const intents = {
  intro: {
    label: 'Who is Haris?',
    keywords: ['who is', 'who\'s', 'haris', 'introduce', 'profile', 'about him', 'tell me about'],
    answer: ['Haris Aamir is a Microsoft Copilot trainer and AI systems engineer. He teaches at Lincoln School and builds production AI systems at Talent Bridge Oy.', 'The short version: he can show your team how to use Copilot, and explain why it behaves the way it does.'],
    next: ['microsoft', 'engineering', 'experience'],
    link: { label: 'See his Copilot training', target: 'training' },
  },
  microsoft: {
    label: 'What is his Copilot experience?',
    keywords: ['copilot', 'microsoft', 'm365', '365', 'word', 'excel', 'powerpoint', 'outlook', 'teams', 'sharepoint', 'office'],
    answer: ['Copilot is the centre of what he teaches: Microsoft 365 Copilot in everyday work, Copilot Chat for everyone, and Copilot Studio for teams that want their own agents.', 'His sessions spend as much time checking Copilot’s work as producing it. The Copilot chapter lets you watch six tasks happen, errors and all.'],
    next: ['agents', 'training', 'nontechnical'],
    link: { label: 'Open the Copilot chapter', target: 'workplace' },
  },
  agents: {
    label: 'Can he build Copilot agents?',
    keywords: ['studio', 'agent', 'agents', 'power automate', 'automate', 'automation', 'workflow', 'connector', 'flow'],
    priority: 1,
    answer: ['Yes. Copilot Studio agents built from instructions, knowledge and actions, tested before anyone relies on them.', 'He builds agents for a living, so testing and governance come as standard.'],
    next: ['engineering', 'microsoft'],
    link: { label: 'See the agent demo', target: 'workplace' },
  },
  engineering: {
    label: 'What is his engineering background?',
    keywords: ['engineer', 'engineering', 'technical', 'rag', 'llm', 'langgraph', 'langchain', 'agentic', 'api', 'retrieval', 'embedding', 'embeddings', 'evaluation', 'python', 'azure'],
    answer: ['Production AI: a multimodal tutor at Talent Bridge Oy and the “Sally” agent at Liquid Technologies. RAG, LangGraph, evaluation with RAGAS and LangSmith, security and deployment.', 'So when someone asks why Copilot found last year’s policy, he can explain the retrieval behind it.'],
    next: ['experience', 'samples'],
    link: { label: 'Follow a question through a system', target: 'systems' },
  },
  training: {
    label: 'How does he approach training?',
    keywords: ['teach', 'trainer', 'training', 'train', 'workshop', 'session', 'sessions', 'class', 'curriculum', 'learn', 'communicat'],
    answer: ['Understand, demonstrate, practise, review, apply. One real task shown start to finish, then everyone tries it on their own work, then the group compares results and fixes the prompts.', 'People leave with one task they will use it on tomorrow. He is quite strict about that part.'],
    next: ['nontechnical', 'samples', 'availability'],
    link: { label: 'Visit the teaching studio', target: 'studio' },
  },
  nontechnical: {
    label: 'Can he train non-technical people?',
    keywords: ['non-technical', 'nontechnical', 'not technical', 'beginner', 'beginners', 'new to'],
    priority: 2,
    answer: ['Yes. The approach is to start with the work people already do, then introduce the AI capability that can help. The goal is not to turn everyone into an engineer. It is to help people use the tool with confidence and recognise when to check its output.'],
    next: ['microsoft', 'training', 'engineering'],
    link: { label: 'See one idea at three levels', target: 'studio' },
  },
  experience: {
    label: 'What experience does he have?',
    keywords: ['experience', 'company', 'companies', 'employer', 'role', 'years', 'history', 'projects', 'cv', 'resume', 'résumé', 'background', 'lincoln', 'talent bridge', 'liquid'],
    answer: ['Years of applied AI: independent AI projects, then AI Content Strategist at Crystal Facilities Management (UK), AI Engineer at Liquid Technologies, and now AI Systems Engineer at Talent Bridge Oy alongside Senior AI Systems Engineer & Technical Trainer at Lincoln School.', 'The full timeline is in the Experience section.'],
    next: ['engineering', 'training'],
    link: { label: 'Open the record', target: 'record' },
  },
  samples: {
    label: 'Can I see a demonstration?',
    keywords: ['portfolio', 'presentation', 'workbook', 'sample', 'samples', 'case study', 'demo', 'demonstration', 'deck', 'slides', 'example', 'material'],
    answer: ['Plenty. Eight Copilot tasks in the workplace chapter, three systems you can follow in the engineering chapter, and four full publications in the library: a session deck, a workflow guide, a practice workbook and a RAG explainer.', 'The library asks for your name and email first. Haris likes to know who is reading.'],
    next: ['clearance', 'microsoft'],
    link: { label: 'Go to the library', target: 'library' },
  },
  availability: {
    label: 'Is he available?',
    keywords: ['available', 'availability', 'duration', 'remote', 'schedule', 'daily', 'full-time', 'full time', 'when', 'start', 'hours'],
    answer: ['Yes, for remote engagements: live sessions, with preparation, questions and follow-up around them.', 'He works from Karachi, half an hour behind India, which in practice nobody notices.'],
    next: ['contact', 'training'],
    link: { label: 'Go to contact', target: 'engagement' },
  },
  whyhire: {
    label: 'Why should we hire him?',
    keywords: ['why hire', 'why should', 'why him', 'convince', 'pitch', 'worth it', 'good fit', 'right person'],
    priority: 3,
    answer: ['Three reasons. He trains Copilot the way people actually work, on their own files, with checking built in. He builds AI systems for a living, so the hard questions don’t rattle him. And he’s been teaching at Lincoln School, so the front of the room is familiar ground.', 'Also, he’s genuinely nice to work with. I’m contractually obliged to say that, but it happens to be true.'],
    next: ['microsoft', 'experience', 'contact'],
    link: { label: 'See the training programme', target: 'training' },
  },
  different: {
    label: 'What makes him different?',
    keywords: ['different', 'unique', 'stand out', 'special', 'better than', 'other trainers'],
    priority: 2,
    answer: ['Most Copilot trainers can show you which button to press. Haris can also tell you why Copilot found last year’s policy instead of this year’s, because he builds retrieval systems like the one behind it.', 'Engineers trust him, and first-timers don’t feel talked down to. That combination is rarer than you’d think.'],
    next: ['engineering', 'training'],
    link: { label: 'Watch a Copilot task', target: 'workplace' },
  },
  joke: {
    label: 'Tell me a joke',
    keywords: ['joke', 'funny', 'laugh', 'humour', 'humor'],
    answer: ['A manager asks Copilot to summarise a meeting. Copilot writes: “Decision: none. Actions: none. Mood: optimistic.”', 'Haris uses that one in session one. It lands every time, mostly because it’s accurate.'],
    next: ['training', 'whyhire'],
  },
  time: {
    label: 'What time is it there?',
    keywords: ['time is it', 'timezone', 'time zone', 'what time', 'where is he', 'where does he', 'location', 'based', 'india', 'ist'],
    answer: ['Haris is in Karachi, GMT+5. That’s half an hour behind India, so a 10:00 IST session is 9:30 for him. Nobody has ever noticed the difference.'],
    next: ['availability', 'contact'],
  },
  film: {
    label: 'Favourite film?',
    keywords: ['favourite film', 'favorite film', 'favourite movie', 'favorite movie', 'tarantino', 'woody allen', 'director'],
    priority: 2,
    answer: ['He won’t commit to one. Tarantino for the chapters and the dialogue, Woody Allen for the conversations, and anything set in Paris for the rest.', 'You’ll notice his sessions have chapters too. I don’t think that’s a coincidence.'],
    next: ['personal', 'training'],
  },
  howareyou: {
    keywords: ['how are you', 'how’s it going', 'hows it going', 'how are things'],
    priority: 2,
    answer: ['Very well, thank you. It’s quiet at the desk, which means everyone is in a session. How can I help?'],
    next: ['whyhire', 'microsoft'],
  },
  rates: {
    label: 'What does he charge?',
    keywords: ['rate', 'rates', 'price', 'pricing', 'cost', 'fee', 'fees', 'charge', 'salary', 'pay', 'budget', 'money', 'invoice'],
    priority: 3,
    restricted: true,
    answer: ['Terms are above my clearance. Haris discusses them himself, and he is considerably better at it than I would be.'],
    next: ['clearance', 'availability'],
  },
  references: {
    label: 'Can we speak to references?',
    keywords: ['reference', 'references', 'referee', 'testimonial', 'testimonials', 'recommend'],
    priority: 3,
    restricted: true,
    answer: ['References are arranged by Haris personally. I don’t hand out other people’s details.'],
    next: ['clearance', 'experience'],
  },
  contact: {
    label: 'How can I contact him?',
    keywords: ['email', 'contact', 'speak', 'call', 'discussion', 'meet', 'meeting', 'interview', 'reach', 'hire'],
    answer: ['Email is best: harisaamir20@gmail.com. Or leave your name and email here and I will make sure he knows you called.'],
    next: ['clearance', 'availability'],
    link: { label: 'Go to contact', target: 'engagement' },
  },
  personal: {
    label: 'What is he like outside work?',
    keywords: ['hobby', 'hobbies', 'personal', 'outside work', 'film', 'films', 'movie', 'movies', 'cinema', 'book', 'books', 'reading', 'poetry', 'paris', 'europe', 'viking', 'vikings', 'history'],
    answer: ['Cinema, books and poetry, European cities, and ancient history, Vikings very much included. Ask him about runestones at your own risk.', 'I suspect the films explain why his sessions have a beginning, a middle and an end.'],
    next: ['intro', 'training'],
  },
  whoami: {
    label: 'Are you an AI?',
    keywords: ['are you', 'who are you', 'what are you', 'are you copilot', 'you copilot', 'are you an ai', 'are you ai', 'chatbot', 'bot', 'gpt', 'chatgpt', 'real person', 'human'],
    priority: 4,
    answer: ['No. I’m Penny, a scripted assistant Haris wrote, with a list of approved answers and no model behind me. It keeps me honest, if not spontaneous.', 'If you want the real Copilot, he will teach your team to use it properly. That is rather the point.'],
    next: ['microsoft', 'engineering'],
  },
  hello: {
    keywords: ['hello', 'hi', 'hey', 'salam', 'assalam', 'good morning', 'good afternoon', 'good evening'],
    answer: ['Hello again. Ask me about Copilot training, his engineering, his experience or his availability.'],
    next: ['microsoft', 'availability'],
  },
  thanks: {
    keywords: ['thanks', 'thank you', 'cheers', 'great', 'helpful', 'perfect'],
    answer: ['You’re welcome. I will tell him you were pleasant to me. It is the only thing I report on.'],
    next: ['contact', 'samples'],
  },
}

export const clearance = {
  label: 'Leave my details for Haris',
  ask: ['Of course. Your name and email, and Haris will know who stopped by. The library opens for you too.'],
  done: (name) => [`Thank you${name ? `, ${name.split(' ')[0]}` : ''}. Haris will see your details.`, 'The library is open for you now, and I have been told I may keep talking. Lucky me.'],
}

export const allowanceSpent = [
  'That is my allowance for guests, I’m afraid: six questions before introductions.',
  'Leave your name and email and I can carry on. Haris will also know you called.',
]

export const fallback = [
  'I don’t have a reliable answer for that one, and I’d rather not invent one.',
  'I can show you his Copilot training, his experience, or put you in touch with him directly. He’s much better at improvising than I am.',
]

export function matchIntent(message) {
  const text = ` ${message.toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu, ' ').replace(/\s+/g, ' ')} `
  let best = null
  let bestScore = 0
  for (const [id, intent] of Object.entries(intents)) {
    let score = 0
    for (const keyword of intent.keywords) {
      const hit = keyword.length <= 3 ? text.includes(` ${keyword} `) : text.includes(keyword)
      if (hit) score += keyword.length
    }
    if (score > 0) score += (intent.priority || 0) * 2
    if (score > bestScore) {
      best = id
      bestScore = score
    }
  }
  return best
}
