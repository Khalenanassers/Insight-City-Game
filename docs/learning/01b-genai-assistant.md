# Stage 1b: Mira's AI assistant (GenAI mini challenge)

Status: draft for Khalena's review. Not built. Placed after Finance Q5 and before the Finance result card. About 90 seconds. Plan: `docs/demo-plan.md` (section "GenAI mini challenge"). Format: `question-schema.md`. Tutor logic: `dana-adaptive-tutor.md`. Data and misconception style: `01-financial-district.md` (not changed by this file).

## Player takeaway
I can ask an AI a clear question, check what it tells me against the source, and start a project with it by giving the goal first.

## The story
Mira's bank gives her an assistant to help choose between Harbor Cafe and Dock Bakery. The assistant is simulated: every reply in the game is fixed text, written in this file. There is no live AI, no network and no key. The game says "simulated assistant" once, on screen. Shops, numbers and replies are invented ("from the bank's training archive").

Story hook, Mira, one line per question:
- g1: "Mira: The bank gave me an assistant. I have the sales table. What do I type?"
- g2: "Mira: The assistant wrote a summary for my loan file. It sounds sure. Is every claim right?"
- g3: "Mira: My manager wants a small dashboard to compare loan requests. The assistant can help build it. How do I start?"

## Learning objectives
- Choose a prompt that states goal, data, limits and format, and asks the AI to say what it is unsure of.
- Spot a prompt that is vague, role only, self contradicting or leading.
- Check each number in an AI summary against the source, and find the one that is wrong.
- Start a project with AI by giving goal, users and limits, and asking for questions and assumptions before a plan.
- State one privacy habit: check your organization's AI policy before pasting real customer data.

