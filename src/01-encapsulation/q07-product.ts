class Product {
  private stock: number;

  constructor(stock: number) {
    this.stock = stock;
  }

  addStock(quantity: number): void {
    this.stock = this.stock + quantity;
    console.log("Added " + quantity + ", stock now: " + this.stock);
  }

  sellProduct(quantity: number): void {
    if (quantity > this.stock) {
      console.log("Cannot sell " + quantity + ", only " + this.stock + " in stock");
    } else {
      this.stock = this.stock - quantity;
      console.log("Sold " + quantity + ", stock now: " + this.stock);
    }
  }
}

let product = new Product(10);
product.addStock(5);
product.sellProduct(8);
product.sellProduct(20);
