import { useState } from "react";
import ProjectsSidebar from "./components/ProjectsSidebar";
import NewProject from "./components/NewProject.jsx";

function App() {
  const [showNewProject, setShowNewProject] = useState(false);
  const [projects, setProjects] = useState([]);

  const handleAddProject = (newProject) => {
    const today = new Date();
    const dueDate = new Date(newProject.dueDate);
    const isOverdue = dueDate < today;
    
    const project = {
      id: Date.now().toString(),
      ...newProject,
      status: isOverdue ? 'overdue' : 'in-progress',
      createdAt: new Date().toISOString()
    };
    setProjects(prev => [...prev, project]);
    setShowNewProject(false);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex">
      {/* <h1 className="my-8 text-center text-5xl font-bold">Hello World</h1> */}
      <ProjectsSidebar 
        projects={projects}
        onAddProjectClick={() => setShowNewProject(true)}
      />
      {showNewProject && (
        <NewProject 
          onSave={handleAddProject}
          onCancel={() => setShowNewProject(false)}
        />
      )}
    </main>
  );
}

export default App;
