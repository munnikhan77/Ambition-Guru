<template>
  <div class="bg-[#fbfcfd] min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center animate-fade-in pt-28">
    <div class="w-full max-w-[1100px] flex flex-col">
      
      <!-- Page Title Header -->
      <h1 class="text-[32px] md:text-[38px] font-black text-[#1c2230] text-center mb-12 tracking-wide">
        Apply Now
      </h1>

      <!-- Main Columns Wrapper -->
      <div class="w-full flex flex-col lg:flex-row gap-12 items-start justify-center">
        
        <!-- Left Side: Student Photo & Physical Info Cards -->
        <div class="w-full lg:w-[420px] flex flex-col gap-6">
          
          <!-- Student Group Image -->
          <div class="relative w-full overflow-hidden rounded-[16px] shadow-[0_12px_30px_rgba(0,0,0,0.03)] border border-gray-100/80">
            <img 
              src="/image 334.png" 
              alt="Ambition students working together"
              class="w-full h-auto aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-500"
            />
          </div>

          <!-- Contact Cards Grid -->
          <div class="flex flex-col gap-4">
            <!-- Card 1: Phone -->
            <div class="bg-white border border-gray-100 rounded-[12px] p-5 shadow-[0_4px_15px_rgba(0,0,0,0.01)] flex items-center gap-4.5">
              <div class="w-11 h-11 rounded-full bg-[#0088ff]/10 flex items-center justify-center text-[#0088ff] shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <h4 class="text-[14.5px] font-extrabold text-[#1c2230] leading-none mb-1 select-all">{{ contactPhone }}</h4>
                <p class="text-[12px] font-medium text-gray-400">Reach out to us at the numbers provided above.</p>
              </div>
            </div>

            <!-- Card 2: Location -->
            <div class="bg-white border border-gray-100 rounded-[12px] p-5 shadow-[0_4px_15px_rgba(0,0,0,0.01)] flex items-center gap-4.5">
              <div class="w-11 h-11 rounded-full bg-[#0088ff]/10 flex items-center justify-center text-[#0088ff] shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <h4 class="text-[14.5px] font-extrabold text-[#1c2230] leading-none mb-1">{{ contactAddress }}</h4>
                <p class="text-[12px] font-medium text-gray-400">Drop by the location listed above.</p>
              </div>
            </div>

            <!-- Card 3: Email -->
            <div class="bg-white border border-gray-100 rounded-[12px] p-5 shadow-[0_4px_15px_rgba(0,0,0,0.01)] flex items-center gap-4.5">
              <div class="w-11 h-11 rounded-full bg-[#0088ff]/10 flex items-center justify-center text-[#0088ff] shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <h4 class="text-[14.5px] font-extrabold text-[#1c2230] leading-none mb-1 select-all">{{ contactEmail }}</h4>
                <p class="text-[12px] font-medium text-gray-400">Send us an email at the address provided above.</p>
              </div>
            </div>
          </div>

        </div>

        <!-- Right Side: Admission Inquiry Application Form -->
        <div class="w-full lg:max-w-[500px] bg-white border border-gray-100 rounded-[16px] shadow-[0_15px_45px_rgba(0,0,0,0.03)] p-6 md:p-8 flex flex-col gap-6">
          
          <!-- Alert Box Banner -->
          <div class="bg-[#e6f0ff] border border-[#0088ff]/10 rounded-[8px] p-4.5 flex gap-3.5 items-start">
            <div class="text-[#0088ff] shrink-0 mt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
            </div>
            <p class="text-[12.5px] md:text-[13px] text-[#292B3A] font-semibold leading-relaxed">
              Once Ambition Guru receives your form, they will contact you with a follow-up call to discuss further details and next steps.
            </p>
          </div>

          <!-- Success State -->
          <div
            v-if="submitted"
            class="flex flex-col items-center justify-center gap-5 py-10 animate-fade-in"
          >
            <div class="w-16 h-16 rounded-full bg-[#e6f7ee] flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <div class="text-center flex flex-col gap-2">
              <h3 class="text-[20px] font-black text-[#1c2230]">Application Submitted!</h3>
              <p class="text-[13.5px] font-medium text-gray-400 leading-relaxed max-w-[320px]">
                Thank you! Our team will reach out to you shortly to discuss the next steps.
              </p>
            </div>
            <button
              @click="submitted = false; form = { full_name: '', email: '', phone_number: '', course_id: '' }"
              class="mt-2 text-[13px] font-bold text-[#0088ff] hover:underline"
            >
              Submit another application
            </button>
          </div>

          <!-- Application Form -->
          <form v-else @submit.prevent="handleSubmit" class="flex flex-col gap-5">
            <!-- Full Name -->
            <div class="flex flex-col gap-2">
              <label class="text-[13px] font-bold text-[#1c2230] uppercase tracking-wide select-none">
                Full Name
              </label>
              <input
                type="text"
                v-model="form.full_name"
                required
                placeholder="Enter your full name"
                class="w-full border border-gray-200 rounded-[8px] px-4 py-3.5 text-[13.5px] font-medium text-[#1c2230] bg-white focus:outline-none focus:border-[#0088ff] transition-colors"
              />
            </div>
            <!-- <div class="flex flex-col gap-2">
              <label class="text-[13px] font-bold text-[#1c2230] uppercase tracking-wide select-none">
                Email
              </label>
              <input
                type="email"
                v-model="form.email"
                required
                placeholder="Enter your email"
                class="w-full border border-gray-200 rounded-[8px] px-4 py-3.5 text-[13.5px] font-medium text-[#1c2230] bg-white focus:outline-none focus:border-[#0088ff] transition-colors"
              />
            </div> -->

            <!-- Mobile Number -->
            <div class="flex flex-col gap-2">
              <label class="text-[13px] font-bold text-[#1c2230] uppercase tracking-wide select-none">
                Mobile Number
              </label>
              <input
                type="tel"
                v-model="form.phone_number"
                required
                placeholder="Enter your mobile number"
                class="w-full border border-gray-200 rounded-[8px] px-4 py-3.5 text-[13.5px] font-medium text-[#1c2230] bg-white focus:outline-none focus:border-[#0088ff] transition-colors"
              />
            </div>

            <!-- Interested Course Selector -->
            <div class="flex flex-col gap-2">
              <label class="text-[13px] font-bold text-[#1c2230] uppercase tracking-wide select-none">
                Interested Course
              </label>
              <div class="relative w-full">
                <select
                  v-model="form.course_id"
                  required
                  class="w-full border border-gray-200 rounded-[8px] pl-4 pr-10 py-3.5 text-[13.5px] font-medium text-[#1c2230] bg-white focus:outline-none focus:border-[#0088ff] transition-colors appearance-none"
                >
                  <option value="" disabled>Select Interested Course</option>
                  <option v-for="course in courseDetail" :key="course.id" :value="course.id">
                    {{ course.abbreviation }}
                  </option>
                </select>
                <div class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Error message -->
            <p v-if="errorMsg" class="text-[12.5px] font-semibold text-red-500">{{ errorMsg }}</p>

            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="loading"
              class="w-full bg-[#374151] hover:bg-[#1f2937] text-white text-[13.5px] font-bold py-3.5 rounded-[8px] active:scale-[0.98] transition-all duration-200 shadow-sm flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:pointer-events-none"
            >
              <span v-if="!loading">Submit Application</span>
              <span v-else class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            </button>
          </form>

        </div>

      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useHead, useRouter } from "#imports";
import { useNuxtApp } from "#imports";
import { useWebsiteInfoStore } from '~/stores/websiteinfo';

const websiteInfoStore = useWebsiteInfoStore();
const {$api} = useNuxtApp()

const router = useRouter();
const courseDetail = ref()

const contactAddress = computed(() => {
  const parts = websiteInfoStore.generalSettings?.contact_us?.split('\n') || [];
  return parts[0] || "Putalisadak, Kathmandu";
});

const contactEmail = computed(() => {
  const parts = websiteInfoStore.generalSettings?.contact_us?.split('\n') || [];
  return parts[1] || "info@ambitiongurucollege.edu.np";
});

const contactPhone = computed(() => {
  const parts = websiteInfoStore.generalSettings?.contact_us?.split('\n') || [];
  return parts[2] || "01-5970287";
});

const form = ref({
  full_name: "",
  email: "",
  phone_number: "",
  course_id: ""
});

const loading = ref(false);
const submitted = ref(false);
const errorMsg = ref('');

const handleSubmit = async () => {
  loading.value = true;
  errorMsg.value = '';
  try {
    await $api.post('site/form', form.value)
    submitted.value = true;
  } catch (err) {
    errorMsg.value = 'Something went wrong. Please try again.';
  } finally {
    loading.value = false;
  }
}

const fetchCourse = async () =>{
try{
  const res = await $api.get('site/courses')
  courseDetail.value = res.data.data
  console.log('loggg',courseDetail.value)

}catch(err){
  console.log('lof=g')
}
}

useHead({
  title: "Apply Now | Ambition Guru College",
  meta: [
    {
      name: "description",
      content: "Complete the Ambition Guru College admission open application form online and launch your career in IT or Management."
    }
  ]
});

onMounted(() => {
  fetchCourse()
})
</script>
