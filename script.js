
let employeeName = "Sumathi";
const employeeId = "EMP101";
let department = "Development";
let salary = 50000;
let isPermanent = true;

console.log(`
Employee Details
----------------
Name       : ${employeeName}
ID         : ${employeeId}
Department : ${department}
Salary     : ${salary}
Permanent  : ${isPermanent}
`);


// ======================================
// Task 2: Employee Skills
// ======================================

let skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

console.log("First Skill :", skills[0]);
console.log("Third Skill :", skills[2]);
console.log("Last Skill  :", skills[skills.length - 1]);
console.log("Total Skills:", skills.length);


// ======================================
// Task 3: Company Object
// ======================================

let company = {
    companyName: "Stackly IT",
    location: "Coimbatore",
    employees: 150,
    technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js"]
};

console.log("\nCompany Name      :", company.companyName);
console.log("Location          :", company.location);
console.log("Second Technology :", company.technologies[1]);
console.log("Total Technologies:", company.technologies.length);


// ======================================
// Task 4: Salary Calculator
// ======================================

let basicSalary = 30000;
let bonus = 5000;

let totalSalary = basicSalary + bonus;
let tax = totalSalary * 0.10;
let finalSalary = totalSalary - tax;

console.log("\nSalary Details");
console.log("Basic Salary :", basicSalary);
console.log("Bonus        :", bonus);
console.log("Total Salary :", totalSalary);
console.log("Tax (10%)    :", tax);
console.log("Final Salary :", finalSalary);


// ======================================
// Task 5: Attendance Checker
// ======================================

let attendance = 92;

let examStatus =
    attendance >= 75 ? "Eligible for Exam" : "Not Eligible";

console.log("\nAttendance :", attendance);
console.log("Status     :", examStatus);


// ======================================
// Task 6: Login Verification
// ======================================

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("\nLogin Successful");
} else {
    console.log("\nInvalid Credentials");
}


// ======================================
// Task 7: Product Billing
// ======================================

let productName = "Laptop";
let productPrice = 45000;
let quantity = 2;

let totalBill = productPrice * quantity;

console.log(`
Product  : ${productName}
Price    : ${productPrice}
Quantity : ${quantity}
Total    : ${totalBill}
`);


// ======================================
// Task 8: Increment & Decrement
// ======================================

let visitors = 100;

console.log("\nOriginal Visitors :", visitors);

console.log("Pre Increment  :", ++visitors);
// First increases value to 101 and then prints

console.log("Post Increment :", visitors++);
// Prints 101 and then increases to 102

console.log("Current Value  :", visitors);

console.log("Pre Decrement  :", --visitors);
// First decreases value to 101 and then prints

console.log("Post Decrement :", visitors--);
// Prints 101 and then decreases to 100

console.log("Final Value    :", visitors);


// ======================================
// Task 9: Comparison Checker
// ======================================

console.log("\nComparison Operators");

console.log(10 == "10");      // true
console.log(10 === "10");     // false
console.log(20 != "20");      // false
console.log(20 !== "20");     // true
console.log(5 < 10);          // true
console.log(15 >= 20);        // false
console.log(100 <= 100);      // true


// ======================================
// Task 10: User Interaction
// ======================================

let empName = prompt("Enter Employee Name:");
let empAge = prompt("Enter Employee Age:");

let joinCompany = confirm("Do you want to join our company?");

if (joinCompany) {
    alert(`Welcome ${empName}`);
} else {
    alert("Thank You");
}


// ======================================
// Final Challenge - Mini Employee Portal
// ======================================

let employee = {
    name: "Naveen",
    id: "EMP101",
    department: "Development",
    experience: 3,
    salary: 50000
};

let employeeSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git",
    "Node.js"
];

let attendancePercentage = 92;

let loginUser = "admin";
let loginPass = "12345";

let loginStatus =
    (loginUser === "admin" && loginPass === "12345")
        ? "Success"
        : "Failed";

let attendanceStatus =
    attendancePercentage >= 75
        ? "Eligible"
        : "Not Eligible";

let empBonus =
    employee.experience >= 3 ? 5000 : 2000;

let finalEmpSalary =
    employee.salary + empBonus;

console.log(`
==============================
      EMPLOYEE PORTAL
==============================

Employee Name : ${employee.name}

Employee ID   : ${employee.id}

Department    : ${employee.department}

Experience    : ${employee.experience} Years

Salary        : ₹${employee.salary}

Bonus         : ₹${empBonus}

Final Salary  : ₹${finalEmpSalary}

Skills        : ${employeeSkills.join(", ")}

Attendance    : ${attendancePercentage}%

Exam Status   : ${attendanceStatus}

Login Status  : ${loginStatus}

Company       : ${company.companyName}

Location      : ${company.location}
`);

