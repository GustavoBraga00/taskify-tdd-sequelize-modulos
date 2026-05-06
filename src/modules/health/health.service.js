export const getHealth = () => ({
  status: 'OK',
  message: 'Taskify está saudável e pronto para TDD!',
  timestamp: new Date().toISOString(),
  version: '1.0.0'
});
