export default function ProjectsSidebar({ projects, onAddProjectClick }) {
  // Calculate project counts based on status
  const projectCounts = {
    'all-projects': projects.length,
    'in-progress': projects.filter(p => p.status === 'in-progress').length,
    'completed': projects.filter(p => p.status === 'completed' || p.status === 'overdue').length
  };

  const getStatusInfo = (project) => {
    const today = new Date();
    const dueDate = new Date(project.dueDate);
    const isOverdue = dueDate < today;
    
    if (project.status === 'overdue' || isOverdue) {
      return {
        text: 'Due Date Passed',
        className: 'bg-red-100 text-red-800'
      };
    } else if (project.status === 'completed') {
      return {
        text: 'Completed',
        className: 'bg-green-100 text-green-800'
      };
    } else {
      return {
        text: project.dueDate,
        className: 'bg-blue-100 text-blue-800'
      };
    }
  };
  return (
    <aside className="w-80 bg-white border-r border-gray-200 min-h-screen shadow-sm">
      {/* Header Section */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Your Projects
        </h2>
        <p className="text-sm text-gray-500">
          Manage and organize your projects
        </p>
      </div>

      {/* Add Project Button */}
      <div className="p-6">
        <button 
          onClick={onAddProjectClick}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 shadow-sm"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span>Add Project</span>
        </button>
      </div>

      {/* Projects List */}
      <div className="flex-1 px-6 pb-6">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 uppercase tracking-wide mb-3">
            Recent Projects
          </h3>

          {/* Projects List */}
          {projects.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-300 text-4xl mb-3">📋</div>
              <p className="text-gray-500 text-sm mb-2">No projects yet</p>
              <p className="text-gray-400 text-xs">
                Create your first project to get started
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {projects.map(project => {
                const statusInfo = getStatusInfo(project);
                return (
                  <div key={project.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-medium text-gray-900 text-sm">{project.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{project.description}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.className}`}>
                        {statusInfo.text}
                      </span>
                      <span className="text-xs text-gray-400">
                        Due: {new Date(project.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Project Categories */}
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Categories
            </h4>
            <div className="space-y-1">
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors flex items-center justify-between">
                <span>All Projects</span>
                <span className="text-xs text-gray-400">{projectCounts['all-projects']}</span>
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors flex items-center justify-between">
                <span>In Progress</span>
                <span className="text-xs text-gray-400">{projectCounts['in-progress']}</span>
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors flex items-center justify-between">
                <span>Completed</span>
                <span className="text-xs text-gray-400">{projectCounts['completed']}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

    </aside>
  );
}
