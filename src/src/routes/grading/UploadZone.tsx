import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X } from 'lucide-react';

interface UploadedFile {
  file: File;
  preview: string;
}

interface UploadZoneProps {
  onUpload?: (files: UploadedFile[]) => void;
  maxFiles?: number;
  accept?: Record<string, string[]>;
}

export const UploadZone: React.FC<UploadZoneProps> = ({
  onUpload,
  maxFiles = 10,
  accept = {
    'application/pdf': ['.pdf'],
    'image/*': ['.jpg', '.jpeg', '.png', '.gif'],
  }
}) => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [ocrProgress, setOcrProgress] = useState<Record<string, number>>({});

  const onDrop = useCallback((acceptedFiles: File[]) => {
    // Process files directly without intermediate variables
    acceptedFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setUploadedFiles(prev => [...prev, { file, preview: result }]);
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept,
    maxFiles,
  });

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (uploadedFiles.length === 0) return;

    setUploading(true);

    // Simulate upload and OCR processing
    for (let i = 0; i < uploadedFiles.length; i++) {
      const file = uploadedFiles[i];
      setOcrProgress(prev => ({ ...prev, [file.file.name]: 0 }));

      // Simulate OCR progress
      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise(resolve => setTimeout(resolve, 300));
        setOcrProgress(prev => ({ ...prev, [file.file.name]: progress }));
      }
    }

    setUploading(false);

    if (onUpload) {
      onUpload(uploadedFiles);
    }
  };

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-all duration-300 ease-in-out
          ${isDragActive && !isDragReject
            ? 'border-indigo-500 bg-indigo-50'
            : isDragReject
              ? 'border-red-500 bg-red-50'
              : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'
          }
        `}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center">
          <div className={`
            w-16 h-16 rounded-full flex items-center justify-center mb-4
            ${isDragActive ? 'bg-indigo-100' : 'bg-gray-100'}
          `}>
            <Upload className={`w-8 h-8 ${isDragActive ? 'text-indigo-600' : 'text-gray-400'}`} />
          </div>

          <p className="text-lg font-medium text-gray-700 mb-1">
            {isDragActive
              ? 'Drop the files here...'
              : isDragReject
                ? 'File type not accepted'
                : 'Drag & drop files here'}
          </p>
          <p className="text-sm text-gray-500">
            or click to browse (PDF, JPG, PNG)
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Max {maxFiles} files
          </p>
        </div>
      </div>

      {/* File List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700">
            Uploaded Files ({uploadedFiles.length})
          </h3>

          {uploadedFiles.map((item, index) => (
            <div
              key={`${item.file.name}-${index}`}
              className="flex items-center gap-3 p-3 bg-white rounded-lg border"
            >
              <div className="flex-shrink-0">
                <FileText className="w-8 h-8 text-indigo-500" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {item.file.name}
                </p>
                <p className="text-xs text-gray-500">
                  {(item.file.size / 1024).toFixed(1)} KB
                </p>

                {/* OCR Progress */}
                {ocrProgress[item.file.name] !== undefined && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>OCR Processing</span>
                      <span>{ocrProgress[item.file.name]}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${ocrProgress[item.file.name]}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => removeFile(index)}
                className="flex-shrink-0 p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          ))}

          {/* Upload Button */}
          <button
            onClick={handleUpload}
            disabled={uploading}
            className={`
              w-full py-3 rounded-lg font-medium text-white transition-all
              ${uploading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700'
              }
            `}
          >
            {uploading ? 'Processing...' : `Upload ${uploadedFiles.length} file(s)`}
          </button>
        </div>
      )}
    </div>
  );
};