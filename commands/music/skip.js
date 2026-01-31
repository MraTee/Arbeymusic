module.exports = {
    name: 'skip',
    description: 'Skips the current song',
    execute(message, args) {
        const queue = message.client.queue;
        const serverQueue = queue.get(message.guild.id);

        if (!message.member.voice.channel) return message.reply('You need to be in a voice channel to skip music!');
        if (!serverQueue) return message.reply('There is no song that I could skip!');

        // Determine if we should clear the queue or just skip one
        // For simple skip, we end the current player, which triggers the 'Idle' event
        // The 'Idle' event listener in play.js will handle shifting the queue and playing the next song
        serverQueue.player.stop();
        message.reply('Skipped the song!');
    }
};
