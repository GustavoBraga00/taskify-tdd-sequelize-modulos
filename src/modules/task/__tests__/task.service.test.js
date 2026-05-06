import { validateTaskData, completeTask, canEditTask, isOverdue } from '../task.service.js';

describe('Task Service', () => {
  it('deve validar tarefa com título e categoria', () => {
    expect(validateTaskData({ title: 'Estudar TDD', categoryId: 1 })).toBe(true);
  });
  it('deve marcar tarefa como concluída', () => {
    expect(completeTask({ status: 'pending' }).status).toBe('completed');
  });
  it('deve identificar tarefa atrasada', () => {
    expect(isOverdue({ dueDate: '2020-01-01', status: 'pending' }, new Date('2021-01-01'))).toBe(true);
  });
});
