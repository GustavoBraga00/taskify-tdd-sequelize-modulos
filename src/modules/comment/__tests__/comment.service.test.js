import { validateCommentData, canDeleteComment } from '../comment.service.js';

describe('Comment Service', () => {
  it('deve validar comentário completo', () => {
    expect(validateCommentData({ content: 'Ok', userId: 1, taskId: 2 })).toBe(true);
  });
  it('deve rejeitar comentário vazio', () => {
    expect(() => validateCommentData({ content: '', userId: 1, taskId: 2 })).toThrow('Comentário');
  });
  it('deve permitir admin excluir comentário', () => {
    expect(canDeleteComment({ role: 'admin' }, { userId: 2 })).toBe(true);
  });
});
