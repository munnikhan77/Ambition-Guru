<template>
    <div ref="recaptchaContainer"></div>
  </template>
  
  <script setup lang="ts">
  import { ref, onMounted } from "vue";
  
  const emit = defineEmits(["verified"]);
  const recaptchaContainer = ref<HTMLDivElement | null>(null);
  
  onMounted(() => {
    const check = setInterval(() => {
      if (window.grecaptcha && recaptchaContainer.value) {
        window.grecaptcha.render(recaptchaContainer.value, {
          sitekey: "6LddzEYaAAAAALpAA4hd_Rdszq3enmKWexYfKs-1",
          callback: (token: string) => {
            emit("verified", token);
          },
        });
        clearInterval(check);
      }
    }, 200);
  });

  defineExpose({
    reset: () => {
      if (window.grecaptcha) {
        window.grecaptcha.reset();
      }
    },
  });
  </script>