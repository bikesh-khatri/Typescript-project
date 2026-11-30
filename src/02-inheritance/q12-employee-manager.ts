class Employee {
  name: string;
  salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }
}

class Manager extends Employee {
  department: string;

  constructor(name: string, salary: number, department: string) {
    super(name, salary);
    this.department = department;
  }

  display(): void {
    console.log("Name: " + this.name + ", Salary: " + this.salary + ", Department: " + this.department);
  }
}

let manager = new Manager("Tek KC", 80000, "IT");
manager.display();
