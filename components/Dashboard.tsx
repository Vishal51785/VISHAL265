import React from 'react';
import { DesignProject } from '../types';

interface DashboardProps {
  projects: DesignProject[];
  onSelectProject: (p: DesignProject) => void;
  onNewProject: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ projects, onSelectProject, onNewProject }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Welcome Back, Vishal</h2>
          <p className="text-gray-500 mt-1">Visualize your space with cutting-edge AI technology.</p>
        </div>
        <button 
          onClick={onNewProject}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-indigo-200 active:scale-95"
        >
          <i className="fa-solid fa-plus"></i>
          New Project
        </button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-folder-open text-xl"></i>
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Projects</p>
            <p className="text-xl font-bold">{projects.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-wand-magic-sparkles text-xl"></i>
          </div>
          <div>
            <p className="text-sm text-gray-500">AI Redesigns</p>
            <p className="text-xl font-bold">{projects.filter(p => p.redesignedImageUrl).length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-star text-xl"></i>
          </div>
          <div>
            <p className="text-sm text-gray-500">Average Rating</p>
            <p className="text-xl font-bold">4.8/5</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-cart-shopping text-xl"></i>
          </div>
          <div>
            <p className="text-sm text-gray-500">Rec. Products</p>
            <p className="text-xl font-bold">24</p>
          </div>
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Recent Projects</h3>
          <button className="text-indigo-600 font-semibold hover:underline">View All</button>
        </div>

        {projects.length === 0 ? (
          <div className="bg-white border-2 border-dashed rounded-3xl p-12 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-images text-gray-400 text-3xl"></i>
            </div>
            <p className="text-gray-500 text-lg">No projects yet. Start your first interior design transformation!</p>
            <button 
              onClick={onNewProject}
              className="mt-4 text-indigo-600 font-bold hover:text-indigo-700"
            >
              Start Designing →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div 
                key={project.id} 
                onClick={() => onSelectProject(project)}
                className="group bg-white rounded-3xl border overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer relative"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img 
                    src={project.redesignedImageUrl || project.originalImageUrl} 
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-md ${
                      project.redesignedImageUrl ? 'bg-indigo-600' : 'bg-gray-500'
                    }`}>
                      {project.redesignedImageUrl ? 'Redesigned' : 'Draft'}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg text-gray-900">{project.name}</h4>
                    <span className="text-xs text-gray-400 font-medium">
                      {project.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <i className="fa-solid fa-layer-group text-indigo-500"></i>
                    <span>{project.style} Style</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;