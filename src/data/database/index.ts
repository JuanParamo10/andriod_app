import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from './schema';
import Task from './Task';

const adapter = new SQLiteAdapter({
  schema,
  // (You might want to comment out migrations for development)
  // migrations,
  // (optional database name or file system path)
  // dbName: 'myapp',
  // (recommended option, should work flawlessly out of the box on iOS. On Android,
  // additional installation steps have to be taken - disable if you run into issues...)
  jsi: false,
  // (optional, but you should implement this method)
  onSetUpError: error => {
    console.error('Database setup failed:', error);
  }
});

export const database = new Database({
  adapter,
  modelClasses: [Task],
});
