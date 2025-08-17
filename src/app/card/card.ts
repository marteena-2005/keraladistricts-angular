import { Component, Input, input } from '@angular/core';
import { Home } from '../home/home';
import { About } from '../about/about';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class Card {
  @Input() title="title";
  @Input() description="desk";
  @Input() ImgLink="imglink";

}

