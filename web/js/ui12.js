// Minifolk Meadows — interface, part 12: saying what two things are.
// The festival button at the left (it used to read just "Harvest", and a tap on it did nothing), and the Blue Ribbon
// goal that takes the place of the levels once a Fair is won. Each gets a window that explains it, shown once by
// itself the first time it matters and again whenever it is asked for, and a few lines in the Goals panel.
// What has been shown is kept with the settings (SET.tips), not in a homestead's save.
'use strict';

const tipSeen12 = k => !!(SET.tips && SET.tips[k]);
function tipMark12(k) { (SET.tips = SET.tips || {})[k] = 1; saveSettings(); }
// nothing else is up, so a window may open without landing on top of something
const quiet12 = () => UI.inGame && !UI.show && !UI.paused && !modalOpen() && !UI.mode;

// ---------------------------------------------------------------- festival days
function openFestival12() {
  const f = festNow();
  if (!f) { toast(`No festival today. The next one is in ${festDaysTo() || 1} ${festDaysTo() <= 1 ? 'day' : 'days'}.`); return; }
  tipMark12('fest');
  const board = typeof hasBoard === 'function' && hasBoard(), fo = (S.orders || []).some(o => o.fest);
  modal(`<div class="burst" style="font-size:3rem;line-height:1.1">${f.emoji}</div><h2>${f.name}</h2>
    <p class="p">Today is a <b>festival day</b>. ${f.sub}.</p>
    <div style="text-align:left" class="p">
    <p>${iconImg('minifolk', 'sm')} There is nothing you have to do: the bonus is already at work, the ${wtx('place')} is dressed up for the day, and your Minifolk are in good spirits.</p>
    <p>${iconImg('orders', 'sm')} ${fo ? 'A <b>festival order</b> is pinned to the Orders Board. It pays nearly double and comes down at dawn.' : board ? 'A festival also pins a special order to the Orders Board that pays nearly double. Today\'s has already been filled or taken down.' : 'With an <b>Orders Board</b> (Build → Homestead), each festival also brings a special order that pays nearly double.'}</p>
    <p>📅 A festival comes <b>every fourth day</b>, from one dawn to the next, taking turns:</p>
    ${FESTS.map(x => `<p style="margin:.15rem 0 .15rem 1.2rem">${x.emoji} <b>${x.name}</b>: ${x.sub.charAt(0).toLowerCase() + x.sub.slice(1)}.</p>`).join('')}
    ${f.id === 'fair' ? `<p class="s">A Harvest Fair is a small festival day. It is not the <b>${wtx('fair')}</b>, the big goal you are working towards at the top of the screen.</p>` : ''}
    </div>
    <div class="btns">${f.id === 'fair' ? '<button class="btn" data-a="market">Open the Market</button>' : ''}${fo ? '<button class="btn" data-a="orders">See the order</button>' : ''}<button class="btn green" data-a="ok">OK</button></div>`,
    a => {
      closeModal();
      if (a === 'market') openPanel('market');
      else if (a === 'orders') { const b = S.buildings.find(x => x.type === 'noticeboard'); if (b) openPanel('orders', b.id); }
    });
}
// the first festival a player meets explains itself, once the banner has had its moment
const _xe12 = onExtraEvent;
onExtraEvent = function (e) {
  const r = _xe12(e);
  if (e.t === 'festival' && !tipSeen12('fest')) setTimeout(() => { if (!tipSeen12('fest') && quiet12() && festNow()) openFestival12(); }, 3200);
  return r;
};

