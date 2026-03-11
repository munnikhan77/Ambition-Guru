import { ref } from "vue";

export const toasts = ref<any[]>([]);
let nextId = 1;

const defaultConfig = {
  type: "default",
  position: "top-right",
  autoClose: 4000, // milliseconds
};

const createToast = (message: string, options: any = {}) => {
  const config = { ...defaultConfig, ...options };
  const { type, position, autoClose, link, linkText } = config;

  const id = nextId++;

  const newToast = {
    id,
    message,
    type,
    position,
    duration: autoClose,
    remaining: autoClose,
    start: Date.now(),
    timeout: null,
    count: 1,
    link,
    linkText,
  };

  const existingToastIndex = toasts.value.findIndex(
    (t) => t.message === message
  );

  if (existingToastIndex !== -1) {
    const existing = toasts.value[existingToastIndex];
    existing.count = (existing.count || 1) + 1;
    return existing.id;
  }

  if (typeof position === "string" && position.startsWith("top")) {
    toasts.value.unshift(newToast);
  } else {
    toasts.value.push(newToast);
  }

  if (autoClose && autoClose > 0) {
    startTimer(id);
  }

  return id;
};

const startTimer = (id: number) => {
  const toast = toasts.value.find((t) => t.id === id);
  if (!toast) return;

  toast.start = Date.now();

  toast.timeout = setTimeout(() => {
    removeToast(id);
  }, toast.remaining);
};

const pauseTimer = (index: number) => {
  const toast = toasts.value[index];
  if (!toast) return;

  if (toast.timeout) {
    clearTimeout(toast.timeout);
    toast.timeout = null;
  }

  const elapsed = Date.now() - toast.start;
  toast.remaining -= elapsed;
};

const resumeTimer = (index: number) => {
  const toast = toasts.value[index];
  if (!toast) return;

  startTimer(toast.id);
};

const closeToast = (index: number) => {
  const toast = toasts.value[index];
  if (!toast) return;

  if (toast.timeout) clearTimeout(toast.timeout);
  toasts.value.splice(index, 1);
};

const removeToast = (id: number) => {
  const index = toasts.value.findIndex((t) => t.id === id);
  if (index !== -1) {
    const toast = toasts.value[index];
    if (toast.timeout) clearTimeout(toast.timeout);
    toasts.value.splice(index, 1);
  }
};

export const Toast = {
  create: createToast,
  success: (message: string, options = {}) =>
    createToast(message, { ...options, type: "success" }),
  error: (message: string, options = {}) =>
    createToast(message, { ...options, type: "error" }),
  info: (message: string, options = {}) =>
    createToast(message, { ...options, type: "info" }),
  warn: (message: string, options = {}) =>
    createToast(message, { ...options, type: "warn" }),
  clear: () => {
    toasts.value.forEach((t) => {
      if (t.timeout) clearTimeout(t.timeout);
    });
    toasts.value = [];
  },
};

export const useCustomToast = () => {
  return {
    toasts,
    createToast,
    pauseTimer,
    resumeTimer,
    closeToast,
    removeToast,
    Toast,
  };
};