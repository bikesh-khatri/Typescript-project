interface Vehicle {
  brand: string;
  speed: number;
  start(): void;
}

class Car implements Vehicle {
  brand: string;
  speed: number;

  constructor(brand: string, speed: number) {
    this.brand = brand;
    this.speed = speed;
  }

  start(): void {
    console.log(this.brand + " car started, top speed " + this.speed + " km/h");
  }
}

let car = new Car("Hyundai", 180);
car.start();
