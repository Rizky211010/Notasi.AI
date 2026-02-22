import { Request, Response } from 'express';
import path from 'path';
import { fileService } from '../services/FileService';
import { databaseService } from '../services/DatabaseService';

export class FileController {
  /**
   * Download file by conversion ID
   */
  async downloadFile(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { type } = req.query; // 'input' or 'output'

      const conversion = await databaseService.getConversion(id);

      if (!conversion) {
        res.status(404).json({
          success: false,
          error: 'Konversi tidak ditemukan',
        });
        return;
      }

      let filePath: string | null = null;
      let fileName: string = 'download';

      if (type === 'output' && conversion.output_file_path) {
        filePath = conversion.output_file_path;
        fileName = `output-${conversion.id}`;
      }

      if (!filePath) {
        res.status(404).json({
          success: false,
          error: 'File tidak ditemukan',
        });
        return;
      }

      const fileInfo = await fileService.getFileInfo(filePath);

      if (!fileInfo.exists) {
        res.status(404).json({
          success: false,
          error: 'File tidak ditemukan di server',
        });
        return;
      }

      const ext = path.extname(filePath);
      res.download(filePath, `${fileName}${ext}`);
    } catch (error) {
      console.error('Download error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal mengunduh file',
      });
    }
  }

  /**
   * Get file content as text
   */
  async getFileContent(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const conversion = await databaseService.getConversion(id);

      if (!conversion) {
        res.status(404).json({
          success: false,
          error: 'Konversi tidak ditemukan',
        });
        return;
      }

      if (conversion.output_data) {
        res.json({
          success: true,
          data: {
            content: conversion.output_data,
            type: conversion.conversion_type,
          },
        });
        return;
      }

      if (conversion.output_file_path) {
        const content = await fileService.readFile(conversion.output_file_path);
        res.json({
          success: true,
          data: {
            content,
            type: conversion.conversion_type,
          },
        });
        return;
      }

      res.status(404).json({
        success: false,
        error: 'Konten tidak ditemukan',
      });
    } catch (error) {
      console.error('Get content error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal mengambil konten file',
      });
    }
  }

  /**
   * Cleanup old files (admin only)
   */
  async cleanupFiles(req: Request, res: Response): Promise<void> {
    try {
      const hours = parseInt(req.query.hours as string) || 24;
      const deletedCount = await fileService.cleanupOldFiles(hours);

      res.json({
        success: true,
        message: `${deletedCount} file lama berhasil dihapus`,
      });
    } catch (error) {
      console.error('Cleanup error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal membersihkan file',
      });
    }
  }
}

export const fileController = new FileController();
