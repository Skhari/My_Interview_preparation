function twoSums(arr, target) {
  sum = {};

  for (let i = 0; i < arr.length; i++) {
    let temp = target - arr[i];
    if (temp in sum) {
      return [sum[temp], i];
    }
    sum[arr[i]] = i;
  }
}

// console.log(twoSums([2, 7, 11, 15], 9));
console.log(twoSums([3, 4, 2, 1], 6));
