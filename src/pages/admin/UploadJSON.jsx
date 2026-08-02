import { useState, useRef } from 'react';
import { weatherService } from '../../services/weatherService';
import toast from 'react-hot-toast';

const UploadJSON = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef(null);

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;
    if (selectedFile.type !== 'application/json' && !selectedFile.name.endsWith('.json')) {
      toast.error('Only JSON files are allowed.');
      return;
    }
    setFile(selectedFile);
    setResult(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFileSelect(f);
  };

  const handleUpload = async () => {
    if (!file) return toast.error('Please select a JSON file.');
    setUploading(true);
    setProgress(0);
    setResult(null);
    try {
      const data = await weatherService.uploadFile(file, (ev) => {
        setProgress(Math.round((ev.loaded / ev.total) * 100));
      });
      setResult(data);
      toast.success(data.message);
      setFile(null);
      setProgress(0);
    } catch (err) {
      const msg = err.response?.data?.message || 'Upload failed.';
      const errors = err.response?.data?.errors;
      toast.error(msg);
      setResult({ success: false, message: msg, data: { errors } });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="animate-fade-in max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Upload Weather Data</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Upload a JSON file containing weather time-series data for a Sri Lankan location.
        </p>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && fileRef.current?.click()}
        className={`card border-2 border-dashed cursor-pointer text-center py-16 transition-all duration-300 ${
          dragOver
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10'
            : file
            ? 'border-green-500 bg-green-50 dark:bg-green-900/10'
            : 'border-slate-300 dark:border-dark-border hover:border-primary-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
        }`}
      >
        <div className="text-5xl mb-4">{file ? '📄' : '📤'}</div>
        {file ? (
          <>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">{file.name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {(file.size / 1024).toFixed(1)} KB — Click to change
            </p>
          </>
        ) : (
          <>
            <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">
              Drop your JSON file here
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              or <span className="text-primary-500 underline">click to browse</span>
            </p>
            <p className="text-xs text-slate-400 mt-3">Max 50MB · JSON format only</p>
          </>
        )}
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={(e) => handleFileSelect(e.target.files[0])}
          id="file-upload-input"
        />
      </div>

      {/* JSON Format guide */}
      <div className="card mt-4 bg-slate-800/50">
        <h3 className="text-sm font-semibold text-slate-300 mb-2">📋 Expected JSON Format</h3>
        <pre className="text-xs text-slate-400 overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed">
{`[
  {
    "location": "Colombo",
    "district": "Colombo",
    "province": "Western Province",
    "latitude": 6.9271,
    "longitude": 79.8612,
    "date": "2024-01-15",
    "temperature": 28.5,
    "humidity": 78,
    "rainfall": 12.3,
    "windSpeed": 15.2,
    "pressure": 1012.5,
    "source": "Department of Meteorology"
  }
]`}
        </pre>
      </div>

      {/* Upload progress */}
      {uploading && (
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-600 dark:text-slate-400">Uploading...</span>
            <span className="text-sm font-semibold text-primary-500">{progress}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Upload button */}
      <div className="mt-4 flex gap-3">
        <button
          id="upload-submit-btn"
          onClick={handleUpload}
          disabled={!file || uploading}
          className="btn-primary flex-1 py-3"
        >
          {uploading ? '⏳ Uploading...' : '📤 Upload File'}
        </button>
        {file && !uploading && (
          <button onClick={() => { setFile(null); setResult(null); }} className="btn-secondary px-4">
            ✕ Clear
          </button>
        )}
      </div>

      {/* Result */}
      {result && (
        <div className={`mt-6 card border-2 ${result.success ? 'border-green-500/30 bg-green-50 dark:bg-green-900/10' : 'border-red-500/30 bg-red-50 dark:bg-red-900/10'}`}>
          <div className="flex items-start gap-3">
            <span className="text-2xl">{result.success ? '✅' : '❌'}</span>
            <div className="flex-1">
              <p className="font-semibold text-slate-900 dark:text-white">{result.message}</p>
              {result.data && result.success && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                  {[
                    { label: 'Total in File', value: result.data.totalInFile, color: 'blue' },
                    { label: 'Inserted', value: result.data.insertedCount, color: 'green' },
                    { label: 'Duplicates', value: result.data.duplicateCount, color: 'yellow' },
                    { label: 'Errors', value: result.data.errorCount, color: 'red' },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="bg-white/50 dark:bg-white/5 rounded-xl p-3 text-center">
                      <p className="text-2xl font-black text-slate-900 dark:text-white">{value}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                    </div>
                  ))}
                </div>
              )}
              {result.data?.errors?.length > 0 && (
                <div className="mt-3">
                  <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-2">Validation Errors:</p>
                  <ul className="space-y-1">
                    {result.data.errors.map((err, i) => (
                      <li key={i} className="text-xs text-red-700 dark:text-red-300 font-mono">
                        Row {err.row}: {err.message}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadJSON;
