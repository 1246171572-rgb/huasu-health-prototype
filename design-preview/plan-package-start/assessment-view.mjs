import { assessmentQuestions } from './flow.mjs';

export function assessmentDialogue(answers) {
  const current = assessmentQuestions[answers.length];
  const turns = assessmentQuestions.slice(0, answers.length + 1).map((question, index) => {
    const answer = question.options.find((option) => option.value === answers[index]);
    return `
      <li class="assessment-turn">
        <span class="assessment-speaker">AI健康管家</span>
        <p class="assessment-message"${question === current ? ' id="assessment-current-question" tabindex="-1"' : ''}>${question.text}</p>
      </li>
      ${answer ? `<li class="assessment-turn assessment-reply">
        <span class="assessment-speaker">您</span>
        <p class="assessment-message">${answer.label}</p>
      </li>` : ''}`;
  });
  return `
    <ol class="assessment-turns" aria-label="综合评估对话">${turns.join('')}</ol>
    ${current ? `<div class="assessment-choices" role="group" aria-labelledby="assessment-current-question">
      ${current.options.map(({ value, label }) => `<button class="button" type="button" data-action="assessment-answer" data-answer="${value}">${label}</button>`).join('')}
    </div>` : ''}`;
}
