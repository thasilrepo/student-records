import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  template: `
    <section>
      <h2>Welcome</h2>
      <p>Manage students — add, edit, view or delete student records.</p>
      <p><a routerLink="/students">Go to Students</a></p>
    </section>
  `
})
export class Home {}
