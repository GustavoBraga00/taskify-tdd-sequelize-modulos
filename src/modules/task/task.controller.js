export const index = (req, res) => {
  return res.json({ module: 'task', message: 'Módulo task funcionando no Taskify' });
};
