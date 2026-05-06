import { validateLoginData, canAccessProtectedRoute, canAccessAdminRoute } from '../auth.service.js';

describe('Auth Service', () => {
  it('deve validar login com e-mail e senha', () => {
    expect(validateLoginData({ email: 'user@email.com', password: '123456' })).toBe(true);
  });
  it('deve bloquear rota protegida sem usuário na sessão', () => {
    expect(canAccessProtectedRoute({})).toBe(false);
  });
  it('deve permitir rota administrativa apenas para admin', () => {
    expect(canAccessAdminRoute({ user: { role: 'admin' } })).toBe(true);
  });
});
