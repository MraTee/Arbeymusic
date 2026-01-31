module.exports = {
    name: 'ping',
    description: 'Ping!',
    execute(message, args) {
        message.reply(`Pong! Latency is ${Date.now() - message.createdTimestamp}ms. API Latency is ${Math.round(message.client.ws.ping)}ms`);
    }
};
