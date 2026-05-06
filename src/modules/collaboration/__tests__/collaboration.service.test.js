import { validateAssignment, canInviteMembers } from '../collaboration.service.js';

describe('Collaboration Service', () => {
  it('deve validar participante com permissão válida', () => {
    expect(validateAssignment({ userId: 1, taskId: 2, permission: 'editor' })).toBe(true);
  });
  it('deve rejeitar permissão inválida', () => {
    expect(() => validateAssignment({ userId: 1, taskId: 2, permission: 'invalid' })).toThrow('Permissão');
  });
  it('deve permitir dono convidar membros', () => {
    expect(canInviteMembers({ id: 1 }, { ownerId: 1 })).toBe(true);
  });
});
