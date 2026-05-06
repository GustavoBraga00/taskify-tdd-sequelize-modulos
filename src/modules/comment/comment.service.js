export const validateCommentData = ({ content, userId, taskId }) => {
  if (!userId) throw new Error('Usuário é obrigatório');
  if (!taskId) throw new Error('Tarefa é obrigatória');
  if (!content || content.trim().length < 2) throw new Error('Comentário não pode estar vazio');
  return true;
};

export const canDeleteComment = (user, comment) => user?.role === 'admin' || user?.id === comment?.userId;
