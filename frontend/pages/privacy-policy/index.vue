<template>
  <div class="min-h-screen bg-background relative selection:bg-primary-100 selection:text-primary-900">
    <!-- Hero -->
    <CommonHero
      titlePrefix="Privacy"
      titleHighlight="Policy"
      description="Our Privacy Policy explains how we collect, use, and protect your personal information securely."
      imageSrc="/Our College - Girl Image_1.png"
      imageAlt="Ambition Guru College student holding books"
    />

    <div class="relative z-20 -mt-8 md:-mt-12">
      <!-- Content -->
      <section class="web-container">
        <div class="mx-auto grid max-w-[1300px] grid-cols-1 gap-8 pb-24 lg:grid-cols-[1fr_280px] lg:items-stretch">

          <!-- Mobile TOC -->
          <div v-if="toc.length" class="lg:hidden">
            <details class="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300">
              <summary class="flex cursor-pointer list-none items-center justify-between text-[15px] font-bold text-gray-900">
                On this page
                <svg class="h-5 w-5 text-gray-400 transition-transform duration-300 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <ul class="mt-4 space-y-1 border-t border-gray-100 pt-4">
                <template v-for="item in toc" :key="item.id">
                  <li>
                    <button
                      class="w-full rounded-xl px-4 py-2 text-left text-[14px] transition-colors"
                      :class="[
                        item.level === 'h3' ? 'pl-8' : '',
                        activeId === item.id ? 'bg-primary-50 text-primary-600 font-semibold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      ]"
                      @click="scrollToSection(item.id)"
                    >
                      {{ item.text }}
                    </button>
                  </li>
                </template>
              </ul>
            </details>
          </div>

          <!-- Document (LEFT side now) -->
          <div 
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 700, delay: 400, ease: 'easeOut' } }"
            class="min-w-0 rounded-3xl  p-8  md:p-14 order-2 lg:order-1"
          >
            <div ref="contentRef" class="privacy-content P1">
              <h2>Introduction</h2>
              <p>
                Ambition Guru College ("the College", "we", "our", or "us") values the privacy of every student, applicant, parent, visitor, employee, and partner. This Privacy Policy explains how we collect, use, store, protect, and disclose your personal information when you interact with our college, visit our website, apply for admission, enroll in academic programs, attend events, or use any of our online or offline services.
              </p>
              <p>
                By using our website or services, you agree to the practices described in this Privacy Policy.
              </p>

              <h2>Information We Collect</h2>
              <p>We may collect the following categories of information:</p>

              <h3>Personal Information</h3>
              <ul>
                <li>Full name</li>
                <li>Date of birth</li>
                <li>Gender</li>
                <li>Permanent and temporary address</li>
                <li>Phone number</li>
                <li>Email address</li>
                <li>Parent or guardian information</li>
                <li>Emergency contact details</li>
              </ul>

              <h3>Academic Information</h3>
              <ul>
                <li>Previous educational qualifications</li>
                <li>Academic transcripts and certificates</li>
                <li>Entrance examination results</li>
                <li>Academic progress reports</li>
              </ul>

              <h3>Financial Information</h3>
              <ul>
                <li>Tuition fee records</li>
                <li>Scholarship information</li>
                <li>Payment history</li>
              </ul>

              <h3>Technical Information</h3>
              <p>When you visit our website, we may automatically collect:</p>
              <ul>
                <li>IP address</li>
                <li>Browser type</li>
                <li>Device information</li>
                <li>Operating system</li>
                <li>Pages visited</li>
                <li>Time spent on pages</li>
                <li>Cookies and similar technologies</li>
              </ul>

              <h3>Marketing and Communication Information</h3>
              <ul>
                <li>Inquiry forms</li>
                <li>Event registrations</li>
                <li>Feedback forms</li>
                <li>Surveys</li>
              </ul>

              <h2>How We Use Your Information</h2>
              <p>We use your information to:</p>
              <ul>
                <li>Process admission applications</li>
                <li>Verify student identity and eligibility</li>
                <li>Manage enrollment and academic records</li>
                <li>Communicate important academic and administrative notices</li>
                <li>Process fee payments and scholarships</li>
                <li>Provide career services, internships, and placement support</li>
                <li>Respond to inquiries and support requests</li>
                <li>Maintain campus safety and security</li>
                <li>Comply with legal and regulatory obligations</li>
              </ul>

              <h2>Sharing of Personal Information</h2>
              <p>Ambition Guru College does not sell or rent personal information.</p>
              <p>We may share information only when necessary with:</p>
              <ul>
                <li>Affiliated universities and academic partners</li>
                <li>Government authorities and regulatory bodies</li>
                <li>Examination boards and Scholarship providers</li>
                <li>Internship and placement partners (with appropriate consent where applicable)</li>
                <li>Technology service providers supporting our academic and administrative systems</li>
                <li>Payment processing partners</li>
                <li>Law enforcement agencies when required by law</li>
              </ul>
              <p>All third parties receiving personal information are expected to maintain appropriate confidentiality and security standards.</p>

              <h2>Data Security</h2>
              <p>
                We implement reasonable administrative, technical, and physical safeguards to protect personal information against unauthorized access, alteration, disclosure, loss, or misuse.
              </p>
              <p>These measures include:</p>
              <ul>
                <li>Secure servers</li>
                <li>Access controls / Password protection</li>
                <li>Data backup procedures</li>
                <li>Staff confidentiality obligations</li>
                <li>Regular system monitoring</li>
              </ul>
              <p>While we strive to protect your information, no method of electronic storage or internet transmission can be guaranteed to be completely secure.</p>

              <h2>Data Security</h2>
              <p>
                We implement reasonable administrative, technical, and physical safeguards to protect personal information against unauthorized access, alteration, disclosure, loss, or misuse.
              </p>
              <p>These measures include:</p>
              <ul>
                <li>Secure servers</li>
                <li>Access controls / Password protection</li>
                <li>Data backup procedures</li>
                <li>Staff confidentiality obligations</li>
                <li>Regular system monitoring</li>
              </ul>
              <p>While we strive to protect your information, no method of electronic storage or internet transmission can be guaranteed to be completely secure.</p>

              <h2>Data Retention</h2>
              <p>We retain personal information only for as long as necessary to:</p>
              <ul>
                <li>Provide educational services</li>
                <li>Maintain academic records</li>
                <li>Meet legal and regulatory requirements</li>
                <li>Resolve disputes</li>
                <li>Enforce institutional policies</li>
              </ul>
              <p>Certain academic records may be retained permanently as part of official educational archives.</p>

              <h2>Student Rights</h2>
              <p>Subject to applicable laws and institutional policies, students may request to:</p>
              <ul>
                <li>Access their personal information</li>
                <li>Correct inaccurate information</li>
                <li>Update contact details</li>
                <li>Request correction of administrative records</li>
                <li>Withdraw consent for optional communications</li>
                <li>Ask questions regarding the handling of their personal information</li>
              </ul>
              <p>Certain requests may be limited where the College is legally required to retain records.</p>

              <h2>Communication</h2>
              <p>We may contact students and applicants through:</p>
              <ul>
                <li>Email</li>
                <li>Telephone</li>
                <li>SMS</li>
                <li>Official college website</li>
                <li>Student portal</li>
                <li>Mobile applications</li>
                <li>Official social media channels</li>
              </ul>
              <p>These communications may include admissions updates, academic notices, examination schedules, payment reminders, event announcements, and emergency notifications.</p>

              <h2>Third-Party Links</h2>
              <p>Our website may contain links to third-party websites. Ambition Guru College is not responsible for the privacy practices or content of external websites. Users should review the privacy policies of those websites before providing personal information.</p>

              <h2>Changes to this Privacy Policy</h2>
              <p>Ambition Guru College may update this Privacy Policy from time to time to reflect changes in legal requirements, technology, or institutional practices. The updated version will be published on the official website, and the revised effective date will be displayed accordingly.</p>
            </div>
          </div>

          <!-- Desktop TOC (RIGHT side now, sticky) -->
          <aside v-if="toc.length" class="hidden lg:block relative order-1 lg:order-2">
            <nav class="sticky top-28  p-6  max-h-[calc(100vh-140px)] overflow-y-auto toc-scrollbar">
              <h3 class="mb-5 text-[12px] font-bold uppercase tracking-widest text-gray-400">
                On this page
              </h3>
              <ul class="space-y-0.5 relative ml-1">
                <template v-for="item in toc" :key="item.id">
                  <li>
                    <button
                      class="group w-full text-left flex items-center gap-3 py-[6px] text-[13.5px] transition-all duration-300 relative -ml-[2px]"
                      :class="[
                        item.level === 'h3' ? 'pl-8' : 'pl-4',
                        activeId === item.id 
                          ? 'text-primary-600 font-semibold' 
                          : 'text-gray-500 font-medium hover:text-gray-900'
                      ]"
                      @click="scrollToSection(item.id)"
                    >
                      <span 
                        class="absolute left-0 top-0 bottom-0 w-[2px] rounded-r-full transition-all duration-300"
                        :class="activeId === item.id ? 'bg-primary-500 scale-y-100' : 'bg-transparent scale-y-0 group-hover:scale-y-100 group-hover:bg-gray-300'"
                      ></span>
                      <span class="truncate block w-full leading-snug text-[#646884] ">{{ item.text }}</span>
                    </button>
                  </li>
                </template>
              </ul>
            </nav>
          </aside>
        </div>
      </section>
    </div>

    <!-- Back to top -->
    <Transition name="fade">
      <button
        v-if="showBackToTop"
        class="fixed bottom-8 right-8 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-500/30 transition-all hover:bg-primary-700 hover:-translate-y-1 hover:shadow-xl"
        aria-label="Back to top"
        @click="scrollToTop"
      >
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </Transition>
  </div>
