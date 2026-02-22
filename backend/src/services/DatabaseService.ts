import { v4 as uuidv4 } from 'uuid';
import { supabaseAdmin, Conversion, isSupabaseConfigured } from '../config/supabase';
import { databaseConfig, inMemoryDB } from '../config/database';
import { CreateConversionDTO, ConversionStatus } from '../models/Conversion';

export class DatabaseService {
  /**
   * Create a new conversion record
   */
  async createConversion(data: CreateConversionDTO): Promise<Conversion> {
    const id = uuidv4();
    const now = new Date().toISOString();

    const conversion: Conversion = {
      id,
      user_id: data.user_id || null,
      conversion_type: data.conversion_type,
      input_file_name: data.input_file_name || null,
      input_data: data.input_data || null,
      output_data: null,
      output_file_path: null,
      status: 'processing',
      accuracy: null,
      error_message: null,
      processing_time_ms: null,
      created_at: now,
      updated_at: now,
    };

    if (databaseConfig.useInMemory || !isSupabaseConfigured || !supabaseAdmin) {
      inMemoryDB.conversions.set(id, conversion);
      return conversion;
    }

    const { data: result, error } = await supabaseAdmin
      .from('conversions')
      .insert(conversion)
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      // Fallback to in-memory
      inMemoryDB.conversions.set(id, conversion);
      return conversion;
    }

    return result;
  }

  /**
   * Update conversion record
   */
  async updateConversion(
    id: string,
    data: Partial<{
      status: ConversionStatus;
      output_data: string;
      output_file_path: string;
      accuracy: number;
      error_message: string;
      processing_time_ms: number;
    }>
  ): Promise<Conversion | null> {
    const updateData = {
      ...data,
      updated_at: new Date().toISOString(),
    };

    if (databaseConfig.useInMemory || !isSupabaseConfigured || !supabaseAdmin) {
      const existing = inMemoryDB.conversions.get(id);
      if (!existing) return null;

      const updated = { ...existing, ...updateData };
      inMemoryDB.conversions.set(id, updated);
      return updated;
    }

    const { data: result, error } = await supabaseAdmin
      .from('conversions')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      // Try in-memory fallback
      const existing = inMemoryDB.conversions.get(id);
      if (existing) {
        const updated = { ...existing, ...updateData };
        inMemoryDB.conversions.set(id, updated);
        return updated;
      }
      return null;
    }

    return result;
  }

  /**
   * Get conversion by ID
   */
  async getConversion(id: string): Promise<Conversion | null> {
    if (databaseConfig.useInMemory || !isSupabaseConfigured || !supabaseAdmin) {
      return inMemoryDB.conversions.get(id) || null;
    }

    const { data, error } = await supabaseAdmin
      .from('conversions')
      .select()
      .eq('id', id)
      .single();

    if (error) {
      return inMemoryDB.conversions.get(id) || null;
    }

    return data;
  }

  /**
   * Get user's conversion history
   */
  async getConversionHistory(
    userId?: string,
    limit: number = 20,
    offset: number = 0
  ): Promise<Conversion[]> {
    if (databaseConfig.useInMemory || !isSupabaseConfigured || !supabaseAdmin) {
      let conversions = Array.from(inMemoryDB.conversions.values());

      if (userId) {
        conversions = conversions.filter((c) => c.user_id === userId);
      }

      return conversions
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(offset, offset + limit);
    }

    let query = supabaseAdmin
      .from('conversions')
      .select()
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (userId) {
      query = query.eq('user_id', userId);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Database error:', error);
      return Array.from(inMemoryDB.conversions.values()).slice(offset, offset + limit);
    }

    return data || [];
  }

  /**
   * Delete conversion
   */
  async deleteConversion(id: string): Promise<boolean> {
    if (databaseConfig.useInMemory || !isSupabaseConfigured || !supabaseAdmin) {
      return inMemoryDB.conversions.delete(id);
    }

    const { error } = await supabaseAdmin.from('conversions').delete().eq('id', id);

    if (error) {
      console.error('Database error:', error);
      return inMemoryDB.conversions.delete(id);
    }

    return true;
  }

  /**
   * Create user (for in-memory auth)
   */
  async createUser(data: { email: string; password_hash: string; name?: string }): Promise<any> {
    const id = uuidv4();
    const now = new Date().toISOString();

    const user = {
      id,
      email: data.email,
      password_hash: data.password_hash,
      name: data.name || null,
      created_at: now,
      updated_at: now,
    };

    if (databaseConfig.useInMemory || !isSupabaseConfigured || !supabaseAdmin) {
      inMemoryDB.users.set(id, user);
      return user;
    }

    const { data: result, error } = await supabaseAdmin
      .from('users')
      .insert(user)
      .select()
      .single();

    if (error) {
      inMemoryDB.users.set(id, user);
      return user;
    }

    return result;
  }

  /**
   * Get user by email
   */
  async getUserByEmail(email: string): Promise<any | null> {
    if (databaseConfig.useInMemory || !isSupabaseConfigured || !supabaseAdmin) {
      for (const user of inMemoryDB.users.values()) {
        if (user.email === email) return user;
      }
      return null;
    }

    const { data, error } = await supabaseAdmin
      .from('users')
      .select()
      .eq('email', email)
      .single();

    if (error) {
      for (const user of inMemoryDB.users.values()) {
        if (user.email === email) return user;
      }
      return null;
    }

    return data;
  }

  /**
   * Get user by ID
   */
  async getUserById(id: string): Promise<any | null> {
    if (databaseConfig.useInMemory || !isSupabaseConfigured || !supabaseAdmin) {
      return inMemoryDB.users.get(id) || null;
    }

    const { data, error } = await supabaseAdmin.from('users').select().eq('id', id).single();

    if (error) {
      return inMemoryDB.users.get(id) || null;
    }

    return data;
  }

  /**
   * Get statistics
   */
  async getStats(): Promise<{
    totalConversions: number;
    totalUsers: number;
    conversionsByType: Record<string, number>;
  }> {
    if (databaseConfig.useInMemory || !isSupabaseConfigured || !supabaseAdmin) {
      const conversions = Array.from(inMemoryDB.conversions.values());
      const conversionsByType: Record<string, number> = {};

      conversions.forEach((c) => {
        conversionsByType[c.conversion_type] = (conversionsByType[c.conversion_type] || 0) + 1;
      });

      return {
        totalConversions: conversions.length,
        totalUsers: inMemoryDB.users.size,
        conversionsByType,
      };
    }

    const { count: totalConversions } = await supabaseAdmin
      .from('conversions')
      .select('*', { count: 'exact', head: true });

    const { count: totalUsers } = await supabaseAdmin
      .from('users')
      .select('*', { count: 'exact', head: true });

    return {
      totalConversions: totalConversions || 0,
      totalUsers: totalUsers || 0,
      conversionsByType: {},
    };
  }
}

export const databaseService = new DatabaseService();
