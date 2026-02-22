import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

/**
 * Validation schemas
 */
export const schemas = {
  // Auth schemas
  register: z.object({
    email: z.string().email('Email tidak valid'),
    password: z.string().min(6, 'Password minimal 6 karakter'),
    name: z.string().optional(),
  }),

  login: z.object({
    email: z.string().email('Email tidak valid'),
    password: z.string().min(1, 'Password tidak boleh kosong'),
  }),

  // Conversion schemas
  angkaToBalok: z.object({
    notAngka: z.string().min(1, 'Not angka tidak boleh kosong'),
    options: z
      .object({
        key: z.string().optional(),
        timeSignature: z.string().optional(),
        title: z.string().optional(),
        composer: z.string().optional(),
      })
      .optional(),
  }),

  conversionOptions: z.object({
    key: z.string().optional(),
    timeSignature: z.string().optional(),
  }),
};

/**
 * Validation middleware factory
 */
export const validate = (schema: z.ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          error: 'Validasi gagal',
          details: error.errors.map((e) => ({
            field: e.path.join('.'),
            message: e.message,
          })),
        });
        return;
      }

      res.status(400).json({
        success: false,
        error: 'Validasi gagal',
      });
    }
  };
};

/**
 * Pre-built validation middlewares
 */
export const validateRegister = validate(schemas.register);
export const validateLogin = validate(schemas.login);
export const validateAngkaToBalok = validate(schemas.angkaToBalok);

/**
 * Validate file upload
 */
export const validateFileUpload = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (!req.file) {
    res.status(400).json({
      success: false,
      error: 'File tidak ditemukan',
    });
    return;
  }

  const allowedTypes = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'application/pdf',
  ];

  if (!allowedTypes.includes(req.file.mimetype)) {
    res.status(400).json({
      success: false,
      error: 'Format file tidak didukung. Gunakan PNG, JPG, atau PDF.',
    });
    return;
  }

  const maxSize = 20 * 1024 * 1024; // 20MB
  if (req.file.size > maxSize) {
    res.status(400).json({
      success: false,
      error: 'Ukuran file melebihi batas maksimal (20MB).',
    });
    return;
  }

  next();
};
