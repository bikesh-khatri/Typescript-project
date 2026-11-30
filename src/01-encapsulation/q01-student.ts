class Student {
  private name: string;
  private age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public displayDetails(): void {
    console.log("Name: " + this.name);
    console.log("Age: " + this.age);
  }
}

let student1 = new Student("Anil KC", 21);
student1.displayDetails();

let student2 = new Student("Tek KC", 22);
student2.displayDetails();
