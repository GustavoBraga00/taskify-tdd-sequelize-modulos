import { validateUserData, canManageUsers } from '../user.service.js';

describe('User Service', () => {
  it('deve validar usuário com dados corretos', () => {
    expect(validateUserData({ name: 'Ana', email: 'ana@email.com', password: '123456' })).toBe(true);
  });

  it('deve rejeitar senha curta', () => {
    expect(() => validateUserData({ name: 'Ana', email: 'ana@email.com', password: '123' })).toThrow('Senha');
  });

  it('deve permitir gestão de usuários apenas para admin', () => {
    expect(canManageUsers({ role: 'admin' })).toBe(true);
    expect(canManageUsers({ role: 'user' })).toBe(false);
  });
});
