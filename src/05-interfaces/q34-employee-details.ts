interface EmployeeDetails {
  id: number;
  name: string;
  salary: number;
}

class Employee implements EmployeeDetails {
  id: number;
  name: string;
  salary: number;

  constructor(id: number, name: string, salary: number) {
    this.id = id;
    this.name = name;
    this.salary = salary;
  }

  display(): void {
    console.log("ID: " + this.id + ", Name: " + this.name + ", Salary: " + this.salary);
  }
}

let emp = new Employee(1, "Tek KC", 45000);
emp.display();
