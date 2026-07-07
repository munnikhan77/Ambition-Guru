<template>
  <section class="bg-white py-16 md:py-20 w-full border-t border-gray-100/50">
    <div
      class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-20"
    >
      <!-- LEFT CONTENT COLUMN -->
      <div class="flex-1 w-full text-left flex flex-col justify-between h-full">
        <div>
          <h2 class="text-3xl md:text-[38px] font-extrabold text-[#1c2230] mb-5 leading-tight tracking-tight">
            {{ content.title }}
          </h2>

          <p class="text-[15.5px] text-[#5C6A7C] leading-relaxed mb-6 max-w-[480px] P3">
            {{ content.description }}
          </p>

          <p class="text-[14.5px] text-[#8A9EB5] mb-8 font-medium">
            Or just reach out manually to
            <a
              :href="`mailto:${content.supportEmail}`"
              class="text-[#0088ff] hover:text-[#0066cc] hover:underline font-semibold transition-colors duration-200"
            >
              {{ content.supportEmail }}
            </a>
          </p>
        </div>
        
        <!-- Vector Envelope / Airplane Illustration -->
        <div class="w-full select-none pointer-events-none mt-10 flex justify-start">
          <img 
            src="~/assets/img/Frame 2043684406 (1).png" 
            alt="Get in touch illustration" 
            class="w-full max-w-[460px] md:max-w-[520px] lg:max-w-[560px] h-auto object-contain block"
            loading="lazy"
          />
        </div>
      </div>

      <!-- RIGHT FORM COLUMN -->
      <div class="flex-1 w-full bg-white rounded-[32px] p-2 sm:p-4 text-left">
        <h3 class="text-2xl font-bold text-[#1c2230] mb-2 H3">
          {{ formContent.title }}
        </h3>

        <p class="text-[13.5px] text-[#8A9EB5] mb-8 leading-relaxed P4 font-medium">
          {{ formContent.description }}
        </p>

        <!-- Success State -->
        <div
          v-if="submitted"
          class="flex flex-col items-center justify-center gap-5 py-14 animate-fade-in"
        >
          <div class="w-16 h-16 rounded-full bg-[#e6f7ee] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <div class="text-center flex flex-col gap-2">
            <h3 class="text-[22px] font-black text-[#1c2230]">Enquiry Submitted!</h3>
            <p class="text-[14px] font-medium text-[#8A9EB5] leading-relaxed max-w-[340px]">
              Thank you! We've received your enquiry and will get back to you shortly.
            </p>
          </div>
          <button
            @click="submitted = false"
            class="mt-2 text-[13.5px] font-bold text-[#0088ff] hover:underline"
          >
            Submit another enquiry
          </button>
        </div>

        <form v-else @submit.prevent="handleSubmit" class="space-y-5">

          <!-- Full Name (Row 1 - Full Width) -->
          <div>
            <label class="block text-[13px] font-bold text-[#1c2230] mb-2 tracking-wider">
              Full Name <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.full_name"
              type="text"
              required
              placeholder="Enter your full name"
              class="w-full border border-gray-200/80 focus:border-[#0088ff] focus:ring-2 focus:ring-blue-100 rounded-[12px] px-4 py-3.5 text-[14.5px] text-gray-800 placeholder-gray-400 focus:outline-none transition-all outline-none"
            />
          </div>

          <!-- Email & Mobile (Row 2 - Side-by-Side on Desktop/Tablet) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <!-- Email Address -->
            <div>
              <label class="block text-[13px] font-bold text-[#1c2230] mb-2 tracking-wider">
                Email Address <span class="text-red-500">*</span>
              </label>
              <input
                v-model="form.email"
                type="email"
                required
                placeholder="email@address.com"
                class="w-full border border-gray-200/80 focus:border-[#0088ff] focus:ring-2 focus:ring-blue-100 rounded-[12px] px-4 py-3.5 text-[14.5px] text-gray-800 placeholder-gray-400 focus:outline-none transition-all outline-none"
              />
            </div>
            <!-- Mobile Number -->
            <div>
              <label class="block text-[13px] font-bold text-[#1c2230] mb-2 tracking-wider">
                Mobile Number <span class="text-red-500">*</span>
              </label>
              <input
                v-model="form.phone_number"
                type="tel"
                required
                placeholder="Enter your phone number"
                class="w-full border border-gray-200/80 focus:border-[#0088ff] focus:ring-2 focus:ring-blue-100 rounded-[12px] px-4 py-3.5 text-[14.5px] text-gray-800 placeholder-gray-400 focus:outline-none transition-all outline-none"
              />
            </div>
          </div>

          <!-- Interested Course (Row 3 - Full Width with Custom Dropdown Arrow) -->
          <div>
            <label class="block text-[13px] font-bold text-[#1c2230] mb-2 tracking-wider">
              Interested Course <span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <select
                v-model="form.course_id"
                required
                class="w-full border border-gray-200/80 focus:border-[#0088ff] focus:ring-2 focus:ring-blue-100 bg-white rounded-[12px] pl-4 pr-10 py-3.5 text-[14.5px] text-gray-800 appearance-none cursor-pointer outline-none transition-all"
              >
                <option value="" disabled>Select Course</option>
                <option
                  v-for="course in courses"
                  :key="course.id"
                  :value="course.id"
                >
                  {{ course.abbreviation }}
                </option>
              </select>
              <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#8A9EB5]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
            </div>
          </div>

          <!-- Message (Row 4 - Full Width Textarea) -->
          <div>
            <label class="block text-[13px] font-bold text-[#1c2230] mb-2 tracking-wider">
              Message
            </label>
            <textarea
              v-model="form.message"
              placeholder="Enter your message"
              rows="4"
              class="w-full border border-gray-200/80 focus:border-[#0088ff] focus:ring-2 focus:ring-blue-100 rounded-[12px] px-4 py-3.5 text-[14.5px] text-gray-800 placeholder-gray-400 focus:outline-none transition-all outline-none resize-none"
            ></textarea>
          </div>

          <!-- Submit Button (Row 5 - Full Width Pill-Shaped) -->
          <div class="pt-2">
            <button
              type="submit"
              :disabled="submitting"
              class="w-full bg-[#0088ff] hover:bg-[#0066cc] active:scale-[0.995] text-white text-[15px] font-bold py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-blue-500/10 flex items-center justify-center gap-2 outline-none disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span v-if="!submitting">{{ formContent.buttonText }}</span>
              <span v-else class="flex items-center gap-2">
                <svg class="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, computed } from "vue";