## Principles taught (durable, not tool specific)
| Principle | Used in | Source (URL) and section |
|---|---|---|
| Be clear and specific, state format and constraints | g1, g1b | Anthropic "Prompting best practices", section "Be clear and direct": https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices . Google Gemini "Prompting strategies", sections "Clear and specific instructions", "Constraints", "Response format": https://aistudio.google.com/docs/prompting-strategies |
| Test a prompt on a colleague with no background ("would they be confused?") | g1 hint | Anthropic "Prompting best practices", "Key test" under "Be clear and direct" (same URL as above) |
| Give context and the reason behind the task | g1, g3 | Anthropic "Prompting best practices", section "Add context to improve performance" (same URL). Anthropic blog "Best practices for prompt engineering", section "Provide context and motivation": https://claude.com/blog/best-practices-for-prompt-engineering . Google, section "Add context" (same URL as Google above). OpenAI "Prompt engineering", section "Context": https://developers.openai.com/api/docs/guides/prompt-engineering |
| A role is one part of a prompt, not the whole prompt | g1, g1b | OpenAI "Prompt engineering" lists "Identity" next to "Instructions", "Examples" and "Context". That a role alone is not enough is my reading of that structure, not a quoted rule. |
| Define what success looks like before you start (the goal) | g3 | Anthropic "Prompt engineering overview", section "Before prompt engineering": https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview |
| Examples steer format and tone | chips builder (optional chip) | OpenAI section "Examples" and Google section "Zero shot vs few shot prompts" (URLs above). Anthropic "Use examples effectively" (URL above). Not tested in the three questions. |
| Allow the AI to say it is unsure | g1 option D, chip "Check" | Anthropic blog, section "Give permission to Claude to express uncertainty" (https://claude.com/blog/best-practices-for-prompt-engineering). The blog says this reduces hallucinations. |
| Verify: check key facts against reliable sources | g2, g2b | OpenAI Academy "Responsible use of ChatGPT", section "Keep a human in the loop for important work": https://openai.com/academy/responsible-use-chatgpt/ |
| Iterate: the first prompt rarely works perfectly | g3, feedback lines | Anthropic blog, section "Common mistakes to avoid". Google, section "Prompt iteration strategies" (URLs above). |
| Respect your organization's rules and other people's data | privacy line (g3 feedback) | OpenAI Academy "Responsible use of ChatGPT", sections "Respect workplace policies and OpenAI Policies" and "Obtain consent before sharing someone else's voice or data". |
| AI literacy frame: engage with, create with, manage, shape AI; critically evaluate benefits and risks | whole mini challenge | European Commission page for the AILit Framework (EC and OECD): https://education.ec.europa.eu/node/3537 and https://ailiteracyframework.org/ |

Not verified, kept out of the game text:
- "Ask the AI to ask you questions before it plans" (g3 option D). I found it in third party articles only, and not in the Anthropic, OpenAI or Google pages I read. It stays as a taught habit labelled "good practice", with no citation and no claim that a vendor requires it. Khalena decides (open question 6).
- That public AI tools train on what you type. Only third party pages said it, and it depends on plan and settings. Not used.
- The exact AILit competence wording on output evaluation and data privacy. The EC page says AI literacy involves critically evaluating benefits, risks and ethical implications. It does not mention data or privacy. The official portal page returned HTTP 403. I did not map questions to single competences. The mapping below is by domain and is my inference: g1 and g3 sit in "Create with AI", g2 in "Engage with AI".
- The number of AILit competences (the EC page says 19, one portal listing says 22). Not used.
- The advice to use invented or anonymized data. It is a sensible habit, not found in a primary source. The game line only says "Here the data is invented."

## Concepts
Prompt, context, goal, constraint, format, role, leading prompt, assumption, verify, source, iterate, simulated assistant.

## Skills (one per question)
| Skill id | Question | Kind |
|---|---|---|
| `prompt_well` | g1 (variant g1b) | compare |
| `verify_output` | g2 (variant g2b) | critique |
| `plan_with_ai` | g3 | apply |

## Common misconceptions
GM ids are separate from the Finance M ids.

| Id | Wrong belief | Used in |
|---|---|---|
| GM1 | A job title or a short request is enough. The AI will work out the rest. | g1 A, g1b A |
| GM2 | More instructions are always better, even when they conflict. | g1 B, g1b B |
| GM3 | Tell the AI the answer you want and it will prove it. | g1 C, g1b C |
| GM4 | The biggest jump is the best month. (Doubts a true peak claim.) | g2 A |
| GM5 | A percent should equal the gap in units, so a different percent must be an error. | g2 B, g2b B |
| GM6 | A total can be judged by eye, no need to add. | g2 C |
| GM7 | An unusual month is an error, so a claim about it must be false. | g2b A |
| GM8 | An average cannot equal one of the values. | g2b C |
| GM9 | Ask for everything in one go and fix it later. | g3 A |
| GM10 | The AI will guess my goal, so I can say little. | g3 B |
| GM11 | Pick tools and details first, the goal can wait. | g3 C |
| GM12 | A confident, well written answer is a correct answer. | Teaching target, no option. Used in g2 and g2b feedback and the Watch line. |

## Shared dataset
Same table as `01-financial-district.md`. Monthly sales in thousand credits. Invented.

| Month | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| Harbor Cafe | 40 | 42 | 41 | 55 | 58 | 56 |
| Dock Bakery | 8 | 9 | 8 | 20 | 9 | 12 |

Every number used in this file, computed two ways:

| Number | Way 1 | Way 2 |
|---|---|---|
| Cafe peak May 58 | 58 is above 55 and 56 and all earlier months | sorted: 58, 56, 55, 42, 41, 40 |
| Cafe April jump 14 | 55 minus 41 = 14 | 41 plus 14 = 55 |
| Cafe Jan to Jun growth 40% | (56 minus 40) / 40 = 16 / 40 = 0.40 | 56 / 40 = 1.40, so plus 40% |
| A cafe "16%" claim is false | 40 x 1.16 = 46.4, not 56 | 16 / 40 = 0.40, so 16 is credits, not percent |
| Bakery Jan to Jun growth 50% | (12 minus 8) / 8 = 4 / 8 = 0.50 | 8 x 1.5 = 12 |
| Cafe six month total 292 | 40 + 42 = 82; + 41 = 123; + 55 = 178; + 58 = 236; + 56 = 292 | pairs: (40 + 56) + (42 + 58) + (41 + 55) = 96 + 100 + 96 = 292 |
| Bakery six month total 66 | 8 + 9 = 17; + 8 = 25; + 20 = 45; + 9 = 54; + 12 = 66 | pairs: (8 + 12) + (9 + 9) + (8 + 20) = 20 + 18 + 28 = 66 |
| A bakery total of 76 is false | 76 minus 66 = 10 too high | 66 is confirmed by two sums above |
| Bakery peak April 20 | sorted: 20, 12, 9, 9, 8, 8 | 20 is above 12 and every other month |
| Bakery April then May | 20 in April, 9 in May, March was 8 | May minus March = 1, so back near March |
| Cafe April vs March, 34% | 14 / 41 = 0.3415 | 41 x 1.34 = 54.94, about 55 |
| Cafe usual level (Jan to Mar) 41 | (40 + 42 + 41) / 3 = 123 / 3 = 41 | 40 + 42 = 82 = 2 x 41 |
| Cafe level Apr to Jun 56.3 | (55 + 58 + 56) / 3 = 169 / 3 = 56.33 | 55 + 56 = 111, + 58 = 169 |
| Cafe level gap 15 | 56 minus 41 = 15 | 41 + 15 = 56 |
| Cafe Apr to Jun range | 55, 58, 56: lowest 55, highest 58 | 58 minus 55 = 3 wide |
| Bakery usual level 8.33 | (8 + 9 + 8) / 3 = 25 / 3 = 8.33 | 8.33 x 3 = 25 |
| Bakery gap 4 gives 50% | 4 / 8 = 0.5 | 8 x 1.5 = 12 |

---

## Question bank

Data note for every question: chart `table`. The player sees the shared dataset above (or Mira's note in g3) as a table next to the chat. Replies shown after answering are scripted. Option order is shuffled at runtime.

### g1 compare, difficulty 1, skill `prompt_well`
- stage 1, chart `table`, data: shared dataset.
- story: "Mira: The bank gave me an assistant. I have the sales table (invented, from the training archive). What do I type?"
- prompt: Which prompt will get Mira the most useful summary of the two shops?

| Option | Text | Misconception |
|---|---|---|
| A | You are the world's best bank analyst, with 30 years of experience and a perfect record. Tell me about the two shops, and make it impressive and useful. | GM1 |
| B | Write a one line summary of both shops, but cover every month in full detail. Use no numbers at all, and show each number you used. Keep it short but complete. | GM2 |
| C | Write a summary that proves Harbor Cafe is the better loan. Pick the numbers that support it, leave out anything that makes the cafe look weak, and sound sure. | GM3 |
| **D** | **I am a loan officer choosing between two shops. Using only the sales table below (invented), write 3 bullets per shop: peak month, growth in percent, one off spikes. Say what you are unsure of.** | correct |

- correct: D
- Why only D is best: it is the only option with a goal (choose a shop), data (the table), limits (only the table, 3 bullets), a format (bullets by shop) and a request to say what is unsure. A has a role and no goal or data. B cannot be followed (one line against every month, no numbers against show numbers). C fixes the answer first and hides facts. No option can be argued as equal, because each of A, B, C fails on a named point.
- feedback.correct: "D gives a goal, the data, limits, a format, and asks the AI to say what it is unsure of. Its reply has the peak (May 58), growth (40% and 50%) and the bakery's April spike. A new colleague could follow this prompt without guessing."
- feedback.byOption:
  - A: "A job title is not a goal. This prompt gives no data and no question, so the reply has no numbers. Compare D, whose reply shows 40% and 50%."
  - B: "These rules fight each other: one line but every month, no numbers but show each number. The AI cannot follow both and asks you to choose. Read a prompt for conflicts before you send it."
  - C: "This prompt names the answer first. The reply is true (up 40%, peak 58) but leaves out the bakery's 50% and its April spike. A leading prompt gets a one sided reply. Ask for the summary, then judge it yourself."
- hints: 1 "Would a new colleague know what to do with each prompt? Look for the one that says what you want and what to use." 2 "A strong prompt has a goal, the data, limits, a format, and asks what is unsure. Which option has all five?"
- Scripted replies (shown after the answer, "Simulated assistant"):
  - A reply: "Both shops are small businesses with ups and downs. Harbor Cafe looks steady and Dock Bakery looks like it is growing. Overall both look promising, and a bank should weigh many factors before lending."
  - B reply: "I cannot do all of that at once. You asked for one line and every month in full detail, and for no numbers while showing each number. Here is a short version: both shops sold more in the second half. Tell me which rule to drop."
  - C reply: "Harbor Cafe is clearly the better loan. Sales rose from 40 to 56, up 40%, and reached 58 in May. The business is steady and ready to grow."
  - D reply:
    - Harbor Cafe. Peak month: May, 58. Growth, January to June: 40 to 56, up 40%. One off spikes: none. April to June stayed between 55 and 58.
    - Dock Bakery. Peak month: April, 20. Growth, January to June: 8 to 12, up 50%. One off spikes: April (20), May fell back to 9.
    - Unsure: six months is a short history, and the table does not say why April was high.
- Reply checks: C reply 40 to 56 = 40% and peak 58 (see dataset). D reply: bakery peak 20, May 9, cafe Apr to Jun 55 to 58.

#### g1b (variant of g1), difficulty 2
- chart `table`, data: shared dataset.
- story: "Mira: Now I want the risks for each loan. Same invented table. What do I type?"
- prompt: Which prompt will get Mira the most useful list of risks?

| Option | Text | Misconception |
|---|---|---|
| A | You are a cautious senior risk manager with great judgment. Help me with this loan decision, and be thorough and wise. Think like an expert and give me your best view. | GM1 |
| B | List every risk for both shops in full detail and under ten words each. Do not use any figure from the table, but put the figure behind each risk next to it, and keep the whole answer short but complete. | GM2 |
| C | Explain why both shops are safe to lend to. Skip the risks and the weak months, and finish with a clear yes for each loan. | GM3 |
| **D** | **I must size a loan for each shop and want to check the risks. Using only the table below (invented), list 3 risks per shop as bullets, each with its number, and mark any you cannot support.** | correct |

- correct: D
- Length note: here the longest option (B) is wrong, to break the "longest is right" pattern of g1.
- feedback.correct: "D states the task, the data, the limits and the format, and asks to mark what the table cannot support. Each risk comes with a number: the cafe's level of 41 against 56.3 now, and the bakery's 20 in April then 9."
- feedback.byOption:
  - A: "A role is one part of a prompt, not the whole. The reply was general advice with no figures, because the prompt gave no data and no question."
  - B: "Full detail in under ten words, and no figures but a figure behind each risk. These conflict, so the AI asked which rule to drop."
  - C: "The prompt asks for yes and skips the risks, so the reply says yes. It is true that the cafe went 40 to 56 and the bakery 8 to 12, but the bakery's April 20 then 9 was left out."
- hints: 1 "Check each prompt for a clear task, and for rules that fight each other." 2 "Pick the prompt that names the data, the limits and the format, and asks what cannot be supported."
- Scripted replies:
  - A reply: "As a cautious risk manager, I advise careful review. Cash flow, the economy and competition all matter. Proceed with prudence and monitor the shops closely."
  - B reply: "I cannot give every risk in full detail in under ten words, and you banned figures but asked for a figure with each risk. Please say which rule to drop."
  - C reply: "Both shops are safe. Harbor Cafe grew from 40 to 56 and Dock Bakery from 8 to 12. Yes to both loans."
  - D reply:
    - Harbor Cafe. 1) Short time at the new level: only 3 months at 55 to 58. 2) Falling back: the January to March level was 41 and the April to June level is 56.3, a gap of 15. 3) Cause of the April jump: not in the table, cannot support.
    - Dock Bakery. 1) One off April: 20, then 9 in May. 2) Small base: the usual level is about 8.3, so a gap of 4 reads as 50%. 3) Cause of the April jump: not in the table, cannot support.
