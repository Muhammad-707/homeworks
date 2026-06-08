import { create } from "zustand";
import axios from "axios";

export interface TodoItem {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  images: { id: number; imageName: string }[];
}

interface TodoStore {
  data: TodoItem[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  getData: () => Promise<void>;
  addData: (formData: FormData) => Promise<void>;
  deleteData: (id: number) => Promise<void>;
  editData: (todo: any) => Promise<void>;
}

const Api = "https://to-dos-api.softclub.tj/api/to-dos";

const useTodoStore = create<TodoStore>((set, get) => ({
  data: [],
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),

  getData: async () => {
    try {
      const { data } = await axios.get(Api);
      set(() => ({ data: data.data || [] }));
    } catch (error) {
      console.error(error);
    }
  },

  addData: async (formData) => {
    try {
      await axios.post(Api, formData);
      get().getData();
    } catch (error) {
      console.error(error);
    }
  },

  deleteData: async (id) => {
    try {
      await axios.delete(`${Api}?id=${id}`);
      get().getData();
    } catch (error) {
      console.error(error);
    }
  },

  editData: async (todo) => {
    try {
      await axios.put(Api, todo);
      get().getData();
    } catch (error) {
      console.error(error);
    }
  },
}));

export default useTodoStore;