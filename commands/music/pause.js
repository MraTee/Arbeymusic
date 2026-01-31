module.exports = {
    name: 'pause',
    description: 'Pauses the current song',
    execute(message, args) {
        const queue = message.client.queue;
        const serverQueue = queue.get(message.guild.id);

        if (!serverQueue || !serverQueue.playing) return message.reply('There is no music playing!');

        serverQueue.player.pause();
        serverQueue.playing = false;
        message.reply('Paused the music!');
    }
};
