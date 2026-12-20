import assert from 'node:assert/strict';
import { test } from 'node:test';

import { MENU_ITEMS } from '../data/menu';
import { addToItems, preOrderItemCount } from './preorder';

const plov = MENU_ITEMS.find((m) => m.id === 'plov')!;
const salad = MENU_ITEMS.find((m) => m.id === 'achichuk')!;

test('addToItems adds a new dish', () => {
  const items = addToItems([], plov, 1);
  assert.deepEqual(items, [{ menuItem: plov, quantity: 1 }]);
});

test('addToItems merges the same dish', () => {
  const items = addToItems(addToItems([], plov, 1), plov, 2);
  assert.equal(items.length, 1);
  assert.equal(items[0].quantity, 3);
});

test('addToItems does not change the original list', () => {
  const original = [{ menuItem: plov, quantity: 1 }];
  addToItems(original, plov, 5);
  addToItems(original, salad, 1);
  assert.deepEqual(original, [{ menuItem: plov, quantity: 1 }]);
});

test('preOrderItemCount sums quantities', () => {
  assert.equal(preOrderItemCount([]), 0);
  assert.equal(preOrderItemCount([{ menuItem: plov, quantity: 1 }, { menuItem: salad, quantity: 2 }]), 3);
});
