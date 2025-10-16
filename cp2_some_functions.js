/*------------------------- String Manipulation Functions: --------------------------*/
function reverseString(str){
  let reverse = "";
  for (let i = str.length -1; i >= 0 ; i--) {
    reverse += str[i];
  }
  console.log(reverse);
  return reverse;
}

function nbrChar(str){
  return str.length;
}

function capitalize(str){
  let backSpace = true;
  let result = "";


  for (let i = 0; i < str.length; i++) {
    if (backSpace === true && str[i] !== " ") {
        result += str[i].toUpperCase();
    }
    else {
      result += str[i].toLowerCase();
    }

    if (str[i] === " ") {
      backSpace = true;
    } 
    else {
      backSpace = false
    };
  }
  console.log(result);
  return result;
}

/*------------------------- Array Functions: --------------------------*/
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function findMin(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

function filterArray(arr, condition) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (condition(arr[i], i, arr)) {
            result.push(arr[i]);
        }
    }
    return result;
}
//const words = ['apple', 'main', 'constant', 'date', 'maximum'];
//const longWords = filterArray(words, word => word.length > 5);
//console.log(longWords);

/*------------------------- Mathematical Functions: --------------------------*/
function factorial(n) {
  if (n < 0) return undefined; 
  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
  }
  return res;
}
//recursive method
function factorialRecursive(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  return n * factorialRecursive(n - 1);
}

function isPrime(n) {
  if (n <= 1) return false;
  if (n === 2) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  const limit = Math.sqrt(n);
  console.log(limit);
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) {
      console.log("divided by " + i);
      return false;
    }
  }
  return true;
}

function fibonacci(n) {
  const seq = [];
  if (n <= 0) return seq;
  seq.push(0);
  if (n === 1) return seq;
  seq.push(1);
  for (let i = 2; i < n; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq;
}