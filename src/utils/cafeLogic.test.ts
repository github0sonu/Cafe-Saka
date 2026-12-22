import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS, REVIEW_HIGHLIGHTS } from '../data/cafeData';
import {
  buildWhatsAppOrderMessage,
  calculateBagTotals,
  filterMenuItems,
  filterReviews,
  formatINR,
  generateBookingCode,
  nextGalleryIndex,
  validateReservationForm,
} from './cafeLogic';

test('formatINR formats Indian Rupee values cleanly', () => {
  assert.equal(formatINR(1250), '₹1,250');
  assert.equal(formatINR(240), '₹240');
});

test('filterMenuItems filters by category, vegOnly, and search query', () => {
  const coffee = filterMenuItems(MENU_ITEMS, {
    category: 'Coffee & Shakes',
    vegOnly: false,
    query: '',
  });
  assert.ok(coffee.length >= 4);
  assert.ok(coffee.every((item) => item.category === 'Coffee & Shakes'));

  const vegBurgersAndPizza = filterMenuItems(MENU_ITEMS, {
    category: 'Pizzas & Burgers',
    vegOnly: true,
    query: '',
  });
  assert.ok(vegBurgersAndPizza.length >= 2);
  assert.ok(vegBurgersAndPizza.every((item) => item.isVeg));

  const popcorn = filterMenuItems(MENU_ITEMS, {
    category: 'All',
    vegOnly: false,
    query: 'popcorn',
  });
  assert.equal(popcorn.length, 1);
  assert.equal(popcorn[0].id, 'popcorn-latte');
});

test('calculateBagTotals computes itemCount, subtotal, 5% GST, total, and prep time', () => {
  const empty = calculateBagTotals([]);
  assert.deepEqual(empty, {
    itemCount: 0,
    subtotal: 0,
    gst: 0,
    total: 0,
    estimatedPrepMinutes: 0,
  });

  const result = calculateBagTotals([
    { item: MENU_ITEMS[0], quantity: 2 }, // 2 x 240 = 480, prep 8
    { item: MENU_ITEMS[1], quantity: 1 }, // 1 x 560 = 560, prep 18
  ]);
  assert.equal(result.itemCount, 3);
  assert.equal(result.subtotal, 1040);
  assert.equal(result.gst, 52);
  assert.equal(result.total, 1092);
  assert.equal(result.estimatedPrepMinutes, 22);
});

test('buildWhatsAppOrderMessage includes line items and totals', () => {
  const msg = buildWhatsAppOrderMessage([{ item: MENU_ITEMS[0], quantity: 1 }]);
  assert.match(msg, /1x Popcorn Latte/);
  assert.match(msg, /₹252/);
});

test('validateReservationForm rejects invalid inputs and accepts valid data', () => {
  const invalid = validateReservationForm(
    {
      kind: 'workshop',
      workshopId: '',
      fullName: 'A',
      phone: '12345',
      date: '2020-01-01',
      timeSlot: '5:30 PM',
      guests: 20,
      seating: 'Window Park View',
      notes: '',
    },
    '2026-12-21'
  );
  assert.ok(invalid.fullName);
  assert.ok(invalid.phone);
  assert.ok(invalid.date);
  assert.ok(invalid.guests);
  assert.ok(invalid.workshopId);

  const valid = validateReservationForm(
    {
      kind: 'table',
      workshopId: '',
      fullName: 'Ananya Sharma',
      phone: '+91 98111 22334',
      date: '2026-12-22',
      timeSlot: '5:30 PM',
      guests: 2,
      seating: 'Window Park View',
      notes: 'Near window please',
    },
    '2026-12-21'
  );
  assert.deepEqual(valid, {});
});

test('generateBookingCode produces deterministic SAKA-XXXX format', () => {
  const code = generateBookingCode('Ananya|2026-12-22|5:30 PM');
  assert.match(code, /^SAKA-\d{4}$/);
  assert.equal(code, generateBookingCode('Ananya|2026-12-22|5:30 PM'));
});

test('filterReviews and nextGalleryIndex work cleanly', () => {
  const all = filterReviews(REVIEW_HIGHLIGHTS, 'All');
  assert.equal(all.length, REVIEW_HIGHLIGHTS.length);
  const workshops = filterReviews(REVIEW_HIGHLIGHTS, 'Workshops');
  assert.ok(workshops.length >= 1);
  assert.ok(workshops.every((r) => r.topic === 'Workshops'));

  assert.equal(nextGalleryIndex(0, 6, -1), 5);
  assert.equal(nextGalleryIndex(5, 6, 1), 0);
});
