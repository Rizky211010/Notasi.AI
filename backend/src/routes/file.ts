import { Router } from 'express';
import { fileController } from '../controllers/fileController';
import { optionalAuth, authenticate } from '../middleware/auth';

const router = Router();

/**
 * @route   GET /api/files/:id/download
 * @desc    Download file by conversion ID
 * @access  Public
 */
router.get(
  '/:id/download',
  optionalAuth,
  fileController.downloadFile.bind(fileController)
);

/**
 * @route   GET /api/files/:id/content
 * @desc    Get file content as text
 * @access  Public
 */
router.get(
  '/:id/content',
  optionalAuth,
  fileController.getFileContent.bind(fileController)
);

/**
 * @route   POST /api/files/cleanup
 * @desc    Cleanup old files (admin only)
 * @access  Private
 */
router.post(
  '/cleanup',
  authenticate,
  fileController.cleanupFiles.bind(fileController)
);

export default router;