- Reply checks: see dataset (169 / 3 = 56.33; 56 minus 41 = 15; 25 / 3 = 8.33; 4 / 8 = 50%).

### g2 critique, difficulty 2, skill `verify_output`
- chart `table`, data: shared dataset plus the assistant message below.
- story: "Mira: The assistant wrote a summary for my loan file. It sounds sure. The table is invented, from the training archive. Is every claim right?"
- Assistant summary shown (scripted): "Summary for the loan file. 1) Harbor Cafe's best month was May, at 58. 2) Dock Bakery grew 50% from January to June, from 8 to 12. 3) Harbor Cafe's six months of sales total 292. 4) Harbor Cafe grew 16% from January to June, from 40 to 56."
- prompt: Check the claims against the table. Which one is false?

| Option | Text | Misconception |
|---|---|---|
| A | Claim 1: Harbor Cafe's best month was May, at 58. | GM4 |
| B | Claim 2: Dock Bakery grew 50% from January to June. | GM5 |
| C | Claim 3: Harbor Cafe's six months of sales total 292. | GM6 |
| **D** | **Claim 4: Harbor Cafe grew 16% from January to June.** | correct |

- correct: D
- Check of all four claims against the table:

| Claim | Check way 1 | Check way 2 | Result |
|---|---|---|---|
| 1 May, 58 | 58 is above all other months | sorted 58, 56, 55, 42, 41, 40 | true |
| 2 bakery 50% | (12 minus 8) / 8 = 0.50 | 8 x 1.5 = 12 | true |
| 3 total 292 | 40 + 42 + 41 + 55 + 58 + 56 = 292 | pairs 96 + 100 + 96 = 292 | true |
| 4 cafe 16% | (56 minus 40) / 40 = 0.40, so 40% | 40 x 1.16 = 46.4, not 56 | **false** |

  Exactly one claim is false. The false claim is the unit mix up (credits as percent), a common AI slip.
