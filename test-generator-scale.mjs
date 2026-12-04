// node test-generator-scale.mjs — invalid sampling factors must not produce corrupt colors.
import assert from 'node:assert/strict';
import { generate } from './gen.js';
import { generate as generateMini } from './mp/utils/gen.js';

for (const generatePuzzle of [generate, generateMini]) {
  for (const f of [0, -1, 0.5, NaN, Infinity]) {
    assert.throws(
      () => generatePuzzle(new Uint8ClampedArray([18, 52, 86, 255]), 1, 1, { f, wb: false }),
      { name: 'RangeError', message: 'f must be a positive integer' },
      `reject f=${f} before averaging`,
    );
  }
  for (const f of [1, 2, 4]) {
    const rgba = new Uint8ClampedArray(f * f * 4);
    for (let i = 0; i < rgba.length; i += 4) rgba.set([18, 52, 86, 255], i);
    const puzzle = generatePuzzle(rgba, 1, 1, { f, colors: 24, wb: false });
    assert.deepEqual(puzzle.palette, ['#123456']);
    assert.deepEqual([...puzzle.cells], [0]);
  }
}
console.log('ok (sampling factor validation: web + mini-program generator; valid f=1,2,4)');
