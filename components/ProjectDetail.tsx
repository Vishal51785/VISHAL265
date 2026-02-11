
import React, { useState } from 'react';
import { DesignProject } from '../types';

interface ProjectDetailProps {
  project: DesignProject;
  onBack: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  const [showBefore, setShowBefore] = useState(false);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-semibold transition-colors"
        >
          <i className="fa-solid fa-arrow-left"></i>
          Back to Dashboard
        </button>
        <div className="flex gap-3">
          <button className="p-3 bg-white border rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
            <i className="fa-solid fa-share-nodes text-gray-600"></i>
          </button>
          <button className="p-3 bg-white border rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
            <i className="fa-solid fa-download text-gray-600"></i>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[2rem] border overflow-hidden shadow-lg relative group">
            <img 
              src={showBefore ? project.originalImageUrl : (project.redesignedImageUrl || project.originalImageUrl)} 
              alt="Design Preview" 
              className="w-full h-full object-cover aspect-video transition-all duration-500"
            />
            
            <div className="absolute top-6 left-6 flex gap-2">
              <span className={`px-4 py-2 rounded-xl text-sm font-bold text-white shadow-xl backdrop-blur-md ${showBefore ? 'bg-orange-600' : 'bg-indigo-600'}`}>
                {showBefore ? 'ORIGINAL VIEW' : 'AI REDESIGN'}
              </span>
              <span className="px-4 py-2 rounded-xl bg-black/40 text-white text-sm font-bold backdrop-blur-md shadow-xl uppercase">
                {project.style}
              </span>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-2xl flex items-center gap-2 border border-white/50">
               <button 
                onMouseDown={() => setShowBefore(true)}
                onMouseUp={() => setShowBefore(false)}
                onMouseLeave={() => setShowBefore(false)}
                className="px-6 py-2 rounded-xl font-bold text-sm bg-gray-100 hover:bg-gray-200 transition-all text-gray-700"
               >
                 Hold to see Original
               </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border shadow-sm space-y-4">
            <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-xl text-indigo-700 font-semibold text-sm">
                <i className="fa-solid fa-palette"></i>
                Style: {project.style}
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-xl text-emerald-700 font-semibold text-sm">
                <i className="fa-solid fa-calendar"></i>
                Generated: {project.createdAt.toLocaleDateString()}
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-xl text-amber-700 font-semibold text-sm">
                <i className="fa-solid fa-check-double"></i>
                Status: Completed
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              This space has been transformed using the {project.style} style template. The AI has intelligently processed the room boundaries and suggested contemporary furniture layouts and color palettes to maximize aesthetics and functional flow.
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <section className="bg-white p-8 rounded-[2rem] border shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <i className="fa-solid fa-magnifying-glass text-indigo-600"></i>
              Detected Elements
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.detectedObjects.map((obj, i) => (
                <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-indigo-100 hover:text-indigo-700 transition-all cursor-default">
                  {obj}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <i className="fa-solid fa-cart-shopping text-emerald-600"></i>
              Recommended Items
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {project.recommendations.length > 0 ? (
                project.recommendations.map((item) => (
                  <a 
                    key={item.id} 
                    href={item.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 bg-white border rounded-2xl hover:shadow-md transition-all group"
                  >
                    <img src={item.imageUrl} alt={item.title} className="w-16 h-16 rounded-xl object-cover bg-gray-50" />
                    <div className="flex-grow min-w-0">
                      <p className="font-bold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">{item.title}</p>
                      <p className="text-sm font-bold text-emerald-600">{item.price}</p>
                    </div>
                    <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-indigo-500 transition-all group-hover:translate-x-1"></i>
                  </a>
                ))
              ) : (
                <div className="p-8 text-center bg-gray-50 border-2 border-dashed rounded-2xl">
                  <p className="text-sm text-gray-400">Loading personalized suggestions...</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
