import { aiService } from './AIService';
import { fileService } from './FileService';
import { databaseService } from './DatabaseService';
import { ConversionType, ConversionResult } from '../models/Conversion';

export class ConversionService {
  /**
   * Convert Not Balok (image/PDF) to Not Angka
   */
  async convertBalokToAngka(
    file: Express.Multer.File,
    options?: { key?: string; timeSignature?: string },
    userId?: string
  ): Promise<ConversionResult> {
    const startTime = Date.now();

    // Create conversion record
    const conversion = await databaseService.createConversion({
      user_id: userId,
      conversion_type: 'balok-to-angka',
      input_file_name: file.originalname,
    });

    try {
      // Validate file
      console.log('📋 Validating file:', file.originalname, file.mimetype, file.size);
      
      if (!fileService.validateFileType(file.mimetype, 'image')) {
        throw new Error('Format file tidak didukung. Gunakan PNG, JPG, atau PDF.');
      }

      if (!fileService.validateFileSize(file.size)) {
        throw new Error('Ukuran file melebihi batas maksimal (20MB).');
      }

      // Convert to base64
      let imageBase64: string;
      console.log('🔄 Converting file to base64...');
      console.log('   - file.buffer:', file.buffer ? 'exists' : 'undefined');
      console.log('   - file.path:', file.path || 'undefined');
      
      if (file.mimetype === 'application/pdf') {
        // If PDF, convert first page to PNG for the AI
        console.log('📄 Detected PDF. Converting to PNG for AI...');
        if (file.buffer) {
          imageBase64 = await fileService.pdfBufferToBase64(file.buffer);
        } else if (file.path) {
          imageBase64 = await fileService.pdfFileToBase64(file.path);
        } else {
          throw new Error('File data not found');
        }
        // after conversion, treat as PNG
        file.mimetype = 'image/png';
      } else {
        if (file.buffer) {
          imageBase64 = fileService.bufferToBase64(file.buffer);
        } else if (file.path) {
          imageBase64 = await fileService.fileToBase64(file.path);
        } else {
          throw new Error('File data not found');
        }
      }
      
      console.log('✅ Base64 length:', imageBase64.length);

      // Call AI service with mime type
      console.log('🤖 Calling AI service...');
      console.log('📷 File MIME type:', file.mimetype);
      const result = await aiService.convertBalokToAngka(imageBase64, file.mimetype, options);
      console.log('✅ AI service returned:', result ? 'success' : 'empty');

      const processingTime = Date.now() - startTime;

      // Save output
      const outputFile = await fileService.saveTextFile(
        result.notAngka,
        'output',
        '.txt',
        'results'
      );

      // Update conversion record
      await databaseService.updateConversion(conversion.id, {
        status: 'completed',
        output_data: result.notAngka,
        output_file_path: outputFile.filePath,
        accuracy: result.accuracy || 95,
        processing_time_ms: processingTime,
      });

      return {
        success: true,
        data: {
          notAngka: result.notAngka,
          metadata: result.metadata,
        },
        processingTimeMs: processingTime,
        accuracy: result.accuracy,
      };
    } catch (error) {
      const processingTime = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';

      // Update conversion record with error
      await databaseService.updateConversion(conversion.id, {
        status: 'failed',
        error_message: errorMessage,
        processing_time_ms: processingTime,
      });

      return {
        success: false,
        error: errorMessage,
        processingTimeMs: processingTime,
      };
    }
  }

