import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';

import { Resource } from 'sst';

const client = postgres(Resource.DatabaseUrl.value, {
  prepare: false,  
  max: 5,         
  ssl: 'require',
});

export const db = drizzle(client);
