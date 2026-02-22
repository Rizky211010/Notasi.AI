export interface FileRecord {
  id: string;
  conversion_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  file_path: string;
  created_at: Date;
}

export interface CreateFileDTO {
  conversion_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  file_path: string;
}

export const ALLOWED_FILE_TYPES = {
  image: ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'],
  audio: ['audio/midi', 'audio/x-midi'],
  document: ['application/xml', 'text/xml', 'text/plain', 'application/json'],
};

export const FILE_EXTENSIONS = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'application/pdf': '.pdf',
  'audio/midi': '.mid',
  'audio/x-midi': '.mid',
  'application/xml': '.xml',
  'text/xml': '.xml',
  'text/plain': '.txt',
  'application/json': '.json',
};
