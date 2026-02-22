import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { env } from '../config/env';
import { ALLOWED_FILE_TYPES, FILE_EXTENSIONS } from '../models/File';

export class FileService {
  private uploadDir: string;

  constructor() {
    this.uploadDir = env.UPLOAD_DIR;
    this.ensureUploadDir();
  }

  /**
   * Ensure upload directory exists
   */
  private ensureUploadDir() {
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  /**
   * Validate file type
   */
  validateFileType(mimeType: string, category: keyof typeof ALLOWED_FILE_TYPES): boolean {
    return ALLOWED_FILE_TYPES[category].includes(mimeType);
  }

  /**
   * Validate file size
   */
  validateFileSize(size: number): boolean {
    return size <= env.MAX_FILE_SIZE;
  }

  /**
   * Convert file to Base64
   */
  async fileToBase64(filePath: string): Promise<string> {
    const fileBuffer = await fs.promises.readFile(filePath);
    return fileBuffer.toString('base64');
  }

  /**
   * Convert buffer to Base64
   */
  bufferToBase64(buffer: Buffer): string {
    return buffer.toString('base64');
  }

  /**
   * Convert PDF file (path) to PNG base64 (first page)
   * Uses pdf-poppler to render PDF to image
   */
  async pdfFileToBase64(filePath: string): Promise<string> {
    try {
      // Dynamic import
      const pdfPoppler = await import('pdf-poppler');
      const sharpModule = await import('sharp');
      const sharp = sharpModule.default;

      // Create temp output path
      const tempDir = path.join(this.uploadDir, 'temp');
      if (!fs.existsSync(tempDir)) {
        fs.mkdirSync(tempDir, { recursive: true });
      }

      const baseName = `pdf-${uuidv4()}`;
      const outputPath = path.join(tempDir, baseName);

      // Convert PDF first page to PNG
      const opts = {
        format: 'png',
        out_dir: tempDir,
        out_prefix: baseName,
        page: 1,
        scale: 2048, // Higher resolution for better OCR
      };

      await pdfPoppler.convert(filePath, opts);

      // pdf-poppler creates file with -1.png suffix for page 1
      const pngPath = path.join(tempDir, `${baseName}-1.png`);

      if (!fs.existsSync(pngPath)) {
        throw new Error('PDF conversion produced no output');
      }

      // Read the PNG and convert to base64
      const pngBuffer = await fs.promises.readFile(pngPath);

      // Cleanup temp file
      await fs.promises.unlink(pngPath).catch(() => {});

      return pngBuffer.toString('base64');

    } catch (err: any) {
      const msg = err?.message || String(err);
      
      // Check if poppler is not installed
      if (msg.includes('poppler') || msg.includes('pdftoppm') || msg.includes('ENOENT')) {
        throw new Error(
          'PDF conversion requires Poppler. Install from: https://github.com/oschwartz10612/poppler-windows/releases ' +
          'and add to PATH. Or convert your PDF to PNG/JPG image first.'
        );
      }
      
      throw new Error(`PDF conversion failed: ${msg}`);
    }
  }

  /**
   * Convert PDF buffer to PNG base64 (first page)
   */
  async pdfBufferToBase64(buffer: Buffer): Promise<string> {
    try {
      // Save buffer to temp file first
      const tempDir = path.join(this.uploadDir, 'temp');
      if (!fs.existsSync(tempDir)) {
        fs.mkdirSync(tempDir, { recursive: true });
      }

      const tempPdfPath = path.join(tempDir, `temp-${uuidv4()}.pdf`);
      await fs.promises.writeFile(tempPdfPath, buffer);

      try {
        // Use file-based conversion
        const result = await this.pdfFileToBase64(tempPdfPath);
        
        // Cleanup temp PDF
        await fs.promises.unlink(tempPdfPath).catch(() => {});
        
        return result;
      } catch (err) {
        // Cleanup temp PDF on error
        await fs.promises.unlink(tempPdfPath).catch(() => {});
        throw err;
      }

    } catch (err: any) {
      throw err;
    }
  }

  /**
   * Save file from Base64
   */
  async saveFromBase64(
    base64Data: string,
    fileName: string,
    subDir?: string
  ): Promise<{ filePath: string; fileName: string }> {
    const buffer = Buffer.from(base64Data, 'base64');
    const uniqueFileName = `${uuidv4()}-${fileName}`;
    const targetDir = subDir ? path.join(this.uploadDir, subDir) : this.uploadDir;

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const filePath = path.join(targetDir, uniqueFileName);
    await fs.promises.writeFile(filePath, buffer);

    return { filePath, fileName: uniqueFileName };
  }

  /**
   * Save uploaded file
   */
  async saveUploadedFile(
    file: Express.Multer.File,
    subDir?: string
  ): Promise<{ filePath: string; fileName: string }> {
    const uniqueFileName = `${uuidv4()}-${file.originalname}`;
    const targetDir = subDir ? path.join(this.uploadDir, subDir) : this.uploadDir;

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const filePath = path.join(targetDir, uniqueFileName);
    await fs.promises.writeFile(filePath, file.buffer);

    return { filePath, fileName: uniqueFileName };
  }

  /**
   * Save text content as file
   */
  async saveTextFile(
    content: string,
    fileName: string,
    extension: string,
    subDir?: string
  ): Promise<{ filePath: string; fileName: string }> {
    const uniqueFileName = `${uuidv4()}-${fileName}${extension}`;
    const targetDir = subDir ? path.join(this.uploadDir, subDir) : this.uploadDir;

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const filePath = path.join(targetDir, uniqueFileName);
    await fs.promises.writeFile(filePath, content, 'utf-8');

    return { filePath, fileName: uniqueFileName };
  }

  /**
   * Read file content
   */
  async readFile(filePath: string): Promise<string> {
    return fs.promises.readFile(filePath, 'utf-8');
  }

  /**
   * Read file as buffer
   */
  async readFileBuffer(filePath: string): Promise<Buffer> {
    return fs.promises.readFile(filePath);
  }

  /**
   * Delete file
   */
  async deleteFile(filePath: string): Promise<void> {
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
    }
  }

  /**
   * Get file info
   */
  async getFileInfo(filePath: string): Promise<{ size: number; exists: boolean }> {
    try {
      const stats = await fs.promises.stat(filePath);
      return { size: stats.size, exists: true };
    } catch {
      return { size: 0, exists: false };
    }
  }

  /**
   * Get file extension from mime type
   */
  getExtensionFromMime(mimeType: string): string {
    return FILE_EXTENSIONS[mimeType as keyof typeof FILE_EXTENSIONS] || '.bin';
  }

  /**
   * Clean up old files (older than specified hours)
   */
  async cleanupOldFiles(hours: number = 24): Promise<number> {
    let deletedCount = 0;
    const cutoffTime = Date.now() - hours * 60 * 60 * 1000;

    const processDir = async (dir: string) => {
      const items = await fs.promises.readdir(dir, { withFileTypes: true });

      for (const item of items) {
        const itemPath = path.join(dir, item.name);

        if (item.isDirectory()) {
          await processDir(itemPath);
        } else {
          const stats = await fs.promises.stat(itemPath);
          if (stats.mtimeMs < cutoffTime) {
            await fs.promises.unlink(itemPath);
            deletedCount++;
          }
        }
      }
    };

    await processDir(this.uploadDir);
    return deletedCount;
  }
}

export const fileService = new FileService();
