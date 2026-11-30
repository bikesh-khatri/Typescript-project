class Shape {
  display(): void {
    console.log("This is a shape");
  }
}

class Circle extends Shape {}

class Square extends Shape {}

let circle = new Circle();
circle.display();

let square = new Square();
square.display();
