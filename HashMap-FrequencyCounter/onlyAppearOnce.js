function OnlyOnce(a) {
  let repeat = {};

  for (let i = 0; i < a.length; i++) {
    let currentLetter = a[i];
    // console.log(currentLetter);
    if (repeat[currentLetter] === undefined) {
      repeat[currentLetter] = 1;
    } else {
      repeat[currentLetter] += 1;
    }
  }

  for (let i = 0; i < a.length; i++) {
    let currentLetter = a[i];
    if (repeat[currentLetter] === 1) {
      return currentLetter;
    }
  }

  return;
}
let a = "javascript";
console.log(OnlyOnce(a));
