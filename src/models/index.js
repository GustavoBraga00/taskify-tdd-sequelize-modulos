import { User } from './User.js';
import { Category } from './Category.js';
import { Task } from './Task.js';
import { Favorite } from './Favorite.js';
import { Comment } from './Comment.js';
import { TaskAssignment } from './TaskAssignment.js';

User.hasMany(Task, { foreignKey: 'ownerId' });
Task.belongsTo(User, { as: 'owner', foreignKey: 'ownerId' });

Category.hasMany(Task, { foreignKey: 'categoryId' });
Task.belongsTo(Category, { foreignKey: 'categoryId' });

User.belongsToMany(Task, { through: Favorite, as: 'favoriteTasks', foreignKey: 'userId' });
Task.belongsToMany(User, { through: Favorite, as: 'favoritedBy', foreignKey: 'taskId' });

User.hasMany(Comment, { foreignKey: 'userId' });
Comment.belongsTo(User, { foreignKey: 'userId' });
Task.hasMany(Comment, { foreignKey: 'taskId' });
Comment.belongsTo(Task, { foreignKey: 'taskId' });

User.belongsToMany(Task, { through: TaskAssignment, as: 'assignedTasks', foreignKey: 'userId' });
Task.belongsToMany(User, { through: TaskAssignment, as: 'members', foreignKey: 'taskId' });

export { User, Category, Task, Favorite, Comment, TaskAssignment };
