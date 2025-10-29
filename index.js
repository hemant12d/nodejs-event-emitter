const userService = require('./user.service');
require("./email.service");
require("./analytics.service");
require("./notification.service");

(async () => {
  console.log("\n🚀 Starting app...\n");
  await userService.createUser("Hemant Soni", "hemant@example.com");
})();