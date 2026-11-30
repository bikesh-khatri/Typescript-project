class Vehicle {
  move(): void {
    console.log("Vehicle is moving");
  }
}

class Car extends Vehicle {
  move(): void {
    console.log("Car is driving on the road");
  }
}

class Bike extends Vehicle {
  move(): void {
    console.log("Bike is riding on the road");
  }
}

class Airplane extends Vehicle {
  move(): void {
    console.log("Airplane is flying in the sky");
  }
}

let vehicles: Vehicle[] = [new Car(), new Bike(), new Airplane()];

for (let i = 0; i < vehicles.length; i++) {
  vehicles[i].move();
}
