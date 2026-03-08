import { ref } from "vue";

export const toasts = ref<any[]>([]);
let nextId = 1;

const defaultConfig = {
  type: "default",
  position: "top-right",
  autoClose: 500,
};

const createToast = (message: string, options: any = {}) => {
  const config = { ...defaultConfig, ...options };
  const { type, position, autoClose, link, linkText } = config;

  const id = nextId++;

  const timer =
    autoClose && autoClose > 0
      ? Math.max(1, Math.ceil(autoClose / 1000))
      : null;

  const newToast = {
    id,
    message,
    type,
    position,
    timer,
    timerText: timer ? timer.toString() : "",
    interval: null,
    bounceCount: 3,
    bounceHeight: 30,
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
    if (timer !== null) {
      existing.timer = timer;
      existing.timerText = String(timer);
      if (existing.interval) clearInterval(existing.interval);
      startTimer(existing.id);
    }
    return existing.id;
  }

  if (typeof position === "string" && position.startsWith("top")) {
    toasts.value.unshift(newToast);
  } else {
    toasts.value.push(newToast);
  }

  if (timer !== null) startTimer(id); // Only start timer if it’s not persistent
  return id;
};

const startTimer = (id: number) => {
  const toast = toasts.value.find((t) => t.id === id);
  if (!toast) return;

  if (toast.interval) clearInterval(toast.interval);

  toast.interval = setInterval(() => {
    if (toast.timer > 0) {
      toast.timer--;
      toast.timerText = toast.timer.toString();
    } else {
      clearInterval(toast.interval);
      removeToast(id);
    }
  }, 1000);
};

const pauseTimer = (index: number) => {
  const toast = toasts.value[index];
  if (toast && toast.interval) {
    clearInterval(toast.interval);
    toast.interval = null;
  }
};

const resumeTimer = (index: number) => {
  const toast = toasts.value[index];
  if (toast) startTimer(toast.id);
};

const closeToast = (index: number) => {
  const toast = toasts.value[index];
  if (toast) {
    if (toast.interval) clearInterval(toast.interval);
    toasts.value.splice(index, 1);
  }
};

const removeToast = (id: number) => {
  const index = toasts.value.findIndex((t) => t.id === id);
  if (index !== -1) {
    if (toasts.value[index].interval)
      clearInterval(toasts.value[index].interval);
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
    toasts.value.forEach((t) => t.interval && clearInterval(t.interval));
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
