export const buildDashboardStats = ({ users = [], tasks = [], categories = [] }) => ({
  totalUsers: users.length,
  totalTasks: tasks.length,
  totalCategories: categories.length,
  completedTasks: tasks.filter((task) => task.status === 'completed').length,
  pendingTasks: tasks.filter((task) => task.status !== 'completed').length
});

export const canAccessDashboard = (user) => user?.role === 'admin';
