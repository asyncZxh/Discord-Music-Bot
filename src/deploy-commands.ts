import 'dotenv/config';
import { REST, Routes } from 'discord.js';
import { pingCommand } from './commands/ping.js';
import { playCommand } from './commands/play.js';

function getEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing ${name} in .env`);
  }

  return value;
}

const token = getEnv('DISCORD_TOKEN');
const clientId = getEnv('CLIENT_ID');

const commands = [pingCommand.data.toJSON(), playCommand.data.toJSON()];

const rest = new REST({ version: '10' }).setToken(token);

async function deployCommands() {
  try {
    console.log('Started refreshing application commands.');

    await rest.put(Routes.applicationCommands(clientId), { body: commands });

    console.log('Successfully registered application commands.');
  } catch (error) {
    console.error('Failed to register commands:', error);
  }
}

deployCommands();
