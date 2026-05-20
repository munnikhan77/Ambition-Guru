<template>
  <section class="bg-white py-16 w-full border-t border-gray-100">
    <div class="w-full max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
      
      <!-- Left Column: Copywriting & Letter Illustration -->
      <div class="flex-1 w-full text-left">
        <h2 class="text-[28px] md:text-[34px] font-bold text-[#1a202c] mb-4">
          Get in Touch with Us
        </h2>
        <p class="text-[15px] text-[#6b7280] leading-relaxed mb-6">
          Discover engaging e-learning courses designed to fit your schedule and enhance your skills.
        </p>
        <p class="text-[14px] text-gray-400 mb-10">
          Or just reach out manually to <a href="mailto:support@ambition.guru" class="text-[#3b82f6] hover:underline font-medium">support@ambition.guru</a>
        </p>

        <!-- Dynamic Letter Soaring from Envelope Vector Illustration -->
        <div class="w-full max-w-[340px] aspect-square mx-auto relative flex items-center justify-center select-none pointer-events-none">
          
          <!-- Floating decorative items -->
          <div class="absolute top-[10%] left-[20%] w-2.5 h-2.5 rounded-full bg-blue-400 opacity-60 animate-bounce"></div>
          <div class="absolute top-[25%] right-[15%] w-3 h-3 rounded-full bg-indigo-400 opacity-40 animate-pulse"></div>
          <div class="absolute bottom-[20%] left-[10%] w-2 h-2 rounded-full bg-[#fcd34d] opacity-80"></div>
          
          <!-- Soaring Paper Airplane Vector -->
          <svg class="absolute top-[15%] left-[45%] text-[#fcd34d] animate-pulse" width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
          </svg>

          <!-- Golden Envelope with sliding paper sheet -->
          <div class="relative w-[220px] h-[150px] bg-[#fbbf24] rounded-[24px] shadow-[0_15px_40px_-10px_rgba(251,191,36,0.4)] flex flex-col justify-end overflow-visible">
            
            <!-- Sliding Paper Sheet rising up -->
            <div class="absolute -top-[35px] left-1/2 transform -translate-x-1/2 w-[180px] h-[110px] bg-white rounded-[16px] shadow-sm border border-gray-100 p-3 flex flex-col gap-1.5 z-0 animate-pulse">
              <!-- Mock text lines on page -->
              <div class="w-12 h-2 bg-[#eef2f6] rounded"></div>
              <div class="w-full h-1.5 bg-gray-100 rounded"></div>
              <div class="w-5/6 h-1.5 bg-gray-100 rounded"></div>
              <div class="w-full h-1.5 bg-gray-100 rounded"></div>
            </div>

            <!-- Front triangular envelope flap cover -->
            <div class="w-full h-[85px] bg-[#f59e0b] rounded-b-[24px] relative z-10 flex items-center justify-center">
              <svg width="220" height="85" viewBox="0 0 220 85" fill="none" class="absolute bottom-0 left-0">
                <path d="M0 0 L110 50 L220 0 L220 85 L0 85 Z" fill="#d97706" />
                <path d="M0 0 L110 50 L220 0" stroke="#b45309" stroke-width="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Enquiry Form -->
      <div class="flex-1 w-full bg-white rounded-[32px] p-6 sm:p-8 border border-gray-100 shadow-[0_10px_45px_rgba(0,0,0,0.02)] text-left">
        <h3 class="text-[22px] font-bold text-[#1a202c] mb-2">
          For further enquiry fill this form
        </h3>
        <p class="text-[13px] text-gray-400 mb-8 leading-relaxed">
          Build skills for today, tomorrow, and beyond. Education to future-proof your career
        </p>

        <!-- Contact Form -->
        <form @submit.prevent="handleSubmit" class="space-y-5">
          <!-- Full Name -->
          <div>
            <label class="block text-[13px] font-bold text-gray-700 mb-1.5">
              Full Name <span class="text-red-500">*</span>
            </label>
            <input 
              v-model="form.name"
              type="text" 
              placeholder="Enter your full name" 
              required
              class="w-full border border-[#e5e7eb] rounded-[12px] px-4 py-3 text-[14px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3b82f6] transition-colors"
            />
          </div>

          <!-- Email & Mobile -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label class="block text-[13px] font-bold text-gray-700 mb-1.5">
                Email Address <span class="text-red-500">*</span>
              </label>
              <input 
                v-model="form.email"
                type="email" 
                placeholder="someone@email.com" 
                required
                class="w-full border border-[#e5e7eb] rounded-[12px] px-4 py-3 text-[14px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3b82f6] transition-colors"
              />
            </div>
            <div>
              <label class="block text-[13px] font-bold text-gray-700 mb-1.5">
                Mobile Number <span class="text-red-500">*</span>
              </label>
              <input 
                v-model="form.phone"
                type="tel" 
                placeholder="Enter your phone number" 
                required
                class="w-full border border-[#e5e7eb] rounded-[12px] px-4 py-3 text-[14px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3b82f6] transition-colors"
              />
            </div>
          </div>

          <!-- Interested Course Dropdown -->
          <div>
            <label class="block text-[13px] font-bold text-gray-700 mb-1.5">
              Interested Course <span class="text-red-500">*</span>
            </label>
            <select 
              v-model="form.course"
              required
              class="w-full border border-[#e5e7eb] bg-white rounded-[12px] px-4 py-3 text-[14px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3b82f6] transition-colors appearance-none cursor-pointer"
              style="background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23a0aec0%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.4c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22/%3E%3C/svg%3E'); background-repeat: no-repeat; background-position: right 16px top 50%; background-size: 10px auto;"
            >
              <option value="" disabled selected>Select Course</option>
              <option value="bsc-csit">BSc Computer Science & Information Technology</option>
              <option value="bca">Bachelor of Computer Application (BCA)</option>
              <option value="bba">Bachelor of Business Administration (BBA)</option>
              <option value="mba">Master of Business Administration (MBA)</option>
            </select>
          </div>

          <!-- Message -->
          <div>
            <label class="block text-[13px] font-bold text-gray-700 mb-1.5">
              Message <span class="text-red-500">*</span>
            </label>
            <textarea 
              v-model="form.message"
              rows="4" 
              placeholder="Enter your message" 
              required
              class="w-full border border-[#e5e7eb] rounded-[12px] px-4 py-3 text-[14px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#3b82f6] transition-colors resize-none"
            ></textarea>
          </div>

          <!-- Submit Button -->
          <button 
            type="submit"
            :disabled="submitting"
            class="w-full bg-[#3b82f6] hover:bg-blue-600 active:scale-[0.99] text-white text-[14px] font-bold py-3.5 rounded-[12px] transition-all duration-150 shadow-[0_8px_25px_rgba(59,130,246,0.25)] flex items-center justify-center gap-2"
          >
            <span v-if="!submitting">Submit Enquiry</span>
            <span v-else class="flex items-center gap-1.5">
              <svg class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              Submitting...
            </span>
          </button>
        </form>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";

const form = ref({
  name: "",
  email: "",
  phone: "",
  course: "",
  message: ""
});

const submitting = ref(false);

const handleSubmit = async () => {
  submitting.value = true;
  // Simulate API submit
  await new Promise((resolve) => setTimeout(resolve, 1500));
  
  alert("Thank you! Your enquiry has been submitted successfully.");
  
  form.value = {
    name: "",
    email: "",
    phone: "",
    course: "",
    message: ""
  };
  submitting.value = false;
};
</script>
