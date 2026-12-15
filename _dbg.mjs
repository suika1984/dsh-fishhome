import { model } from './test/ui-harness.js';
console.log('work?', !!model.BEHAVIOR_BY_ID['work'], 'work_bedroom?', !!model.BEHAVIOR_BY_ID['work_bedroom']);
console.log('sample', model.BEHAVIORS.slice(0, 3).map((b) => `${b.id}:${b.kind}`).join(', '));
model.setActivity({ running: 2 });
console.log('mul work:', model.activityWeightMul('work'));
