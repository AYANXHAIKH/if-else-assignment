window.onload = function () {
    // Example 1
    let day = prompt("Enter a day of the week:");
    if (day === "Monday") {
        alert("Today is Biryani!");
    } else if (day === "Tuesday") {
        alert("Today is Nihari!");
    } else if (day === "Wednesday") {
        alert("Today is Fried Chicken!");
    } else if (day === "Thursday") {
        alert("Today is Pizza!");
    } else if (day === "Friday") {
        alert("Today is Burgers!");
    } else if (day === "Saturday") {
        alert("Today is Pasta!");
    } else if (day === "Sunday") {
        alert("Today is Steak!");
    } else {
        alert("Please enter a valid day!");
    }

    // Example 2
    day = prompt("Enter a day:");
    if (day === "Saturday" || day === "Sunday") {
        alert("It's the weekend! Time to relax.");
    } else {
        alert("It's a weekday. Work hard!");
    }

    // Example 3
    let age = parseInt(prompt("Enter your age:"));
    day = prompt("Enter the day:");
    if (age < 18 && (day === "Friday" || day === "Saturday")) {
        alert("You get a 15% discount!");
    } else if (age >= 18 && (day === "Monday" || day === "Tuesday" || day === "Wednesday" || day === "Thursday")) {
        alert("You get a 10% discount!");
    } else if (age >= 50 && day === "Sunday") {
        alert("You get a 20% discount!");
    } else {
        alert("No discount available.");
    }
};