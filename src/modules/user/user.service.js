import bcrypt from 'bcryptjs';

export const validateUserData = ({ name, email, password }) => {
  if (!name) throw new Error('Nome é obrigatório');
  if (!email) throw new Error('E-mail é obrigatório');
  if (!email.includes('@')) throw new Error('E-mail inválido');
  if (!password || password.length < 6) throw new Error('Senha deve ter no mínimo 6 caracteres');
  return true;
};

export const hashPassword = async (password) => bcrypt.hash(password, 10);

export const canManageUsers = (user) => user?.role === 'admin';
