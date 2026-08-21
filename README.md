# merge-sorted-collections

Implements:

```
merge(int[] collection_1, int[] collection_2, int[] collection_3): int[]
```

`collection_1` and `collection_2` are already sorted **ascending** (min → max).
`collection_3` is already sorted **descending** (max → min).
The function returns a single array sorted **ascending**.

No built-in sort function is used anywhere in the implementation (see
`src/merge.ts`). The descending array is reversed in O(n) (reversing is not
sorting), and then all three ascending arrays are combined with a classic
3-way merge (the same idea as the merge step of merge sort), giving overall
O(n1 + n2 + n3) time.

## Setup

Requires Node.js (18+) and npm.

```bash
npm install
```

## Run the unit tests

```bash
npm test
```

## Build (compile TypeScript -> JavaScript)

```bash
npm run build
```

## Project structure

```
src/
  merge.ts        # implementation
  merge.test.ts    # jest unit tests
tsconfig.json
jest.config.js
package.json
```
