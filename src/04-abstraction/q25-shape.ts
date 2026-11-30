abstract class Shape {
  abstract calculateArea(): number;
}

class Circle extends Shape {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  calculateArea(): number {
    return 3.14 * this.radius * this.radius;
  }
}

let circle = new Circle(7);
console.log("Area of circle: " + circle.calculateArea());
