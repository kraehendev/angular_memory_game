import { Injectable } from '@angular/core';
import { loadCardImagesFromPublic } from '../game/card-images';
import { createGameSession, flipTile as flipTileInSession } from '../game/game-logic';
import type { FlipResult, GameSession, GameTile } from '../models/game';

@Injectable({ providedIn: 'root' })
export class GameService {
  private session: GameSession | null = null;
  private availableImages: string[] | null = null;

  async startGame(): Promise<GameTile[]> {
    return this.createNewSession();
  }

  async resetGame(): Promise<GameTile[]> {
    return this.createNewSession();
  }

  private async createNewSession(): Promise<GameTile[]> {
    const images = await this.loadAvailableImages();
    this.session = createGameSession(images);
    return this.session.tiles;
  }

  flipTile(tileId: string): FlipResult {
    if (!this.session) {
      throw new Error('No active game.');
    }
    return flipTileInSession(this.session, tileId);
  }

  private async loadAvailableImages(): Promise<string[]> {
    if (this.availableImages) {
      return this.availableImages;
    }

    this.availableImages = await loadCardImagesFromPublic();
    return this.availableImages;
  }
}
