// Chapter 06 — the Intelligence Library. Portfolio material written by Haris for this profile.
// Labelled as portfolio work, never as a past client deliverable.

export const library = {
  marker: '06 / THE LIBRARY',
  headline: 'Work you can open.',
  intro:
    'Four pieces of training material, written in full. The covers are open to everyone; the pages open once you’ve introduced yourself.',
  label: 'Portfolio material · written by Haris Aamir · 2026',
}

export const publications = [
  {
    id: 'copilot-everyday',
    number: '01',
    kind: 'Presentation · 10 slides',
    title: 'Microsoft Copilot in Everyday Work',
    subtitle: 'The first session I run with a new team.',
    tags: ['Copilot adoption', 'AI literacy', 'Microsoft 365'],
    cover: { bg: '#672B35', ink: '#F3F0E8' },
    format: 'slides',
    pages: [
      { title: 'Copilot in everyday work', lines: ['Session one · 150 minutes', 'Bring one real task from this week.'] },
      { title: 'What Copilot is', lines: ['A language model', '+ your organisation’s content', '+ your permissions', '= answers grounded in your work'] },
      { title: 'Which Copilot?', lines: ['Copilot Chat: web-grounded chat, available with a work account', 'Microsoft 365 Copilot: works inside Word, Excel, PowerPoint, Outlook and Teams, grounded in your files', 'Copilot Studio: build your own agents'] },
      { title: 'Where you’ll meet it', lines: ['Word — drafts and summaries', 'Excel — questions about data', 'PowerPoint — decks from documents', 'Outlook — threads and replies', 'Teams — meeting recaps'] },
      { title: 'A prompt has four parts', lines: ['Goal — what you want', 'Context — who it’s for and why', 'Source — which files to use', 'Expectations — the shape of the answer'] },
      { title: 'Watch: one task, start to finish', lines: ['A 24-page contract → a one-page brief', 'Prompt, response, review', 'Notice what I check, and why'] },
      { title: 'Try it', lines: ['Open a long email thread from this week.', 'Ask for decisions, owners and deadlines.', 'Ten minutes. Then we compare.'] },
      { title: 'Check it', lines: ['Source — where did this come from?', 'Numbers — do they match the file?', 'Gaps — what is missing?'] },
      { title: 'Mind what you paste', lines: ['Work account: your company’s protections apply.', 'Personal chatbot: treat it as public.', 'When unsure, ask before you paste.'] },
      { title: 'Before tomorrow', lines: ['Use Copilot on one real task.', 'Note one thing it got wrong.', 'We start there.'] },
    ],
  },
  {
    id: 'workflow-anatomy',
    number: '02',
    kind: 'Guide · 6 pages',
    title: 'The Anatomy of a Useful AI Workflow',
    subtitle: 'How I turn “we should use AI for something” into a workflow people trust.',
    tags: ['Process automation', 'Human in the loop', 'Change management'],
    cover: { bg: '#777A62', ink: '#F3F0E8' },
    format: 'pages',
    pages: [
      { title: 'Start with the task, not the tool', body: ['I’ve sat in a lot of meetings that began with “we should use AI for something”. They rarely go anywhere. The ones that work start with something boring: a report someone rebuilds every Monday, an inbox someone dreads.', 'So before anything else, I ask four questions. Who does this? How often? How long does it take? What does “done” look like? If the room can’t answer, we’re not ready to design anything yet, and that’s fine.'] },
      { title: 'Inputs and context', body: ['Next, list what the task actually needs: the files, the numbers, the people, the rules nobody wrote down. Then circle what Copilot can reach. Anything behind a permission you don’t have, or in a system with no connector, may as well not exist.', 'Nine times out of ten, a “bad AI answer” is really missing context. You fix that before anyone types a prompt.'] },
      { title: 'Choose the right capability', body: ['Summarising, drafting and rewriting suit Copilot in Word and Outlook. Questions about data suit Excel. Repeated questions over the same sources suit a Copilot Studio agent. Moving information between systems suits Power Automate.', 'Pick the smallest capability that does the job. An agent is not an upgrade on a good prompt; it is a different commitment.'] },
      { title: 'Design the steps', body: ['Draw the workflow as a sequence: trigger, input, AI step, check, output, record. For each step, write who owns it and what happens when it fails.', 'If a step has no owner, it will fail silently. If it has no failure path, it will fail loudly at the worst time.'] },
      { title: 'Put a person where it matters', body: ['Money, contracts, hiring, anything you promise a customer: a person signs off. Always. That’s not distrust of the tool, it’s just good manners with consequences.', 'And make reviewing easy. Put the source next to the output, show what changed, and make “reject” one click, same as “approve”. If checking is painful, people stop doing it.'] },
      { title: 'Verify, then measure', body: ['Before launch, test with twenty real cases, including awkward ones. Record what went wrong and fix the sources or the instructions, not just the prompt.', 'After launch, measure the thing you cared about at the start: time saved, errors caught, questions no longer asked. If you can’t measure it, you can’t defend it.'] },
    ],
  },
  {
    id: 'practice-workbook',
    number: '03',
    kind: 'Workbook · 6 pages',
    title: 'The Copilot Practice Workbook',
    subtitle: 'Exercises my learners do on their own work.',
    tags: ['Prompt engineering', 'Upskilling', 'Hands-on labs'],
    cover: { bg: '#D8D0C4', ink: '#171715' },
    format: 'pages',
    pages: [
      { title: 'How to use this workbook', body: ['Each exercise uses your own work. You will write a prompt, run it, check the result, and note what you would change.', 'By the end you should be able to explain what Copilot did, what it got wrong, and how you knew.'] },
      { title: 'Exercise 1 — The long thread', body: ['Choose an email thread with at least fifteen messages.', 'Prompt: “Summarise this thread: decisions made, open questions, and anything addressed to me with a deadline.”', 'Check: open the two most recent messages. Did the summary miss a change of plan?', 'Write: ______________________________'] },
      { title: 'Exercise 2 — The audience switch', body: ['Take a paragraph you wrote for colleagues.', 'Prompt: “Rewrite this for a customer who has never heard of our project. Keep it under 80 words.”', 'Check: did anything become less accurate in the simpler version?', 'Write: ______________________________'] },
      { title: 'Exercise 3 — Ask the spreadsheet', body: ['Open a table you know well.', 'Prompt: “What are the three biggest changes month to month? Show the formula you used.”', 'Check: recalculate one change yourself. Is a filter hiding rows?', 'Write: ______________________________'] },
      { title: 'The verification checklist', body: ['☐ I know which files Copilot used.', '☐ Numbers match the source.', '☐ Names, dates and owners are correct.', '☐ Nothing appears that isn’t in the source.', '☐ I would sign my name under this.'] },
      { title: 'Reflection', body: ['Which task will you use Copilot for tomorrow? ______________________', 'What will you check every time? ______________________', 'What will you not use it for, and why? ______________________'] },
    ],
  },
  {
    id: 'inside-rag',
    number: '04',
    kind: 'Technical explainer · 6 pages',
    title: 'Inside a Retrieval-Augmented AI System',
    subtitle: 'What actually happens between a question and a grounded answer.',
    tags: ['RAG', 'Grounding', 'Responsible AI'],
    cover: { bg: '#171715', ink: '#B49A69' },
    format: 'pages',
    pages: [
      { title: 'The retrieval problem', body: ['A language model knows a lot in general and nothing about your organisation. Retrieval-augmented generation (RAG) gives it the right passages at the moment of the question, so the answer comes from your material rather than its memory.', 'Microsoft 365 Copilot works on this principle. So did the tutors and agents I have built.'] },
      { title: 'Ingestion, chunking and metadata', body: ['Documents are split into chunks small enough to be specific and large enough to make sense. Each chunk carries metadata: source, date, owner, audience, permissions.', 'Metadata is underrated. Filtering by grade, product or tenant before searching prevents a whole class of wrong answers.'] },
      { title: 'Embeddings and search', body: ['Each chunk is turned into a vector that captures its meaning. A question becomes a vector too, and the system finds chunks that are close to it.', 'Asking several versions of the question and merging the results (for example with Reciprocal Rank Fusion) catches passages a single phrasing would miss.'] },
      { title: 'Ranking and context assembly', body: ['Not every retrieved chunk deserves a place. Ranking keeps the most relevant, removes duplicates and respects a context budget.', 'Too little context and the model guesses. Too much and the important passage gets lost in the middle.'] },
      { title: 'Generation with guardrails', body: ['The model is instructed to answer only from the supplied passages, cite them, and say when the answer isn’t there.', 'Guardrails check the output: is it supported by the context, does it leak anything it shouldn’t, does it follow the instructions?'] },
      { title: 'Evaluation and failure modes', body: ['Measure faithfulness (is it supported?), context precision and recall (did we fetch the right things?) and answer relevance. Tools such as RAGAS and LangSmith make this routine.', 'Common failures: stale documents, missing permissions, over-broad sharing, and questions the sources simply don’t answer. Most are fixed in the data, not the model.'] },
    ],
  },
]