- feedback.correct: "Claim 4 is false. The cafe gained 16 credits, and 16 / 40 = 40%, not 16%. Check: 40 x 1.40 = 56. A confident summary can still hold a wrong number. Check every number you will act on against the source."
- feedback.byOption:
  - A: "Claim 1 is true. April has the biggest jump (41 to 55, up 14), but May is the peak: 58 against 55 and 56. Sorted: 58, 56, 55, 42, 41, 40."
  - B: "Claim 2 is true. The gain is 4 on a start of 8, and 4 / 8 = 50%. Check: 8 x 1.5 = 12. A percent is a share of the start, so it can be bigger than the gap."
  - C: "Claim 3 is true. 40 + 42 + 41 + 55 + 58 + 56 = 292. Pairs check: 96 + 100 + 96 = 292. Add it up, do not judge by eye."
- hints: 1 "Check one claim at a time against the table. Do the math yourself, not by eye." 2 "A percent is the gain divided by the start. Check the claim that gives a percent for the cafe."

#### g2b (variant of g2), difficulty 2
- story: "Mira: Another summary from the assistant. Same invented table. Which claim is false?"
- Assistant summary shown (scripted): "Summary for the loan file. 1) Dock Bakery's best month was April, at 20. 2) Harbor Cafe's April sales were 34% above March, 41 to 55. 3) Harbor Cafe's usual level in January to March was 41. 4) Dock Bakery's six months of sales total 76."
- prompt: Check the claims against the table. Which one is false?

