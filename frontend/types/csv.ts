export interface UploadedFile {
  file: File;
  fileName: string;
  fileSize: number;
  fileType: string;
}

export interface CsvPreview {
  headers: string[];
  rows: Record<string, string>[];
}