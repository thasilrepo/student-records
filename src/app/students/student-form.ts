import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from './student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section>
      <h2>{{ editMode ? 'Edit Student' : 'Add Student' }}</h2>
      <form (ngSubmit)="save()">
        <label>First name<br /><input [(ngModel)]="firstName" name="firstName" required /></label><br />
        <label>Last name<br /><input [(ngModel)]="lastName" name="lastName" required /></label><br />
        <label>Email<br /><input [(ngModel)]="email" name="email" /></label><br />
        <label>DOB<br /><input [(ngModel)]="dob" name="dob" placeholder="YYYY-MM-DD" /></label><br />
        <button type="submit">Save</button>
        <a (click)="cancel()">Cancel</a>
      </form>
    </section>
  `
})
export class StudentForm {
  editMode = false;
  id: string | null = null;
  firstName = '';
  lastName = '';
  email = '';
  dob = '';

  constructor(private route: ActivatedRoute, private router: Router, private svc: StudentService) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editMode = true;
      this.id = id;
      const s = this.svc.getById(id);
      if (s) {
        this.firstName = s.firstName;
        this.lastName = s.lastName;
        this.email = s.email || '';
        this.dob = s.dob || '';
      }
    }
  }

  save() {
    if (this.editMode && this.id) {
      this.svc.update(this.id, { firstName: this.firstName, lastName: this.lastName, email: this.email, dob: this.dob });
      this.router.navigate(['/students', this.id]);
    } else {
      const created = this.svc.add({ firstName: this.firstName, lastName: this.lastName, email: this.email, dob: this.dob } as any);
      this.router.navigate(['/students', created.id]);
    }
  }

  cancel() {
    this.router.navigate(['/students']);
  }
}
