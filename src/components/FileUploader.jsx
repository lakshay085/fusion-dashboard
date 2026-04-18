import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { parseFile } from '../utils/dataParser';

function FileUploader({ onNodesAdded }) {
    const [processing, setProcessing] = useState(false);
    const [lastResult, setLastResult] = useState(null);
    const [error, setError] = useState(null);

    const onDrop = useCallback(async (acceptedFiles) => {
        setError(null);
        setProcessing(true);
        setLastResult(null);

        for (const file of acceptedFiles) {
            try {
                const nodes = await parseFile(file);
                if (nodes.length > 0) {
                    onNodesAdded(nodes, file.name);
                    setLastResult({ fileName: file.name, count: nodes.length });
                } else {
                    setError(`No valid data found in ${file.name}. Ensure it has latitude/longitude columns.`);
                }
            } catch (err) {
                setError(`Error processing ${file.name}: ${err.message}`);
            }
        }

        setProcessing(false);
    }, [onNodesAdded]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'text/csv': ['.csv'],
            'application/json': ['.json'],
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
            'application/vnd.ms-excel': ['.xls'],
            'image/jpeg': ['.jpg', '.jpeg'],
            'image/png': ['.png']
        },
        multiple: true
    });

    return (
        <div className="upload-section">
            <div className="sidebar-section-title">Data Ingestion</div>
            <div
                {...getRootProps()}
                className={`dropzone ${isDragActive ? 'active' : ''}`}
            >
                <input {...getInputProps()} />
                <div className="dropzone-icon">
                    {processing ? '⏳' : isDragActive ? '📥' : '📂'}
                </div>
                <div className="dropzone-text">
                    {processing
                        ? 'Processing files...'
                        : isDragActive
                            ? 'Drop files here'
                            : 'Drag & drop files here'
                    }
                </div>
                <div className="dropzone-hint">
                    CSV • Excel • JSON • JPEG / JPG
                </div>
            </div>

            {lastResult && (
                <div className="upload-progress">
                    ✅ <span>{lastResult.fileName} — {lastResult.count} node{lastResult.count !== 1 ? 's' : ''} added to map</span>
                </div>
            )}

            {error && (
                <div className="upload-progress" style={{ color: 'var(--imint-color)' }}>
                    ⚠️ <span>{error}</span>
                </div>
            )}
        </div>
    );
}

export default FileUploader;
