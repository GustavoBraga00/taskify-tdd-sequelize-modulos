import { User } from '../../../models/User.js';

describe('User Model', () => {
  it('deve ter o nome do model User', () => {
    expect(User.name).toBe('User');
  });
  it('deve possuir campo email', () => {
    expect(User.getAttributes()).toHaveProperty('email');
  });
});