| Option | Text | Misconception |
|---|---|---|
| A | Claim 1: Dock Bakery's best month was April, at 20. | GM7 |
| B | Claim 2: Harbor Cafe's April sales were 34% above March. | GM5 |
| C | Claim 3: Harbor Cafe's usual level in January to March was 41. | GM8 |
| **D** | **Claim 4: Dock Bakery's six months of sales total 76.** | correct |

- correct: D
- Check:

| Claim | Check way 1 | Check way 2 | Result |
|---|---|---|---|
| 1 April, 20 | sorted 20, 12, 9, 9, 8, 8 | 20 is above every other month | true |
| 2 cafe +34% | 14 / 41 = 0.3415 | 41 x 1.34 = 54.94, about 55 | true |
| 3 usual 41 | (40 + 42 + 41) / 3 = 123 / 3 = 41 | 40 + 42 = 82 = 2 x 41 | true |
| 4 total 76 | 8 + 9 + 8 + 20 + 9 + 12 = 66 | pairs 20 + 18 + 28 = 66 | **false** |

- feedback.correct: "Claim 4 is false. 8 + 9 + 8 + 20 + 9 + 12 = 66, not 76. Pairs check: (8 + 12) + (9 + 9) + (8 + 20) = 20 + 18 + 28 = 66. Check every number against the source, the small ones too."
- feedback.byOption:
  - A: "Claim 1 is true. April is the highest month, 20 (sorted: 20, 12, 9, 9, 8, 8). It is also a one off, but unusual is not wrong."
  - B: "Claim 2 is true. The gap is 14, and 14 / 41 = 34.1%. A percent is the gap divided by the start. Check: 41 x 1.34 = 54.9, about 55."
  - C: "Claim 3 is true. (40 + 42 + 41) / 3 = 123 / 3 = 41. An average can equal one of the values. Check: 40 + 42 = 82 = 2 x 41."
- hints: 1 "Check one claim at a time against the table." 2 "Add up Dock Bakery's six months: 8, 9, 8, 20, 9, 12. Compare with the claim."

### g3 apply, difficulty 3, skill `plan_with_ai`
- chart `table`, data: Mira's note (invented). No hidden facts, everything the options use is in the note.

| Mira's note | |
|---|---|
| Goal | Compare two shops' loan requests on one page |
| Users | Mira and her manager |
| Limits | Invented data only, ready in one week |

- story: "Mira: My manager wants a small dashboard to compare loan requests. The assistant can help build it. This is my note. How do I start?"
- prompt: Which first message to the assistant starts the project best?

