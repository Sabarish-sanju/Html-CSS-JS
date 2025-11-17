function sumOfDigits(num) {
  let sum = 0;
  let digits = num.toString();
  for (let d of digits) {
    sum += Number(d);
  }
  return sum;
}
console.log(sumOfDigits(1234));
