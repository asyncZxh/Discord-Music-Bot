import { Client } from 'discord.js';
import { Shoukaku, Connectors } from 'shoukaku';

function getEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing ${name} in .env`);
  }

  return value;
}

const lavalinkHost = getEnv('LAVALINK_HOST');
const lavalinkPort = getEnv('LAVALINK_PORT');
const lavalinkPassword = getEnv('LAVALINK_PASSWORD');

export function createLavalink(client: Client): Shoukaku {
  const nodes = [
    {
      name: 'Local Lavalink',
      url: `${lavalinkHost}:${lavalinkPort}`,
      auth: lavalinkPassword,
    },
  ];

  const shoukaku = new Shoukaku(new Connectors.DiscordJS(client), nodes, {
    resume: true,
    resumeTimeout: 60,
  });

  shoukaku.on('error', (name, error) => {
    console.error(`Lavalink node ${name} error:`, error);
  });

  return shoukaku;
}
