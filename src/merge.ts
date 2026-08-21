// collection1, collection2 are ascending; collection3 is descending.
// no sort function used - just reverse collection3, then 3-way merge.
export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[]
): number[] {
  const ascending3 = reverse(collection3);
  return mergeThreeAscending(collection1, collection2, ascending3);
}

// flips array order, O(n)
function reverse(arr: number[]): number[] {
  const result: number[] = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    result[arr.length - 1 - i] = arr[i];
  }
  return result;
}

// merge step from merge sort, but for 3 arrays
function mergeThreeAscending(a: number[], b: number[], c: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  let k = 0;

  while (i < a.length || j < b.length || k < c.length) {
    const valA = i < a.length ? a[i] : Number.POSITIVE_INFINITY;
    const valB = j < b.length ? b[j] : Number.POSITIVE_INFINITY;
    const valC = k < c.length ? c[k] : Number.POSITIVE_INFINITY;

    if (valA <= valB && valA <= valC) {
      result.push(valA);
      i++;
    } else if (valB <= valA && valB <= valC) {
      result.push(valB);
      j++;
    } else {
      result.push(valC);
      k++;
    }
  }

  return result;
}