// services/userService.js
const { setInterval } = require("timers/promises");
const eventBus = require("./events.bus");

class UserService {
  async createUser(name, email) {
    console.log(`🧍 Creating user: ${name}`);

    // Simulate DB save
    await new Promise((res) => {
      setTimeout(() => {
        console.log("user inserted in the database...");
        res();
      }, 1000);
    });

    const user = { id: Date.now(), name, email };

    eventBus.emit("user.created", user);
    console.log("✅ User created and event emitted");

    return user;
  }
}

module.exports = new UserService();
