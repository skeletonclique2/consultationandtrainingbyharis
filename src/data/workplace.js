// Chapter 03 — the Microsoft workplace. Every demonstration is illustrative and written for training.
// Product tiles use each product's colour and initial for recognition; they are not Microsoft's logos.
// Drop official icon files into public/icons/<id>.svg and set `icon` to use them instead.

export const workplace = {
  act: 'COPILOT IN ACTION',
  headline: 'Copilot is the easy part. Using it well is the skill.',
  intro:
    'Copilot drafts, summarises and analyses in seconds. What I teach is the part after: asking well, checking what came back, and knowing why it went wrong. Pick a task and watch.',
  accuracy:
    'Illustrative tasks written for training. What Copilot can reach depends on the licence, permissions and tenant settings.',
}

// The tasks shown in the chapter, in order. Copilot is the only product named.
export const copilotTasks = [
  { zone: 'word', ask: 'Brief a contract' },
  { zone: 'excel', ask: 'Question a spreadsheet' },
  { zone: 'powerpoint', ask: 'Build a board update' },
  { zone: 'outlook', ask: 'Catch up on a thread' },
  { zone: 'teams', ask: 'Recap a meeting' },
  { zone: 'studio', ask: 'Build an agent' },
]

export const zones = [
  {
    id: 'word',
    product: 'Word',
    letter: 'W',
    colour: '#185ABD',
    desk: 'The document desk',
    tagline: 'Drafts, summaries and rewrites, grounded in the documents you point it at.',
    bullets: ['Summarise a 40-page document in a minute', 'Draft a first version from your notes', 'Rewrite the same text for a different reader'],
    file: 'Vendor-Agreement-2026.docx',
    source: ['MASTER SERVICES AGREEMENT', '7.2  Invoices are payable within thirty (30) days of receipt…', '9.1  The Supplier shall maintain 99.5% monthly availability…', '9.4  Service credits apply as set out in Schedule B…', '14.1 Either party may terminate on ninety (90) days’ notice…', 'Schedule B — Service credits (sliding scale)'],
    task: 'A 24-page vendor contract needs to become a one-page brief for the operations head by three o’clock.',
    weakPrompt: 'Summarise this contract.',
    prompt:
      'Summarise this contract for our operations head in one page. Cover payment terms, service levels, penalties and exit clauses. Give the clause number for every point, and flag anything that depends on a schedule.',
    response: [
      { type: 'h', text: 'Brief: Vendor Agreement 2026' },
      { type: 'li', parts: ['Payment: invoices are payable within ', { mark: 1, text: '30 days' }, ' of receipt (7.2).'] },
      { type: 'li', parts: ['Service level: 99.5% monthly availability (9.1).'] },
      { type: 'li', parts: ['Penalties: ', { mark: 2, text: 'a 10% service credit for any breach' }, ' (9.4).'] },
      { type: 'li', parts: ['Exit: 90 days’ notice by either party (14.1).'] },
      { type: 'li', parts: [{ mark: 3, text: 'The agreement renews automatically each year.' }] },
    ],
    review: [
      { tag: 'SCHEDULE OVERRIDE', mark: 1, text: 'Check 7.2 against the schedules. A schedule can override the main text.' },
      { tag: 'PARAPHRASE', mark: 2, text: '“Any breach” is a paraphrase. Schedule B is a sliding scale, so read it yourself.' },
      { tag: 'NO SOURCE', mark: 3, text: 'No clause number. A point without a source stays unverified until you find one.' },
    ],
    lesson: 'Ask for sources in the prompt, then spend the time you saved checking the clauses that carry money.',
  },
  {
    id: 'excel',
    product: 'Excel',
    letter: 'X',
    colour: '#107C41',
    desk: 'The analysis desk',
    tagline: 'Ask questions of a table in plain language, then check the numbers behind the answer.',
    bullets: ['Spot trends and outliers', 'Explain or write a formula', 'Build a chart from a question'],
    file: 'Regional-Sales-FY26.xlsx',
    source: ['Region   | Month  | Revenue (₹)', 'North    | Jul    | 1,36,400', 'South    | Sep    | 41,200   ← rows stop on 11 Sep', 'East     | Aug    | 1,01,900', 'Filter: Channel = Retail (on)'],
    task: 'Eighteen months of regional sales, and a manager who wants to know what changed last quarter.',
    weakPrompt: 'What happened to sales?',
    prompt:
      'Using the Sales table, compare Q2 and Q3 revenue by region as a percentage change. Show the formula you used, and flag anything that looks like a data problem.',
    response: [
      { type: 'table', head: ['Region', 'Q2', 'Q3', 'Change'], rows: [['North', '4,12,300', '4,68,900', '+13.7%'], ['South', '3,89,100', '3,01,400', '−22.5%'], ['East', '2,98,700', '3,05,200', '+2.2%'], ['West', '3,51,000', '3,59,800', '+2.5%']] },
      { type: 'p', parts: ['South fell 22.5%, ', { mark: 1, text: 'driven by weaker demand in the region' }, '. Formula: =(Q3−Q2)/Q2.'] },
      { type: 'p', parts: [{ mark: 2, text: 'No data problems found.' }] },
    ],
    review: [
      { tag: 'CAUSE ≠ DATA', mark: 1, text: 'Copilot sees numbers, not reasons. A cause needs evidence from outside the sheet.' },
      { tag: 'MISSING ROWS', mark: 2, text: 'South’s September rows stop on the 11th. A missing upload looks exactly like a slump.' },
      { tag: 'FILTER ACTIVE', mark: null, text: 'A Retail filter is on. Every total above excludes online sales.' },
    ],
    lesson: 'A number from Copilot is a lead, not a finding. Open the source rows before the meeting.',
  },
  {
    id: 'powerpoint',
    product: 'PowerPoint',
    letter: 'P',
    colour: '#C43E1C',
    desk: 'The presentation desk',
    tagline: 'Turn a document into a structured deck, then decide what the audience must remember.',
    bullets: ['Create a deck from a Word file', 'Restructure a messy story', 'Write speaker notes'],
    file: 'Q3-Board-Update.pptx',
    source: ['Source: Q3-Report.docx (40 pages)', 'p.4  Revenue +18% vs Q3 last year', 'p.5  Year to date +11%', 'p.12 Costs flat; hiring paused', 'p.31 Risks: supplier, currency, churn'],
    task: 'A 40-page quarterly report has to become a ten-minute board update by tomorrow morning.',
    weakPrompt: 'Make a presentation from this report.',
    prompt:
      'Create a six-slide board update from Q3-Report.docx. One message per slide. Put the supporting figure and its page number in the speaker notes.',
    response: [
      { type: 'slides', items: [['Q3 at a glance'], [{ mark: 1, text: 'Revenue up 18%' }], ['Costs held flat'], ['Three risks to watch'], [{ mark: 2, text: 'Our AI strategy' }], ['Decisions we need today']] },
    ],
    review: [
      { tag: 'AMBIGUOUS FIGURE', mark: 1, text: '18% is the quarter; the year to date is 11%. The board will ask which one this is.' },
      { tag: 'INVENTED SLIDE', mark: 2, text: 'Not in the source. Copilot fills gaps with plausible slides. Delete what you can’t trace.' },
      { tag: 'JUDGEMENT', mark: null, text: 'Six slides in a minute is the easy part. Choosing the three numbers that matter is the job.' },
    ],
    lesson: 'Make Copilot cite pages in the notes, then rehearse from the notes rather than the slides.',
  },
  {
    id: 'outlook',
    product: 'Outlook',
    letter: 'O',
    colour: '#0F6CBD',
    desk: 'The communication desk',
    tagline: 'Catch up on long threads, draft replies, and adjust tone before you send.',
    bullets: ['Summarise a 60-message thread', 'Draft a reply in your voice', 'Coach the tone of a hard email'],
    file: 'Project Falcon — 63 messages',
    source: ['From: Priya  “Moving launch to 14 March”', 'From: Arjun  “Budget for phase two still open”', 'From: Legal  (separate thread) “Approved with changes”', 'From: Meera  “Haris — revised timeline by Friday?”  3 weeks ago'],
    task: 'Back from a week’s leave, and one project thread has 63 unread messages.',
    weakPrompt: 'Summarise.',
    prompt:
      'Summarise this thread in under 150 words: decisions made, open questions, and anything addressed to me with a deadline.',
    response: [
      { type: 'p', parts: ['Decisions: ', { mark: 1, text: 'launch moved to 14 March' }, '; Priya owns the vendor shortlist.'] },
      { type: 'p', parts: ['Open: phase-two budget; ', { mark: 2, text: 'whether legal has signed off' }, '.'] },
      { type: 'p', parts: ['For you: send the revised timeline ', { mark: 3, text: 'by Friday' }, '.'] },
    ],
    review: [
      { tag: 'STALE DATE', mark: 1, text: 'Dates move mid-thread. Confirm the latest message, not the first mention.' },
      { tag: 'OUT OF SCOPE', mark: 2, text: 'Legal replied in a separate thread. Copilot summarised this thread, not your inbox.' },
      { tag: 'RELATIVE DATE', mark: 3, text: 'That Friday was three weeks ago. Check the date of the email that asked.' },
    ],
    lesson: 'A summary saves the reading, not the replying. Open the two emails that matter before you act.',
  },
  {
    id: 'teams',
    product: 'Teams',
    letter: 'T',
    colour: '#5059C9',
    desk: 'The meeting room',
    tagline: 'Recap meetings, pull out decisions and owners, and prepare for the next one.',
    bullets: ['Recap a meeting you missed', 'List actions with owners', 'Ask what was left unresolved'],
    file: 'Supplier review · 55 min · transcribed',
    source: ['00:12  Ahmed: “I’ll draft the contract.”', '00:31  Sana: “I can look into the budget.”', '00:38  Ravi: “B’s delivery times worry me.”', '00:41  Lead: “Let’s look at B more closely.”'],
    task: 'A 55-minute supplier meeting was recorded and transcribed, and three people missed it.',
    weakPrompt: 'What happened in the meeting?',
    prompt:
      'List the decisions, the action items with owners, and the questions nobody answered. Note where people disagreed.',
    response: [
      { type: 'p', parts: ['Decision: ', { mark: 1, text: 'go with supplier B' }, '.'] },
      { type: 'p', parts: ['Actions: Ahmed drafts the contract; ', { mark: 2, text: 'Sana confirms the budget' }, '.'] },
      { type: 'p', parts: ['Disagreements: ', { mark: 3, text: 'none recorded' }, '.'] },
    ],
    review: [
      { tag: 'OVERSTATED', mark: 1, text: '“Let’s look at B” is not “let’s go with B”. Check the recording at 00:41.' },
      { tag: 'SOFT OFFER', mark: 2, text: '“I can look into it” isn’t a yes. Copilot turns soft offers into assignments.' },
      { tag: 'LOST DISSENT', mark: 3, text: 'Ravi raised a concern at 00:38. Polite disagreement is easy to lose.' },
    ],
    lesson: 'Post the recap in the channel and ask each owner to confirm their line. One minute, one week saved.',
  },
  {
    id: 'sharepoint',
    product: 'SharePoint',
    letter: 'S',
    colour: '#038387',
    desk: 'The knowledge room',
    tagline: 'Find what the organisation already knows, within the permissions each person has.',
    bullets: ['Answer from approved policies', 'Find the latest version', 'See where oversharing becomes a risk'],
    file: 'Finance › Policies › Travel',
    source: ['Travel-Policy-v3.docx   updated Jan 2025', 'Travel-Policy-v4-DRAFT.docx   (HR only)', 'Meal allowance: ₹2,500/day (v3, §5)', 'Shared with: Everyone except external users'],
    task: 'A new joiner asks what the daily meal allowance is for domestic travel.',
    weakPrompt: 'What is the meal allowance?',
    prompt:
      'Using the Finance policies site, what is the daily meal allowance for domestic travel? Quote the document name and section, and tell me if there is a newer version.',
    response: [
      { type: 'p', parts: ['The daily meal allowance is ', { mark: 1, text: '₹2,500' }, ' (Travel Policy v3, section 5).'] },
      { type: 'p', parts: [{ mark: 2, text: 'This is the current version.' }] },
    ],
    review: [
      { tag: 'VERIFIED', mark: 1, text: 'Correct for v3, and the source is quoted. That’s what a good answer looks like.' },
      { tag: 'PERMISSION GAP', mark: 2, text: 'Copilot can only see what you can see. A v4 draft exists in a folder you don’t have access to.' },
      { tag: 'OVERSHARING', mark: null, text: 'The reverse risk: if a draft is shared too widely, Copilot will surface it to everyone.' },
    ],
    lesson: 'Copilot is only as good as your SharePoint hygiene: current versions, clear names, sensible permissions.',
  },
  {
    id: 'studio',
    product: 'Copilot Studio',
    letter: 'Cs',
    colour: '#117865',
    desk: 'The agent workshop',
    tagline: 'Build an agent with instructions, knowledge and actions, then test it before anyone relies on it.',
    bullets: ['Write the agent’s instructions', 'Connect approved knowledge', 'Test, then publish with care'],
    file: 'HR Policy Agent · test pane',
    source: ['Instructions: answer leave and travel questions', 'Knowledge: HR Policies site', 'Actions: none (read only)', 'Status: testing — not published'],
    task: 'HR answers the same thirty leave questions every week and wants an agent to handle them.',
    weakPrompt: 'Answer HR questions.',
    prompt:
      'You answer staff questions about leave and travel policy. Use only the HR Policies site. Quote the policy and section. If the answer isn’t there, say so and point to the HR inbox.',
    response: [
      { type: 'chat', who: 'Staff member', parts: ['Can I carry over unused leave?'] },
      { type: 'chat', who: 'HR agent', parts: [{ mark: 1, text: 'Yes, up to 10 days into the next year' }, ' (Leave Policy, 4.2). ', { mark: 2, text: 'Carried-over days expire after six months.' }] },
    ],
    review: [
      { tag: 'STALE SOURCE', mark: 1, text: 'The agent writes from what it retrieves. If last year’s policy is still there, it may quote that.' },
      { tag: 'UNSOURCED', mark: 2, text: 'Which section says six months? Test every answer against its source.' },
      { tag: 'EVALUATION', mark: null, text: 'Test with the twenty questions HR really gets. It’s the evaluation discipline I use on production AI.' },
    ],
    lesson: 'An agent is only as good as its sources and its tests. Build both before you build the agent.',
  },
  {
    id: 'automate',
    product: 'Power Automate',
    letter: 'Pa',
    colour: '#0066FF',
    desk: 'The workflow desk',
    tagline: 'Connect the steps of a process, with an AI step where it helps and a person where it matters.',
    bullets: ['Trigger on an email or form', 'Extract details with an AI step', 'Route approvals and log the result'],
    file: 'Invoice intake flow',
    source: ['Trigger: email arrives in invoices@', 'AI step: extract vendor, amount, due date', 'Rule: amount over ₹50,000 → approval', 'Log: Finance tracker (Excel)'],
    task: 'Invoices arrive by email in different formats, and someone copies them into a tracker by hand.',
    weakPrompt: 'Automate invoices.',
    prompt:
      'When an email with an invoice arrives in invoices@, extract the vendor, amount and due date. If the amount is over ₹50,000, ask the finance manager to approve in Teams. Then add a row to the tracker.',
    response: [
      { type: 'flow', steps: [
        { label: 'Email arrives', note: 'invoices@' },
        { label: 'AI extracts', note: 'vendor · amount · due date', mark: 1 },
        { label: 'Over ₹50,000?', note: 'condition' },
        { label: 'Manager approves', note: 'in Teams', mark: 2 },
        { label: 'Row added', note: 'finance tracker' },
      ] },
    ],
    review: [
      { tag: 'OCR RISK', mark: 1, text: 'Extraction can misread a scanned amount. Keep the original attachment linked in every row.' },
      { tag: 'HUMAN GATE', mark: 2, text: 'Keep the human approval. An automated yes on the wrong amount is expensive.' },
      { tag: 'SILENT FAILURE', mark: null, text: 'Log failures somewhere people look. A silent flow is worse than a manual one.' },
    ],
    lesson: 'Automate the copying, not the judgement. Every flow needs an owner and a place where errors show up.',
  },
]

export const betterPrompt = {
  heading: 'Same task, better prompt.',
  intro: 'Longer is not the point. Clarity is. Hover over the parts of the better instruction.',
  weak: 'Summarise this report.',
  parts: [
    { text: 'Summarise the report for a department manager.', label: 'Audience', note: 'Who reads it decides what matters.' },
    { text: 'Separate the main findings, risks, decisions required and recommended next steps.', label: 'Structure', note: 'Ask for the shape you need, not just “a summary”.' },
    { text: 'Use only information in the document', label: 'Boundaries', note: 'Keeps Copilot grounded in the file, not its general knowledge.' },
    { text: 'and identify anything that is unclear or unsupported.', label: 'Verification', note: 'Makes the gaps visible, so you know what to check.' },
  ],
}
