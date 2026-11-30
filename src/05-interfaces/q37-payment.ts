interface Payment {
  pay(amount: number): void;
}

class CashPayment implements Payment {
  pay(amount: number): void {
    console.log("Paid Rs. " + amount + " with cash");
  }
}

class CardPayment implements Payment {
  pay(amount: number): void {
    console.log("Paid Rs. " + amount + " with card");
  }
}

let cash = new CashPayment();
let card = new CardPayment();

cash.pay(500);
card.pay(2000);