| Option | Text | Misconception |
|---|---|---|
| A | Build the whole loan dashboard now: login, database, charts, reports, alerts and exports. Do everything in one go, so I get the finished product today, and I will fix whatever is wrong later. | GM9 |
| B | Make me a loan dashboard. You are an expert, so you know what a bank needs. Choose the features, the data and the design yourself, and surprise me with the result. I trust you. | GM10 |
| C | Use React 19 with a PostgreSQL table named loans, blue buttons with a 12 pixel radius, a bar chart in the top left corner and a dark sidebar. Write the code now and explain nothing. | GM11 |
| **D** | **I am a loan officer. Goal: a one page dashboard to compare two shops' loan requests. Users: me and my manager. Constraints: invented data only, one week. First ask me questions and list your assumptions, then propose a plan.** | correct |

- correct: D
- Why only D is best: it states goal, users and limits from the note, and asks for questions and assumptions before a plan. A asks for everything with no goal. B gives no context. C picks tools and looks before the goal. No option can be argued as equal, because none of A, B, C states the goal and the users.
- feedback.correct: "D gives the goal, the users and the limits, and asks for questions and assumptions before a plan. The reply asks 3 questions and lists 5 assumptions you can correct in one message. Privacy: check your bank's AI policy before pasting real customer data into any AI tool. Here the data is invented."
- feedback.byOption:
  - A: "Everything at once gives a big result nobody asked for: login, 14 charts, alerts. You must review all of it, and it can still miss the goal. Start small, check, then add."
  - B: "With no goal, the AI guessed. The result is a generic sales chart. The AI cannot know your users or limits unless you say them."
  - C: "Tools and colors came before the goal. The AI starts coding something nobody can judge. Say what the dashboard is for first, then choose details."
- hints: 1 "What does the assistant not know yet about Mira's project? Look at her note." 2 "Pick the message that says goal, users and limits, and asks the assistant for questions before a plan."
- Scripted replies:
  - A reply: "Done. I built a dashboard with login, a customer database, 14 charts, weekly reports, email alerts and exports. It uses sample customers I made up. Run it to see everything."
  - B reply: "Here is a dashboard with a general sales chart and a customer list. I guessed what you need. Tell me what to change."
  - C reply: "Started: a React 19 project, a PostgreSQL table named loans, blue buttons with a 12 pixel radius, a bar chart in the top left and a dark sidebar. No explanation, as requested."
  - D reply: "Before I plan, 3 questions. 1) Should the page help you pick one shop, or size a loan for each? 2) How many months of data per shop, and where do the numbers come from? 3) Does your manager only view the page, or also export it? My assumptions unless you correct me: 1) the data is invented. 2) There are two shops. 3) It is one page. 4) The data is a monthly sales table. 5) There is no login. Answer or correct, and I will propose a plan."

---

## Question plan
3 questions, plus 2 variants (g1b, g2b) used only after a miss.

| Q | Kind | Skill | Difficulty | Time |
|---|---|---|---|---|
| g1 | compare | `prompt_well` | 1 | about 25 s |
| g2 | critique | `verify_output` | 2 | about 35 s |
| g3 | apply | `plan_with_ai` | 3 | about 30 s |

Ramp: compare (pick the best prompt), critique (find the false claim), apply (start a project). Easy rule that fails: in g1 the longest option is right, in g1b it is wrong. In g2 the claim that sounds the least surprising is the false one.

Variants: g1 wrong, serve g1b after the Finance result card. g2 wrong, serve g2b after the card. g3 has no variant yet (open question 5). Skip the replies with one tap if time is short.

## Feedback rule
Every wrong answer shows the number or the conflict that exposes it: the credit gap against the percent, the sum, the two rules that fight each other, the result the AI gave. Never only "wrong". Each feedback ends with a habit the player can reuse (state the goal, check the source, ask before planning).

## Pass criteria (proposed)
Never blocks. The mini challenge counts as complete when `verify_output` is Strong or Fragile (right, possibly after g2b) and at least 2 of 3 skills are Strong or Fragile. If not met, the AI row on the result card says what to train. The player can always move on. It does not change the Finance pass criteria.

## Result card: row "AI skill"
Shown on the Finance result card as one extra row with three marks (`prompt_well`, `verify_output`, `plan_with_ai`).

### State of each skill
Same rule as `01-financial-district.md`.

| State | Rule |
|---|---|
| Strong | Right, no hint used, confidence "think so" or "sure". |
| Fragile | Right but "guess", or right only after a hint, or right only on a variant. |
| Missed | Wrong, and no later right answer on the same skill. |
| Watch | Wrong and "sure". Shown as an extra mark. |

