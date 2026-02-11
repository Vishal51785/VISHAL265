
import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import DesignStudio from './components/DesignStudio';
import ProjectDetail from './components/ProjectDetail';
import { DesignProject } from './types';
import { MOCK_PROJECTS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'studio' | 'detail'>('dashboard');
  const [projects, setProjects] = useState<DesignProject[]>(MOCK_PROJECTS as any);
  const [selectedProject, setSelectedProject] = useState<DesignProject | null>(null);

  const navigateToDashboard = useCallback(() => {
    setView('dashboard');
    setSelectedProject(null);
  }, []);

  const navigateToStudio = useCallback(() => {
    setView('studio');
  }, []);

  const navigateToDetail = useCallback((project: DesignProject) => {
    setSelectedProject(project);
    setView('detail');
  }, []);

  const addNewProject = useCallback((project: DesignProject) => {
    setProjects(prev => [project, ...prev]);
    setSelectedProject(project);
    setView('detail');
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        onHome={navigateToDashboard} 
        onStudio={navigateToStudio}
        activeView={view} 
      />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {view === 'dashboard' && (
          <Dashboard 
            projects={projects} 
            onSelectProject={navigateToDetail}
            onNewProject={navigateToStudio}
          />
        )}

        {view === 'studio' && (
          <DesignStudio onProjectComplete={addNewProject} />
        )}

        {view === 'detail' && selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onBack={navigateToDashboard} 
          />
        )}
      </main>

      <footer className="bg-white border-t py-6">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>&copy; 2025 AI-Powered Interior Design. Developed by Vishal Benbansi (Roll No.: 265).</p>
          <p className="mt-1">Powered by Gemini AI, OpenCV, and DL4J Concepts.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
