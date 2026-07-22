<template>
  <div>
    <nav
      class="fixed top-0 left-0 right-0 z-50 flex items-center px-4 sm:px-8 lg:px-12 transition-all duration-300"
      :class="
        isDark
          ? 'bg-white shadow-[0_2px_20px_rgba(0,0,0,0.06)] h-[60px] lg:h-[70px]'
          : 'bg-transparent h-[70px] lg:h-[80px]'
      "
    >
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2.5 flex-shrink-0">
        <img v-if="websiteInfoStore.generalSettings?.sitelogo" :src="websiteInfoStore.generalSettings.sitelogo" alt="Ambition Guru College" class="h-[38px] object-contain shrink-0" loading="lazy" />
        <div v-else :class="isDark ? 'brightness-0' : 'brightness-0 invert'">
          <svg
            width="257"
            height="38"
            viewBox="0 0 257 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.91797 19.742L9.9338 21.971V25.5392L20.8112 32.4485L31.1975 25.6504V21.7824L34.7992 19.7227V28.0293L20.7727 37.3609L5.91797 28.1405V19.742Z"
              fill="white"
            />
            <path
              d="M20.4403 0L24.2009 2.45137L8.29167 12.6581L20.9025 21.1726L32.9019 13.4946L28.9872 10.9272L21.4707 15.7236L17.1467 13.0498L28.679 5.2992L40.8854 13.4366L21.2637 26.5975L0.996734 13.5768L0 12.9386L20.4403 0Z"
              fill="white"
            />
            <path
              d="M1.18485 13.417V20.8001H0.371094V26.5925H0.987434V27.1147H2.66792V26.6747H3.28907V20.9016H2.45605V13.4992"
              fill="white"
            />
            <path
              d="M54.226 13.5782H56.4153L60.4968 24.6811H58.2762L57.2441 21.9132H53.366L52.3495 24.6811H50.1289L54.226 13.5782ZM56.8532 20.3963L55.3207 15.8144L53.7256 20.3963H56.8532ZM71.0817 24.6811V17.3939L68.2356 22.8202H67.0315L64.1854 17.3939V24.6811H62.0274V13.5782H64.3418L67.6257 19.8959L70.941 13.5782H73.2397V24.6811H71.0817ZM84.8154 21.8194C84.8154 22.4449 84.6538 22.9714 84.3306 23.3988C84.0075 23.8158 83.5696 24.1338 83.0171 24.3527C82.4749 24.5716 81.8807 24.6811 81.2343 24.6811H75.8706V13.5782H81.8129C82.3342 13.5782 82.7825 13.719 83.1578 14.0004C83.5435 14.2715 83.8354 14.626 84.0335 15.0638C84.242 15.4912 84.3463 15.9395 84.3463 16.4087C84.3463 16.9404 84.2107 17.446 83.9397 17.9255C83.6686 18.4051 83.2725 18.7596 82.7512 18.9889C83.3872 19.1766 83.8876 19.5154 84.2524 20.0054C84.6278 20.4954 84.8154 21.1 84.8154 21.8194ZM82.6417 21.4128C82.6417 21.1313 82.5844 20.8811 82.4697 20.6622C82.3551 20.4328 82.1987 20.2556 82.0006 20.1305C81.8129 19.995 81.594 19.9272 81.3438 19.9272H78.0286V22.8515H81.2343C81.495 22.8515 81.7295 22.7889 81.938 22.6638C82.157 22.5283 82.329 22.3511 82.4541 22.1321C82.5792 21.9132 82.6417 21.6734 82.6417 21.4128ZM78.0286 15.4235V18.2227H80.9059C81.1457 18.2227 81.3647 18.1653 81.5627 18.0506C81.7608 17.936 81.9172 17.7744 82.0319 17.5659C82.157 17.3574 82.2195 17.1072 82.2195 16.8153C82.2195 16.5338 82.1622 16.2888 82.0475 16.0803C81.9433 15.8718 81.7973 15.7102 81.6096 15.5955C81.4324 15.4808 81.2291 15.4235 80.9998 15.4235H78.0286ZM86.8122 24.6811V13.5782H88.9702V24.6811H86.8122ZM99.9031 15.4704H96.3533V24.6811H94.211V15.4704H90.6612V13.5782H99.9031V15.4704ZM101.594 24.6811V13.5782H103.752V24.6811H101.594ZM111.12 24.7593C110.307 24.7593 109.567 24.6029 108.899 24.2902C108.242 23.9774 107.674 23.5552 107.195 23.0235C106.726 22.4814 106.361 21.8767 106.1 21.2095C105.839 20.5319 105.709 19.8386 105.709 19.1297C105.709 18.3895 105.845 17.6858 106.116 17.0185C106.397 16.3409 106.778 15.7415 107.257 15.2202C107.747 14.6885 108.321 14.2715 108.977 13.9692C109.645 13.6564 110.374 13.5 111.167 13.5C111.97 13.5 112.699 13.6616 113.356 13.9848C114.023 14.308 114.591 14.7406 115.061 15.2827C115.53 15.8249 115.895 16.4295 116.155 17.0967C116.416 17.764 116.546 18.452 116.546 19.1609C116.546 19.8907 116.411 20.5944 116.14 21.272C115.869 21.9393 115.488 22.5387 114.998 23.0704C114.518 23.5917 113.945 24.0035 113.278 24.3058C112.621 24.6081 111.902 24.7593 111.12 24.7593ZM107.898 19.1297C107.898 19.6092 107.971 20.0731 108.117 20.5214C108.263 20.9697 108.472 21.3711 108.743 21.7255C109.024 22.0696 109.363 22.3458 109.759 22.5544C110.166 22.7524 110.625 22.8515 111.136 22.8515C111.657 22.8515 112.121 22.7472 112.527 22.5387C112.934 22.3198 113.273 22.0331 113.544 21.6786C113.815 21.3137 114.018 20.9124 114.154 20.4745C114.3 20.0262 114.373 19.5779 114.373 19.1297C114.373 18.6501 114.294 18.1914 114.138 17.7535C113.992 17.3052 113.778 16.9091 113.497 16.565C113.226 16.2106 112.887 15.9343 112.48 15.7362C112.084 15.5277 111.636 15.4235 111.136 15.4235C110.604 15.4235 110.135 15.5329 109.728 15.7519C109.332 15.9604 108.998 16.2419 108.727 16.5963C108.456 16.9508 108.248 17.3469 108.102 17.7848C107.966 18.2227 107.898 18.6709 107.898 19.1297ZM120.672 17.5502V24.6811H118.514V13.5782H120.235L125.974 20.8967V13.5939H128.132V24.6811H126.333L120.672 17.5502ZM139.437 24.7593C138.717 24.7593 138.035 24.6133 137.388 24.3214C136.752 24.0295 136.189 23.6282 135.699 23.1173C135.22 22.5961 134.844 21.9914 134.573 21.3033C134.302 20.6153 134.167 19.8699 134.167 19.0671C134.167 18.3061 134.302 17.5919 134.573 16.9247C134.844 16.2471 135.225 15.6528 135.715 15.142C136.205 14.6312 136.778 14.2298 137.435 13.9379C138.092 13.646 138.806 13.5 139.577 13.5C140.62 13.5 141.511 13.7242 142.252 14.1725C143.002 14.6103 143.565 15.1941 143.94 15.9239L142.33 17.1124C142.048 16.5598 141.652 16.1376 141.141 15.8457C140.641 15.5538 140.094 15.4078 139.499 15.4078C139.03 15.4078 138.603 15.5069 138.217 15.705C137.831 15.903 137.498 16.1741 137.216 16.5181C136.935 16.8622 136.716 17.2583 136.559 17.7066C136.413 18.1549 136.34 18.6292 136.34 19.1297C136.34 19.6613 136.419 20.1513 136.575 20.5996C136.742 21.0479 136.971 21.4388 137.263 21.7725C137.565 22.1061 137.915 22.3719 138.311 22.57C138.707 22.7576 139.145 22.8515 139.624 22.8515C140.187 22.8515 140.724 22.7055 141.235 22.4136C141.756 22.1217 142.241 21.6943 142.689 21.1313V23.2581C141.762 24.2589 140.677 24.7593 139.437 24.7593ZM142.533 20.5527H140.297V18.9733H144.316V24.6811H142.533V20.5527ZM151.175 24.7593C150.289 24.7593 149.533 24.6133 148.907 24.3214C148.292 24.0191 147.792 23.6073 147.406 23.086C147.031 22.5648 146.754 21.9757 146.577 21.319C146.4 20.6517 146.311 19.9585 146.311 19.2391V13.5782H148.469V19.2391C148.469 19.6978 148.511 20.1461 148.594 20.584C148.688 21.0114 148.839 21.3971 149.048 21.7412C149.256 22.0852 149.533 22.3563 149.877 22.5544C150.221 22.7524 150.648 22.8515 151.159 22.8515C151.68 22.8515 152.113 22.7524 152.457 22.5544C152.811 22.3458 153.088 22.0696 153.286 21.7255C153.494 21.3815 153.645 20.9958 153.739 20.5683C153.833 20.1305 153.88 19.6874 153.88 19.2391V13.5782H156.022V19.2391C156.022 20.0002 155.929 20.7143 155.741 21.3815C155.564 22.0487 155.277 22.6378 154.881 23.1486C154.495 23.649 153.995 24.0452 153.38 24.3371C152.765 24.6185 152.03 24.7593 151.175 24.7593ZM158.509 24.6811V13.5782H163.419C163.93 13.5782 164.399 13.6825 164.827 13.891C165.264 14.0995 165.64 14.381 165.952 14.7354C166.276 15.0899 166.521 15.486 166.687 15.9239C166.865 16.3618 166.953 16.81 166.953 17.2688C166.953 17.7379 166.87 18.1914 166.703 18.6292C166.547 19.0567 166.317 19.432 166.015 19.7552C165.713 20.0784 165.358 20.3286 164.952 20.5058L167.485 24.6811H165.108L162.825 20.9593H160.667V24.6811H158.509ZM160.667 19.0671H163.372C163.643 19.0671 163.883 18.9889 164.092 18.8325C164.3 18.6657 164.467 18.4468 164.592 18.1757C164.717 17.9047 164.78 17.6024 164.78 17.2688C164.78 16.9143 164.707 16.6067 164.561 16.3461C164.415 16.0751 164.227 15.8613 163.998 15.705C163.779 15.5486 163.539 15.4704 163.278 15.4704H160.667V19.0671ZM173.883 24.7593C172.996 24.7593 172.241 24.6133 171.615 24.3214C171 24.0191 170.5 23.6073 170.114 23.086C169.739 22.5648 169.462 21.9757 169.285 21.319C169.108 20.6517 169.019 19.9585 169.019 19.2391V13.5782H171.177V19.2391C171.177 19.6978 171.219 20.1461 171.302 20.584C171.396 21.0114 171.547 21.3971 171.756 21.7412C171.964 22.0852 172.241 22.3563 172.585 22.5544C172.929 22.7524 173.356 22.8515 173.867 22.8515C174.388 22.8515 174.821 22.7524 175.165 22.5544C175.519 22.3458 175.796 22.0696 175.994 21.7255C176.202 21.3815 176.353 20.9958 176.447 20.5683C176.541 20.1305 176.588 19.6874 176.588 19.2391V13.5782H178.73V19.2391C178.73 20.0002 178.636 20.7143 178.449 21.3815C178.272 22.0487 177.985 22.6378 177.589 23.1486C177.203 23.649 176.703 24.0452 176.087 24.3371C175.472 24.6185 174.737 24.7593 173.883 24.7593ZM184.614 19.0515C184.614 18.3738 184.734 17.7118 184.973 17.0655C185.224 16.4087 185.583 15.8144 186.052 15.2827C186.522 14.7406 187.095 14.3132 187.773 14.0004C188.45 13.6773 189.222 13.5157 190.087 13.5157C191.109 13.5157 191.99 13.7398 192.73 14.1881C193.48 14.6364 194.038 15.2202 194.403 15.9395L192.745 17.0811C192.558 16.6641 192.313 16.3357 192.01 16.0959C191.708 15.8457 191.385 15.6737 191.041 15.5799C190.697 15.4756 190.358 15.4235 190.024 15.4235C189.482 15.4235 189.008 15.5329 188.601 15.7519C188.205 15.9708 187.872 16.2575 187.601 16.612C187.33 16.9664 187.126 17.3626 186.991 17.8004C186.866 18.2383 186.803 18.6762 186.803 19.114C186.803 19.604 186.881 20.0784 187.038 20.5371C187.194 20.9854 187.413 21.3867 187.694 21.7412C187.986 22.0852 188.33 22.3615 188.727 22.57C189.133 22.7681 189.576 22.8671 190.056 22.8671C190.4 22.8671 190.749 22.8098 191.103 22.6951C191.458 22.5804 191.786 22.398 192.089 22.1478C192.391 21.8976 192.626 21.5744 192.792 21.1782L194.559 22.1947C194.341 22.7472 193.981 23.2164 193.48 23.6021C192.99 23.9878 192.438 24.2797 191.823 24.4778C191.208 24.6759 190.598 24.7749 189.993 24.7749C189.201 24.7749 188.476 24.6133 187.82 24.2902C187.163 23.9565 186.595 23.5187 186.115 22.9766C185.646 22.424 185.276 21.8089 185.005 21.1313C184.744 20.4432 184.614 19.75 184.614 19.0515ZM200.92 24.7593C200.107 24.7593 199.367 24.6029 198.7 24.2902C198.043 23.9774 197.475 23.5552 196.995 23.0235C196.526 22.4814 196.161 21.8767 195.901 21.2095C195.64 20.5319 195.51 19.8386 195.51 19.1297C195.51 18.3895 195.645 17.6858 195.916 17.0185C196.198 16.3409 196.578 15.7415 197.058 15.2202C197.548 14.6885 198.121 14.2715 198.778 13.9692C199.445 13.6564 200.175 13.5 200.967 13.5C201.77 13.5 202.5 13.6616 203.157 13.9848C203.824 14.308 204.392 14.7406 204.861 15.2827C205.33 15.8249 205.695 16.4295 205.956 17.0967C206.216 17.764 206.347 18.452 206.347 19.1609C206.347 19.8907 206.211 20.5944 205.94 21.272C205.669 21.9393 205.288 22.5387 204.798 23.0704C204.319 23.5917 203.746 24.0035 203.078 24.3058C202.422 24.6081 201.702 24.7593 200.92 24.7593ZM197.699 19.1297C197.699 19.6092 197.772 20.0731 197.918 20.5214C198.064 20.9697 198.272 21.3711 198.543 21.7255C198.825 22.0696 199.164 22.3458 199.56 22.5544C199.966 22.7524 200.425 22.8515 200.936 22.8515C201.457 22.8515 201.921 22.7472 202.328 22.5387C202.734 22.3198 203.073 22.0331 203.344 21.6786C203.615 21.3137 203.819 20.9124 203.954 20.4745C204.1 20.0262 204.173 19.5779 204.173 19.1297C204.173 18.6501 204.095 18.1914 203.938 17.7535C203.792 17.3052 203.579 16.9091 203.297 16.565C203.026 16.2106 202.687 15.9343 202.281 15.7362C201.885 15.5277 201.436 15.4235 200.936 15.4235C200.404 15.4235 199.935 15.5329 199.529 15.7519C199.132 15.9604 198.799 16.2419 198.528 16.5963C198.257 16.9508 198.048 17.3469 197.902 17.7848C197.767 18.2227 197.699 18.6709 197.699 19.1297ZM208.315 24.6811V13.5782H210.473V22.7889H216.134V24.6811H208.315ZM217.76 24.6811V13.5782H219.918V22.7889H225.579V24.6811H217.76ZM234.914 22.7889V24.6811H227.205V13.5782H234.774V15.4704H229.363V18.1445H234.039V19.8959H229.363V22.7889H234.914ZM241.324 24.7593C240.605 24.7593 239.922 24.6133 239.276 24.3214C238.64 24.0295 238.077 23.6282 237.587 23.1173C237.107 22.5961 236.732 21.9914 236.461 21.3033C236.19 20.6153 236.054 19.8699 236.054 19.0671C236.054 18.3061 236.19 17.5919 236.461 16.9247C236.732 16.2471 237.112 15.6528 237.602 15.142C238.092 14.6312 238.666 14.2298 239.323 13.9379C239.979 13.646 240.693 13.5 241.465 13.5C242.507 13.5 243.399 13.7242 244.139 14.1725C244.89 14.6103 245.453 15.1941 245.828 15.9239L244.217 17.1124C243.936 16.5598 243.54 16.1376 243.029 15.8457C242.528 15.5538 241.981 15.4078 241.387 15.4078C240.918 15.4078 240.49 15.5069 240.104 15.705C239.719 15.903 239.385 16.1741 239.104 16.5181C238.822 16.8622 238.603 17.2583 238.447 17.7066C238.301 18.1549 238.228 18.6292 238.228 19.1297C238.228 19.6613 238.306 20.1513 238.462 20.5996C238.629 21.0479 238.859 21.4388 239.15 21.7725C239.453 22.1061 239.802 22.3719 240.198 22.57C240.594 22.7576 241.032 22.8515 241.512 22.8515C242.075 22.8515 242.612 22.7055 243.123 22.4136C243.644 22.1217 244.129 21.6943 244.577 21.1313V23.2581C243.649 24.2589 242.565 24.7593 241.324 24.7593ZM244.42 20.5527H242.184V18.9733H246.203V24.6811H244.42V20.5527ZM256.065 22.7889V24.6811H248.355V13.5782H255.924V15.4704H250.513V18.1445H255.189V19.8959H250.513V22.7889H256.065Z"
              fill="white"
            />
          </svg>
        </div>

        <!-- <span
          class="text-[14px] font-semibold tracking-wide uppercase leading-tight transition-colors duration-300"
          :class="isDark ? 'text-[#292B3A]' : 'text-white'"
        >
          Ambition Guru College
        </span> -->
      </NuxtLink>

      <!-- Desktop Nav -->
      <ul class="hidden lg:flex items-center gap-8 ml-auto mr-6">
        <li
          v-for="item in navItems"
          :key="item.to"
          class="relative py-2"
          @mouseenter="item.hasDropdown ? (showCoursesDropdown = true) : null"
          @mouseleave="item.hasDropdown ? (showCoursesDropdown = false) : null"
        >
          <NuxtLink
            :to="item.hasDropdown ? '#' : item.to"
            class="group relative flex items-center gap-0.5 text-[14px] font-semibold whitespace-nowrap transition-all duration-300 hover:-translate-y-[1px]"
            :class="[
              isDark
                ? route.path === item.to ||
                  (item.hasDropdown && route.path.startsWith('/programs'))
                  ? 'text-[#1a202c] font-semibold'
                  : 'text-[#646884] hover:text-[#1a202c]'
                : route.path === item.to ||
                    (item.hasDropdown && route.path.startsWith('/programs'))
                  ? '!text-white font-semibold'
                  : 'text-white/60 hover:text-white',
            ]"
          >
            {{ item.label }}

            <!-- dropdown chevron -->
            <svg
              v-if="item.hasDropdown"
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="mt-0.5 opacity-70 transition-transform duration-300"
              :class="showCoursesDropdown ? 'rotate-180' : ''"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>

            <!-- underline effect -->
            <!-- <span
              class="absolute left-0 -bottom-1 h-[2px] rounded-full bg-current
              transition-all duration-300"
              :class="(route.path === item.to || (item.hasDropdown && route.path.startsWith('/programs'))) ? 'w-full' : 'w-0 group-hover:w-full'"
            /> -->
          </NuxtLink>

          <!-- Dropdown Container Card -->
          <transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 translate-y-1 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-1 scale-95"
          >
            <div
              v-if="item.hasDropdown && showCoursesDropdown"
              class="absolute top-[32px] left-1/2 -translate-x-1/2 bg-white border border-gray-100 rounded-[16px] shadow-[0_15px_40px_rgba(0,0,0,0.08)] py-2 w-[160px] z-50 text-left"
            >
              <span
                v-if="coursesDropdownLoading"
                class="block px-5 py-2.5 text-[14.5px] font-medium text-[#646884]"
              >
                Loading...
              </span>
              <span
                v-else-if="!coursesDropdownItems.length"
                class="block px-5 py-2.5 text-[14.5px] font-medium text-[#646884]"
              >
                Coming soon
              </span>
              <NuxtLink
                v-else
                v-for="sub in coursesDropdownItems"
                :key="sub.to"
                :to="sub.to"
                class="block px-5 py-2.5 text-[14.5px] font-bold text-[#1c2230] hover:text-[#0088ff] hover:bg-gray-50 transition-colors duration-200"
                @click="showCoursesDropdown = false"
              >
                {{ sub.label }}
              </NuxtLink>
            </div>
          </transition>
        </li>
      </ul>

      <!-- CTA Button -->
      <NuxtLink
        to="/contact"
        class="hidden lg:flex items-center gap-1.5 text-[13px] font-normal px-5 py-2 rounded-md transition-colors whitespace-nowrap"
        :class="
          isDark
            ? 'bg-[#1a202c] text-white hover:bg-[#2d3748]'
            : 'bg-white text-[#1a202c] hover:bg-white/90'
        "
      >
        Send Inquiry
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </NuxtLink>

      <!-- Mobile Button -->
      <button
        class="lg:hidden ml-auto p-2 transition-colors"
        :class="isDark ? 'text-[#1a202c]' : 'text-white'"
        @click.stop="showMobileMenu = !showMobileMenu"
      >
        <svg
          v-if="!showMobileMenu"
          class="h-6 w-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>

        <svg
          v-else
          class="h-6 w-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </nav>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="showMobileMenu"
        class="lg:hidden fixed left-0 right-0 z-40 bg-[#111827] border-t border-white/10 shadow-2xl transition-all duration-300"
        :style="{ top: isDark ? '60px' : '70px' }"
      >
        <ul class="flex flex-col px-5 py-4 gap-1">
          <li v-for="item in navItems" :key="item.to">
            <template v-if="!item.hasDropdown">
              <NuxtLink
                :to="item.to"
                class="block px-3 py-2.5 text-[14px] font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                :class="route.path === item.to ? '!text-white bg-white/10' : ''"
                @click="showMobileMenu = false"
              >
                {{ item.label }}
              </NuxtLink>
            </template>
            <template v-else>
              <!-- Collapsible courses item for mobile -->
              <div class="px-3 py-0.5">
                <button
                  class="flex items-center justify-between w-full text-left px-3 py-2.5 text-[14px] font-medium rounded-lg transition-colors"
                  :class="
                    expandedMobileDropdown === item.label
                      ? 'text-white bg-white/10'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  "
                  @click="
                    expandedMobileDropdown =
                      expandedMobileDropdown === item.label ? null : item.label
                  "
                >
                  {{ item.label }}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="transition-transform duration-300"
                    :class="
                      expandedMobileDropdown === item.label
                        ? 'rotate-180 text-white'
                        : 'text-white/50'
                    "
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div
                  class="grid transition-all duration-300 ease-in-out"
                  :class="
                    expandedMobileDropdown === item.label
                      ? 'grid-rows-[1fr] opacity-100 mt-1'
                      : 'grid-rows-[0fr] opacity-0'
                  "
                >
                  <div class="overflow-hidden">
                    <div
                      class="flex flex-col gap-1 pl-4 ml-4 mb-2 border-l border-white/10"
                    >
                      <span
                        v-if="coursesDropdownLoading"
                        class="block py-2 text-[14px] font-normal text-white/60"
                      >
                        Loading...
                      </span>
                      <span
                        v-else-if="!coursesDropdownItems.length"
                        class="block py-2 text-[14px] font-normal text-white/60"
                      >
                        Coming soon
                      </span>
                      <NuxtLink
                        v-else
                        v-for="sub in coursesDropdownItems"
                        :key="sub.to"
                        :to="sub.to"
                        class="block py-2 text-[14px] font-normal text-white/60 hover:text-white transition-colors"
                        @click="showMobileMenu = false"
                      >
                        {{ sub.label }}
                      </NuxtLink>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </li>

          <li class="pt-2 border-t border-white/10 mt-1">
            <NuxtLink
              to="/contact"
              class="flex items-center justify-center gap-1.5 w-full border border-white/60 text-white text-[13px] font-medium px-4 py-2.5 rounded-full hover:bg-white/10 transition-colors"
              @click="showMobileMenu = false"
            >
              Send Inquiry
            </NuxtLink>
          </li>
        </ul>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { useRoute } from "#imports";
