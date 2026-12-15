import { model } from './test/ui-harness.js';
console.log('sleep in byid?', !!model.BEHAVIOR_BY_ID['sleep'], 'ids sample', model.BEHAVIORS.slice(0,2).map((b)=>b.id+':'+b.kind));
const t0 = Date.parse('2026-11-05T10:00:00+08:00');
const home = model.createHome(t0, '大肥鱼');
home.character.behaviorId = 'sleep';
for (let i = 1; i <= 30; i += 1) model.stepHome(home, t0 + i * 1000, 1);
console.log('emote=', JSON.stringify(home.character.emote), 'behavior=', home.character.behaviorId);
