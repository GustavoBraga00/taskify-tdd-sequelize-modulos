export const hasPermission = (user, resource, action) => {
  if (user?.role === 'admin') return true;
  if (action === 'read') return Boolean(user);
  if (action === 'update') return user?.id === resource?.ownerId || resource?.permission === 'editor' || resource?.permission === 'owner';
  if (action === 'delete') return user?.id === resource?.ownerId || resource?.permission === 'owner';
  return false;
};
