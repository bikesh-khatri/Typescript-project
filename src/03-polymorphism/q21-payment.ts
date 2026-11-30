class Payment {
  pay(): void {
    console.log("Making payment");
  }
}

class CashPayment extends Payment {
  pay(): void {
    console.log("Paid using cash");
  }
}

class CardPayment extends Payment {
  pay(): void {
    console.log("Paid using card");
  }
}

class OnlinePayment extends Payment {
  pay(): void {
    console.log("Paid using online banking");
  }
}

let p1 = new CashPayment();
let p2 = new CardPayment();
let p3 = new OnlinePayment();

p1.pay();
p2.pay();
p3.pay();
