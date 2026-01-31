module.exports = {
    name: 'stop',
    description: 'Stops the music and clears the queue',
    execute(message, args) {
        const queue = message.client.queue;
        const serverQueue = queue.get(message.guild.id);

        if (!message.member.voice.channel) return message.reply('You need to be in a voice channel to stop music!');
        if (!serverQueue) return message.reply('There is no song that I could stop!');

        serverQueue.songs = [];
        serverQueue.player.stop(); // This triggers Idle, which sees empty songs array and stops
        // Optionally destroy connection here if you want bot to leave immediately
        // serverQueue.connection.destroy();
        // queue.delete(message.guild.id);

        message.reply('Stopped the music and cleared the queue!');
    }
};
