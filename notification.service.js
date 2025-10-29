const eventBus = require("./events.bus");

class NotificationService {
  constructor() {
    eventBus.on("user.created", this.sendPushNotification);
  }

  async sendPushNotification(user) {
    console.log(`🔔 Sending notification to ${user.email}...`);
    await new Promise((res) => setTimeout(res, 1000));
    console.log(`✅ Notification sent to ${user.name}`);
  }
}

module.exports = new NotificationService();