</template>

<script setup lang="ts">
const contentRef = ref<HTMLElement | null>(null);
const toc = ref<{ id: string; text: string; level: string }[]>([]);
const activeId = ref("");
const showBackToTop = ref(false);

let observer: IntersectionObserver | null = null;

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const buildToc = async () => {
  await nextTick();
  if (!contentRef.value) return;

  const headings = Array.from(contentRef.value.querySelectorAll("h2, h3"));
  toc.value = headings.map((heading, index) => {
    const id = heading.id || `section-${index}-${slugify(heading.textContent || "")}`;
    heading.id = id;
    return { 
      id, 
      text: heading.textContent || "",
      level: heading.tagName.toLowerCase()
    };
  });

  observer?.disconnect();
  if (!headings.length) return;

  // Track all visible headings and pick the topmost one
  const visibleIds = new Set<string>();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleIds.add(entry.target.id);
        } else {
          visibleIds.delete(entry.target.id);
        }
      });

      // Find the topmost visible heading based on TOC order
      if (visibleIds.size > 0) {
        const firstVisible = toc.value.find((item) => visibleIds.has(item.id));
        if (firstVisible) {
          activeId.value = firstVisible.id;
        }
      }
    },
    { rootMargin: "-100px 0px -65% 0px" }
  );
  headings.forEach((heading) => observer?.observe(heading));
};

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top, behavior: "smooth" });
  // Immediately set active for snappy feedback
  activeId.value = id;
};

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const handleScroll = () => {
  showBackToTop.value = window.scrollY > 480;
};

