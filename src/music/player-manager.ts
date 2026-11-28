import { Shoukaku, type Player } from 'shoukaku';

export class MusicManager {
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

  async leave(guildId: string): Promise<void> {
    await this.shoukaku.leaveVoiceChannel(guildId);
  }
}
