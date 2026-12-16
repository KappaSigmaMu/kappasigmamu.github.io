'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');

const modulePromise = import('../src/canary-component/rig/canaryBlink.js');

async function scheduled(state, random = () => 0.5) {
  const { createBlink } = await modulePromise;
  const blink = createBlink(random);
  assert.equal(blink.update(10, state), 0);
  assert.ok(blink.nextAt > 10);
  return blink;
}

test('a late first frame samples the same smooth sweep as continuous updates', async () => {
  const continuous = await scheduled('idle');
  const late = await scheduled('idle');
  const start = continuous.nextAt;
  assert.equal(continuous.update(start - 0.01, 'idle'), 0);
  assert.equal(continuous.update(start, 'idle'), 0);
  assert.ok(continuous.active);
  const closing = continuous.update(start + 0.016, 'idle');
  assert.ok(closing > 0 && closing < 1);
  const peak = continuous.update(start + 0.032, 'idle');
  assert.ok(peak > 0.99 && peak <= 1);
  assert.equal(late.update(start + 0.032, 'idle'), peak);
  assert.equal(late.nextAt, continuous.nextAt);
  const opening = late.update(start + 0.06, 'idle');
  assert.ok(opening > 0 && opening < peak);
  assert.equal(late.update(start + 0.09, 'idle'), 0);
  assert.equal(late.active, false);
});

test('walking and hopping preserve a pending blink; successive intervals vary', async () => {
  let draw = 0;
  const blink = await scheduled('idle', () => draw);
  const first = blink.nextAt;
  draw = 0.9;
  blink.update(10.1, 'walk');
  blink.update(10.2, 'hop');
  assert.equal(blink.nextAt, first);
  assert.ok(blink.update(first + 0.02, 'hop') > 0);
  assert.ok(blink.nextAt - first > first - 10);
});

test('flight, takeoff and approach progressively suppress and shorten sweeps', async () => {
  let interval = 0;
  let duration = Infinity;
  for (const state of ['idle', 'flap', 'takeoff', 'land']) {
    const blink = await scheduled(state);
    const start = blink.nextAt;
    assert.ok(start - 10 > interval);
    interval = start - 10;
    let ms = 1;
    while (ms < 200 && blink.update(start + ms / 1000, state) > 0) ms++;
    assert.ok(ms > 1 && ms < 200 && ms < duration);
    duration = ms;
  }
});

test('state changes adjust the wait without restarting or truncating an active sweep', async () => {
  const blink = await scheduled('idle');
  const reference = await scheduled('idle');
  const start = blink.nextAt;
  const mid = start + 0.025;
  assert.ok(blink.update(mid, 'idle') > 0);
  assert.equal(blink.update(mid, 'takeoff'), reference.update(mid, 'idle'));
  assert.equal(blink.update(mid + 0.02, 'flap'), reference.update(mid + 0.02, 'idle'));
  const cruise = blink.nextAt;
  blink.update(mid + 0.04, 'bound');
  blink.update(mid + 0.05, 'glide');
  assert.equal(blink.nextAt, cruise);
  assert.equal(blink.update(mid + 0.06, 'land'), 0);
  assert.ok(blink.nextAt > cruise);
  blink.update(mid + 0.2, 'idle');
  assert.ok(blink.nextAt > mid + 0.2 && blink.nextAt < cruise);
});

test('waking after a missed deadline or mid-sweep pause never replays a blink', async () => {
  for (const alreadyStarted of [false, true]) {
    const blink = await scheduled('idle');
    if (alreadyStarted) assert.ok(blink.update(blink.nextAt + 0.02, 'idle') > 0);
    const wake = blink.nextAt + 600;
    assert.equal(blink.update(wake, 'walk'), 0);
    assert.equal(blink.active, false);
    assert.ok(blink.nextAt > wake);
    assert.equal(blink.update(wake + 0.02, 'walk'), 0);
    assert.ok(blink.update(blink.nextAt + 0.02, 'walk') > 0);
  }
});
