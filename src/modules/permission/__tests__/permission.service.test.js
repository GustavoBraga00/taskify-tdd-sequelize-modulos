import { hasPermission } from '../permission.service.js';

describe('Permission Service', () => {
  it('deve permitir todas ações para admin', () => {
    expect(hasPermission({ role: 'admin' }, {}, 'delete')).toBe(true);
  });
  it('deve permitir dono editar recurso', () => {
    expect(hasPermission({ id: 1 }, { ownerId: 1 }, 'update')).toBe(true);
  });
  it('deve bloquear exclusão para viewer', () => {
    expect(hasPermission({ id: 2 }, { ownerId: 1, permission: 'viewer' }, 'delete')).toBe(false);
  });
});
