import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { Card } from './card/card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Home,Contact,About,Navbar,Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular2');
}
