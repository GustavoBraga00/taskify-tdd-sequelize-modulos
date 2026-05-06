export const index = (req, res) => {
  return res.json({ module: 'comment', message: 'Módulo comment funcionando no Taskify' });
};
