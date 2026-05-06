export const validateTaskData = ({ title, categoryId }) => {
  if (!title || title.trim().length < 3) throw new Error('Título da tarefa é obrigatório');
  if (!categoryId) throw new Error('Categoria é obrigatória');
  return true;
};

export const completeTask = (task) => ({ ...task, status: 'completed', completedAt: new Date().toISOString() });

export const canEditTask = (user, task) => user?.role === 'admin' || user?.id === task?.ownerId || task?.permission === 'editor' || task?.permission === 'owner';

export const isOverdue = (task, now = new Date()) => task?.dueDate ? new Date(task.dueDate) < now && task.status !== 'completed' : false;
