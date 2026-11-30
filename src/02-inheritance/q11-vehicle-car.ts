class Vehicle {
  brand: string;
  speed: number;

  constructor(brand: string, speed: number) {
    this.brand = brand;
    this.speed = speed;
  }
}

class Car extends Vehicle {
  numberOfDoors: number;

  constructor(brand: string, speed: number, numberOfDoors: number) {
    super(brand, speed);
    this.numberOfDoors = numberOfDoors;
  }

  display(): void {
    console.log("Brand: " + this.brand);
    console.log("Speed: " + this.speed + " km/h");
    console.log("Doors: " + this.numberOfDoors);
  }
}

let car = new Car("Toyota", 120, 4);
car.display();
