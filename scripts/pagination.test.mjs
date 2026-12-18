import test from 'node:test';
import assert from 'node:assert/strict';
import { laterPages, pageCount, pageHref, pageItems, pageNumbers } from '../src/content/pagination.mjs';

test('lists split into pages of twelve, and an empty list still has one page', () => {
  assert.equal(pageCount(0), 1);
  assert.equal(pageCount(12), 1);
  assert.equal(pageCount(13), 2);
  const items = Array.from({ length: 25 }, (_, index) => index + 1);
  assert.deepEqual(pageItems(items, 1), items.slice(0, 12));
  assert.deepEqual(pageItems(items, 3), [25]);
});

test('page 1 keeps the list address; later pages add page/<n>/', () => {
  assert.equal(pageHref('/news/', 1), '/news/');
  assert.equal(pageHref('/news/', 2), '/news/page/2/');
  assert.equal(pageHref('/events/upcoming/all/', 3), '/events/upcoming/all/page/3/');
  assert.throws(() => pageHref('/news', 2), /must end with a slash/);
});

test('only pages 2 and up get their own built page', () => {
  assert.deepEqual(laterPages(12), []);
  assert.deepEqual(laterPages(30).map(path => path.params.page), ['2', '3']);
});

test('the pager shows the ends, the current page and its neighbours, with gaps of more than one page', () => {
  assert.deepEqual(pageNumbers(1, 1), [1]);
  assert.deepEqual(pageNumbers(1, 3), [1, 2, 3]);
  assert.deepEqual(pageNumbers(1, 9), [1, 2, null, 9]);
  assert.deepEqual(pageNumbers(4, 5), [1, 2, 3, 4, 5]);
  assert.deepEqual(pageNumbers(5, 9), [1, null, 4, 5, 6, null, 9]);
  assert.deepEqual(pageNumbers(9, 9), [1, null, 8, 9]);
});
