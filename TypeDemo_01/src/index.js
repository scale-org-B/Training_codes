"use strict";
let message = 'Hello';
console.log(message);
function sum(a, b) {
    return a + b;
}
console.log(sum(20, 30));
function greet(msg) {
    return msg;
}
console.log(greet("Good Morning"));
let user = { id: 1, name: "Monika", email: "monika@example.com", isActive: true, };
let user1 = { id: 2, name: "Likitha", isActive: false, };
console.log(user);
console.log(user1);
class Employee {
    id; // Accessible from anywhere
    name; // Accessible from anywhere
    salary; // Accessible only within this class
    department; // Accessible within this class and its subclasses
    constructor(id, name, salary, department) {
        this.id = id;
        this.name = name;
        this.salary = salary;
        this.department = department;
    }
    displayDetails() {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
        console.log("Department:", this.department);
    }
}
const emp = new Employee(101, "Monika", 50000, "IT");
console.log(emp.id); // 101
console.log(emp.name); // Monika
emp.displayDetails();
// Default Constructor Example
class Student {
    id;
    name;
    constructor() {
        this.id = 0;
        this.name = "Default Student";
    }
    display() {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
    }
}
const student1 = new Student();
console.log("Default Constructor Output:");
student1.display();
let name1 = "Alice";
let age = 25;
let isStudent = true;
let salary = 9007199254740992n;
let id = Symbol("id");
let value = undefined;
console.log(name1, age, isStudent, salary, value);
//Generic Function
function display(value) {
    return value;
}
console.log(display(100));
console.log(display("Monika"));
console.log(display(true));
console.log(display("vguj67"));
