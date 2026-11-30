class Employee {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  calculateSalary(): number {
    return 0;
  }
}

class FullTimeEmployee extends Employee {
  monthlySalary: number;

  constructor(name: string, monthlySalary: number) {
    super(name);
    this.monthlySalary = monthlySalary;
  }

  calculateSalary(): number {
    return this.monthlySalary;
  }
}

class PartTimeEmployee extends Employee {
  hoursWorked: number;
  ratePerHour: number;

  constructor(name: string, hoursWorked: number, ratePerHour: number) {
    super(name);
    this.hoursWorked = hoursWorked;
    this.ratePerHour = ratePerHour;
  }

  calculateSalary(): number {
    return this.hoursWorked * this.ratePerHour;
  }
}

let emp1 = new FullTimeEmployee("Anil KC", 50000);
let emp2 = new PartTimeEmployee("Tek KC", 80, 300);

console.log(emp1.name + " salary: " + emp1.calculateSalary());
console.log(emp2.name + " salary: " + emp2.calculateSalary());
