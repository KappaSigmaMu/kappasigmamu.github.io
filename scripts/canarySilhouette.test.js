'use strict';

const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const path = require('node:path');
const { test } = require('node:test');

const width = 2048;
const height = 1400;

// Sample pixel centers on both sides of each projected triangle (no backface culling).
function fillTriangle(mask, a, b, c) {
  const edge = (p, q, x, y) => (q.x - p.x) * (y - p.y) - (q.y - p.y) * (x - p.x);
  const sign = Math.sign(edge(a, b, c.x, c.y));
  if (!sign) return;
  const left = Math.ceil(Math.min(a.x, b.x, c.x));
  const right = Math.floor(Math.max(a.x, b.x, c.x));
  const top = Math.ceil(Math.min(a.y, b.y, c.y));
  const bottom = Math.floor(Math.max(a.y, b.y, c.y));
  for (let y = top; y <= bottom; y++) {
    for (let x = left; x <= right; x++) {
      if (sign * edge(a, b, x, y) >= 0 && sign * edge(b, c, x, y) >= 0 && sign * edge(c, a, x, y) >= 0) {
        mask[y * width + x] = 1;
      }
    }
  }
}

function sideProfile(scene, Vector3) {
  const mask = new Uint8Array(width * height);
  const corners = [new Vector3(), new Vector3(), new Vector3()];
  let beak = -Infinity;
  scene.traverseVisible(mesh => {
    if (!mesh.isMesh) return;
    const { index, attributes, drawRange } = mesh.geometry;
    const end = Math.min(index ? index.count : attributes.position.count, drawRange.start + drawRange.count);
    for (let i = drawRange.start; i < end; i += 3) {
      for (let j = 0; j < 3; j++) {
        const p = corners[j];
        mesh.getVertexPosition(index ? index.getX(i + j) : i + j, p).applyMatrix4(mesh.matrixWorld);
        beak = Math.max(beak, p.z);
        // Same orthographic camera for both assets, in unscaled GLB scene units.
        p.x = width / 2 + p.z * 450 - 0.5;
        p.y = 1150 - p.y * 450 - 0.5;
        assert.ok(p.x >= 0 && p.x < width && p.y >= 0 && p.y < height, 'side profile cropped');
      }
      fillTriangle(mask, corners[0], corners[1], corners[2]);
    }
  });
  return { mask, beak };
}

test('idle frame zero preserves the shipped canary beak and full side silhouette', async () => {
  const { Vector3 } = await import('three');
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const { CanaryAnimator, clipsWithExtras } = await import('../src/canary-component/rig/canaryAnimator.js');
  const { subdivideCanary } = await import('../src/canary-component/rig/subdivideCanary.js');
  const loader = new GLTFLoader();
  async function load(name) {
    const bytes = await readFile(path.join(__dirname, '../public/static', name));
    return loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '');
  }
  const [reference, animated] = await Promise.all([load('canary.glb'), load('canary-rigged.glb')]);
  reference.scene.updateMatrixWorld(true);
  const expected = sideProfile(reference.scene, Vector3);
  const staticGeometry = reference.scene.getObjectByProperty('isMesh', true).geometry;
  const rig = animated.scene;
  const animator = new CanaryAnimator(rig, clipsWithExtras(animated), { initial: 'idle', cruise: false });
  animator.freeze(0);
  rig.updateMatrixWorld(true);
  rig.traverse(mesh => {
    if (mesh.isSkinnedMesh) mesh.geometry = subdivideCanary(mesh, staticGeometry);
  });
  const actual = sideProfile(rig, Vector3);
  const delta = Math.abs(actual.beak - expected.beak);
  assert.ok(delta < 1e-5, `beak tip moved by ${delta} scene units`);
  let difference = 0;
  for (let i = 0; i < expected.mask.length; i++) difference += expected.mask[i] ^ actual.mask[i];
  // Float32 skinning can shift an edge just across a pixel center.
  assert.ok(difference <= 8, `${difference} side silhouette pixels changed`);
});
