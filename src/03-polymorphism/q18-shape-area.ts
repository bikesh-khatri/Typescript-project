class Shape {
  calculateArea(): number {
    return 0;
  }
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

class Rectangle extends Shape {
  length: number;
  width: number;

  constructor(length: number, width: number) {
    super();
    this.length = length;
    this.width = width;
  }

  calculateArea(): number {
    return this.length * this.width;
  }
}

let circle = new Circle(5);
console.log("Circle area: " + circle.calculateArea());

let rect = new Rectangle(4, 6);
console.log("Rectangle area: " + rect.calculateArea());
