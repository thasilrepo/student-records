import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StudentService } from './student.service';
import { Student } from './student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section>
      <h2>Students</h2>
      <p><a routerLink="/students/new">Add new student</a></p>
      <table *ngIf="students.length; else empty">
        <thead><tr><th>Name</th><th>Email</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let s of students">
            <td>{{s.firstName}} {{s.lastName}}</td>
            <td>{{s.email || '-'}}</td>
            <td>
              <a [routerLink]="['/students', s.id]">View</a> |
              <a [routerLink]="['/students', s.id, 'edit']">Edit</a> |
              <button (click)="remove(s.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
      <ng-template #empty>
        <p>No students yet.</p>
      </ng-template>
    </section>
  `
})
export class StudentList {
  students: Student[] = [];
  constructor(private svc: StudentService) {
    this.refresh();
  }

  refresh() {
    this.students = this.svc.list();
  }

  remove(id: string) {
    if (confirm('Delete student?')) {
      this.svc.delete(id);
      this.refresh();
    }
  }
}
