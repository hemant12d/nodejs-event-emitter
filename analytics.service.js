const eventBus = require("./events.bus");

class AnalyticsService {
  constructor() {
    eventBus.on("user.created", this.trackSignup);
  }

  async trackSignup(user) {
    console.log(`📈 Tracking signup for ${user.name}`);
    await new Promise((res) => setTimeout(res, 300));
    console.log(`📊 Analytics updated for user ${user.id}`);
  }
}

module.exports = new AnalyticsService();
