class Mobile {
  private price: number;

  constructor(price: number) {
    this.price = price;
  }

  setPrice(price: number): void {
    this.price = price;
  }

  getPrice(): number {
    return this.price;
  }
}

let mobile = new Mobile(20000);
console.log("Price: " + mobile.getPrice());

mobile.setPrice(18000);
console.log("Updated Price: " + mobile.getPrice());
