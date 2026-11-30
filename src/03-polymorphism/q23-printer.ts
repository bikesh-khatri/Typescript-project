class Printer {
  print(): void {
    console.log("Printing document");
  }
}

class ColorPrinter extends Printer {
  print(): void {
    console.log("Printing in color");
  }
}

class BlackAndWhitePrinter extends Printer {
  print(): void {
    console.log("Printing in black and white");
  }
}

let printer1 = new ColorPrinter();
let printer2 = new BlackAndWhitePrinter();

printer1.print();
printer2.print();
