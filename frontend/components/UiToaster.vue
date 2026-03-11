<!-- UiToaster.vue -->
<template>
  <div aria-live="polite" aria-atomic="true">
    <TransitionGroup name="toast" tag="div">
      <div
        v-for="(toast, index) in toasts"
        :key="toast.id"
        :class="['z-[2147483646] pointer-events-auto', getPositionClass(toast.position)]"
        :style="getToastStyle(index, toast.position)"
        @mouseenter="pauseTimer(index)"
        @mouseleave="resumeTimer(index)"
      >
        <!-- Toast shell -->
        <div
          :class="[
            'relative flex items-center gap-2.5 min-w-[300px] max-w-[min(400px,88vw)]',
            'pl-4 pr-3 py-3 rounded-xl border overflow-hidden',
            'shadow-[0_4px_6px_-1px_rgba(0,0,0,0.06),0_2px_4px_-2px_rgba(0,0,0,0.04)]',
            getThemeClasses(toast.type),
          ]"
          role="alert"
        >
          <!-- Left accent bar -->
          <span :class="['absolute left-0 top-0 bottom-0 w-[3px] rounded-l-xl', getBarClass(toast.type)]" />

          <!-- Icon pill -->
          <span
            :class="[
              'flex items-center justify-center flex-shrink-0 w-7 h-7 rounded-lg',
              getIconBgClass(toast.type),
            ]"
          >
            <HugeiconsIcon :icon="getToastIcon(toast.type)" :size="15" :stroke-width="1.5" />
          </span>

          <!-- Body -->
          <div class="flex-1 min-w-0 flex flex-col gap-0.5">
            <p
              class="m-0 text-[13px] font-medium leading-snug tracking-tight break-words [&_p]:m-0 [&_p]:text-inherit"
              v-html="sanitizeHtml(toast.message)"
            />
            <button
              v-if="toast.linkText && toast.link"
              class="inline text-[12px] font-semibold underline underline-offset-2 bg-transparent border-none p-0 cursor-pointer text-inherit opacity-70 hover:opacity-100 transition-opacity duration-150 text-left"
              @click="handleRedirect(toast.link)"
            >
              {{ toast.linkText }}
            </button>
          </div>

          <!-- Count badge -->
          <span
            v-if="toast.count && toast.count > 1"
            :key="toast.count"
            class="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center"
          >
            {{ toast.count }}
          </span>

          <!-- Close button -->
          <button
            class="flex items-center justify-center flex-shrink-0 w-6 h-6 rounded-md bg-transparent border-none cursor-pointer text-inherit opacity-35 hover:opacity-80 hover:bg-black/[0.06] transition-all duration-150 p-0"
            aria-label="Dismiss"
            @click="closeToast(index)"
          >
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </button>

          <!-- Progress bar -->
          <span
            :class="['absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-b-xl progress-shrink', getProgressClass(toast.type)]"
          />
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  Alert01Icon,
} from "@hugeicons-pro/core-stroke-rounded";
import { useCustomToast } from "~/composables/useCustomToast";
import { HugeiconsIcon } from "@hugeicons/vue";
import DOMPurify from "dompurify";
import { useRouter } from "vue-router";

const { toasts, pauseTimer, resumeTimer, closeToast } = useCustomToast();
const router = useRouter();

const sanitizeHtml = (html: string) =>
  DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["b", "i", "em", "strong", "p", "br"],
  });

const getToastIcon = (type: string) => {
  const icons: Record<string, unknown> = {
    success: CheckmarkCircle02Icon,
    error: Cancel01Icon,
    info: InformationCircleIcon,
    warn: Alert01Icon,
    default: InformationCircleIcon,
  };
  return icons[type] ?? icons.default;
};

// Shell: background + border + text colour
const getThemeClasses = (type: string) => {
  const map: Record<string, string> = {
    default: "bg-slate-50/95 border-slate-200 text-slate-600",
    success: "bg-green-50/95 border-green-200 text-green-800",
    error:   "bg-red-50/95 border-red-200 text-red-800",
    info:    "bg-blue-50/95 border-blue-200 text-blue-800",
    warn:    "bg-amber-50/95 border-amber-200 text-amber-800",
  };
  return map[type] ?? map.default;
};

// Left accent bar colour
const getBarClass = (type: string) => {
  const map: Record<string, string> = {
    default: "bg-slate-400",
    success: "bg-green-500",
    error:   "bg-red-500",
    info:    "bg-blue-600",
    warn:    "bg-amber-400",
  };
  return map[type] ?? map.default;
};

// Icon pill background + icon colour
const getIconBgClass = (type: string) => {
  const map: Record<string, string> = {
    default: "bg-slate-100 text-slate-500",
    success: "bg-green-100 text-green-600",
    error:   "bg-red-100 text-red-600",
    info:    "bg-blue-100 text-blue-600",
    warn:    "bg-amber-100 text-amber-600",
  };
  return map[type] ?? map.default;
};

// Progress bar colour
const getProgressClass = (type: string) => {
  const map: Record<string, string> = {
    default: "bg-slate-300",
    success: "bg-green-400",
    error:   "bg-red-400",
    info:    "bg-blue-400",
    warn:    "bg-amber-300",
  };
  return map[type] ?? map.default;
};

const getPositionClass = (position: string) => {
  const map: Record<string, string> = {
    "top-left":      "fixed top-5 left-5",
    "top-center":    "fixed top-5 left-1/2 -translate-x-1/2",
    "top-right":     "fixed top-5 right-5",
    "bottom-left":   "fixed bottom-5 left-5",
    "bottom-center": "fixed bottom-5 left-1/2 -translate-x-1/2",
    "bottom-right":  "fixed bottom-5 right-5",
  };
  return map[position] ?? map["top-right"];
};

const getToastStyle = (index: number, position: string) => {
  const step = 66;
  const len = toasts.value.length;
  if (typeof position === "string" && position.startsWith("top")) {
    return { marginTop: `${index * step}px` };
  } else {
    return { marginBottom: `${(len - 1 - index) * step}px` };
  }
};

const handleRedirect = (link: string) => {
  if (link) router.push(link);
};
</script>

<style scoped>
@keyframes shrink {
  from { transform: scaleX(1); }
  to   { transform: scaleX(0); }
}

@keyframes badge-pop {
  from { transform: scale(0.5); opacity: 0; }
  to   { transform: scale(1);   opacity: 1; }
}

.progress-shrink {
  animation: shrink 4000ms linear forwards;
}

/* Vue TransitionGroup */
.toast-enter-active {
  transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), filter 0.28s ease;
}
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.4, 0, 1, 1);
  position: absolute;
}
.toast-move {
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(-8px) scale(0.97);
  filter: blur(2px);
}
.toast-enter-to {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0);
}
.toast-leave-from {
  opacity: 1;
  transform: translateX(0) scale(1);
}
.toast-leave-to {
  opacity: 0;
  transform: translateX(14px) scale(0.96);
}

@media (max-width: 480px) {
  [class*="min-w-[300px]"] { min-width: 0 !important; }
  [class*="max-w-"] { max-width: 92vw !important; }
}
</style>