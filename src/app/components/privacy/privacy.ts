import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Container } from '../container/container';

@Component({
  selector: 'app-privacy',
  imports: [Container, RouterLink],
  templateUrl: './privacy.html',
})
export class Privacy {}
