export const validateAssignment = ({ userId, taskId, permission }) => {
  if (!userId) throw new Error('Usuário é obrigatório');
  if (!taskId) throw new Error('Tarefa é obrigatória');
  if (!['viewer', 'editor', 'owner'].includes(permission)) throw new Error('Permissão inválida');
  return true;
};

export const canInviteMembers = (user, task) => user?.role === 'admin' || user?.id === task?.ownerId || task?.permission === 'owner';
