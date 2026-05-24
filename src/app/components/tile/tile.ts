import { Component, computed, input, output } from '@angular/core';
import { CARD_IMAGE_LABELS } from '../../constants/card-image-labels';

@Component({
  selector: 'app-tile',
  imports: [],
  templateUrl: './tile.html',
  styleUrl: './tile.css',
})
export class Tile {
  readonly tileId = input.required<string>();
  readonly symbol = input<string | null>(null);

  protected readonly imageAlt = computed(() => {
    const src = this.symbol();
    if (!src) {
      return '';
    }
    if (CARD_IMAGE_LABELS[src]) {
      return CARD_IMAGE_LABELS[src];
    }
    const filename = src.split('/').pop()?.replace(/\.[^.]+$/, '') ?? 'aircraft';
    return `${filename.replace(/-/g, ' ')} aircraft photo`;
  });
  readonly isRevealed = input(false);
  readonly isMatched = input(false);
  readonly isDisabled = input(false);

  readonly flip = output<string>();

  protected onFlip(): void {
    if (this.isDisabled() || this.isMatched() || this.isRevealed()) {
      return;
    }
    this.flip.emit(this.tileId());
  }
}
