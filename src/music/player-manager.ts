import { Shoukaku, type Player } from 'shoukaku';
import { MusicQueue } from './queue.js';

export class MusicManager {
  private queues = new Map<string, MusicQueue>();

  constructor(private readonly shoukaku: Shoukaku) {}

  async join(
    guildId: string,
    channelId: string,
    shardId: number,
  ): Promise<Player> {
    const existingPlayer = this.shoukaku.players.get(guildId);

    if (existingPlayer) {
      return existingPlayer;
    }

    const player = await this.shoukaku.joinVoiceChannel({
      guildId,
      channelId,
      shardId,
      deaf: true,
    });

    return player;
  }

  getPlayer(guildId: string): Player | undefined {
    return this.shoukaku.players.get(guildId);
  }

  getQueue(guildId: string): MusicQueue {
    let queue = this.queues.get(guildId);

    if (!queue) {
      queue = new MusicQueue();
      this.queues.set(guildId, queue);
    }

    return queue;
  }

  clearQueue(guildId: string): void {
    this.queues.get(guildId)?.clear();
  }

  async leave(guildId: string): Promise<void> {
    await this.shoukaku.leaveVoiceChannel(guildId);
    this.queues.delete(guildId);
  }
}