import { useNuxtApp } from "#app";
import { useWebsiteInfoStore } from '~/stores/websiteinfo';

const websiteInfoStore = useWebsiteInfoStore();
const {$api} = useNuxtApp();
const courses = ref([]);

const content = computed(() => {
  const parts = websiteInfoStore.generalSettings?.contact_us?.split('\n') || [];
  return {
    title: "Get in Touch with Us",
    description: "Discover engaging e-learning courses designed to fit your schedule and enhance your skills.",
    supportEmail: parts[1] || "info@ambitiongurucollege.edu.np",
  };
});

const fetchCourses = async () => {
  try {
    const response = await $api.get('site/courses', {
      params: {
        filters: JSON.stringify({ activeCourses: true })
      }
    })

    console.log('API Response:', response)

    courses.value = response.data.data || response.data
  } catch (err) {
    console.error('Fetch courses error:', err)
  }
}

const formContent = {
  title: "For further enquiry fill this form",
  description: "Build skills for today, tomorrow, and beyond. Education to future-proof your career",
  buttonText: "Submit Enquiry",
};



const form = reactive({
  full_name: "",
  email: "",
  phone_number: "",
  course_id: "",
  message: "",
});

const submitting = ref(false);
const submitted = ref(false);

const handleSubmit = async () => {
  submitting.value = true;

  try {
    await $api.post('site/inquiries', form)
    submitted.value = true;
    form.full_name = "";
    form.email = "";
    form.phone_number = "";
    form.course_id = "";
    form.message = "";
  } catch (error) {
    console.error("Form Submission Error:", error);
  } finally {
    submitting.value = false;
  }
};
onMounted(async()=>{
 await fetchCourses()
})
</script>