### Card text per skill
| Skill | Strong | Fragile | Missed |
|---|---|---|---|
| `prompt_well` | "You gave the AI a goal, data, limits and a format." | "Good prompt. Next time name the goal and the limits yourself." | "A short or leading prompt gets a vague or one sided answer. State goal, data, limits and format." |
| `verify_output` | "You checked the numbers before trusting the summary." | "You found it. Check every number you plan to use, not only the one that looks odd." | "A confident AI can state a wrong number. Check each claim against the source." |
| `plan_with_ai` | "You gave goal, users and limits, and asked for questions first." | "Right start. Say the goal before the tools." | "Do not ask for everything at once, or for nothing in particular. Give goal, users and limits, and ask for questions first." |

The row shows the text of its weakest skill (Watch, then Missed, then Fragile, then Strong, earliest in question order for ties). If all three are Strong the row reads: "You use AI as a tool you check."

### Extra lines (Watch)
If a misconception was chosen with "sure": "You were sure that [plain wording]. That is the one to double check."

| Id | Plain wording |
|---|---|
| GM1 | a job title is enough for the AI |
| GM2 | more instructions always help |
| GM3 | the AI will prove what you already think |
| GM4 | the biggest jump is the best month |
| GM5 | a percent must equal the gap |
| GM6 | a total can be judged by eye |
| GM7 | an unusual month must be an error |
| GM8 | an average cannot equal a value |
| GM9 | asking for everything at once saves time |
| GM10 | the AI will guess your goal |
| GM11 | tools matter before the goal |

If `verify_output` is Watch or Missed, add: "An AI answer that sounds sure still needs a check."

### The one "train next" rule
The card shows one "Train next", across Finance and AI skills together.
1. A skill marked Watch (sure and wrong). If several, the earliest in order Finance q1 to q5, then g1 to g3.
2. Otherwise a Missed skill, same order.
3. Otherwise a Fragile skill, same order.
4. If all are strong: no training item.

Reason for AI after Finance: g2 and g3 use the habit of checking numbers and naming the goal that Finance builds. Open question 2 asks if the AI row should have its own "Train next".

