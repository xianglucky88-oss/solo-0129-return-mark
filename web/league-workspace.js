import { refereeSample, closeLeague } from './http.js';
import { exportLeague } from './download.js';
import { element, scoreTable, field } from './elements.js';

function render(result, input, target, amend) {
  const labels = { certified:'已签认', 'awaiting-referee':'待签认', open:'未完赛' };
  element('p', result.sealed ? '联赛已封榜' : '积分榜仅纳入有有效签认的赛程', target);
  scoreTable(target,['名次','队名','已计场次','积分','净分','待审'],result.table.map(row => [row.rank,row.name,row.played,row.points,row.difference,row.pending]));
  for (const [index, fixture] of result.fixtures.entries()) {
    const item = element('details', undefined, target);
    element('summary', `${fixture.id} · ${labels[fixture.phase]}`, item);
    for (const row of fixture.audit) {
      const text = row.kind === 'certify' ? `签认 ${row.referee}` : `第 ${row.turn} 投 · ${row.reason} · 影响投次 ${row.changedTurns.join('、') || '无'}`;
      element('p', row.invalidatedCertificate ? `${text} · 原裁判签认已失效` : text, item);
    }
    if (fixture.phase !== 'awaiting-referee') continue;
    const referee = field(item,'裁判姓名','referee','text','',{ maxLength:24 });
    const sign = element('button','签认赛程', item);
    sign.onclick = () => amend(draft => {
      if (!referee.value.trim()) throw new Error('请输入裁判姓名');
      const card = draft.fixtures[index];
      card.revisions = [...(card.revisions ?? []), { kind:'certify', referee:referee.value.trim() }];
    });
  }
  return result;
}

export function mountLeague(panel) {
  const select = key => panel.querySelector(`[data-${key}]`);
  const editor = select('input');
  const status = select('status');
  const resultView = select('result');
  const load = select('example');
  const submit = select('run');
  const save = select('export');
  let report;
  let busy = false;
  async function evaluate(read) {
    if (busy) return;
    busy = true;
    load.disabled = submit.disabled = save.disabled = true;
    try {
      const input = await read();
      const result = await closeLeague(input);
      const rendered = document.createDocumentFragment();
      const amend = change => evaluate(() => {
        const draft = structuredClone(input);
        change(draft);
        return draft;
      });
      const next = render(result, input, rendered, amend);
      editor.value = JSON.stringify(input,null,2);
      resultView.replaceChildren(rendered);
      report = next;
      status.textContent = '联赛复核完成';
    } catch (error) {
      status.textContent = error.message;
    } finally {
      busy = load.disabled = submit.disabled = false;
      save.disabled = !report;
    }
  }
  load.onclick = () => evaluate(refereeSample);
  submit.onclick = () => evaluate(() => JSON.parse(editor.value));
  save.onclick = () => { if (report) exportLeague(report); };
}
