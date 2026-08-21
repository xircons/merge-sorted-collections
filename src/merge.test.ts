import { merge } from './merge';

describe('merge', () => {
  it('merges two ascending collections and one descending collection into ascending order', () => {
    const collection1 = [1, 4, 7]; // ascending
    const collection2 = [2, 5, 8]; // ascending
    const collection3 = [9, 6, 3]; // descending

    expect(merge(collection1, collection2, collection3)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);
  });

  it('handles all-empty inputs', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it('handles some empty inputs', () => {
    expect(merge([1, 2, 3], [], [6, 4])).toEqual([1, 2, 3, 4, 6]);
  });

  it('handles duplicate values across collections', () => {
    expect(merge([1, 3], [2, 3], [5, 3])).toEqual([1, 2, 3, 3, 3, 5]);
  });

  it('handles collections of different lengths', () => {
    const result = merge([1, 10], [2, 3, 4, 20], [15, 5]);
    expect(result).toEqual([1, 2, 3, 4, 5, 10, 15, 20]);
  });

  it('handles negative numbers', () => {
    const result = merge([-5, -1, 3], [-4, 0, 2], [10, 1, -2]);
    expect(result).toEqual([-5, -4, -2, -1, 0, 1, 2, 3, 10]);
  });

  it('handles a single-element collection3 (still valid "descending")', () => {
    expect(merge([1, 5], [2, 6], [3])).toEqual([1, 2, 3, 5, 6]);
  });
});
