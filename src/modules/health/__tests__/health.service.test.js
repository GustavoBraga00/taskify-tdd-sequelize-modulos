import { getHealth } from '../health.service.js';

describe('Health Service', () => {
  it('deve retornar status OK', () => {
    const result = getHealth();
    expect(result.status).toBe('OK');
    expect(result.message).toContain('saudável');
    expect(result).toHaveProperty('timestamp');
  });
});
