//1
function checkPrime(num) {
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return "Not Prime";
    }
  }
  return "Prime Number";
}

console.log(checkPrime(29));






//2
function findLargest(arr) {
  let largest = arr[0];

  for (let num of arr) {
    if (num > largest) {
      largest = num;
    }
  }

  return largest;
}

console.log(findLargest([12,45,7,89,23]));


//3
function reverseString(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  return reversed;
}

console.log(reverseString("algorithm"));

//4
function isPalindrome(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  return str === reversed
    ? "Palindrome"
    : "Not Palindrome";
}

console.log(isPalindrome("madam"));

//5
function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}

console.log(factorial(5));

//6
function findDuplicates(arr) {
  let seen = [];
  let duplicates = [];

  for (let num of arr) {
    if (seen.includes(num)) {
      if (!duplicates.includes(num)) {
        duplicates.push(num);
      }
    } else {
      seen.push(num);
    }
  }

  return duplicates;
}

console.log(findDuplicates([1,3,5,3,7,1]));

//7
let a = 10;
let b = 20;

a = a + b;
b = a - b;
a = a - b;

console.log(a,b);

//8
function countVowels(str) {
  let count = 0;

  for (let char of str.toLowerCase()) {
    if ("aeiou".includes(char)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("Programming"));

//9
function secondLargest(arr) {
  let largest = -Infinity;
  let second = -Infinity;

  for (let num of arr) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num > second) {
      second = num;
    }
  }

  return second;
}

console.log(secondLargest([10,50,30,80,70]));

//10
function removeDuplicates(arr) {
  let unique = [];

  for (let num of arr) {
    if (!unique.includes(num)) {
      unique.push(num);
    }
  }

  return unique;
}

console.log(removeDuplicates([1,2,2,3,4,4,5]));