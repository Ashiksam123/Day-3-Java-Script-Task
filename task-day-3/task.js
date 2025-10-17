let number = 10;

if (number > 5) {
  console.log("The number is positive.");
}
else{
    console.log("The number is negative")
}

let age = 20; 

if (age >= 18) {
  console.log("The person is an adult.");
} else {
  console.log("The person is not an adult.");
}

let numbers = 7; 

if (numbers % 2 === 0) {
  console.log("The number is even.");
} else {
  console.log("The number is odd.");
}

let score = 85; 

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}

let ages = 17;

if (ages >= 18) {
  console.log("Eligible for a driver's license.");
} else {
  console.log("Not eligible for a driver's license.");
}

let isLoggedIn = true;   
let isAdmin = true;      

if (isLoggedIn) {
  if (isAdmin) {
    console.log("Welcome, Admin!");
  } else {
    console.log("Welcome, User!");
  }
} else {
  console.log("Please log in to continue.");
}

let day = "Wednesday"; 

switch (day) {
  case "Monday":
    console.log("Start of the work week!");
    break;
  case "Tuesday":
    console.log("Keep going strong!");
    break;
  case "Wednesday":
    console.log("Midweek hustle!");
    break;
  case "Thursday":
    console.log("Almost there!");
    break;
  case "Friday":
    console.log("Weekend is near!");
    break;
  case "Saturday":
    console.log("Time to relax!");
    break;
  case "Sunday":
    console.log("Recharge for the week ahead!");
    break;
  default:
    console.log("Invalid day.");
}

let agess = 65; 

let message = agess >= 60 ? "Eligible for senior citizen discount." : "Not eligible for senior citizen discount.";

console.log(message);

let isLogged = true;
let hasSession = true;

if (isLogged && hasSession) {
  console.log("User is logged in and session is active.");
} else {
  console.log("User is not logged in or session has expired.");
}

let username = "";
let email = "user@example.com";

if (username || email) {
  console.log("Username or email is provided.");
} else {
  console.log("Please provide a username or email.");
}

let isLogge = false;

if (!isLogge) {
  console.log("User is not logged in.");
} else {
  console.log("User is logged in.");
}

let year = new Date().getFullYear(); 

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log(year + " is a leap year.");
} else {
  console.log(year + " is not a leap year.");
}

let password = "mySecret123"; 

if (password.length >= 8) {
  console.log("Password is valid.");
} else {
  console.log("Password must be at least 8 characters long.");
}
