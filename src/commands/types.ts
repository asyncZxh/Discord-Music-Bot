import type {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  SlashCommandOptionsOnlyBuilder,
} from 'discord.js';

import type { MusicManager } from '../music/player-manager.js';

export interface BotCommand {
  data: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder;

  execute(
    interaction: ChatInputCommandInteraction,
    musicManager: MusicManager,
  ): Promise<void>;
}
