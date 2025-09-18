function repeatStringNumTimes(str, repeat) {
  let strOut = "";
  console.log(repeat);
  for (let i = 0; i < repeat; i++) {
    strOut += str;
  }
  return strOut;
};

console.log(repeatStringNumTimes("*", 3));
console.log(repeatStringNumTimes("abc", 3));
console.log(repeatStringNumTimes("abc", 4));
console.log(repeatStringNumTimes("abc", 1));
console.log(repeatStringNumTimes("*", 8));
console.log(repeatStringNumTimes("abc", -2));
console.log(repeatStringNumTimes("abc", 0));
