class Rectangle {
  private length: number = 0;
  private width: number = 0;

  setDimensions(length: number, width: number): void {
    this.length = length;
    this.width = width;
  }

  calculateArea(): number {
    return this.length * this.width;
  }
}

let rect = new Rectangle();
rect.setDimensions(10, 5);
console.log("Area of rectangle: " + rect.calculateArea());