// ---------------------------------------------------------------- Blue Ribbons
function ribbonTip12() {
  if (!S.won) return;
  if (!S.ribbon) checkRibbon();
  tipMark12('ribbon');
  const rp = ribbonProgress(), nx = WORLDS[WORLD_ORDER[WORLD_ORDER.indexOf(WORLD) + 1]];
  modal(`<div class="burst">${iconImg('ribbon', 'xl')}</div><h2>Blue Ribbons</h2>
    <p class="p">You have won ${wtx('fairThe')}, so there are no more levels to climb here. From now on the goal at the top of the screen is a <b>Blue Ribbon</b>.</p>
    <div style="text-align:left" class="p">
    <p>${iconImg('scroll', 'sm')} Each ribbon asks for three or four kinds of goods${rp ? ': this one wants ' + rp.parts.map(p => `<b>${fmt(p.need)} ${ITEM[p.id].name}</b>`).join(', ') : ''}. Make them and let your Minifolk carry them into storage. Only goods banked after the ribbon was set count.</p>
    <p>${iconImg('coin', 'sm')} Finish them all and the ribbon is yours, with a <b>prize</b>: coins worth one and a half times the goods, and with every third ribbon a decoration to place.</p>
    <p>${iconImg('ribbon', 'sm')} Then the next ribbon is set, a little bigger than the last. They go on for as long as you like. <b>Won</b>, beside the goal, counts the ribbons you have finished, so it starts at 0.</p>
    <p>${iconImg(nx ? nx.icon : WORLDS[WORLD].icon, 'sm')} Ribbons are there for as long as you enjoy this homestead. When you would like a fresh start${nx ? ` in <b>${nx.name}</b>` : ''}, tap ⚙ (top right) and choose <b>Move on</b>.</p>
    </div>
    <div class="btns"><button class="btn" data-a="goal">Show me the goal</button><button class="btn green" data-a="ok">OK</button></div>`,
    a => { closeModal(); if (a === 'goal') openPanel('goals'); });
}
// A homestead that won its Fair before this was written gets the same word, once things have been quiet for a while
// (so it never lands on top of the Fair's own celebration).
let _calm12 = 0;
const _uh12 = updateHud;
updateHud = function () {
  _uh12();
  if (tipSeen12('ribbon') || !S.won || !S.ribbon || !quiet12() || UI.panel) { _calm12 = performance.now(); return; }
  if (performance.now() - _calm12 > 12000) ribbonTip12();
};

// the Goals panel: after the Fair it leads with the ribbon in hand, and says what a ribbon is
const _gb12 = PANELS.goals.body, _gs12 = PANELS.goals.sig, _gh12 = PANELS.goals.head;
PANELS.goals.body = () => {
  const h = _gb12(), rp = S.won && S.ribbon ? ribbonProgress() : null;
  if (!rp) return h;
  return `<p class="s">You have won ${wtx('fairThe')}. A <b>Blue Ribbon</b> is the goal from here on: bank the goods below (only those banked since this ribbon was set count) for a prize of coins, and every third ribbon a decoration. Then the next ribbon is set, a little bigger. <b>Tap any item</b> to see its recipe.</p>
    <div class="card sel"><div class="row">${iconImg('ribbon', 'lg')}<div class="grow"><div class="t">Now: Blue Ribbon #${S.ribbon.n}</div><div class="s">Won so far: ${S.ribbons}</div></div><button class="btn sm" data-a="rtip">What is this?</button></div><div style="margin-top:.3rem">${goalRows(rp)}</div></div>`
    + h.replace('<p class="p">Every goal is complete!</p>', '<p class="s">Every level here is complete.</p>');
};
PANELS.goals.sig = p => _gs12(p) + (S.won && S.ribbon ? '|' + S.ribbons + ':' + ribbonProgress().parts.map(q => q.have).join(',') : '');
PANELS.goals.head = p => S.won && S.ribbon ? `${iconImg('ribbon', 'lg')}<h2>Homestead Goals<small>Bank goods to win Blue Ribbons</small></h2>` : _gh12(p);
const _ga12 = PANELS.goals.act;
PANELS.goals.act = (a, v, P, el) => { if (a === 'rtip') { ribbonTip12(); return 'stop'; } return _ga12 ? _ga12(a, v, P, el) : undefined; };
;(window.__stage = window.__stage || []).push('ui12.js loaded');
