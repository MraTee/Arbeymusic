module.exports = {
    name: 'queue',
    description: 'Shows the current music queue',
    execute(message, args) {
        const queue = message.client.queue;
        const serverQueue = queue.get(message.guild.id);

        if (!serverQueue || serverQueue.songs.length === 0) {
            return message.reply('The queue is empty!');
        }

        const queueString = serverQueue.songs.map((song, index) => {
            return `${index + 1}. **${song.title}**`;
        }).join('\n');

        // Discord has a 2000 character limit. For a simple bot, we'll just slice if too long or show top 10.
        const top10 = serverQueue.songs.slice(0, 10).map((song, index) => {
            return `${index + 1}. **${song.title}**`;
        }).join('\n');

        let response = `**Song Queue:**\n${top10}`;
        if (serverQueue.songs.length > 10) {
            response += `\n...and ${serverQueue.songs.length - 10} more.`;
        }

        message.channel.send(response);
    }
};
