abstract class Animal {
  abstract makeSound(): void;
}

class Dog extends Animal {
  makeSound(): void {
    console.log("Dog: Woof Woof");
  }
}

class Cat extends Animal {
  makeSound(): void {
    console.log("Cat: Meow Meow");
  }
}

let dog = new Dog();
let cat = new Cat();

dog.makeSound();
cat.makeSound();
