import { Routes } from '@angular/router';
import { Home } from './home/home';
import { StudentList } from './students/student-list';
import { StudentForm } from './students/student-form';
import { StudentDetail } from './students/student-detail';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'students', component: StudentList },
  { path: 'students/new', component: StudentForm },
  { path: 'students/:id', component: StudentDetail },
  { path: 'students/:id/edit', component: StudentForm },
  { path: '**', redirectTo: '' }
];
