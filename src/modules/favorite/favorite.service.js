export const validateFavorite = ({ userId, taskId }) => {
  if (!userId) throw new Error('Usuário é obrigatório');
  if (!taskId) throw new Error('Tarefa é obrigatória');
  return true;
};

export const alreadyFavorited = (favorites, userId, taskId) => favorites.some((favorite) => favorite.userId === userId && favorite.taskId === taskId);
