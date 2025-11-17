function findLongestWord(sentence) {
  let longest = "";
  sentence.split(" ").forEach((word) => {
    if (word.length > longest.length) {
      longest = word;
    }
  });
  return longest;
}

console.log(findLongestWord("Learning JavaScript is fun"));

