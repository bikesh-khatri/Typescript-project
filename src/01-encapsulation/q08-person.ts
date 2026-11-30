class Person {
  private age: number = 0;

  setAge(age: number): void {
    if (age >= 1 && age <= 100) {
      this.age = age;
      console.log("Age set to " + age);
    } else {
      console.log("Invalid age: " + age);
    }
  }

  getAge(): number {
    return this.age;
  }
}

let person = new Person();
person.setAge(150);
person.setAge(25);
console.log("Rajan Sah age: " + person.getAge());
