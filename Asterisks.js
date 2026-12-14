
// 1. Square Pattern
let size1 = 5;

for (let i = 0; i < size1; i++) {
  console.log("* ".repeat(size1));
}


// 2. Right Triangle Pattern
let n2 = 5;

for (let i = 1; i <= n2; i++) {
  console.log("*".repeat(i));
}


// 3. Inverted Right Triangle
let n3 = 5;

for (let i = n3; i >= 1; i--) {
  console.log("*".repeat(i));
}


// 4. Pyramid Pattern
let n4 = 5;

for (let i = 1; i <= n4; i++) {
  console.log(" ".repeat(n4 - i) + "*".repeat(2 * i - 1));
}


// 5. Diamond Pattern
let n5 = 5;

for (let i = 1 - n5; i < n5; i++) {
  let k = n5 - Math.abs(i);
  console.log(" ".repeat(n5 - k) + "*".repeat(2 * k - 1));
}


// 6. Number Pyramid
let n6 = 5;

for (let i = 1; i <= n6; i++) {
  let row = " ".repeat(n6 - i);

  for (let j = 1; j <= i; j++) {
    row += j;
  }

  for (let j = i - 1; j >= 1; j--) {
    row += j;
  }

  console.log(row);
}


// 7. Pascal Triangle
let n7 = 5;

for (let i = 0; i < n7; i++) {
  let row = "";
  let value = 1;

  for (let j = 0; j <= i; j++) {
    row += value + " ";
    value = value * (i - j) / (j + 1);
  }

  console.log(row);
}


// 8. Hollow Square Pattern
let n8 = 5;

for (let i = 0; i < n8; i++) {
  if (i === 0 || i === n8 - 1) {
    console.log("*".repeat(n8));
  } else {
    console.log("*" + " ".repeat(n8 - 2) + "*");
  }
}


// 9. Reverse Pyramid Pattern
let n9 = 5;

for (let i = 1 - n9; i < n9; i++) {
  let k = Math.abs(i) + 1;
  console.log(" ".repeat(n9 - k) + "*".repeat(2 * k - 1));
}


// 10. Butterfly / Special Pattern
let width = 13;

for (let i = 1; i <= 3; i++) {
  let row = "";

  for (let j = 1; j <= width; j++) {
    if ((i + j) % 4 === 0 || (i === 2 && j % 4 === 0)) {
      row += "*";
    } else {
      row += " ";
    }
  }

  console.log(row);
}
