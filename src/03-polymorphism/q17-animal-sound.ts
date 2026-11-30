class Animal {
  makeSound(): void {
    console.log("Animal makes a sound");
  }
}

class Dog extends Animal {
  makeSound(): void {
    console.log("Dog says Woof Woof");
  }
}

class Cat extends Animal {
  makeSound(): void {
    console.log("Cat says Meow");
  }
}

let animal = new Animal();
let dog = new Dog();
let cat = new Cat();

animal.makeSound();
dog.makeSound();
cat.makeSound();
