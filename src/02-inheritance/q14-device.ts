class Device {
  turnOn(): void {
    console.log("Device is turned on");
  }
}

class Laptop extends Device {}

class Mobile extends Device {}

let laptop = new Laptop();
laptop.turnOn();

let mobile = new Mobile();
mobile.turnOn();
