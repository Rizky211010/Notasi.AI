import { env } from './env';

export const databaseConfig = {
  // In-memory storage for development without Supabase
  useInMemory: !env.SUPABASE_URL || env.SUPABASE_URL === 'your_supabase_url_here',
};

// In-memory storage for development
export const inMemoryDB = {
  users: new Map<string, any>(),
  conversions: new Map<string, any>(),
  files: new Map<string, any>(),
};

console.log(`📦 Database mode: ${databaseConfig.useInMemory ? 'In-Memory (Development)' : 'Supabase'}`);
