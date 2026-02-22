import { Request, Response } from 'express';
import { conversionService } from '../services/ConversionService';

export class ConversionController {
  /**
   * Convert Not Balok to Not Angka
   */
  async balokToAngka(req: Request, res: Response): Promise<void> {
    console.log('\n🎯 ========================================');
    console.log('🎯 Controller: balokToAngka');
    console.log('🎯 ========================================');
    console.log('📥 Request received');
    console.log('   File:', req.file ? `${req.file.originalname} (${req.file.size} bytes, ${req.file.mimetype})` : '❌ No file');
    console.log('   Path:', req.file?.path || 'N/A');
    
    try {
      if (!req.file) {
        console.error('❌ No file in request');
        res.status(400).json({
          success: false,
          error: 'File tidak ditemukan. Silakan upload file gambar (PNG, JPG, JPEG).',
        });
        return;
      }

      // Validasi tipe file (accept images and PDFs)
      const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'application/pdf'];
      if (!allowedTypes.includes(req.file.mimetype)) {
        console.error('❌ Invalid file type:', req.file.mimetype);
        res.status(400).json({
          success: false,
          error: `Tipe file tidak didukung: ${req.file.mimetype}. Gunakan PNG, JPG, WEBP, atau PDF.`,
        });
        return;
      }

      let options;
      try {
        options = req.body.options ? JSON.parse(req.body.options) : undefined;
      } catch (e) {
        console.warn('⚠️ Invalid options JSON:', req.body.options);
        options = undefined;
      }

      console.log('🚀 Starting conversion...');
      const result = await conversionService.convertBalokToAngka(
        req.file,
        options,
        req.user?.id
      );

      console.log('📤 Conversion result:', result.success ? '✅ SUCCESS' : '❌ FAILED');

      if (result.success) {
        console.log('   Data preview:', JSON.stringify(result.data).substring(0, 100) + '...');
        res.json({
          success: true,
          data: result.data,
          processingTimeMs: result.processingTimeMs,
          accuracy: result.accuracy,
        });
      } else {
        console.error('   Error:', result.error);
        res.status(400).json({
          success: false,
          error: result.error,
          processingTimeMs: result.processingTimeMs,
        });
      }
    } catch (error) {
      console.error('❌ Controller Error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      // Check for specific API errors
      if (errorMessage.includes('401')) {
        res.status(401).json({ success: false, error: 'API Key tidak valid atau kadaluarsa.' });
        return;
      }
      if (errorMessage.includes('402')) {
        res.status(402).json({ success: false, error: 'Saldo API tidak mencukupi (Insufficient Credits).' });
        return;
      }
      if (errorMessage.includes('429')) {
        res.status(429).json({ success: false, error: 'Terlalu banyak request. Silakan coba lagi dalam beberapa menit.' });
        return;
      }

      res.status(500).json({
        success: false,
        error: errorMessage,
      });
    }
  }

  /**
   * Convert Not Angka to Not Balok (MusicXML)
   */
  async angkaToBalok(req: Request, res: Response): Promise<void> {
    try {
      const { notAngka, options } = req.body;

      if (!notAngka) {
        res.status(400).json({
          success: false,
          error: 'Not angka tidak boleh kosong',
        });
        return;
      }

      const result = await conversionService.convertAngkaToBalok(
        notAngka,
        options,
        req.user?.id
      );

      if (result.success) {
        res.json({
          success: true,
          data: result.data,
          processingTimeMs: result.processingTimeMs,
          accuracy: result.accuracy,
        });
      } else {
        res.status(400).json({
          success: false,
          error: result.error,
          processingTimeMs: result.processingTimeMs,
        });
      }
    } catch (error) {
      console.error('Angka to Balok error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal mengkonversi not angka ke not balok',
      });
    }
  }

  /**
   * Perform Optical Music Recognition
   */
  async omr(req: Request, res: Response): Promise<void> {
    try {
      if (!req.file) {
        res.status(400).json({
          success: false,
          error: 'File tidak ditemukan',
        });
        return;
      }

      const result = await conversionService.performOMR(req.file, req.user?.id);

      if (result.success) {
        res.json({
          success: true,
          data: result.data,
          processingTimeMs: result.processingTimeMs,
          accuracy: result.accuracy,
        });
      } else {
        res.status(400).json({
          success: false,
          error: result.error,
          processingTimeMs: result.processingTimeMs,
        });
      }
    } catch (error) {
      console.error('OMR error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal melakukan OMR',
      });
    }
  }

  /**
   * Get conversion history
   */
  async getHistory(req: Request, res: Response): Promise<void> {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const offset = parseInt(req.query.offset as string) || 0;

      const history = await conversionService.getHistory(
        req.user?.id,
        limit,
        offset
      );

      res.json({
        success: true,
        data: history,
        pagination: {
          limit,
          offset,
          count: history.length,
        },
      });
    } catch (error) {
      console.error('Get history error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal mengambil riwayat konversi',
      });
    }
  }

  /**
   * Get single conversion
   */
  async getConversion(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const conversion = await conversionService.getConversion(id);

      if (!conversion) {
        res.status(404).json({
          success: false,
          error: 'Konversi tidak ditemukan',
        });
        return;
      }

      res.json({
        success: true,
        data: conversion,
      });
    } catch (error) {
      console.error('Get conversion error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal mengambil data konversi',
      });
    }
  }

  /**
   * Delete conversion
   */
  async deleteConversion(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const deleted = await conversionService.deleteConversion(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          error: 'Konversi tidak ditemukan',
        });
        return;
      }

      res.json({
        success: true,
        message: 'Konversi berhasil dihapus',
      });
    } catch (error) {
      console.error('Delete conversion error:', error);
      res.status(500).json({
        success: false,
        error: 'Gagal menghapus konversi',
      });
    }
  }
}

export const conversionController = new ConversionController();
