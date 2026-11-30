interface Shape {
  calculateArea(): number;
}

class Rectangle implements Shape {
  length: number;
  width: number;

  constructor(length: number, width: number) {
    this.length = length;
    this.width = width;
  }

  calculateArea(): number {
    return this.length * this.width;
  }
}

let rect = new Rectangle(8, 3);
console.log("Area: " + rect.calculateArea());
