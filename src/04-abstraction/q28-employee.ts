abstract class Employee {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  abstract calculateSalary(): number;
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
  hours: number;
  rate: number;

  constructor(name: string, hours: number, rate: number) {
    super(name);
    this.hours = hours;
    this.rate = rate;
  }

  calculateSalary(): number {
    return this.hours * this.rate;
  }
}

let e1 = new FullTimeEmployee("Bikesh khatri", 60000);
let e2 = new PartTimeEmployee("Rajan Sah", 50, 400);

console.log(e1.name + " gets " + e1.calculateSalary());
console.log(e2.name + " gets " + e2.calculateSalary());
