function findMissingNumber(arr) {
  const set = new Set(arr);
  for (let i = 1; i <= arr.length + 1; i++) {
    if (!set.has(i)) return i;
  }
}
console.log(findMissingNumber([1, 2, 4, 5, 6]));
