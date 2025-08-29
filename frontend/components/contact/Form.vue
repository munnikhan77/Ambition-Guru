<template>
  <div>
    <CallToActionText
      title="Get In"
      highlight="Touch"
      size="m"
      layout="left"
      class="z-10"
    />

    <form class="flex flex-col gap-4" @submit.prevent="submitForm">
      <div class="text-[16px] text-[#5C6A7C] bg-transparent">
        <label for="name">Full Name</label>
        <input
          v-model="form.name"
          type="text"
          required
          placeholder="Enter your full name"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2 bg-transparent"
        />
      </div>

      <div class="text-[16px] text-[#5C6A7C]">
        <label for="phone">Phone Number</label>
        <input
          v-model="form.phone"
          required
          type="tel"
          placeholder="Enter your phone number"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>

      <div class="text-[16px] text-[#5C6A7C]">
        <label for="email">Email Address</label>
        <input
          v-model="form.email"
          required
          type="email"
          placeholder="Enter your email address"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>

      <div class="text-[16px] text-[#5C6A7C]">
        <label for="message">How can we help?</label>
        <textarea
          v-model="form.message"
          placeholder="How can we help?"
          class="w-full h-[129px] rounded-[20px] border border-[#DEEAFB] px-5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>

      <UiButton
        type="submit"
        :loading="loading"
        label="Submit"
        to=""
        class="bg-[#2374E1] text-white rounded-full w-full mx-auto items-center justify-center cursor-pointer"
      />
    </form>
  </div>
</template>

<script lang="ts" setup>
  import { useToast } from "@/composables/useToast";
  import { ref } from "vue";
  import CallToActionText from "~/components/CallToActionText.vue";

  interface ContactForm {
    name: string;
    phone: string;
    email: string;
    message: string;
  }

  const { Toast } = useToast();
  const formStore = useFormStore();
  const loading = ref<boolean>(false);

  const form = ref<ContactForm>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const submitForm = async (): Promise<void> => {
    loading.value = true;
    try {
      await formStore.submitContactForm(form.value);

      Toast.success(
        "Message sent successfully.We will reach out with you soon!!",
        {
          position: "top-right",
          autoClose: 5000,
        }
      );

      form.value = { name: "", phone: "", email: "", message: "" };
    } catch (err) {
      console.error(err);
      Toast.error("Failed to send message. Please try again.", {
        position: "top-right",
        autoClose: 5000,
    
      });
    } finally {
      loading.value = false;
    }
  };
</script>
