import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X } from 'lucide-react';
export const UploadZone = ({ onUpload, maxFiles = 10, accept = {
    'application/pdf': ['.pdf'],
    'image/*': ['.jpg', '.jpeg', '.png', '.gif'],
} }) => {
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [ocrProgress, setOcrProgress] = useState({});
    const onDrop = useCallback((acceptedFiles) => {
        // Process files directly without intermediate variables
        acceptedFiles.forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result;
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
    const removeFile = (index) => {
        setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    };
    const handleUpload = async () => {
        if (uploadedFiles.length === 0)
            return;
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
    return (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { ...getRootProps(), className: `
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-all duration-300 ease-in-out
          ${isDragActive && !isDragReject
                    ? 'border-indigo-500 bg-indigo-50'
                    : isDragReject
                        ? 'border-red-500 bg-red-50'
                        : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'}
        `, children: [_jsx("input", { ...getInputProps() }), _jsxs("div", { className: "flex flex-col items-center", children: [_jsx("div", { className: `
            w-16 h-16 rounded-full flex items-center justify-center mb-4
            ${isDragActive ? 'bg-indigo-100' : 'bg-gray-100'}
          `, children: _jsx(Upload, { className: `w-8 h-8 ${isDragActive ? 'text-indigo-600' : 'text-gray-400'}` }) }), _jsx("p", { className: "text-lg font-medium text-gray-700 mb-1", children: isDragActive
                                    ? 'Drop the files here...'
                                    : isDragReject
                                        ? 'File type not accepted'
                                        : 'Drag & drop files here' }), _jsx("p", { className: "text-sm text-gray-500", children: "or click to browse (PDF, JPG, PNG)" }), _jsxs("p", { className: "text-xs text-gray-400 mt-2", children: ["Max ", maxFiles, " files"] })] })] }), uploadedFiles.length > 0 && (_jsxs("div", { className: "space-y-3", children: [_jsxs("h3", { className: "text-sm font-semibold text-gray-700", children: ["Uploaded Files (", uploadedFiles.length, ")"] }), uploadedFiles.map((item, index) => (_jsxs("div", { className: "flex items-center gap-3 p-3 bg-white rounded-lg border", children: [_jsx("div", { className: "flex-shrink-0", children: _jsx(FileText, { className: "w-8 h-8 text-indigo-500" }) }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsx("p", { className: "text-sm font-medium text-gray-900 truncate", children: item.file.name }), _jsxs("p", { className: "text-xs text-gray-500", children: [(item.file.size / 1024).toFixed(1), " KB"] }), ocrProgress[item.file.name] !== undefined && (_jsxs("div", { className: "mt-2", children: [_jsxs("div", { className: "flex justify-between text-xs text-gray-500 mb-1", children: [_jsx("span", { children: "OCR Processing" }), _jsxs("span", { children: [ocrProgress[item.file.name], "%"] })] }), _jsx("div", { className: "w-full bg-gray-200 rounded-full h-1.5", children: _jsx("div", { className: "bg-indigo-600 h-1.5 rounded-full transition-all duration-300", style: { width: `${ocrProgress[item.file.name]}%` } }) })] }))] }), _jsx("button", { onClick: () => removeFile(index), className: "flex-shrink-0 p-1 hover:bg-gray-100 rounded", children: _jsx(X, { className: "w-5 h-5 text-gray-400" }) })] }, `${item.file.name}-${index}`))), _jsx("button", { onClick: handleUpload, disabled: uploading, className: `
              w-full py-3 rounded-lg font-medium text-white transition-all
              ${uploading
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700'}
            `, children: uploading ? 'Processing...' : `Upload ${uploadedFiles.length} file(s)` })] }))] }));
};
