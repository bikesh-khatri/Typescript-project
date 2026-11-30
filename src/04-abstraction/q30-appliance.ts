abstract class Appliance {
  abstract operate(): void;

  turnOff(): void {
    console.log("Appliance turned off");
  }
}

class Fan extends Appliance {
  operate(): void {
    console.log("Fan is spinning");
  }
}

class WashingMachine extends Appliance {
  operate(): void {
    console.log("Washing machine is washing clothes");
  }
}

let fan = new Fan();
fan.operate();
fan.turnOff();

let wm = new WashingMachine();
wm.operate();
wm.turnOff();
