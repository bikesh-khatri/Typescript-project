interface Device {
  brand: string;
  model: string;
  turnOn(): void;
}

class Laptop implements Device {
  brand: string;
  model: string;

  constructor(brand: string, model: string) {
    this.brand = brand;
    this.model = model;
  }

  turnOn(): void {
    console.log("Laptop " + this.brand + " " + this.model + " is turning on");
  }
}

class Mobile implements Device {
  brand: string;
  model: string;

  constructor(brand: string, model: string) {
    this.brand = brand;
    this.model = model;
  }

  turnOn(): void {
    console.log("Mobile " + this.brand + " " + this.model + " is turning on");
  }
}

let laptop = new Laptop("Dell", "Inspiron 15");
laptop.turnOn();

let mobile = new Mobile("Samsung", "Galaxy S24");
mobile.turnOn();
