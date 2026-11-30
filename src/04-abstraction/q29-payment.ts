abstract class Payment {
  abstract processPayment(amount: number): void;
}

class CashPayment extends Payment {
  processPayment(amount: number): void {
    console.log("Paid Rs. " + amount + " in cash");
  }
}

class CardPayment extends Payment {
  processPayment(amount: number): void {
    console.log("Paid Rs. " + amount + " by card");
  }
}

let cash = new CashPayment();
cash.processPayment(1500);

let card = new CardPayment();
card.processPayment(3200);
