'use strict';
// All Tasks screen body: every task as one row of a table, grouped by date or by priority, or the finished ones.
// Pure: (app, inner width, body height) -> { rows, more }. The frame is drawn by ui.js.

const { TASK_VIEWS } = require('./app');
const { sty, len, fit, wrap, entryColor, symbol } = require('./term');
const { shortDay, parseISO } = require('./dates');
const { isDeadlineTask } = require('./entry');
const { scrollTop } = require('./ui-day');

const HEAD_ROWS = 2;        // the line with the views and the column titles: always in view
const MIN_TEXT_W = 30;      // the work days get their own column only if the text keeps at least this much

const dueText = (date, today) => {
  if (!date) return '';
  const { y } = parseISO(date);
  return y === parseISO(today).y ? shortDay(date) : `${shortDay(date)} ${y}`;
};
const workText = (e) => (isDeadlineTask(e) ? e.work.map((d) => shortDay(d, e.date)).join(', ') : '');

// The views, with the current one highlighted, and how many tasks there are on the right if it fits.
function viewsLine(app, list, w) {
  const names = TASK_VIEWS.map((n) => ` ${n} `);
  const used = 2 + names.join('').length + 2;
  const open = `${list.open} open`;
  const count = [list.overdue ? `${open}, ${list.overdue} overdue` : open, open].find((c) => used + 1 + len(c) <= w) || '';
  const tabs = names.map((n, i) => sty(n, i === app.taskView ? '7;1;97' : '90')).join('');
  return sty('◄ ', '1;93') + tabs + sty(' ►', '1;93') + sty(' '.repeat(w - used - len(count)) + count, '37');
}

function bodyTasks(app, w, B) {
  const list = app.taskList();
  const { today } = list;
  const dueW = Math.max(10, ...list.flat.map((e) => len(dueText(e.date, today))));
  const lead = 2 + 3 + 1 + dueW + 2 + 3 + 1;            // "> [ ] Fri 16 Oct  !!! "
  const workW = Math.max(0, ...list.flat.map((e) => len(workText(e))));
  const column = workW > 0 && w - lead - Math.max(workW, 9) - 2 >= MIN_TEXT_W ? Math.max(workW, 9) : 0;   // 9 = "Work days"
  const textW = w - lead - (column ? column + 2 : 0);

  const rows = [];
  for (const { title, list: tasks } of list.sections) {
    if (rows.length) rows.push({ html: ' '.repeat(w) });
    const head = `── ${title} (${tasks.length}) `;
    rows.push({ head: true, html: sty(head + '─'.repeat(Math.max(0, w - len(head))), '1;97') });
    for (const e of tasks) {
      const selected = e.id === app.taskId;
      const rev = selected ? '7;' : '';
      const base = entryColor(e, e.date);
      const late = !e.done && e.date && e.date < today;
      const work = workText(e);
      wrap(e.text, textW).forEach((part, i) => {
        const html = i === 0
          ? sty(`${selected ? '> ' : '  '}${symbol(e, e.date)} `, rev + base)
            + sty(fit(dueText(e.date, today), dueW), rev + (late && !selected ? '1;91' : base))
            + sty(`  ${'!'.repeat(e.priority).padEnd(3)} ${fit(part, textW)}`, rev + base)
            + (column ? sty(`  ${fit(work, column)}`, rev + (selected ? base : '90')) : '')
          : sty(fit(' '.repeat(lead) + part, w), rev + base);
        rows.push({ html, ei: e.id });
      });
      if (work && !column) {
        for (const part of wrap(`work ${work}`, w - lead)) rows.push({ html: sty(fit(' '.repeat(lead) + part, w), '90'), ei: e.id });
      }
    }
  }
  if (!rows.length) {
    const none = app.taskView === TASK_VIEWS.indexOf('Done') ? ['  No finished tasks yet.'] : ['  No open tasks.', '  Type below to add one:  x Buy ice cream'];
    for (const t of none) rows.push({ html: sty(fit(t, w), '90') });
  }

  const room = B - HEAD_ROWS;
  const top = scrollTop(rows, app.taskId === null ? -1 : app.taskId, app.taskTop, room);
  app.taskTop = top;
  const titles = `      ${fit('Date', dueW)}  Pri ${fit('Task', textW)}${column ? `  ${fit('Work days', column)}` : ''}`;
  const out = [viewsLine(app, list, w), sty(fit(titles, w), '36')];
  for (let i = 0; i < room; i++) out.push(rows[top + i] ? rows[top + i].html : ' '.repeat(w));
  return { rows: out, more: { up: top > 0, down: top + room < rows.length } };
}

module.exports = { bodyTasks };
