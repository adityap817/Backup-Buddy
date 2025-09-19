import { Backup, ActivityLog, DatabaseType } from './types';

export const sampleBackups: Backup[] = [
  {
    id: '1',
    fileName: 'prod_db_20240729.sql.gz',
    databaseType: 'PostgreSQL',
    date: new Date('2024-07-29T02:00:00Z'),
    size: '1.2 GB',
    status: 'Completed',
  },
  {
    id: '2',
    fileName: 'staging_mongo_20240728.archive.gz',
    databaseType: 'MongoDB',
    date: new Date('2024-07-28T14:30:00Z'),
    size: '850 MB',
    status: 'Completed',
  },
  {
    id: '3',
    fileName: 'mysql_backup_20240727_failed.sql',
    databaseType: 'MySQL',
    date: new Date('2024-07-27T08:00:00Z'),
    size: 'N/A',
    status: 'Failed',
  },
  {
    id: '4',
    fileName: 'local_sqlite_20240726.db.gz',
    databaseType: 'SQLite',
    date: new Date('2024-07-26T18:00:00Z'),
    size: '15 MB',
    status: 'Completed',
  },
  {
    id: '5',
    fileName: 'prod_db_20240725.sql.gz',
    databaseType: 'PostgreSQL',
    date: new Date('2024-07-25T02:00:00Z'),
    size: '1.1 GB',
    status: 'Completed',
  },
];

export const sampleLogs: ActivityLog[] = [
  {
    id: '1',
    type: 'success',
    message: 'Scheduled backup for "Main Production DB" completed.',
    timestamp: new Date('2024-07-29T02:15:17Z'),
  },
  {
    id: '2',
    type: 'info',
    message: 'Starting manual backup for "Staging MongoDB".',
    timestamp: new Date('2024-07-28T14:29:55Z'),
  },
  {
    id: '3',
    type: 'error',
    message: 'Backup failed for "MySQL DB": Connection refused.',
    timestamp: new Date('2024-07-27T08:05:12Z'),
  },
  {
    id: '4',
    type: 'warning',
    message: 'Low disk space detected on backup storage.',
    timestamp: new Date('2024-07-26T22:00:00Z'),
  },
  {
    id: '5',
    type: 'info',
    message: 'User admin restored "local_sqlite_20240726.db.gz".',
    timestamp: new Date('2024-07-26T19:30:45Z'),
  },
];

export const databaseOptions: { value: DatabaseType; label: string }[] = [
    { value: 'PostgreSQL', label: 'PostgreSQL' },
    { value: 'MySQL', label: 'MySQL' },
    { value: 'MongoDB', label: 'MongoDB' },
    { value: 'SQLite', label: 'SQLite' },
];
