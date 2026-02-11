import React, { useState, useCallback, useRef } from 'react';
import { InteriorStyle, DesignProject } from '../types';
import { INTERIOR_STYLES } from '../constants';
import { generateRedesign, analyzeImage } from '../services/geminiService';

interface DesignStudioProps {
  onProjectComplete: (p: DesignProject) => void;
}

const DesignStudio: React.FC<DesignStudioProps> = ({ onProjectComplete }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [image, setImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<InteriorStyle>(InteriorStyle.MODERN);
  const [projectName, setProjectName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setError(null);

    if (!file) return;

    // 1. Validate File Type
    const validImageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
    if (!validImageTypes.includes(file.type)) {
      setError("Invalid file type. Please upload a valid image (JPEG, PNG, or WebP).");
      // Reset input so user can try again
      if (e.target) e.target.value = '';
      return;
    }

    // 2. Validate File Size (Gemini typically handles up to 4MB well for quick generation)
    const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4MB
    if (file.size > MAX_FILE_SIZE) {
      setError("Image is too heavy! Please select a photo smaller than 4MB.");
      if (e.target) e.target.value = '';
      return;
    }

    // 3. Process File
    const reader = new FileReader();
    
    reader.onloadstart = () => {
      setIsLoading(true);
    };

    reader.onloadend = () => {
      setIsLoading(false);
      if (reader.result) {
        setImage(reader.result as string);
        setStep(2);
        setError(null);
      }
    };

    reader.onerror = () => {
      setIsLoading(false);
      setError("An error occurred while reading your file. Please try again or use a different image.");
    };

    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!image) {
      setError("Please upload a room photo first.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Strip the data:image/xxx;base64, prefix for the API
      const base64Parts = image.split(',');
      if (base64Parts.length < 2) {
        throw new Error("Invalid image data format.");
      }
      const base64 = base64Parts[1];
      
      // Run analysis and redesign in parallel for speed
      const [resultImageUrl, analysis] = await Promise.all([
        generateRedesign(base64, selectedStyle),
        analyzeImage(base64)
      ]);

      const newProject: DesignProject = {
        id: Math.random().toString(36).substr(2, 9),
        name: projectName.trim() || 'New Design Project',
        originalImageUrl: image,
        redesignedImageUrl: resultImageUrl,
        style: selectedStyle,
        detectedObjects: analysis.detectedObjects,
        recommendations: analysis.recommendations,
        createdAt: new Date()
      };

      onProjectComplete(newProject);
    } catch (err: any) {
      console.error("Design Studio Error:", err);
      if (err.message?.includes("quota") || err.message?.includes("429")) {
        setError("The AI server is currently busy. Please wait a minute and try again.");
      } else if (err.message?.includes("API_KEY")) {
        setError("AI configuration error. Please ensure the service is properly initialized.");
      } else {
        setError("Oops! Something went wrong while redesigning. Please try again with a clearer photo.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-fadeIn">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Design Studio</h2>
          <p className="text-gray-500">Step {step}: {step === 1 ? 'Upload Photo' : step === 2 ? 'Select Style' : 'Finalizing'}</p>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3].map(s => (
            <div 
              key={s} 
              className={`w-3 h-3 rounded-full transition-all duration-500 ${step >= s ? 'bg-indigo-600 w-8' : 'bg-gray-200'}`} 
            />
          ))}
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex items-center gap-3 animate-shake">
          <i className="fa-solid fa-triangle-exclamation text-lg"></i>
          <div className="flex-1 font-medium">{error}</div>
          <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      )}

      {step === 1 && (
        <div 
          className={`bg-white border-2 border-dashed rounded-3xl p-16 text-center shadow-sm transition-all cursor-pointer ${
            isLoading ? 'opacity-50 pointer-events-none' : 'hover:border-indigo-300 border-gray-200'
          }`} 
          onClick={() => !isLoading && fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
          />
          <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600">
            {isLoading ? (
              <i className="fa-solid fa-spinner fa-spin text-4xl"></i>
            ) : (
              <i className="fa-solid fa-cloud-arrow-up text-4xl"></i>
            )}
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Upload your room photo</h3>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">
            Upload a clear photo of your space (JPG, PNG, WebP). Max file size 4MB.
          </p>
          <button 
            disabled={isLoading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-indigo-100 disabled:bg-gray-400"
          >
            {isLoading ? 'Reading File...' : 'Select Photo'}
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border overflow-hidden shadow-sm aspect-video relative group">
              <img src={image!} alt="Room preview" className="w-full h-full object-cover" />
              <button 
                onClick={() => setStep(1)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white px-4 py-2 rounded-xl text-sm font-semibold backdrop-blur-md transition-all"
              >
                Change Photo
              </button>
            </div>
            
            <div className="bg-white rounded-3xl border p-6 shadow-sm">
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Project Name</label>
              <input 
                type="text" 
                placeholder="e.g. My Dream Living Room"
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold text-gray-900">Choose Interior Style</h4>
            <div className="grid grid-cols-1 gap-4 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
              {INTERIOR_STYLES.map(style => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                    selectedStyle === style.id 
                    ? 'border-indigo-600 bg-indigo-50 ring-4 ring-indigo-50' 
                    : 'border-gray-100 hover:border-indigo-200 bg-white'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${style.color}`}>
                    {style.icon}
                  </div>
                  <div className="flex-grow">
                    <p className="font-bold text-gray-900">{style.name}</p>
                    <p className="text-xs text-gray-500">{style.description}</p>
                  </div>
                  {selectedStyle === style.id && (
                    <i className="fa-solid fa-circle-check text-indigo-600"></i>
                  )}
                </button>
              ))}
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isLoading}
              className={`w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-xl ${
                isLoading 
                ? 'bg-indigo-400 cursor-not-allowed text-white' 
                : 'bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95 shadow-indigo-100'
              }`}
            >
              {isLoading ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin"></i>
                  AI is Redesigning...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                  Generate Redesign
                </>
              )}
            </button>
            <p className="text-center text-xs text-gray-400 italic">This may take 10-20 seconds.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DesignStudio;