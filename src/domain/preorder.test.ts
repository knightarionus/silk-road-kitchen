import assert from 'node:assert/strict';
import { test } from 'node:test';

import { MENU_ITEMS } from '../data/menu';
import { addToItems, kitchenStartTime, orderItemSubtotal, preOrderItemCount, preOrderTotal, setItemQuantity } from './preorder';

const plov = MENU_ITEMS.find((m) => m.id === 'plov')!;
const salad = MENU_ITEMS.find((m) => m.id === 'achichuk')!;
const vitamin = MENU_ITEMS.find((m) => m.id === 'vitamin')!;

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

test('orderItemSubtotal = quantity x price', () => {
  assert.equal(orderItemSubtotal({ menuItem: salad, quantity: 2 }), 44000);
});

test('preOrderTotal: 1 plov + 2 achichuk = 109 000, empty = 0', () => {
  assert.equal(preOrderTotal([{ menuItem: plov, quantity: 1 }, { menuItem: salad, quantity: 2 }]), 109000);
  assert.equal(preOrderTotal([]), 0);
});

test('kitchenStartTime = booking time minus the longest preparation time', () => {
  assert.equal(kitchenStartTime('19:00', [{ menuItem: plov, quantity: 1 }, { menuItem: salad, quantity: 2 }]), '18:00');
  assert.equal(kitchenStartTime('19:00', [{ menuItem: salad, quantity: 1 }, { menuItem: vitamin, quantity: 1 }]), '18:50');
  assert.equal(kitchenStartTime('17:00', [{ menuItem: plov, quantity: 3 }]), '16:00');
});

test('kitchenStartTime is undefined without dishes', () => {
  assert.equal(kitchenStartTime('19:00', []), undefined);
});

test('setItemQuantity changes, removes at 0, keeps the original list', () => {
  const original = [{ menuItem: plov, quantity: 1 }, { menuItem: salad, quantity: 2 }];
  assert.equal(setItemQuantity(original, 'achichuk', 3)[1].quantity, 3);
  assert.deepEqual(setItemQuantity(original, 'achichuk', 0).map((i) => i.menuItem.id), ['plov']);
  assert.equal(original[1].quantity, 2);
});
