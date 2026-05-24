export type GameTile = {
  id: string;
  symbol: string;
};

export type GameSession = {
  tiles: GameTile[];
  matchedTileIds: Set<string>;
  openTileIds: string[];
};

export type FlipPendingResult = {
  status: 'pending';
  tile: { id: string; symbol: string };
  openCount: 1;
};

export type FlipComparedResult = {
  status: 'compared';
  isMatch: boolean;
  tiles: { id: string; symbol: string }[];
  matchedTileIds: string[];
  isWon: boolean;
};

export type FlipResult = FlipPendingResult | FlipComparedResult;
