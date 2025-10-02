import { useState } from "react";
import Input from "./Input.jsx";

export default function NewProject({ onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('Please enter a project title');
      return;
    }
    
    if (!formData.dueDate) {
      alert('Please select a due date');
      return;
    }

    onSave(formData);
  };

  return (
    <div className="flex-1 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create New Project
          </h1>
          <p className="text-gray-600">
            Fill in the details below to create a new project
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <Input 
              label="Title" 
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
            <Input 
              label="Description" 
              textarea 
              name="description"
              value={formData.description}
              onChange={handleInputChange}
            />
            <Input 
              label="Due Date" 
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleInputChange}
              required
            />
          </div>
          <menu className="flex justify-end space-x-4 mt-8">
            <li>
              <button 
                type="button"
                onClick={onCancel}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
            </li>
            <li>
              <button 
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
              >
                Save
              </button>
            </li>
          </menu>
        </form>
      </div>
    </div>
  );
}
