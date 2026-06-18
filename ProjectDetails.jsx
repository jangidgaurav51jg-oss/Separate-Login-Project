import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { mockProjects, mockUser } from '../../data/mockData';
import { Download, MessageSquare, Send, CheckCircle2, Circle, Clock } from 'lucide-react';

export const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(() => mockProjects.find(p => p.id === (id || 'prj_1')));
  const [newComment, setNewComment] = useState('');

  if (!project) return <div>Project not found.</div>;

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const newFeedback = {
      id: `fb_${Date.now()}`,
      author: mockUser.name,
      role: mockUser.role,
      date: new Date().toISOString().split('T')[0],
      content: newComment,
    };
    
    setProject({
      ...project,
      feedback: [...project.feedback, newFeedback]
    });
    setNewComment('');
  };

  return (
    <div className="project-details animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="mb-2">{project.name}</h1>
          <p className="text-muted">{project.description}</p>
        </div>
        <div className="badge badge-success">
          {project.status}
        </div>
      </div>

      <div className="dashboard-grid mb-6">
        {/* Project Info Card */}
        <div className="glass-panel p-6">
          <h3 className="mb-4">Project Information</h3>
          <div className="flex-col gap-4">
            <div className="flex justify-between">
              <span className="text-muted">Expected Completion:</span>
              <span className="font-medium">{project.expectedCompletion}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Start Date:</span>
              <span className="font-medium">{project.startDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Project Manager:</span>
              <span className="font-medium">{project.manager.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Contact:</span>
              <span className="font-medium">{project.manager.email}</span>
            </div>
          </div>
        </div>

        {/* Milestone Timeline */}
        <div className="glass-panel p-6">
          <h3 className="mb-4">Milestone Progress</h3>
          <div className="flex-col gap-4 relative">
            {/* simple line connector */}
            <div className="absolute left-2.5 top-2 bottom-2 w-0.5" style={{ background: 'var(--surface-border)' }}></div>
            
            {project.milestones.map((ms, index) => (
              <div key={ms.id} className="flex gap-4 relative z-10">
                <div className="mt-1 bg-color rounded-full">
                  {ms.status === 'Completed' ? (
                    <CheckCircle2 size={20} color="var(--success-color)" fill="var(--bg-color)" />
                  ) : ms.status === 'In Progress' || ms.status === 'In Review' ? (
                    <Clock size={20} color="var(--primary-color)" fill="var(--bg-color)" />
                  ) : (
                    <Circle size={20} color="var(--text-secondary)" fill="var(--bg-color)" />
                  )}
                </div>
                <div>
                  <h4 className={`text-sm mb-1 ${ms.status === 'Pending' ? 'text-muted' : ''}`}>{ms.title}</h4>
                  <p className="text-xs text-muted">{ms.date} • {ms.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Deliverables */}
        <div className="glass-panel p-6">
          <h3 className="mb-4">Deliverables</h3>
          <div className="flex-col gap-2">
            {project.deliverables.map(file => (
              <div key={file.id} className="flex justify-between items-center p-3 rounded hover-bg-transition" style={{ border: '1px solid var(--surface-border)' }}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-surface">
                    <Download size={16} className="text-muted" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">{file.name}</h4>
                    <p className="text-xs text-muted">{file.size} • Uploaded {file.uploadedAt}</p>
                  </div>
                </div>
                <button className="btn btn-secondary">Download</button>
              </div>
            ))}
            {project.deliverables.length === 0 && (
              <p className="text-muted text-sm">No deliverables available yet.</p>
            )}
          </div>
        </div>

        {/* Feedback / Comments Section */}
        <div className="glass-panel p-6 flex flex-col h-full">
          <h3 className="flex items-center gap-2 mb-4">
            <MessageSquare size={20} /> Project Feedback & Updates
          </h3>
          
          <div className="flex-1 overflow-y-auto pr-2 mb-4 flex-col gap-4" style={{ maxHeight: '300px' }}>
            {project.updates.map(update => (
              <div key={update.id} className="p-3 rounded" style={{ background: 'rgba(59, 130, 246, 0.05)', borderLeft: '3px solid var(--primary-color)' }}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-bold text-primary">System Update</span>
                  <span className="text-xs text-muted">{update.date}</span>
                </div>
                <p className="text-sm">{update.content}</p>
              </div>
            ))}
            
            {project.feedback.map(fb => (
              <div key={fb.id} className="p-3 rounded" style={{ background: fb.role === 'CLIENT' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(16, 185, 129, 0.05)' }}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-bold">{fb.author} <span className="text-muted font-normal">({fb.role})</span></span>
                  <span className="text-xs text-muted">{fb.date}</span>
                </div>
                <p className="text-sm">{fb.content}</p>
              </div>
            ))}
          </div>
          
          <form onSubmit={handleAddComment} className="flex gap-2 mt-auto">
            <input 
              type="text" 
              className="input-field flex-1" 
              placeholder="Add a comment or request revision..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" disabled={!newComment.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};