class PasswordManager {
  private password: string;

  constructor(password: string) {
    this.password = password;
  }

  checkPassword(input: string): void {
    if (input == this.password) {
      console.log("Password is correct");
    } else {
      console.log("Wrong password");
    }
  }
}

let pm = new PasswordManager("anil123");
pm.checkPassword("hello");
pm.checkPassword("anil123");
