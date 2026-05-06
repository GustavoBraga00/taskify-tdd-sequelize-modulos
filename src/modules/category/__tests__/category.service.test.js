import { validateCategoryData, canManageCategories, filterActiveCategories } from '../category.service.js';

describe('Category Service', () => {
  it('deve validar categoria com nome correto', () => {
    expect(validateCategoryData({ name: 'Trabalho' })).toBe(true);
  });
  it('deve rejeitar categoria com nome curto', () => {
    expect(() => validateCategoryData({ name: 'TI' })).toThrow('Categoria');
  });
  it('deve filtrar categorias ativas', () => {
    expect(filterActiveCategories([{ active: true }, { active: false }])).toHaveLength(1);
  });
});
