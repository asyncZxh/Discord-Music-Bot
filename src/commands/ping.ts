import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from 'discord.js';

export const pingCommand = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check if the bot is responding'),

  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({
      content: '🏓 Pong! The bot is working!',
      ephemeral: true,
    });
  },
};
