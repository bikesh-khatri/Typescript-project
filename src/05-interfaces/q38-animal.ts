interface Animal {
  makeSound(): void;
}

class Dog implements Animal {
  makeSound(): void {
    console.log("Dog: Bark Bark");
  }
}

class Cat implements Animal {
  makeSound(): void {
    console.log("Cat: Meow");
  }
}

let dog = new Dog();
let cat = new Cat();

dog.makeSound();
cat.makeSound();