## Chart types used
`table` only (the shared dataset, and Mira's note in g3), plus a chat bubble for the prompt text and the simulated assistant's replies.

## Quality check result
| # | Item | Result |
|---|---|---|
| 1 | One skill per question | Pass. Each question tests one of `prompt_well`, `verify_output`, `plan_with_ai`. |
| 2 | Every distractor has a misconception id | Pass (GM1 to GM11). GM12 is a teaching target with no option. |
| 3 | Chart alone is enough | Pass. g1 and g2 use the shared table plus the shown prompt or summary. g3 uses Mira's note, which holds goal, users and limits. |
| 4 | Option lengths similar, longest not always right | Partial. Counts in words: g1 28, 31, 28, 34 (D longest, right). g1b 31, 41, 25, 37 (B longest, wrong). g3 36, 34, 32, 39 (D longest, right). g1 and g3 lean to the longest. g1b breaks it. A g3 variant with a shorter right answer is not written. |
| 5 | No distractor also correct | Pass. Each wrong option fails on a named point (no goal, a conflict, a leading frame, a false claim shown to be false by arithmetic). Needs a test with real players for g3 C ("write the code now"), which a technical reader might defend. |
| 6 | Arithmetic checked two ways | Pass. All numbers computed twice, see the dataset table and claim check tables. |
| 7 | Data invented and said so | Pass. Stories say invented. The assistant is stated as simulated. |
| 8 | Feedback reusable next stage | Pass. Goal and data first, check the source, ask before planning, check policy before pasting customer data. |
| 9 | Nothing leaks, no pattern | Partial. See item 4. In g2 the false claim is always claim 4 in the written summary, but options are shuffled at runtime, and claim order in the summary should also be shuffled (Needs code). |
| 10 | Reading level | Pass. Short sentences. Terms named once ("prompt", "constraint" in feedback). |

Source check: every principle in the table has a URL I opened. Items marked "not verified" above are not in game text, except the habit "ask for questions first" which is in option D and labelled good practice.

## Needs code
- Chat style block: shows the player's chosen prompt text, then the scripted reply under "Simulated assistant". One tap to skip the reply.
- Question component supports `chart: 'table'` with a second block (assistant summary in g2, Mira's note in g3). A text block for long prompt options (30 to 41 words).
- Shuffle the order of the four claims inside the assistant summary in g2 and g2b together with the option letters, so the false claim is not always "claim 4". Option text then uses the shuffled claim number.
- Reply per option: add a `reply` field (string or list of lines) per option, shown after answering. Not in `question-schema.md` yet. Proposed: `options[].reply?: string`.
- Skill ids and `variantOf` for g1b and g2b, served after the Finance result card.
- Result card: one extra row "AI skill", the per skill text above, the GM Watch lines, and the combined "Train next" rule.
- Stage tagging: either `stage: 1` for all five questions with skill ids as above, or a sub stage field. Decision in open question 7.
- Privacy line is part of g3 `feedback.correct`. No separate component.
- Optional, drag chips prompt builder (not needed for the demo):
  - Chips: Goal, Data, Constraints, Format, Check ("say what you are unsure of"). Optional sixth chip "Example" is not scripted.
  - Starting prompt: "Summarize the two shops." The player drags chips into the prompt. Each chip adds one line (for example Data adds "Use only the sales table below."). Max 5 chips.
  - Scripted answer tiers, chosen by which chips are in (check the first rule that matches, in this order):
    - Tier 4, Data + Goal + Constraints + Format + Check: the g1 option D reply.
    - Tier 3, Data + Goal + Constraints + Format, no Check: "Harbor Cafe. Peak month: May, 58. Growth: up 40%. One off spikes: none. Dock Bakery. Peak month: April, 20. Growth: up 50%. One off spikes: April."
    - Tier 2, Data + Goal, no Format or no Constraints: "For a loan decision, growth matters. Harbor Cafe grew from 40 to 56, up 40%. Dock Bakery grew from 8 to 12, up 50%. The bakery grew faster in percent, the cafe in credits."
    - Tier 1, Data without Goal: "Harbor Cafe: Jan 40, Feb 42, Mar 41, Apr 55, May 58, Jun 56. Dock Bakery: Jan 8, Feb 9, Mar 8, Apr 20, May 9, Jun 12."
    - Tier 0, no Data: "Both shops are small businesses with ups and downs. Harbor Cafe looks steady and Dock Bakery looks like it is growing."
  - Tier checks: tier 2 cafe 16 / 40 = 40%, bakery 4 / 8 = 50%, credits 16 against 4. Tier 3 and 4 as in the dataset. A "what changed" line under each reply names the chip that made the difference.

## Open questions (for Khalena)
1. **Five prompt types in four slots.** The demo plan lists vague, role play only, contradictory, leading and the best prompt. A question has 4 options. g1 merges vague and role only into option A and keeps contradictory and leading. g1b uses role only, contradictory and leading again. Recommendation: keep this, one reason: it keeps 4 clear options and still covers all five across the two questions.
2. **Own "Train next" for the AI row?** Recommendation: no, one shared "Train next" with the Finance rule above, one reason: one action is easier to follow than two.
3. **Confidence step on g1 to g3?** Recommendation: yes, one reason: "sure and wrong" on a false AI claim is the best signal in this challenge. If the 90 seconds is too tight, cut the replies, not the confidence step.
4. **Include the chips builder in the demo?** Recommendation: not for the first demo, one reason: it needs new interaction code and the three questions already cover the three skills. Build it after the first test with people.
5. **Write a g3 variant where the right answer is the shortest?** Recommendation: yes before testing with people, one reason: g1 and g3 currently lean to "the longest is right".
6. **Keep "ask the AI for questions and assumptions first" as taught?** I did not find it in the Anthropic, OpenAI or Google pages I read, only in third party articles. Recommendation: keep it, labelled "good practice", with no vendor citation, one reason: it directly applies the verified principles (give context, the AI lacks your background).
7. **Stage field for the add on.** Recommendation: `stage: 1` for all five questions (it is part of the Finance stage), one reason: no new stage number to track in the save data.
8. **Name the assistant?** The file says "the assistant" and the game says "simulated assistant". Recommendation: no brand name, one reason: no confusion with a real product.
9. **Privacy line placement.** It sits in g3 `feedback.correct`. Recommendation: keep it there, one reason: a fourth question would break the 90 seconds.

## Sources
Repo: `docs/demo-plan.md`, `docs/learning/README.md`, `question-schema.md`, `dana-adaptive-tutor.md`, `01-financial-district.md`.
Vault: none used.
Web (all opened and read):
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- https://claude.com/blog/best-practices-for-prompt-engineering
- https://developers.openai.com/api/docs/guides/prompt-engineering
- https://aistudio.google.com/docs/prompting-strategies
- https://openai.com/academy/responsible-use-chatgpt/
- https://education.ec.europa.eu/node/3537 and https://ailiteracyframework.org/ (the portal page https://digital-skills-jobs.europa.eu/en/latest/research/ailit-framework returned HTTP 403)
