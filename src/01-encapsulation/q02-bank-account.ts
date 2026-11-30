class BankAccount {
  private balance: number;

  constructor(balance: number) {
    this.balance = balance;
  }

  deposit(amount: number): void {
    this.balance = this.balance + amount;
    console.log("Deposited: " + amount);
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log("Not enough balance");
    } else {
      this.balance = this.balance - amount;
      console.log("Withdrawn: " + amount);
    }
  }

  displayBalance(): void {
    console.log("Final Balance: " + this.balance);
  }
}

let account = new BankAccount(1000);
account.deposit(500);
account.withdraw(300);
account.withdraw(5000);
account.displayBalance();
