interface User {
  username: string;
  email: string;
  displayDetails(): void;
}

class Admin implements User {
  username: string;
  email: string;
  role: string;

  constructor(username: string, email: string, role: string) {
    this.username = username;
    this.email = email;
    this.role = role;
  }

  displayDetails(): void {
    console.log("Username: " + this.username);
    console.log("Email: " + this.email);
    console.log("Role: " + this.role);
  }
}

let admin = new Admin("Bikesh khatri", "bikesh@example.com", "Super Admin");
admin.displayDetails();
