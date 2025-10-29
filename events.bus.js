const { EventEmitter } = require("events");

class EventBus extends EventEmitter {
  emitAsync(event, ...args) {
    const listeners = this.listeners(event);
    return Promise.all(listeners.map((fn) => fn(...args))); // concurrent execution
  }
}

module.exports = new EventBus();
