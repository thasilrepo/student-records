import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header>
      <h1>Student Records</h1>
      <nav>
        <a routerLink="/">Home</a> |
        <a routerLink="/students">Students</a> |
        <a routerLink="/students/new">Add</a>
      </nav>
    </header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [``]
})
export class App {}
