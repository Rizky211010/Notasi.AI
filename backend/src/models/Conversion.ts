export type ConversionType = 'balok-to-angka' | 'angka-to-balok' | 'omr';
export type ConversionStatus = 'processing' | 'completed' | 'failed';

export interface Conversion {
  id: string;
  user_id: string | null;
  conversion_type: ConversionType;
  input_file_name: string | null;
  input_data: string | null;
  output_data: string | null;
  output_file_path: string | null;
  status: ConversionStatus;
  accuracy: number | null;
  error_message: string | null;
  processing_time_ms: number | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateConversionDTO {
  user_id?: string;
  conversion_type: ConversionType;
  input_file_name?: string;
  input_data?: string;
}

export interface ConversionResponse {
  id: string;
  conversion_type: ConversionType;
  status: ConversionStatus;
  input_file_name: string | null;
  output_data: string | null;
  accuracy: number | null;
  processing_time_ms: number | null;
  created_at: Date;
}

// AI Request/Response types
export interface BalokToAngkaRequest {
  file?: Express.Multer.File;
  imageBase64?: string;
  options?: {
    key?: string; // e.g., "C", "G", "F"
    timeSignature?: string; // e.g., "4/4", "3/4"
    includeMetadata?: boolean;
  };
}

export interface AngkaToBalokRequest {
  notAngka: string;
  options?: {
    key?: string;
    timeSignature?: string;
    title?: string;
    composer?: string;
  };
}

export interface ConversionResult {
  success: boolean;
  data?: {
    notAngka?: string;
    musicXML?: string;
    midi?: string;
    metadata?: {
      title?: string;
      composer?: string;
      key?: string;
      timeSignature?: string;
      tempo?: number;
    };
  };
  error?: string;
  processingTimeMs: number;
  accuracy?: number;
}
