// Even or Odd
// function evenOdd(number) {
//     if (number % 2 == 0) {
//         console.log("Even");
//     } else {
//         console.log("Odd");
//     }
// }
// evenOdd(10);
// evenOdd(7);


// Cube
// function cube(number) {
//     return number * number * number;
// }

// let result = cube(3);
// console.log(result);


// Largest
// function largest(a, b) {
//     if (a > b) {
//         return a;
//     } else {
//         return b;
//     }
// }

// console.log(largest(25, 40));



// Area Of A Triangle
// let calculateArea = function(length, width) {
//     return length * width;
// };

// console.log(calculateArea(10, 5));


// Square Using Arrow
// let square=(number)=>{
//     return number*number;
// };
// console.log(square(6));


// Scope
// let college = "SKNCOE";

// function display() {
//     let student = "Kamlesh";

//     console.log(college);
//     console.log(student);
// }

// display();

// console.log(college);


// Callback
// function addition(a, b) {
//     console.log(a + b);
// }

// function calculate(a, b, callback) {
//     callback(a, b);
// }

// calculate(10, 20, addition);



function one() {
    console.log("One");
}

function two(callback) {
    console.log("Two");
    callback();
    console.log("Three");
}

two(one);