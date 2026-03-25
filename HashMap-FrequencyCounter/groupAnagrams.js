function groupAnagrams(arr) {
  let groupAnagrams = {};

  for (el of arr) {
    let sortted = el.split("").sort().join("");
    if (groupAnagrams[sortted] === undefined) {
      groupAnagrams[sortted] = [el];
      //   if (el.split("").sort().join("") === sortted) {
      //     // console.log(groupAnagrams.sortted);
      //     groupAnagrams[sortted].push(el);
      //   }
    } else {
      //   if (el.split("").sort().join("") === sortted) {
      //     // console.log(groupAnagrams.sortted);
      //     groupAnagrams[sortted].push(el);
      groupAnagrams[sortted].push(el);
    }
  }
  return groupAnagrams;
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
