import { validateFavorite, alreadyFavorited } from '../favorite.service.js';

describe('Favorite Service', () => {
  it('deve validar favorito com usuário e tarefa', () => {
    expect(validateFavorite({ userId: 1, taskId: 2 })).toBe(true);
  });
  it('deve impedir favorito duplicado', () => {
    expect(alreadyFavorited([{ userId: 1, taskId: 2 }], 1, 2)).toBe(true);
  });
});
