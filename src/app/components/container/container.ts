import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

@Component({
	selector: 'app-container',
	imports: [NgClass],
	templateUrl: './container.html',
})
export class Container {
	/** How wide the inner content area may grow before centering with side margins. */
	readonly size = input<ContainerSize>('xl');

	/** Tighter vertical padding for footer and similar sections. */
	readonly compact = input(false);
}
