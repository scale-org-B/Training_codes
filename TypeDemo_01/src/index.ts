let message : string ='Hello';
console.log(message)

function sum( a:number, b:number): number{
    return a+b;
}
console.log(sum(20,30));

function greet(msg:string): string{
    return msg;
}
console.log(greet("Good Morning"));

interface User {
    id: number;
    name: string;
    email?: string;
    isActive: boolean;
}

let user: User = {id: 1, name: "Monika", email: "monika@example.com", isActive: true,};
let user1: User = {id: 2, name: "Likitha", isActive: false,};
console.log(user);
console.log(user1);

class Employee {
    public id: number;          // Accessible from anywhere
    public name: string;        // Accessible from anywhere
    private salary: number;     // Accessible only within this class
    protected department: string; // Accessible within this class and its subclasses

    constructor(
        id: number,
        name: string,
        salary: number,
        department: string
    ) {
        this.id = id;
        this.name = name;
        this.salary = salary;
        this.department = department;
    }

    public displayDetails(): void {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
        console.log("Department:", this.department);
    }
}

const emp = new Employee(101, "Monika", 50000, "IT");

console.log(emp.id);      // 101
console.log(emp.name);    // Monika
emp.displayDetails();

// Default Constructor Example
class Student {
    id: number;name: string;
    constructor() {
        this.id = 0;
        this.name = "Default Student";
    }
    display(): void {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
    }
}
const student1 = new Student();
console.log("Default Constructor Output:");
student1.display();

let name1: string = "Alice";
let age: number = 25;
let isStudent: boolean = true;
let salary: bigint = 9007199254740992n;
let id: symbol = Symbol("id");
let value: undefined = undefined;

console.log(name1, age, isStudent,salary,value);

//Generic Function
function display<T>(value: T): T {
    return value;
}

console.log(display<number>(100));
console.log(display<string>("Monika"));
console.log(display<boolean>(true));
console.log(display<any>("vguj67" ));

let value1: any = "Hello TypeScript";
console.log(value1.toUpperCase()); // Allowed
value = 100;
console.log(value1.toUpperCase());

let value2: unknown = "Hello TypeScript";
if (typeof value2 === "string") {
    console.log(value2.toUpperCase());
}
value2 = 100;

// console.log(value.toUpperCase());
// Error: Object is of type 'unknown'

class Student2 {
  name: string;
  age: number;


  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  displayDetails() {
    console.log("Name: " + this.name);
    console.log("Age: " + this.age);
  }
}

let student = new Student2("Monika", 20);
student.displayDetails();