import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { databaseService } from '../services/DatabaseService';
import { generateToken } from '../middleware/auth';

export class AuthController {
  /**
   * Register new user
   */
  async register(req: Request, res: Response): Promise<void> {
    try {
      const { email, password, name } = req.body;

      // Check if user exists
      const existingUser = await databaseService.getUserByEmail(email);
      if (existingUser) {
        res.status(400).json({
          success: false,
          error: 'Email sudah terdaftar',
        });
        return;
      }

      // Hash password
      const password_hash = await bcrypt.hash(password, 12);

      // Create user
      const user = await databaseService.createUser({
        email,
        password_hash,
        name,
      });

      // Generate token
      const token = generateToken(user.id);

      res.status(201).json({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
          },
          token,
        },
      });
    } catch (error) {
      console.error('Register error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal mendaftarkan user',
      });
    }
  }

  /**
   * Login user
   */
  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      // Find user
      const user = await databaseService.getUserByEmail(email);
      if (!user) {
        res.status(401).json({
          success: false,
          error: 'Email atau password salah',
        });
        return;
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password_hash);
      if (!isValidPassword) {
        res.status(401).json({
          success: false,
          error: 'Email atau password salah',
        });
        return;
      }

      // Generate token
      const token = generateToken(user.id);

      res.json({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
          },
          token,
        },
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal login',
      });
    }
  }

  /**
   * Get current user
   */
  async me(req: Request, res: Response): Promise<void> {
    try {
      res.json({
        success: true,
        data: {
          user: req.user,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Gagal mengambil data user',
      });
    }
  }

  /**
   * Logout (client-side token removal)
   */
  async logout(req: Request, res: Response): Promise<void> {
    res.json({
      success: true,
      message: 'Logout berhasil',
    });
  }
}

export const authController = new AuthController();
