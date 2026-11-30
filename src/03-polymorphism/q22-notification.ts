class Notification {
  send(): void {
    console.log("Sending notification");
  }
}

class EmailNotification extends Notification {
  send(): void {
    console.log("Sending email to Bikesh khatri");
  }
}

class SMSNotification extends Notification {
  send(): void {
    console.log("Sending SMS to Rajan Sah");
  }
}

let email = new EmailNotification();
email.send();

let sms = new SMSNotification();
sms.send();
