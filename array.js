function largestnum(arr) {
  if (arr.length === 0) {
    throw new Error("Array is empty");
  } else {
    return Math.max(...arr);
  }
}

function sumArray(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

function filterEvenNumbers(arr) {
  let temp = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      temp.push(arr[i]);
    }
  }
  return temp;
}


module.exports = { largestnum, sumArray, filterEvenNumbers };
