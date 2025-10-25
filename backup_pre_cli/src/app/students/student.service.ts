import { Injectable } from '@angular/core';
import { Student } from './student.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [];

  list(): Student[] {
    return [...this.students];
  }

  add(s: Omit<Student, 'id'>): Student {
    const student: Student = { ...s, id: uuidv4() } as Student;
    this.students.push(student);
    return student;
  }

  getById(id: string): Student | undefined {
    return this.students.find(x => x.id === id);
  }

  update(id: string, patch: Partial<Student>): Student | undefined {
    const idx = this.students.findIndex(x => x.id === id);
    if (idx === -1) return undefined;
    this.students[idx] = { ...this.students[idx], ...patch };
    return this.students[idx];
  }

  delete(id: string): boolean {
    const idx = this.students.findIndex(x => x.id === id);
    if (idx === -1) return false;
    this.students.splice(idx, 1);
    return true;
  }
}
