const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus, VoiceConnectionStatus } = require('@discordjs/voice');
const ytSearch = require('yt-search');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const fileName = process.platform === 'win32' ? 'yt-dlp.exe' : 'yt-dlp';
const ytDlpPath = path.join(process.cwd(), fileName);

module.exports = {
    name: 'play',
    description: 'Plays a song from YouTube using yt-dlp with direct spawn',
    async execute(message, args) {
        if (!args.length) return message.reply('You need to send a URL or a search term!');

        const voiceChannel = message.member.voice.channel;
        if (!voiceChannel) return message.reply('You need to be in a voice channel to execute this command!');

        const permissions = voiceChannel.permissionsFor(message.client.user);
        if (!permissions.has('Connect') || !permissions.has('Speak')) {
            return message.reply('I need the permissions to join and speak in your voice channel!');
        }

        const queue = message.client.queue;
        const guildId = message.guild.id;

        let song;
        try {
            const videoFinder = async (query) => {
                const videoResult = await ytSearch(query);
                return (videoResult.videos.length > 1) ? videoResult.videos[0] : null;
            }

            const videoResult = await videoFinder(args.join(' '));
            if (videoResult) {
                song = {
                    title: videoResult.title,
                    url: videoResult.url,
                    duration: videoResult.seconds,
                    thumbnail: videoResult.thumbnail
                };
            } else {
                return message.reply('No results found.');
            }

        } catch (err) {
            console.error(err);
            return message.reply('Error searching for song.');
        }

        let serverQueue = queue.get(guildId);

        if (!serverQueue) {
            const queueContruct = {
                textChannel: message.channel,
                voiceChannel: voiceChannel,
                connection: null,
                songs: [],
                volume: 5,
                playing: true,
                player: createAudioPlayer()
            };

            queue.set(guildId, queueContruct);
            queueContruct.songs.push(song);

            try {
                const connection = joinVoiceChannel({
                    channelId: voiceChannel.id,
                    guildId: guildId,
                    adapterCreator: message.guild.voiceAdapterCreator,
                });

                queueContruct.connection = connection;

                queueContruct.player.on(AudioPlayerStatus.Idle, () => {
                    queueContruct.songs.shift();
                    this.playSong(message.guild, queueContruct.songs[0]);
                });

                queueContruct.player.on('error', error => {
                    console.error('Audio Player Error:', error);
                    // Don't shift here instantly to avoid infinite loops on persistent errors, 
                    // but usually shifting is safe if we have an error counter.
                    // For now, let's just log.
                });

                connection.subscribe(queueContruct.player);
                this.playSong(message.guild, queueContruct.songs[0]);
                message.channel.send(`**${song.title}** has been added to queue!`);

            } catch (err) {
                console.log(err);
                queue.delete(guildId);
                return message.channel.send(err);
            }
        } else {
            serverQueue.songs.push(song);
            return message.channel.send(`**${song.title}** has been added to the queue!`);
        }
    },

    async playSong(guild, song) {
        const queue = guild.client.queue;
        const serverQueue = queue.get(guild.id);

        if (!song) {
            return;
        }

        try {
            console.log(`[DEBUG] Streaming: ${song.title}`);

            // Kill previous process if it exists (not implemented here, but good practice)

            const args = [
                song.url,
                '-f', 'bestaudio',
                '--ffmpeg-location', ffmpegPath,
                '--force-ipv4', // Try to force IPv4
                '-o', '-'
            ];

            console.log(`[DEBUG] Spawning: ${ytDlpPath} ${args.join(' ')}`);

            const child = spawn(ytDlpPath, args);

            child.stderr.on('data', (data) => {
                const errStr = data.toString();
                // Filter out progress logs to avoid spam
                if (!errStr.includes('[download]') && !errStr.includes('[youtube]')) {
                    console.error(`[yt-dlp stderr]: ${errStr.trim()}`);
                }
            });

            child.on('error', (error) => {
                console.error(`[yt-dlp spawn error]:`, error);
            });

            child.on('close', (code) => {
                if (code !== 0 && code !== null) {
                    console.log(`[yt-dlp] process exited with code ${code}`);
                }
            });

            const resource = createAudioResource(child.stdout);

            serverQueue.player.play(resource);
            serverQueue.textChannel.send(`Now playing: **${song.title}**`);
        } catch (error) {
            console.error(error);
            serverQueue.textChannel.send(`Could not play: **${song.title}**`);
            serverQueue.songs.shift();
            this.playSong(guild, serverQueue.songs[0]);
        }
    }
};
