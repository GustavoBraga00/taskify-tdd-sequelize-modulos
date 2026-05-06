export const validateCategoryData = ({ name }) => {
  if (!name || name.trim().length < 3) throw new Error('Categoria deve ter no mínimo 3 caracteres');
  return true;
};

export const canManageCategories = (user) => user?.role === 'admin';

export const filterActiveCategories = (categories) => categories.filter((category) => category.active !== false);
