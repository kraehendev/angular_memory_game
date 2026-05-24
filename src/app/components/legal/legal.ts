import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Container } from '../container/container';

@Component({
  selector: 'app-legal',
  imports: [Container, RouterLink],
  templateUrl: './legal.html',
})
export class Legal {}