onMounted(() => {
  buildToc();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
  observer?.disconnect();
});

useHead({
  title: "Privacy Policy | Ambition Guru College",
  meta: [
    {
      name: "description",
      content:
        "Learn how Ambition Guru College collects, uses, and protects your personal information.",
    },
  ],
});
</script>

<style scoped>
.privacy-content {
  color: #454f5d; /* text-gray-700 */
}

.privacy-content :deep(h1),
.privacy-content :deep(h2) {
  margin-top: 3rem;
  margin-bottom: 1.25rem;
  font-size: 28px;
  font-weight: 800;
  color: #1d2127; /* text-gray-900 */
  letter-spacing: -0.02em;
  scroll-margin-top: 120px;
  line-height: 1.3;
}

.privacy-content :deep(h1:first-child),
.privacy-content :deep(h2:first-child) {
  margin-top: 0;
}

.privacy-content :deep(h3) {
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-size: 22px;
  font-weight: 700;
  color: #2e353e; /* text-gray-800 */
  scroll-margin-top: 120px;
  line-height: 1.4;
}

.privacy-content :deep(p) {
  margin-bottom: 1.5rem;
  line-height: 1.85;
  font-size: 17px;
}

.privacy-content :deep(ul),
.privacy-content :deep(ol) {
  margin: 0 0 1.5rem 1.5rem;
  padding-left: 1rem;
  font-size: 17px;
}

.privacy-content :deep(ul) {
  list-style-type: none;
}

.privacy-content :deep(ul li) {
  position: relative;
}

.privacy-content :deep(ul li::before) {
  content: "";
  position: absolute;
  left: -1.25rem;
  top: 0.65rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #646884; /* primary color */
}

.privacy-content :deep(ol) {
  list-style: decimal;
}

.privacy-content :deep(li) {
  margin-bottom: 0.75rem;
  line-height: 1.75;
}

.privacy-content :deep(a) {
  color: #2374e1;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-color: rgba(35, 116, 225, 0.3);
  transition: all 0.2s ease;
}

.privacy-content :deep(a:hover) {
  color: #1c5db4;
  text-decoration-color: #1c5db4;
}

.privacy-content :deep(strong) {
  font-weight: 700;
  color: #1d2127;
}

.privacy-content :deep(blockquote) {
  margin: 2rem 0;
  border-left: 4px solid #2374e1;
  background: #f8f9fa; /* gray-50 */
  padding: 1.25rem 1.5rem;
  border-radius: 0 12px 12px 0;
  color: #5c6a7c;
  font-style: italic;
  font-size: 18px;
  line-height: 1.75;
}

.privacy-content :deep(blockquote p:last-child) {
  margin-bottom: 0;
}

.privacy-content :deep(table) {
  width: 100%;
  margin: 2rem 0;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #eaedf0;
}

.privacy-content :deep(th),
.privacy-content :deep(td) {
  padding: 1rem 1.25rem;
  text-align: left;
  border-bottom: 1px solid #eaedf0;
}

.privacy-content :deep(th) {
  background: #f8f9fa;
  font-weight: 700;
  color: #2e353e;
  border-bottom: 2px solid #eaedf0;
}

.privacy-content :deep(tr:last-child td) {
  border-bottom: none;
}

.privacy-content :deep(tr:hover td) {
  background: #fbfcfe;
}

.privacy-content :deep(hr) {
  margin: 3rem 0;
  border: none;
  border-top: 1px solid #eaedf0;
}

/* TOC custom scrollbar */
.toc-scrollbar::-webkit-scrollbar {
  width: 3px;
}
.toc-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.toc-scrollbar::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 10px;
}
.toc-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}

/* Animations */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.95);
}
</style>
