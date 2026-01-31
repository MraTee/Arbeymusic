module.exports = {
    name: 'resume',
    description: 'Resumes the paused song',
    execute(message, args) {
        const queue = message.client.queue;
        const serverQueue = queue.get(message.guild.id);

        if (!serverQueue || serverQueue.playing) return message.reply('The music is already playing!');

        serverQueue.player.unpause();
        serverQueue.playing = true;
        message.reply('Resumed the music!');
    }
};
