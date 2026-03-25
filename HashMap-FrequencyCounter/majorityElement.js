function majorityElement(arr) {
  let average = arr.length / 2;
  let majorityElement = {};

  for (el of arr) {
    majorityElement[el] = (majorityElement[el] || 0) + 1;
  }
  for (el of arr) {
    if (majorityElement[el] >= average) return el;
  }
  return false;
}

console.log(majorityElement([2, 2, 1, 1, 1, 2, 1, 1, 2, 1, 1, 1, 2]));
