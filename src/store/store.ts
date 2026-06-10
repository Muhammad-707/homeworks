import { create } from "zustand";

export interface TodoItem {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  img: string;
}

interface TodoStore {
  data: TodoItem[];
  searchQuery: string;
  name: string;
  description: string;
  img: string;
  isCompleted: boolean;
  selectedId: number | null;
  setSearchQuery: (query: string) => void;
  setInput: (key: string, value: any) => void;
  addData: () => void;
  deleteData: (id: number) => void;
  editData: () => void;
  clearForm: () => void;
}

const useTodoStore = create<TodoStore>((set) => ({
  data: [
    { id: 1, name: "Sadi", description: "React Frontend Developer. Creating stunning pixel-perfect glassmorphic user interfaces.", isCompleted: true, img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop" },
    { id: 2, name: "Alice", description: "UI/UX Designer. Crafting modern design layouts, design systems, and component libraries.", isCompleted: false, img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" },
    { id: 3, name: "Bob", description: "Backend Engineer. Architecting lightning-fast database structures and server-side logic.", isCompleted: false, img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop" },
    { id: 4, name: "Charlie", description: "DevOps Specialist. Managing secure cloud infrastructure and automated CI/CD pipelines.", isCompleted: true, img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
    { id: 5, name: "Emma", description: "QA Professional. Writing automation scripts and performing manual system testing.", isCompleted: false, img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" }
  ],
  searchQuery: "",
  name: "",
  description: "",
  img: "",
  isCompleted: false,
  selectedId: null,

  setSearchQuery: (query) => set({ searchQuery: query }),

  setInput: (key, value) => set((state: any) => ({ [key]: value })),

  addData: () => set((state) => {
    const newItem: TodoItem = {
      id: Date.now(),
      name: state.name,
      description: state.description,
      isCompleted: false,
      img: state.img.trim() !== "" ? state.img : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop"
    };
    return { data: [...state.data, newItem] };
  }),

  deleteData: (id) => set((state) => ({
    data: state.data.filter((item) => item.id !== id)
  })),

  editData: () => set((state) => ({
    data: state.data.map((item) => 
      item.id === state.selectedId 
        ? { ...item, name: state.name, description: state.description, isCompleted: state.isCompleted, img: state.img || item.img }
        : item
    )
  })),

  clearForm: () => set({
    name: "",
    description: "",
    img: "",
    isCompleted: false,
    selectedId: null
  })
}));

export default useTodoStore;