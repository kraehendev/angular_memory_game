import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Container } from '../container/container';

@Component({
  selector: 'app-footer',
  imports: [Container, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {}
