import { buildDashboardStats, canAccessDashboard } from '../dashboard.service.js';

describe('Dashboard Service', () => {
  it('deve calcular estatísticas do dashboard', () => {
    const result = buildDashboardStats({ users: [{}, {}], tasks: [{ status: 'completed' }, { status: 'pending' }], categories: [{}] });
    expect(result.totalUsers).toBe(2);
    expect(result.completedTasks).toBe(1);
  });
  it('deve permitir dashboard apenas para admin', () => {
    expect(canAccessDashboard({ role: 'admin' })).toBe(true);
  });
});
