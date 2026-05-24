import { afterNextRender, Component, inject, signal } from '@angular/core';
import { BOARD_COLUMNS, FLIP_DELAY_MS } from '../../constants/game.constants';
import type { FlipComparedResult, GameTile } from '../../models/game';
import { GameService } from '../../services/game.service';
import { Tile } from '../tile/tile';

@Component({
  selector: 'app-game-field',
  imports: [Tile],
  templateUrl: './game-field.html',
  styleUrl: './game-field.css',
})
export class GameField {
  private readonly gameService = inject(GameService);

  protected readonly boardColumns = BOARD_COLUMNS;
  protected readonly tiles = signal<GameTile[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly isWon = signal(false);

  /** Tile ids currently face-up (first pick, or both during mismatch delay). */
  protected readonly revealedTileIds = signal<Set<string>>(new Set());
  protected readonly matchedTileIds = signal<Set<string>>(new Set());

  /** Blocks extra clicks while a pair is resolving. */
  protected readonly isBoardLocked = signal(false);

  private mismatchHideTimeoutId: number | null = null;

  constructor() {
    afterNextRender(() => {
      this.startGame();
    });
  }

  protected isTileRevealed(tileId: string): boolean {
    return this.revealedTileIds().has(tileId) || this.matchedTileIds().has(tileId);
  }

  protected isTileDisabled(tileId: string): boolean {
    if (this.isBoardLocked()) {
      return true;
    }
    if (this.matchedTileIds().has(tileId)) {
      return true;
    }
    return this.revealedTileIds().has(tileId);
  }

  protected symbolFor(tileId: string): string | null {
    if (!this.isTileRevealed(tileId)) {
      return null;
    }
    return this.tiles().find((tile) => tile.id === tileId)?.symbol ?? null;
  }

  protected onTileFlip(tileId: string): void {
    if (this.isBoardLocked() || this.isWon()) {
      return;
    }

    if (this.matchedTileIds().has(tileId) || this.revealedTileIds().has(tileId)) {
      return;
    }

    this.isBoardLocked.set(true);

    try {
      const response = this.gameService.flipTile(tileId);
      if (response.status === 'pending') {
        this.applyPendingFlip(response.tile.id);
        this.isBoardLocked.set(false);
        return;
      }

      this.applyComparedFlip(response);
    } catch {
      this.isBoardLocked.set(false);
    }
  }

  private applyPendingFlip(tileId: string): void {
    this.revealedTileIds.update((open) => new Set([...open, tileId]));
  }

  private applyComparedFlip(response: FlipComparedResult): void {
    const revealedIds = new Set<string>();

    for (const tile of response.tiles) {
      revealedIds.add(tile.id);
    }

    this.revealedTileIds.set(revealedIds);
    this.matchedTileIds.set(new Set(response.matchedTileIds));

    if (response.isMatch) {
      this.revealedTileIds.set(new Set());
      this.isBoardLocked.set(false);
      this.isWon.set(response.isWon);
      return;
    }

    this.clearMismatchTimeout();
    this.mismatchHideTimeoutId = window.setTimeout(() => {
      this.mismatchHideTimeoutId = null;
      this.revealedTileIds.set(new Set());
      this.isBoardLocked.set(false);
    }, FLIP_DELAY_MS);
  }

  private clearMismatchTimeout(): void {
    if (this.mismatchHideTimeoutId !== null) {
      window.clearTimeout(this.mismatchHideTimeoutId);
      this.mismatchHideTimeoutId = null;
    }
  }

  protected resetGame(): void {
    if (this.isLoading()) {
      return;
    }
    this.loadNewBoard(() => this.gameService.resetGame());
  }

  private startGame(): void {
    this.loadNewBoard(() => this.gameService.startGame());
  }

  private loadNewBoard(start: () => Promise<GameTile[]>): void {
    this.clearMismatchTimeout();
    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.isWon.set(false);
    this.revealedTileIds.set(new Set());
    this.matchedTileIds.set(new Set());
    this.isBoardLocked.set(false);

    void start()
      .then((tiles) => {
        this.tiles.set(tiles);
        this.isLoading.set(false);
      })
      .catch(() => {
        this.errorMessage.set('Could not load aircraft images. Check public/images/cards/.');
        this.isLoading.set(false);
      });
  }
}
