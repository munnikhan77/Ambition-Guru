<template>
  <div>
    <Login v-if="currentStep === 0" :nextStep="nextStep" :prevStep="prevStep" />
    <TenantList v-else :tenants="tenants" :username="username" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Login from "./common/Login.vue"
import TenantList from "./common/TenantList.vue"

const currentStep = ref(0);
const tenants = ref([]);
const username = ref("");

function nextStep(data, user) {
  tenants.value = data;
  username.value = user;
  currentStep.value++;
}

function prevStep() {
  if (currentStep.value > 0) currentStep.value--;
}
definePageMeta({
  layout: "auth",
});
</script>