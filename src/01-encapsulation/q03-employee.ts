class Employee {
  private name: string;
  private salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }

  public setSalary(salary: number): void {
    this.salary = salary;
  }

  public getSalary(): number {
    return this.salary;
  }

  public getName(): string {
    return this.name;
  }
}

let emp = new Employee("Bikesh khatri", 30000);
console.log(emp.getName() + " salary: " + emp.getSalary());

emp.setSalary(35000);
console.log(emp.getName() + " new salary: " + emp.getSalary());
