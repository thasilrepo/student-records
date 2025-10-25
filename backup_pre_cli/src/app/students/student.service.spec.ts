import { StudentService } from './student.service';

describe('StudentService', () => {
  let svc: StudentService;
  beforeEach(() => {
    svc = new StudentService();
  });

  it('should start empty', () => {
    expect(svc.list().length).toBe(0);
  });

  it('should add, get, update and delete a student', () => {
    const s = svc.add({ firstName: 'A', lastName: 'B', email: 'a@b.c', dob: '2000-01-01' } as any);
    expect(s.id).toBeTruthy();
    const found = svc.getById(s.id);
    expect(found?.firstName).toBe('A');
    svc.update(s.id, { firstName: 'X' });
    expect(svc.getById(s.id)?.firstName).toBe('X');
    expect(svc.delete(s.id)).toBe(true);
    expect(svc.getById(s.id)).toBeUndefined();
  });
});
