import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from 'discord.js';

import type { Track } from 'shoukaku';
import type { BotCommand } from './types.js';

export const playCommand: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('Play a song from YouTube.')
    .addStringOption(option =>
      option
        .setName('query')
        .setDescription('The name of the song you want to play.')
        .setRequired(true),
    ),

  async execute(interaction: ChatInputCommandInteraction, musicManager) {
    if (!interaction.guild) {
      await interaction.reply({
        content: 'This command can only be used in a server.',
        ephemeral: true,
      });
      return;
    }

    await interaction.deferReply();

    try {
      const guild = interaction.guild;
      const member = await guild.members.fetch(interaction.user.id);
      const voiceChannel = member.voice.channel;

      if (!voiceChannel) {
        await interaction.editReply('You need to join a voice channel first!');
        return;
      }

      const query = interaction.options.getString('query', true);

      const player = await musicManager.join(
        guild.id,
        voiceChannel.id,
        guild.shardId,
      );

      const result = await player.node.rest.resolve(`ytsearch:${query}`);

      if (!result || !('data' in result) || !Array.isArray(result.data)) {
        await interaction.editReply('No songs were found.');
        return;
      }

      const track = result.data[0] as Track | undefined;

      if (!track) {
        await interaction.editReply('No songs were found.');
        return;
      }

      const queue = musicManager.getQueue(guild.id);

      queue.add(track);

      if (!player.track) {
        const nextTrack = queue.getNext();

        if (nextTrack) {
          await player.playTrack({
            track: {
              encoded: nextTrack.encoded,
            },
          });
        }

        await interaction.editReply(`🎵 Now playing: **${track.info.title}**`);
      } else {
        await interaction.editReply(
          `🎶 Added to queue: **${track.info.title}**`,
        );
      }
    } catch (error) {
      console.error('Error executing /play:', error);

      await interaction.editReply(
        'Something went wrong while trying to play that song.',
      );
    }
  },
};
