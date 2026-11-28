import 'dotenv/config';
import { Client, Collection, GatewayIntentBits, Events } from 'discord.js';
import { pingCommand } from './commands/ping.js';
import { createLavalink } from './music/lavalink.js';
import { MusicManager } from './music/player-manager.js';
import { playCommand } from './commands/play.js';
import type { BotCommand } from './commands/types.js';

const token = process.env.DISCORD_TOKEN;

if (!token) {
  throw new Error('Missing DISCORD_TOKEN in environment variables.');
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates],
});

// Initialize Lavalink before logging in to Discord.
const shoukaku = createLavalink(client);
const musicManager = new MusicManager(shoukaku);
const commands = new Collection<string, BotCommand>();

commands.set(pingCommand.data.name, pingCommand);
commands.set(playCommand.data.name, playCommand);

client.once(Events.ClientReady, readyClient => {
  console.log(`Logged in as ${readyClient.user.tag}`);
  console.log(`Serving ${readyClient.guilds.cache.size} servers.`);
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = commands.get(interaction.commandName);

  if (!command) return;

  try {
    await command.execute(interaction, musicManager);
  } catch (error) {
    console.error(`Error executing /${interaction.commandName}:`, error);

    const reply = {
      content: 'There was an error while executing this command.',
      ephemeral: true,
    };

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(reply);
    } else {
      await interaction.reply(reply);
    }
  }
});

client.login(token);
