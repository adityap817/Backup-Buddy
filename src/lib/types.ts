export type DatabaseType = 'MySQL' | 'PostgreSQL' | 'MongoDB' | 'SQLite';

export type Backup = {
  id: string;
  fileName: string;
  databaseType: DatabaseType;
  date: Date;
  size: string;
  status: 'Completed' | 'Failed' | 'In Progress';
};

export type ActivityLog = {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  timestamp: Date;
};
