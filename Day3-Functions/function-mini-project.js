// Student Result Calculator

// Function 1: Calculate total marks
function calculateTotal(m1, m2, m3) {
    return m1 + m2 + m3;
}

// Function 2: Calculate percentage
function calculatePercentage(total) {
    return total / 3;
}

// Function 3: Check result
function checkResult(percentage) {
    if (percentage >= 40) {
        return "PASS";
    } else {
        return "FAIL";
    }
}

// Function 4: Display student result
function displayResult(name, m1, m2, m3) {

    let total = calculateTotal(m1, m2, m3);

    let percentage = calculatePercentage(total);

    let result = checkResult(percentage);

    console.log("----- STUDENT RESULT -----");
    console.log("Name:", name);
    console.log("Total Marks:", total);
    console.log("Percentage:", percentage + "%");
    console.log("Result:", result);
}

// Calling the function
displayResult("Kamlesh", 85, 90, 80);