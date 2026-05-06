import { Task } from '../../../models/Task.js';

describe('Task Model', () => {
  it('deve ter o nome do model Task', () => {
    expect(Task.name).toBe('Task');
  });
  it('deve possuir campo status', () => {
    expect(Task.getAttributes()).toHaveProperty('status');
  });
});
