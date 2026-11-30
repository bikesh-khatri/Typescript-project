class Account {
  accountHolder: string;

  constructor(accountHolder: string) {
    this.accountHolder = accountHolder;
  }
}

class SavingsAccount extends Account {
  interestRate: number;

  constructor(accountHolder: string, interestRate: number) {
    super(accountHolder);
    this.interestRate = interestRate;
  }
}

class CurrentAccount extends Account {
  overdraftLimit: number;

  constructor(accountHolder: string, overdraftLimit: number) {
    super(accountHolder);
    this.overdraftLimit = overdraftLimit;
  }
}

let savings = new SavingsAccount("Bikesh khatri", 5);
console.log(savings.accountHolder + " - Interest Rate: " + savings.interestRate + "%");

let current = new CurrentAccount("Rajan Sah", 10000);
console.log(current.accountHolder + " - Overdraft Limit: " + current.overdraftLimit);
