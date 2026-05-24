import { Component } from '@angular/core';
import { Container } from '../container/container';
import { GameField } from '../game-field/game-field';

@Component({
  selector: 'app-home',
  imports: [Container, GameField],
  templateUrl: './home.html',
})
export class Home {}
