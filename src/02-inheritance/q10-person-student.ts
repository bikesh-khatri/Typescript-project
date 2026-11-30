class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  studentId: number;

  constructor(name: string, age: number, studentId: number) {
    super(name, age);
    this.studentId = studentId;
  }

  display(): void {
    console.log("Name: " + this.name + ", Age: " + this.age + ", Student ID: " + this.studentId);
  }
}

let student = new Student("Anil KC", 21, 101);
student.display();
