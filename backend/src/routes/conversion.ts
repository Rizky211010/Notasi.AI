import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { conversionController } from '../controllers/conversionController';
import { optionalAuth, authenticate } from '../middleware/auth';
import { validateAngkaToBalok, validateFileUpload } from '../middleware/validation';

const router = Router();

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), 'uploads'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${uuidv4()}${ext}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimes = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/gif',
    'application/pdf',
  ];
  
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Format file tidak didukung. Gunakan PNG, JPEG, GIF, atau PDF.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max
  },
});

/**
 * @route   POST /api/convert/balok-to-angka
 * @desc    Convert sheet music (Not Balok) to Not Angka
 * @access  Public (optional auth for saving history)
 */
router.post(
  '/balok-to-angka',
  optionalAuth,
  upload.single('file'),
  validateFileUpload,
  conversionController.balokToAngka.bind(conversionController)
);

/**
 * @route   POST /api/convert/angka-to-balok
 * @desc    Convert Not Angka to MusicXML (Not Balok)
 * @access  Public (optional auth for saving history)
 */
router.post(
  '/angka-to-balok',
  optionalAuth,
  validateAngkaToBalok,
  conversionController.angkaToBalok.bind(conversionController)
);

/**
 * @route   POST /api/convert/omr
 * @desc    Perform Optical Music Recognition on sheet music
 * @access  Public (optional auth for saving history)
 */
router.post(
  '/omr',
  optionalAuth,
  upload.single('file'),
  validateFileUpload,
  conversionController.omr.bind(conversionController)
);

/**
 * @route   GET /api/convert/history
 * @desc    Get conversion history for authenticated user
 * @access  Private
 */
router.get(
  '/history',
  authenticate,
  conversionController.getHistory.bind(conversionController)
);

/**
 * @route   GET /api/convert/:id
 * @desc    Get single conversion by ID
 * @access  Public
 */
router.get(
  '/:id',
  optionalAuth,
  conversionController.getConversion.bind(conversionController)
);

/**
 * @route   DELETE /api/convert/:id
 * @desc    Delete conversion by ID
 * @access  Private
 */
router.delete(
  '/:id',
  authenticate,
  conversionController.deleteConversion.bind(conversionController)
);

export default router;
