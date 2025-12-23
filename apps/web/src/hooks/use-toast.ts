import { create } from 'zustand';

interface Toast {
  id: string;
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

interface ToastStore {
  toasts: Toast[];
  toast: (toast: Omit<Toast, 'id'>) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

const useToastStore = create<ToastStore>((set, get) => ({
  toasts: [],
  toast: toast => {
    const id = Math.random().toString(36).slice(2);
    set(state => ({ toasts: [...state.toasts, { ...toast, id }] }));

    // Auto remove after 5 seconds
    setTimeout(() => {
      get().removeToast(id);
    }, 5000);
  },
  addToast: toast => {
    get().toast(toast);
  },
  removeToast: id => {
    set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }));
  },
}));

export function useToast() {
  const toastFn = useToastStore(state => state.toast);
  const toasts = useToastStore(state => state.toasts);
  const removeToast = useToastStore(state => state.removeToast);

  return {
    toast: toastFn,
    toasts,
    removeToast,
  };
}

export function toast(options: Omit<Toast, 'id'>) {
  useToastStore.getState().toast(options);
}