import { useNuxtApp } from "#app";
import { useWebsiteInfoStore } from '~/stores/websiteinfo';

const websiteInfoStore = useWebsiteInfoStore();
const route = useRoute();

const showMobileMenu = ref(false);
const scrolled = ref(false);
const showCoursesDropdown = ref(false);
const { $api } = useNuxtApp();
const expandedMobileDropdown = ref<string | null>(null);

// scroll handler
const handleScroll = () => {
  scrolled.value = window.scrollY > 50;
};

const isHome = computed(() => route.path === "/");

// setup behavior per route
const setupNavbar = () => {
  window.removeEventListener("scroll", handleScroll);

  if (isHome.value) {
    window.addEventListener("scroll", handleScroll);
    handleScroll();
  } else {
    // OTHER PAGES → always "scrolled state ON"
    scrolled.value = true;
  }
};

onMounted(() => {
  setupNavbar();
});

watch(
  () => route.path,
  () => {
    showMobileMenu.value = false;
    showCoursesDropdown.value = false;
    expandedMobileDropdown.value = null;
    setupNavbar();
  },
);

// FINAL LOGIC
const isDark = computed(() => {
  if (isHome.value) {
    return scrolled.value; // home changes on scroll
  }

  return true; // other pages = always black text + white bg on scroll state
});

// nav items
const navItems = [
  { label: "Home", to: "/" },
  { label: "Our College", to: "/about" },
  { label: "Courses", to: "/programs", hasDropdown: true },
  { label: "Student Speaks", to: "/student-speaks" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blog", to: "/blogs" },
];

const coursesDropdownItems = ref([]);
const coursesDropdownLoading = ref(true);

// const coursesDropdownItems = ref([
//   { label: "B.Sc.CSIT", to: "/programs/bsc-csit" },
//   { label: "BCA", to: "/programs/bca" },
//   { label: "BBA", to: "/programs/bba" },
//   { label: "MBA", to: "/programs/mba" }
// ];

const fetchCoursesDropdown = async () => {
  coursesDropdownLoading.value = true;

  try {
    const res = await $api.get("site/courses");
    coursesDropdownItems.value = res.data.data.map((course) => ({
      label: course.abbreviation,
      to: `/programs/${course.slug}`,
    }));
  } catch (err) {
    console.error("Fetch ");
  } finally {
    coursesDropdownLoading.value = false;
  }
};
onMounted(async () => {
  await fetchCoursesDropdown();
});
</script>
