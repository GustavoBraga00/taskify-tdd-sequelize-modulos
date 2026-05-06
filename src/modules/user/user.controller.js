export const index = (req, res) => {
  return res.json({ module: 'user', message: 'Módulo user funcionando no Taskify' });
};
