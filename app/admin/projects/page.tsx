"use client";

import React, { useState, useEffect } from "react";
import { 
  Briefcase, 
  ClipboardList, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Check, 
  Plus, 
  X, 
  Award,
  Archive,
  ArchiveRestore,
  Trash2,
  AlertTriangle,
  FolderArchive
} from "lucide-react";
import { dbStore } from "../../../lib/db";

type FilterStatus = "Active" | "In Progress" | "Completed" | "Archived" | "All";

export default function ProjectsTasksPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [filterTab, setFilterTab] = useState<FilterStatus>("Active");
  const [projectToDelete, setProjectToDelete] = useState<any | null>(null);

  // New Project Form
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const [newProjectForm, setNewProjectForm] = useState({
    clientId: "",
    title: "",
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  });

  // New Task Form
  const [newTaskText, setNewTaskText] = useState("");

  useEffect(() => {
    refreshProjects();
    setClients(dbStore.getClients());

    const handleSync = () => {
      refreshProjects();
      setClients(dbStore.getClients());
    };
    window.addEventListener("db_synced", handleSync);
    return () => window.removeEventListener("db_synced", handleSync);
  }, []);

  const refreshProjects = () => {
    const all = dbStore.getProjects();
    setProjects(all);
    if (selectedProject) {
      const updated = all.find(p => p.id === selectedProject.id);
      setSelectedProject(updated || null);
    }
  };

  const handleToggleTask = (projectId: string, taskId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    const updatedTasks = project.tasks.map((t: any) => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    );

    // Calculate new progress percentage
    const completedCount = updatedTasks.filter((t: any) => t.completed).length;
    const progress = Math.round((completedCount / updatedTasks.length) * 100) || 0;
    
    // Auto-update status if 100% and not archived
    const updates: any = { tasks: updatedTasks, progress };
    if (progress === 100 && project.status === "In Progress") {
      updates.status = "Completed";
    } else if (progress < 100 && project.status === "Completed") {
      updates.status = "In Progress";
    }

    dbStore.updateProject(projectId, updates);
    refreshProjects();
  };

  const handleAddTask = (e: React.FormEvent, projectId: string) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;

    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    const newTask = {
      id: `task-${Math.floor(Math.random() * 100000)}`,
      text: newTaskText.trim(),
      completed: false
    };

    const updatedTasks = [...project.tasks, newTask];
    const completedCount = updatedTasks.filter((t: any) => t.completed).length;
    const progress = Math.round((completedCount / updatedTasks.length) * 100) || 0;

    dbStore.updateProject(projectId, { tasks: updatedTasks, progress });
    setNewTaskText("");
    refreshProjects();
  };

  const handleStatusChange = (projectId: string, newStatus: string) => {
    dbStore.updateProject(projectId, { status: newStatus });
    refreshProjects();
  };

  const handleArchiveProject = (projectId: string, archive: boolean) => {
    const target = projects.find(p => p.id === projectId);
    const newStatus = archive ? "Archived" : (target?.progress === 100 ? "Completed" : "In Progress");
    dbStore.updateProject(projectId, { status: newStatus });
    refreshProjects();
  };

  const handleDeleteProject = (projectId: string) => {
    dbStore.deleteProject(projectId);
    if (selectedProject?.id === projectId) {
      setSelectedProject(null);
    }
    setProjectToDelete(null);
    refreshProjects();
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectForm.clientId || !newProjectForm.title) return;

    const client = clients.find(c => c.id === newProjectForm.clientId);
    const payload = {
      clientId: newProjectForm.clientId,
      clientName: client ? client.name : "Confidential Client",
      title: newProjectForm.title,
      deadline: newProjectForm.deadline,
      teamAssigned: [],
      status: "In Progress",
      progress: 0,
      tasks: [
        { id: `task-${Math.floor(Math.random() * 100000)}`, text: "Kickoff Call & Strategy Alignment", completed: false },
        { id: `task-${Math.floor(Math.random() * 100000)}`, text: "Content storyboards or website mockup approval", completed: false }
      ]
    };

    dbStore.saveProject(payload);
    refreshProjects();
    setNewProjectOpen(false);
    setNewProjectForm({
      clientId: "",
      title: "",
      deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
    });
  };

  // Filtered projects
  const activeCount = projects.filter(p => p.status !== "Archived").length;
  const inProgressCount = projects.filter(p => p.status === "In Progress").length;
  const completedCount = projects.filter(p => p.status === "Completed").length;
  const archivedCount = projects.filter(p => p.status === "Archived").length;

  const filteredProjects = projects.filter(p => {
    if (filterTab === "Active") return p.status !== "Archived";
    if (filterTab === "In Progress") return p.status === "In Progress";
    if (filterTab === "Completed") return p.status === "Completed";
    if (filterTab === "Archived") return p.status === "Archived";
    return true; // "All"
  });

  return (
    <div className="space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-left">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-black">Projects Tasks</h1>
          <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-wider">OPERATIONAL MILESTONES & LIFECYCLE BOARD</p>
        </div>

        <button
          onClick={() => setNewProjectOpen(true)}
          className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3 px-5 rounded-none cursor-pointer flex items-center gap-2 border-0 self-start sm:self-auto transition-colors duration-200"
        >
          <Plus size={14} className="text-coral" />
          <span>ADD PROJECT</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 pb-3">
        {(
          [
            { id: "Active", label: "Active", count: activeCount },
            { id: "In Progress", label: "In Progress", count: inProgressCount },
            { id: "Completed", label: "Completed", count: completedCount },
            { id: "Archived", label: "Archived", count: archivedCount },
            { id: "All", label: "All Projects", count: projects.length }
          ] as const
        ).map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilterTab(tab.id)}
            className={`font-mono text-[10px] tracking-wider uppercase font-bold px-3.5 py-2 transition-all flex items-center gap-2 border cursor-pointer ${
              filterTab === tab.id
                ? "bg-black text-white border-black"
                : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:text-black"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[9px] px-1.5 py-0.2 rounded-full font-mono ${
                filterTab === tab.id
                  ? "bg-coral text-white"
                  : "bg-zinc-100 text-zinc-500"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="bg-white border border-dashed border-zinc-200 p-12 text-center space-y-3">
          <div className="w-12 h-12 mx-auto rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400">
            {filterTab === "Archived" ? <FolderArchive size={20} /> : <Briefcase size={20} />}
          </div>
          <h3 className="font-display font-bold text-sm text-black">
            {filterTab === "Archived"
              ? "No archived projects"
              : filterTab === "Completed"
              ? "No completed projects yet"
              : filterTab === "In Progress"
              ? "No projects currently in progress"
              : "No project boards found"}
          </h3>
          <p className="text-xs text-zinc-500 font-sans max-w-sm mx-auto">
            {filterTab === "Archived"
              ? "Completed or unused projects that are archived will appear in this tab for reference or restoration."
              : "Create a new project board to start tracking deliverables, deadlines, and milestone tasks."}
          </p>
          {filterTab !== "Archived" && (
            <button
              onClick={() => setNewProjectOpen(true)}
              className="mt-2 bg-black hover:bg-coral text-white font-mono text-[10px] tracking-widest uppercase font-bold py-2 px-4 cursor-pointer border-0 transition-colors"
            >
              + ADD FIRST PROJECT
            </button>
          )}
        </div>
      )}

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {filteredProjects.map((proj) => {
          const completedTasks = proj.tasks.filter((t: any) => t.completed).length;
          const totalTasks = proj.tasks.length;
          const isArchived = proj.status === "Archived";
          const isCompleted = proj.status === "Completed";
          
          return (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className={`bg-white border p-6 space-y-5 transition-all duration-200 cursor-pointer shadow-xs relative flex flex-col justify-between ${
                isArchived
                  ? "border-zinc-200/85 bg-zinc-50/60 opacity-85 hover:opacity-100 hover:border-zinc-400"
                  : isCompleted
                  ? "border-emerald-200/60 hover:border-emerald-500"
                  : "border-zinc-200/80 hover:border-coral"
              }`}
            >
              <div className="space-y-4">
                {/* Header row */}
                <div className="flex justify-between items-start border-b border-zinc-100 pb-3 gap-3">
                  <div className="space-y-1 min-w-0">
                    <span className="font-mono text-[9px] text-coral uppercase font-bold tracking-wider truncate block">
                      {proj.clientName}
                    </span>
                    <h3 className="font-display font-bold text-base text-black leading-tight truncate">
                      {proj.title}
                    </h3>
                  </div>
                  <span
                    className={`font-mono text-[8px] py-1 px-2 uppercase font-bold shrink-0 tracking-wider ${
                      isArchived
                        ? "bg-amber-100 text-amber-800 border border-amber-300"
                        : isCompleted
                        ? "bg-emerald-600 text-white"
                        : "bg-zinc-900 text-white"
                    }`}
                  >
                    {proj.status}
                  </span>
                </div>

                {/* Progress Slider Display */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center font-mono text-[9px] text-zinc-400 font-bold uppercase">
                    <span>PROGRESS INDEX</span>
                    <span className="text-black">{proj.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${proj.progress}%` }}
                      className={`h-full transition-all duration-500 ${
                        isArchived ? "bg-zinc-400" : isCompleted ? "bg-emerald-500" : "bg-coral"
                      }`}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 pt-1">
                    <span>Tasks: {completedTasks}/{totalTasks} completed</span>
                    <span className="flex items-center gap-1 font-bold text-zinc-650">
                      <Clock size={10} /> {new Date(proj.deadline).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Assigned Team */}
                {proj.teamAssigned && proj.teamAssigned.length > 0 && (
                  <div className="pt-2 flex items-center justify-between font-mono text-[9px] uppercase border-t border-zinc-100">
                    <span className="text-zinc-400">Assigned Team</span>
                    <span className="text-black font-semibold">{proj.teamAssigned.join(", ")}</span>
                  </div>
                )}
              </div>

              {/* Quick Actions Bar */}
              <div 
                className="pt-3 border-t border-zinc-100 flex items-center justify-between text-zinc-500 font-mono text-[10px]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-1.5">
                  {isArchived ? (
                    <button
                      type="button"
                      onClick={() => handleArchiveProject(proj.id, false)}
                      className="px-2.5 py-1 bg-zinc-100 hover:bg-zinc-900 hover:text-white text-zinc-700 font-bold uppercase tracking-wider text-[9px] flex items-center gap-1.5 transition-colors border border-zinc-200 cursor-pointer"
                      title="Restore project to active"
                    >
                      <ArchiveRestore size={11} className="text-coral" />
                      <span>Restore</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => handleArchiveProject(proj.id, true)}
                        className="px-2 py-1 bg-zinc-50 hover:bg-zinc-200 hover:text-black text-zinc-600 font-bold uppercase tracking-wider text-[9px] flex items-center gap-1 transition-colors border border-zinc-200 cursor-pointer"
                        title="Archive unused or completed project"
                      >
                        <Archive size={11} />
                        <span>Archive</span>
                      </button>

                      {proj.status === "In Progress" && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(proj.id, "Completed")}
                          className="px-2 py-1 bg-zinc-50 hover:bg-emerald-600 hover:text-white text-zinc-600 font-bold uppercase tracking-wider text-[9px] flex items-center gap-1 transition-colors border border-zinc-200 cursor-pointer"
                          title="Mark project completed"
                        >
                          <Check size={11} className="text-emerald-500" />
                          <span>Complete</span>
                        </button>
                      )}
                    </>
                  )}
                </div>

                {/* Delete button */}
                <button
                  type="button"
                  onClick={() => setProjectToDelete(proj)}
                  className="px-2 py-1 text-zinc-400 hover:text-red-600 hover:bg-red-50 font-bold uppercase tracking-wider text-[9px] flex items-center gap-1 transition-colors border border-transparent hover:border-red-200 cursor-pointer"
                  title="Permanently delete project"
                >
                  <Trash2 size={11} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* PROJECT TASKS DETAILS OVERLAY */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border border-zinc-200 shadow-2xl max-w-xl w-full p-6 sm:p-8 relative text-left space-y-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-4 space-y-3">
              <div className="pr-6">
                <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">{selectedProject.clientName}</span>
                <h3 className="font-display font-extrabold text-xl text-black mt-1">{selectedProject.title}</h3>
                <p className="text-xs text-zinc-500 mt-0.5">Deadline Commits: {new Date(selectedProject.deadline).toLocaleDateString()}</p>
              </div>

              {/* Status Selector and Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100">
                <div className="flex items-center gap-2">
                  <label className="text-[10px] font-mono uppercase text-zinc-400 font-bold">Status:</label>
                  <select
                    value={selectedProject.status}
                    onChange={(e) => handleStatusChange(selectedProject.id, e.target.value)}
                    className="font-mono text-xs bg-zinc-50 border border-zinc-300 px-2 py-1 focus:outline-none focus:border-black font-bold uppercase cursor-pointer"
                  >
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  {selectedProject.status === "Archived" ? (
                    <button
                      type="button"
                      onClick={() => handleArchiveProject(selectedProject.id, false)}
                      className="px-3 py-1.5 bg-zinc-100 hover:bg-black hover:text-white text-zinc-700 font-mono text-[10px] uppercase font-bold tracking-wider flex items-center gap-1.5 border border-zinc-300 cursor-pointer transition-colors"
                      title="Restore project to active"
                    >
                      <ArchiveRestore size={12} className="text-coral" />
                      <span>Restore</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleArchiveProject(selectedProject.id, true)}
                      className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-mono text-[10px] uppercase font-bold tracking-wider flex items-center gap-1.5 border border-zinc-300 cursor-pointer transition-colors"
                      title="Archive unused or completed project"
                    >
                      <Archive size={12} />
                      <span>Archive</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setProjectToDelete(selectedProject)}
                    className="px-3 py-1.5 text-red-600 hover:bg-red-50 hover:border-red-200 font-mono text-[10px] uppercase font-bold tracking-wider flex items-center gap-1.5 border border-transparent cursor-pointer transition-colors"
                    title="Permanently delete project"
                  >
                    <Trash2 size={12} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Checklist items */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-mono text-[10px] text-zinc-800 uppercase font-black">Interactive Checklists</h4>
                <span className="font-mono text-[10px] text-coral font-bold">{selectedProject.progress}% Done</span>
              </div>
              
              <div className="space-y-2.5">
                {selectedProject.tasks.map((task: any) => (
                  <div
                    key={task.id}
                    onClick={() => handleToggleTask(selectedProject.id, task.id)}
                    className="flex items-center gap-3 p-3 bg-zinc-50 border border-zinc-150 hover:border-coral duration-200 cursor-pointer text-xs"
                  >
                    {task.completed ? (
                      <CheckCircle2 size={16} className="text-coral shrink-0" />
                    ) : (
                      <Circle size={16} className="text-zinc-350 shrink-0" />
                    )}
                    <span className={`font-sans leading-normal font-medium ${task.completed ? "line-through text-zinc-400" : "text-zinc-700"}`}>
                      {task.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add task form inside detailed card */}
            <form onSubmit={(e) => handleAddTask(e, selectedProject.id)} className="pt-4 border-t border-zinc-150 flex gap-2">
              <input
                type="text"
                placeholder="Log a new task parameter..."
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                className="grow bg-zinc-50 border border-zinc-200 p-2.5 text-xs text-black focus:outline-none focus:border-black font-sans"
              />
              <button
                type="submit"
                className="bg-black hover:bg-coral text-white font-mono text-[10px] uppercase py-2.5 px-4 font-bold cursor-pointer border-0"
              >
                ADD TASK
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DELETE PROJECT CONFIRMATION SAFEGUARD MODAL */}
      {projectToDelete && (
        <div className="fixed inset-0 bg-black/70 z-[250] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border border-zinc-200 shadow-2xl max-w-md w-full p-6 sm:p-7 relative text-left space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-600 shrink-0">
                <AlertTriangle size={20} />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-black leading-snug">
                  Delete Project Board?
                </h3>
                <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                  Are you sure you want to permanently delete <strong className="text-black font-semibold">"{projectToDelete.title}"</strong> for <span className="text-coral font-semibold">{projectToDelete.clientName}</span>?
                </p>
              </div>
            </div>

            <div className="p-3 bg-zinc-50 border border-zinc-200 text-[11px] text-zinc-600 font-mono space-y-1.5">
              <div className="flex justify-between">
                <span>Tasks Included:</span>
                <span className="font-bold text-black">{projectToDelete.tasks?.length || 0} tasks</span>
              </div>
              <div className="flex justify-between">
                <span>Current Status:</span>
                <span className="font-bold text-black">{projectToDelete.status}</span>
              </div>
              <p className="text-[10px] text-red-600 pt-1.5 border-t border-zinc-200 font-sans leading-normal">
                ⚠ This will permanently erase the project board and all milestone records from your database. This action cannot be undone.
              </p>
            </div>

            <div className="flex justify-end items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setProjectToDelete(null)}
                className="px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-mono text-xs uppercase font-bold tracking-wider cursor-pointer border-0 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDeleteProject(projectToDelete.id)}
                className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-mono text-xs uppercase font-bold tracking-wider cursor-pointer border-0 flex items-center gap-2 transition-colors shadow-xs"
              >
                <Trash2 size={13} />
                <span>Permanently Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NEW PROJECT CREATOR MODAL */}
      {newProjectOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <form onSubmit={handleCreateProject} className="bg-white border border-zinc-200 shadow-2xl max-w-xl w-full p-6 sm:p-8 relative text-left space-y-4 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setNewProjectOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-3">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">MANUAL LAUNCH</span>
              <h3 className="font-display font-extrabold text-xl text-black mt-1">Add Project Board</h3>
              <p className="text-xs text-zinc-500 mt-0.5 font-sans">Initialize a client project and allocate team resources.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Select Client Account *</label>
                <select
                  value={newProjectForm.clientId}
                  onChange={(e) => setNewProjectForm({ ...newProjectForm, clientId: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                  required
                >
                  <option value="">Choose active account</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Project Board Title *</label>
                <input
                  type="text"
                  required
                  value={newProjectForm.title}
                  onChange={(e) => setNewProjectForm({ ...newProjectForm, title: e.target.value })}
                  placeholder="e.g. Creator Whitelist Setup"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Project Deadline *</label>
                <input
                  type="date"
                  required
                  value={newProjectForm.deadline}
                  onChange={(e) => setNewProjectForm({ ...newProjectForm, deadline: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-7 rounded-none cursor-pointer border-0 shadow-sm"
              >
                CREATE PROJECT BOARD
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
