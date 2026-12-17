# Question schema

Every question in the game follows this shape. Stage files write questions in this format first, then they move to `/content` as typed data.

```ts
interface Question {
  id: string;            // e.g. "fin_q3". Stable. Used as the key in answeredQuestions.
  stage: number;         // 0 to 6
  skill: string;         // skill id from the stage file, e.g. "trend_vs_spike"
  kind: 'read' | 'compare' | 'interpret' | 'critique' | 'apply';
  difficulty: 1 | 2 | 3;
  story: string;         // one or two lines of scenario, spoken by the NPC
  prompt: string;        // the question itself
  data: unknown;         // chart data, or a reference to a dataset
  chart: 'bar' | 'line' | 'scatter' | 'map' | 'table' | 'histogram';
  options: {
    id: 'A' | 'B' | 'C' | 'D';
    text: string;
    misconception?: string;  // id of the wrong belief this distractor catches, e.g. "M2"
  }[];
  correct: 'A' | 'B' | 'C' | 'D';
  feedback: {
    correct: string;     // one or two sentences, says why it is right
    byOption: Record<string, string>;  // for each wrong option, what to rethink
  };
  hints: [string, string];   // nudge, then narrow. Used by Dana, see dana-adaptive-tutor.md
  variantOf?: string;        // id of the question this is a variant of (same skill, different data)
}
```

## Rules
1. One skill per question.
2. Every wrong option has a `misconception`. If a distractor cannot be tied to a real wrong belief, rewrite it.
3. Options are similar in length. The longest option is not always right.
4. Data is invented and says so in the story ("a sample from the city archive").
5. The chart alone must be enough to answer. No hidden facts in the story.
6. Each stage runs read, compare, interpret, critique, apply, in that order, with difficulty rising.
7. Correct option position is shuffled at runtime. Write the data in any order.
8. Feedback never says only "wrong". It names the idea and shows the number.

## Quality check before a question ships
- Could a player get it right by luck pattern (always the longest bar)? Add a question where the pattern fails.
- Could a strong player argue a distractor is also right? Fix the wording.
- Does feedback teach something the player can reuse in the next stage?
