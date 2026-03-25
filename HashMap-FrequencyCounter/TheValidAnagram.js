function ValidAnagram(a, b) {
  if (a.length !== b.length) {
    return;
  }

  let anagram = {};

  for (let i = 0; i < a.length; i++) {
    let currentWord = a[i];
    anagram[currentWord] = (anagram[currentWord] || 0) + 1;
  }

  for (let i = 0; i < b.length; i++) {
    let currentWord = b[i];
    console.log(anagram);
    if (!anagram[currentWord]) return false;
    anagram[currentWord] -= 1;
  }

  return true;
}

console.log(ValidAnagram("listen", "silent"));
