import { Category } from '../../../models/Category.js';

describe('Category Model', () => {
  it('deve ter o nome do model Category', () => {
    expect(Category.name).toBe('Category');
  });
  it('deve possuir campo name', () => {
    expect(Category.getAttributes()).toHaveProperty('name');
  });
});
