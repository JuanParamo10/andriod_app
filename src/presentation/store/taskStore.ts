import { create } from 'zustand';

type FilterType = 'Todas' | 'Pendientes' | 'Completadas';

interface TaskStore {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  filter: 'Todas',
  setFilter: (filter) => set({ filter }),
}));
