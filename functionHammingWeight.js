function hammingWeight(number) {
  let count = 0;

while (number > 0) {
let nums = number % 2;
count += nums;
number = (number - nums) / 2;
  }

  return count;
}

console.log(hammingWeight(1001));


console.log(" ");

