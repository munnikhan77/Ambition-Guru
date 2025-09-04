<template>
  <div>
    <div ref="recaptchaContainer"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
const siteKey = import.meta.env.VITE_RECAPTCHA_SITEKEY || "6LftNLsrAAAAANXwYsVeUQ_pnb2wYac9DaFHmgXp";


const emit = defineEmits(["verified"]);
const recaptchaContainer = ref<HTMLDivElement | null>(null);
let widgetId: number | null = null;

// Load reCAPTCHA script
const loadRecaptchaScript = () => {
  return new Promise<void>((resolve) => {
    if (window.grecaptcha) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    document.head.appendChild(script);
  });
};

onMounted(async () => {
  await loadRecaptchaScript();
  
  const check = setInterval(() => {
    if (window.grecaptcha && recaptchaContainer.value) {
      widgetId = window.grecaptcha.render(recaptchaContainer.value, {
        sitekey: siteKey,
        callback: (token: string) => {
          console.log('reCAPTCHA token received:', token.substring(0, 20) + '...');
          emit("verified", token);
        },
        'expired-callback': () => {
          console.log('reCAPTCHA expired');
          emit("verified", "");
        }
      });
      clearInterval(check);
    }
  }, 200);
});

defineExpose({
  reset: () => {
    if (window.grecaptcha && widgetId !== null) {
      window.grecaptcha.reset(widgetId);
    }
  },
});

declare global {
  interface Window {
    grecaptcha: any;
  }
}
</script>