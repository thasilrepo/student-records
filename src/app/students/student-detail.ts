import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { StudentService } from './student.service';
import { Student } from './student.model';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section *ngIf="student; else notFound">
      <h2>{{student.firstName}} {{student.lastName}}</h2>
      <p>Email: {{student.email || '-'}}</p>
      <p>DOB: {{student.dob || '-'}}</p>
      <p><a routerLink="/students">Back</a></p>
    </section>
    <ng-template #notFound>
      <p>Student not found.</p>
      <p><a routerLink="/students">Back</a></p>
    </ng-template>
  `
})
export class StudentDetail implements OnInit {
  student: Student | undefined;
  constructor(private route: ActivatedRoute, private svc: StudentService) {}
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') as string | null;
    if (id) this.student = this.svc.getById(id);
  }
}
