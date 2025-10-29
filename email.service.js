const eventBus = require("./events.bus");

class EmailService {
  constructor() {
    eventBus.on("user.created", this.sendWelcomeEmail);
  }

  async sendWelcomeEmail(user) {
    console.log(`📩 Sending welcome email to ${user.email}...`);
    await new Promise((res) => setTimeout(res, 1000));
    console.log(`✅ Email sent to ${user.name}`);
  }
}

module.exports = new EmailService();
