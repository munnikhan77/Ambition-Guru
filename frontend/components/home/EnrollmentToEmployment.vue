<template>
  <section class="relative py-16 md:py-24 overflow-hidden w-full bg-cover bg-center" :style="{ backgroundImage: `url(${backgroundImage})` }">
    <!-- Overlay to ensure text readability if background is too strong -->
    <div class="absolute inset-0 bg-white/70 backdrop-blur-[2px]"></div>

    <div class="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-16 relative z-10">
      
      <!-- Section Title -->
      <h2 class="text-center text-3xl md:text-[42px] text-[#2c3242] mb-12 md:mb-16 font-light">
        {{ title }}
      </h2>

      <!-- Testimonials Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
        <div 
          v-for="(testimonial, index) in testimonials" 
          :key="index"
          class="bg-white rounded-[24px] shadow-[0_12px_40px_rgba(0,0,0,0.06)] p-6 lg:p-8 relative flex gap-6 lg:gap-8 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] transition-shadow duration-300"
        >
          <!-- Avatar -->
          <div class="shrink-0 pt-2">
            <img 
              :src="testimonial.avatar" 
              :alt="testimonial.name" 
              class="w-20 h-20 lg:w-28 lg:h-28 rounded-full object-cover bg-gray-100"
            />
          </div>

          <!-- Content -->
          <div class="flex flex-col flex-grow">
            <!-- Quote Icon -->
            <div class="mb-2 text-[#9da5bc]">
              <svg width="28" height="24" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.288 0V4.224C9.5232 5.0688 8.1408 6.528 8.1408 8.6016C8.1408 9.3696 8.448 10.1376 9.0624 10.9056C9.6768 11.6736 10.5984 12.3648 11.8272 12.9792L8.7552 23.1168H0L3.9936 9.2928C4.608 7.2192 5.6832 5.376 7.2192 3.7632C8.7552 2.1504 10.4448 0.896 12.288 0ZM27.648 0V4.224C24.8832 5.0688 23.5008 6.528 23.5008 8.6016C23.5008 9.3696 23.808 10.1376 24.4224 10.9056C25.0368 11.6736 25.9584 12.3648 27.1872 12.9792L24.1152 23.1168H15.36L19.3536 9.2928C19.968 7.2192 21.0432 5.376 22.5792 3.7632C24.1152 2.1504 25.8048 0.896 27.648 0Z" fill="currentColor"/>
              </svg>
            </div>

            <!-- Testimonial Text -->
            <p class="text-[#374151] text-[14px] lg:text-[15px] leading-[1.8] flex-grow pr-4">
              "{{ testimonial.text }}"
            </p>

            <!-- Name and Role -->
            <div class="mt-6 lg:mt-8">
              <h4 class="font-bold text-[#1a202c] uppercase text-[12px] lg:text-[13px] tracking-wide mb-1">{{ testimonial.name }}</h4>
              <p class="text-[#6b7280] text-[12px] lg:text-[13px]">{{ testimonial.role }}</p>
            </div>
          </div>

          <!-- Expand Icon -->
          <button class="absolute bottom-6 right-6 text-[#9ca3af] hover:text-[#4b5563] transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M15 9l-6 6"></path>
              <path d="M15 15V9H9"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Footer Link -->
      <div class="flex justify-center mt-8">
        <a :href="actionLink" class="text-[#00aaff] hover:text-[#0088cc] text-[15px] font-medium transition-colors flex items-center gap-2">
          {{ actionText }}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  backgroundImage: string
  actionText: string
  actionLink: string
  testimonials: Array<{
    name: string
    role: string
    text: string
    avatar: string
  }>
}>()
</script>