  /**
   * Convert Not Angka (text) to Not Balok (MusicXML)
   */
  async convertAngkaToBalok(
    notAngka: string,
    options?: { key?: string; timeSignature?: string; title?: string; composer?: string },
    userId?: string
  ): Promise<ConversionResult> {
    const startTime = Date.now();

    // Create conversion record
    const conversion = await databaseService.createConversion({
      user_id: userId,
      conversion_type: 'angka-to-balok',
      input_data: notAngka,
    });

    try {
      // Validate input
      if (!notAngka || notAngka.trim().length === 0) {
        throw new Error('Not angka tidak boleh kosong.');
      }

      // Call AI service
      const result = await aiService.convertAngkaToBalok(notAngka, options);

      const processingTime = Date.now() - startTime;

      // Save output MusicXML
      const outputFile = await fileService.saveTextFile(
        result.musicXML,
        options?.title || 'output',
        '.musicxml',
        'results'
      );

      // Update conversion record
      await databaseService.updateConversion(conversion.id, {
        status: 'completed',
        output_data: result.musicXML,
        output_file_path: outputFile.filePath,
        accuracy: 95,
        processing_time_ms: processingTime,
      });

      return {
        success: true,
        data: {
          musicXML: result.musicXML,
          metadata: result.metadata,
        },
        processingTimeMs: processingTime,
        accuracy: 95,
      };
    } catch (error) {
      const processingTime = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';

      // Update conversion record with error
      await databaseService.updateConversion(conversion.id, {
        status: 'failed',
        error_message: errorMessage,
        processing_time_ms: processingTime,
      });

      return {
        success: false,
        error: errorMessage,
        processingTimeMs: processingTime,
      };
    }
  }

  /**
   * Perform Optical Music Recognition
   */
  async performOMR(file: Express.Multer.File, userId?: string): Promise<ConversionResult> {
    const startTime = Date.now();

    // Create conversion record
    const conversion = await databaseService.createConversion({
      user_id: userId,
      conversion_type: 'omr',
      input_file_name: file.originalname,
    });

    try {
      // Validate file
      if (!fileService.validateFileType(file.mimetype, 'image')) {
        throw new Error('Format file tidak didukung. Gunakan PNG, JPG, atau PDF.');
      }

      // Convert to base64 (support PDF)
      let imageBase64: string;
      if (file.mimetype === 'application/pdf') {
        console.log('📄 Detected PDF for OMR. Converting to PNG...');
        if (file.buffer) {
          imageBase64 = await fileService.pdfBufferToBase64(file.buffer);
        } else if (file.path) {
          imageBase64 = await fileService.pdfFileToBase64(file.path);
        } else {
          throw new Error('File data not found');
        }
        file.mimetype = 'image/png';
      } else {
        imageBase64 = fileService.bufferToBase64(file.buffer);
      }

      // Call AI service
      const result = await aiService.performOMR(imageBase64);

      const processingTime = Date.now() - startTime;

      // Save outputs
      const notAngkaFile = await fileService.saveTextFile(
        result.notAngka,
        'omr-output',
        '.txt',
        'results'
      );

      const musicXMLFile = await fileService.saveTextFile(
        result.musicXML,
        'omr-output',
        '.musicxml',
        'results'
      );

      // Update conversion record
      await databaseService.updateConversion(conversion.id, {
        status: 'completed',
        output_data: JSON.stringify({
          notAngka: result.notAngka,
          musicXML: result.musicXML,
        }),
        output_file_path: notAngkaFile.filePath,
        accuracy: 90,
        processing_time_ms: processingTime,
      });

      return {
        success: true,
        data: {
          notAngka: result.notAngka,
          musicXML: result.musicXML,
        },
        processingTimeMs: processingTime,
        accuracy: 90,
      };
    } catch (error) {
      const processingTime = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';

      // Update conversion record with error
      await databaseService.updateConversion(conversion.id, {
        status: 'failed',
        error_message: errorMessage,
        processing_time_ms: processingTime,
      });

      return {
        success: false,
        error: errorMessage,
        processingTimeMs: processingTime,
      };
    }
  }

  /**
   * Get conversion history
   */
  async getHistory(userId?: string, limit?: number, offset?: number) {
    return databaseService.getConversionHistory(userId, limit, offset);
  }

  /**
   * Get single conversion
   */
  async getConversion(id: string) {
    return databaseService.getConversion(id);
  }

  /**
   * Delete conversion
   */
  async deleteConversion(id: string) {
    return databaseService.deleteConversion(id);
  }
}

export const conversionService = new ConversionService();
