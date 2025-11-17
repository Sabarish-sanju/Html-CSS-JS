function countChars(str) {
  const freq = {};
  for (let [index, char] of [...str].entries()) {
    freq[char] = (freq[char] || 0) + 1;
  }
  return freq;
}

console.log(countChars("apple"));
