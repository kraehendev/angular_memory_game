import { BOARD_PAIR_COUNT } from '../constants/game.constants';
import type { FlipResult, GameSession, GameTile } from '../models/game';

export class GameLogicError extends Error {
  constructor(
    message: string,
    readonly code: string,
  ) {
    super(message);
    this.name = 'GameLogicError';
  }
}

export function createGameSession(availableImages: string[]): GameSession {
  const selectedImages = pickRandomCardImages(availableImages, BOARD_PAIR_COUNT);
  const deck = shuffle([...selectedImages, ...selectedImages]);

  return {
    tiles: deck.map((symbol) => ({
      id: crypto.randomUUID(),
      symbol,
    })),
    matchedTileIds: new Set(),
    openTileIds: [],
  };
}

export function flipTile(session: GameSession, tileId: string): FlipResult {
  const tile = session.tiles.find((entry) => entry.id === tileId);
  if (!tile) {
    throw new GameLogicError('Tile not found.', 'TILE_NOT_FOUND');
  }

  if (session.matchedTileIds.has(tileId)) {
    throw new GameLogicError('Tile is already matched.', 'TILE_ALREADY_MATCHED');
  }

  if (session.openTileIds.includes(tileId)) {
    return {
      status: 'pending',
      tile: { id: tile.id, symbol: tile.symbol },
      openCount: 1,
    };
  }

  if (session.openTileIds.length >= 2) {
    throw new GameLogicError(
      'Only two tiles can be open at a time. Wait for the current pair to resolve.',
      'TWO_TILES_ALREADY_OPEN',
    );
  }

  session.openTileIds.push(tileId);

  if (session.openTileIds.length === 1) {
    return {
      status: 'pending',
      tile: { id: tile.id, symbol: tile.symbol },
      openCount: 1,
    };
  }

  const [firstId, secondId] = session.openTileIds;
  const firstTile = session.tiles.find((entry) => entry.id === firstId);
  const secondTile = session.tiles.find((entry) => entry.id === secondId);

  if (!firstTile || !secondTile) {
    session.openTileIds = [];
    throw new GameLogicError('Open tiles are invalid.', 'INVALID_OPEN_TILES');
  }

  const isMatch = firstTile.symbol === secondTile.symbol;

  if (isMatch) {
    session.matchedTileIds.add(firstId);
    session.matchedTileIds.add(secondId);
  }

  session.openTileIds = [];

  return {
    status: 'compared',
    isMatch,
    tiles: [
      { id: firstTile.id, symbol: firstTile.symbol },
      { id: secondTile.id, symbol: secondTile.symbol },
    ],
    matchedTileIds: [...session.matchedTileIds],
    isWon: session.matchedTileIds.size === session.tiles.length,
  };
}

function pickRandomCardImages(pool: string[], pairCount: number): string[] {
  if (pairCount > pool.length) {
    throw new GameLogicError(
      `Need at least ${pairCount} images in the public folder, but only ${pool.length} are available.`,
      'INSUFFICIENT_IMAGES',
    );
  }

  return shuffle([...pool]).slice(0, pairCount);
}

function shuffle<T>(items: T[]): T[] {
  const deck = [...items];
  for (let index = deck.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }
  return deck;
}
