<template>
  <section id="ecommerce-section" class="font-ibm-plex text-[#2e353e] bg-gradient-to-b from-gray-200/4 to-white/70">
    <div class="container mx-auto flex flex-col items-center justify-between gap-20 px-5 py-10 md:flex-row md:gap-16 lg:px-24 lg:py-20 max-w-[1440px]">

      <div class="left-column flex flex-col items-center gap-10 md:w-1/2">
        <div class="clock-container relative w-[581.25px] h-[581.25px] flex-shrink-0 md:scale-75 lg:scale-100">
          <!-- <img src="/assets/clock-icons/clock-bg.svg" alt="Clock background" class="absolute inset-0 w-full h-full rounded-full border-[2.5px] border-white backdrop-blur-sm"> -->
          <img src="/assets/clock-icons/sociair-new-logo.svg" alt="Sociair logo" class="absolute w-[126.72px] h-8 opacity-40" style="top: 430px; left: 228.62px;">

          <div class="clock-hands absolute" style="top: 176px; left: 167.62px; width: 182.23px; height: 131.23px;">
            <img src="/assets/clock-icons/hour-hand.svg" alt="Clock hour hand" class="absolute" style="top: 17.97px; left: 122.62px;">
            <img src="/assets/clock-icons/minute-hand.svg" alt="Clock minute hand" class="absolute" style="top: 0; left: 65px; transform: rotate(-136.01deg);">
            <img src="/assets/clock-icons/second-hand.svg" alt="Clock second hand" class="absolute" style="top: 87.11px; left: 0;">
            <div class="clock-center absolute w-8 h-8 rounded-full shadow-lg shadow-blue-400/40" style="top: 99.23px; left: 107.25px;">
              <img src="/assets/clock-icons/sociai.svg" alt="Clock center piece" class="w-full h-full rounded-full">
              <!-- <div class="clock-center-details absolute" style="top: 8.77px; left: 6.75px; width: 17.62px; height: 14.68px;">
                <img src="/assets/clock-icons/center-detail1.svg" alt="detail" class="absolute" style="top: 3.17px; left: 6.02px;">
                <img src="/assets/clock-icons/center-detail2.svg" alt="detail" class="absolute" style="top: 0; left: 0;">
                <img src="/assets/clock-icons/center-detail3.svg" alt="detail" class="absolute" style="top: 0.99px; left: 3.93px; border: 1px solid #2374e1; border-radius: 1.35px;">
              </div> -->
            </div>
          </div>

          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 23.12px; left: 258.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/ecommerce.svg" alt="E-Commerce icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">E-Commerce</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 57.62px; left: 132.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/deals.svg" alt="Deals icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Deals</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 147.62px; left: 52.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/tickets.svg" alt="Tickets icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Tickets</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 256.62px; left: 26.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/social-media.svg" alt="Social Media icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Social Media</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 372.62px; left: 61.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/chats.svg" alt="Chats icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Chats</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 457.62px; left: 141.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/customers.svg" alt="Customers icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Customers</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 495.12px; left: 268.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/products.svg" alt="Products icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Products</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 454px; left: 401.62px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/calls.svg" alt="Calls icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Calls</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 372.62px; left: 481.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/hr.svg" alt="HR icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">HR</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 260.62px; left: 497.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/accounting.svg" alt="Accounting icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Accounting</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 148.62px; left: 481.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/campaigns.svg" alt="Campaigns icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Campaigns</p>
          </div>
          <div class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5" style="top: 51.62px; left: 404.38px;">
            <div class="icon-wrapper flex items-center justify-center p-2 rounded-md">
              <img src="/assets/clock-icons/report.svg" alt="Report icon">
            </div>
            <p class="text-sm font-medium leading-tight text-[#73849b]">Report</p>
          </div>
        </div>

        <div class="text-content text-center">
          <h2 class="font-ibm-plex text-3xl font-semibold leading-relaxed text-[#2e353e] md:text-4xl md:leading-snug">
            Because Business Never <span class="text-[#e77619]">Stops</span>
          </h2>
          <p class="font-ibm-plex text-base font-normal leading-normal text-[#73849b] max-w-lg mx-auto mt-4">
            Sociair runs like clock work- every module in sync, every second of the day.
          </p>
        </div>
      </div>

      <div class="right-column flex flex-col items-center gap-6 md:w-1/2">
        <div class="title-container relative w-full max-w-[540px] h-[104px] flex items-center justify-center">
          <h3 class="font-londrina font-normal text-6xl md:text-8xl text-[#bdd5f6] z-10 absolute inset-0 text-center">
            With Sociair
          </h3>
          <div class="title-gradient absolute w-[504px] h-[98px] bg-gradient-to-b from-transparent to-gray-200/80 z-20"></div>
          <p class="font-dancing-script font-bold text-4xl text-[#e77619] shadow-md shadow-blue-500/10 z-30 absolute top-8">
            Manage your Business
          </p>
        </div>
        <div class="features-grid relative w-full max-w-[540px] h-[528.76px]">
          <div class="feature-card absolute w-[254.41px] h-[254.41px] flex items-center justify-center p-5" style="top: 0.45px; left: 136.72px;">
            <div class="diamond-bg absolute inset-0 w-full h-full rounded-md border border-white backdrop-blur-sm transform -rotate-45 bg-[#2ca2f1]/5"></div>
            <p class="text-xl font-medium text-center text-[#154687] z-10">Unified Social Media Handling</p>
          </div>
          <div class="feature-card absolute w-[254.41px] h-[254.41px] flex items-center justify-center p-5" style="top: 136.72px; left: 0;">
            <div class="diamond-bg absolute inset-0 w-full h-full rounded-md border border-white backdrop-blur-sm transform -rotate-45 bg-[#ef9d3a]/5"></div>
            <p class="text-xl font-medium text-center text-[#8b470f] z-10">Delivery Partner Integration</p>
          </div>
          <div class="feature-card absolute w-[254.41px] h-[254.41px] flex items-center justify-center p-5" style="top: 133.57px; left: 272.4px;">
            <div class="diamond-bg absolute inset-0 w-full h-full rounded-md border border-white backdrop-blur-sm transform -rotate-45 bg-[#e234b1]/5"></div>
            <p class="text-xl font-medium text-center text-[#c2148c] z-10">Seamless Payment Gateways</p>
          </div>
          <div class="feature-card absolute w-[254.41px] h-[254.41px] flex items-center justify-center p-5" style="top: 272.85px; left: 136.72px;">
            <div class="diamond-bg absolute inset-0 w-full h-full rounded-md border border-white backdrop-blur-sm transform -rotate-45 bg-[#2374e1]/5"></div>
            <p class="text-xl font-medium text-center text-[#0e2e5a] z-10">Order Management Made Easy</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=IBM+Plex+Sans:wght@400;500;600&family=Londrina+Outline&display=swap');

.font-ibm-plex {
  font-family: 'IBM Plex Sans', sans-serif;
}

.font-londrina {
  font-family: 'Londrina Outline', cursive;
}

.font-dancing-script {
  font-family: 'Dancing Script', cursive;
}
</style>