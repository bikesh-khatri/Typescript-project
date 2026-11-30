abstract class Account {
  balance: number;

  constructor(balance: number) {
    this.balance = balance;
  }

  abstract calculateInterest(): number;
}

class SavingsAccount extends Account {
  calculateInterest(): number {
    return this.balance * 4 / 100;
  }
}

class FixedDepositAccount extends Account {
  years: number;

  constructor(balance: number, years: number) {
    super(balance);
    this.years = years;
  }

  calculateInterest(): number {
    return this.balance * 8 * this.years / 100;
  }
}

let savings = new SavingsAccount(100000);
console.log("Savings interest: " + savings.calculateInterest());

let fd = new FixedDepositAccount(100000, 2);
console.log("Fixed deposit interest: " + fd.calculateInterest());
