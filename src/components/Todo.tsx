import { useState, useEffect } from "react";
import useTodoStore from "../store/store";

export default function Todo() {
  const { data, searchQuery, setSearchQuery, getData, addData, deleteData, editData } = useTodoStore();

  const [modal, setModal] = useState<"add" | "edit" | "delete" | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    getData();
  }, []);

  const openAddModal = () => {
    setName("");
    setDescription("");
    setSelectedFile(null);
    setModal("add");
  };

  const openEditModal = (todo: any) => {
    setSelectedId(todo.id);
    setName(todo.name);
    setDescription(todo.description);
    setIsCompleted(todo.isCompleted);
    setModal("edit");
  };

  const openDeleteModal = (id: number) => {
    setSelectedId(id);
    setModal("delete");
  };

  const handleCreate = async () => {
    if (!name.trim() || !description.trim() || !selectedFile) return;
    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", description);
    formData.append("Images", selectedFile);
    await addData(formData);
    setModal(null);
  };

  const handleUpdate = async () => {
    if (!selectedId || !name.trim() || !description.trim()) return;
    await editData({ id: selectedId, name, description, isCompleted });
    setModal(null);
  };

  const handleDelete = async () => {
    if (!selectedId) return;
    await deleteData(selectedId);
    setModal(null);
  };

  const filteredTodos = Array.isArray(data)
    ? data.filter((t) =>
        t?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t?.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      
      <div className="max-w-6xl mx-auto relative z-10 pt-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center mb-12">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              placeholder="Search tasks by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-xl bg-white/10 border-2 border-cyan-500/30 text-white placeholder-cyan-300/50 focus:outline-none focus:border-cyan-400 backdrop-blur-xl"
            />
          </div>

          <button
            onClick={openAddModal}
            className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-white rounded-xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:scale-105 transition-all shadow-lg shadow-cyan-500/20"
          >
            ✨ Add Task
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTodos.length === 0 ? (
            <div className="col-span-full">
              <div className="text-center py-16 bg-white/5 border-2 border-dashed border-cyan-500/30 rounded-2xl">
                <p className="text-6xl mb-4">🔍</p>
                <p className="text-gray-300 text-xl">No tasks found</p>
              </div>
            </div>
          ) : (
            filteredTodos.map((todo) => {
              const imageUrl = todo.images && todo.images.length > 0
                ? `https://to-dos-api.softclub.tj/images/${todo.images[0].imageName}`
                : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop";

              return (
                <div key={todo.id} className={`relative bg-white/10 backdrop-blur-xl border rounded-2xl p-6 transition-all ${todo.isCompleted ? 'border-emerald-500/40 bg-emerald-950/10' : 'border-cyan-500/30'}`}>
                  <img 
                    src={imageUrl} 
                    alt={todo.name} 
                    className="w-full h-48 object-cover rounded-xl mb-4" 
                  />
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-cyan-300 truncate pr-2">{todo.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${todo.isCompleted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                      {todo.isCompleted ? "Completed" : "Pending"}
                    </span>
                  </div>
                  <p className="text-purple-300/70 text-sm mb-6 min-h-[40px] line-clamp-2">{todo.description}</p>
                  
                  <div className="flex gap-3 pt-4 border-t border-cyan-500/20">
                    <button onClick={() => openEditModal(todo)} className="flex-1 py-2 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition-colors">✏️ Edit</button>
                    <button onClick={() => openDeleteModal(todo.id)} className="flex-1 py-2 rounded-lg bg-pink-600 text-white font-semibold hover:bg-pink-700 transition-colors">🗑️ Delete</button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {(modal === "add" || modal === "edit") && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 border-2 border-cyan-500/30 rounded-2xl max-w-md w-full p-6 space-y-4">
              <h2 className="text-2xl font-bold text-cyan-400">
                {modal === "edit" ? "✏️ Edit Task" : "✨ Add New Task"}
              </h2>
              
              <input type="text" placeholder="Task Title" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 rounded-lg bg-white/10 text-white border border-cyan-500/30 focus:outline-none focus:border-cyan-400" />
              <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-3 rounded-lg bg-white/10 text-white border border-cyan-500/30 focus:outline-none focus:border-cyan-400" />
              
              {modal === "add" ? (
                <div className="space-y-1">
                  <label className="text-xs text-cyan-300 block font-medium">Upload Image (Required)*</label>
                  <input type="file" accept="image/*" onChange={(e) => e.target.files && setSelectedFile(e.target.files[0])} className="w-full p-2 rounded-lg bg-white/5 text-gray-300 text-sm border border-cyan-500/20 focus:outline-none file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-cyan-500/20 file:text-cyan-300 hover:file:bg-cyan-500/30" />
                </div>
              ) : (
                <div className="flex items-center gap-3 py-2">
                  <input type="checkbox" id="isCompleted" checked={isCompleted} onChange={(e) => setIsCompleted(e.target.checked)} className="w-5 h-5 accent-cyan-400 rounded bg-white/10 border-cyan-500/30" />
                  <label htmlFor="isCompleted" className="text-white font-medium cursor-pointer select-none">Mark as Completed</label>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button onClick={() => setModal(null)} className="flex-1 py-3 rounded-lg border border-gray-500 text-gray-300 hover:bg-white/5 transition-colors">Cancel</button>
                <button 
                  onClick={modal === "edit" ? handleUpdate : handleCreate} 
                  className="flex-1 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold flex items-center justify-center"
                >
                  {modal === "edit" ? "Update" : "Add Task"}
                </button>
              </div>
            </div>
          </div>
        )}

        {modal === "delete" && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 border-2 border-pink-500/50 rounded-2xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold text-pink-400 mb-4">⚠️ Delete Task</h2>
              <p className="text-gray-300 mb-6">Are you sure you want to delete this task from the system?</p>

              <div className="flex gap-3">
                <button onClick={() => setModal(null)} className="flex-1 py-3 rounded-lg border border-gray-500 text-gray-300 hover:bg-white/5 transition-colors">Cancel</button>
                <button onClick={handleDelete} className="flex-1 py-3 rounded-lg bg-pink-600 text-white font-semibold flex items-center justify-center hover:bg-pink-700 transition-colors">
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}