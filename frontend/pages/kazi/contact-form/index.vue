<template>
  <div class="p-6">
    <div class="text-blue-600 font-bold m-2 text-center">CONTACT FORM DETAILS</div>

    <div class="overflow-x-auto rounded-sm border border-gray-200 bg-white">
      <table class="min-w-full border-collapse">
        <thead class="bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-700">
          <tr>
            <th
              class="px-6 py-4 text-left text-sm font-semibold border-b border-gray-200 tracking-wide"
            >
              SN
            </th>
            <th
              class="px-6 py-4 text-left text-sm font-semibold border-b border-gray-200 tracking-wide"
            >
              Name
            </th>
            <th
              class="px-6 py-4 text-left text-sm font-semibold border-b border-gray-200 tracking-wide"
            >
              Mobile Number
            </th>
            <th
              class="px-6 py-4 text-left text-sm font-semibold border-b border-gray-200 tracking-wide"
            >
              Email
            </th>
            <th
              class="px-6 py-4 text-left text-sm font-semibold border-b border-gray-200 tracking-wide w-2xl"
            >
              Message
            </th>
          </tr>
        </thead>

        <tbody
          v-if="!loading && paginatedData.length > 0"
          class="bg-white text-gray-900 divide-y divide-gray-100"
        >
          <tr
            v-for="(item, index) in paginatedData"
            :key="item.id || index"
            class="transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50"
          >
            <td
              class="px-6 py-4 border-b border-gray-100 text-sm font-medium text-gray-600"
            >
              {{ index + 1 + (currentPage - 1) * perPage }}
            </td>
            <td class="px-6 py-4 border-b border-gray-100">
              <div class="flex items-center space-x-3">
                <span class="font-medium text-gray-900">{{ item.name }}</span>
              </div>
            </td>
            <td
              class="px-6 py-4 border-b border-gray-100 text-sm text-gray-700"
            >
              <div class="flex items-center space-x-2">
                <span>{{ item.phone }}</span>
              </div>
            </td>
            <td
              class="px-6 py-4 border-b border-gray-100 text-sm text-gray-700"
            >
              <div class="flex items-center space-x-2">
                <span>{{ item.email }}</span>
              </div>
            </td>
            <td
              class="px-6 py-4 border-b border-gray-100 text-sm text-gray-700 max-w-md"
            >
              <div class="space-y-1">
                <p
                  :class="[
                    'text-gray-800 leading-relaxed',
                    expandedMessages[item.id] ? '' : 'line-clamp-2',
                  ]"
                >
                  {{ item.message }}
                </p>
                <button
                  v-if="item.message && item.message.length > 150"
                  class="text-blue-600 hover:text-blue-800 text-xs font-medium underline transition-colors"
                  @click="toggleMessage(item.id)"
                >
                  {{ expandedMessages[item.id] ? "Show less" : "Show more" }}
                </button>
              </div>
            </td>
          </tr>
        </tbody>

        <tbody v-else-if="loading">
          <tr v-for="n in 8" :key="n" class="animate-pulse">
            <td
              v-for="col in 5"
              :key="col"
              class="px-6 py-4 border-b border-gray-100"
            >
              <div
                class="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full w-24"
              />
            </td>
          </tr>
        </tbody>

        <tbody v-else>
          <tr>
            <td colspan="5" class="px-6 py-12 text-center">
              <div class="flex flex-col items-center space-y-3">
                <div
                  class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center"
                />
                <div>
                  <p class="text-gray-500 font-medium">No Data Found</p>
                  <p class="text-gray-400 text-sm">
                    There are no demo requests to display
                  </p>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      class="flex items-center justify-between mt-6 bg-white rounded-lg border border-gray-200 px-6 py-4 shadow-sm"
    >
      <p class="text-sm text-gray-600 flex items-center space-x-2">
        <span>
          Showing {{ (currentPage - 1) * perPage + 1 }} -
          {{ Math.min(currentPage * perPage, data.length) }} of
          {{ data.length }}
        </span>
      </p>

      <div class="flex items-center gap-2">
        <button
          class="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:border-blue-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white shadow-sm"
          :disabled="currentPage === 1"
          @click="prevPage"
        >
          <div class="flex items-center space-x-1">
            <span>Previous</span>
          </div>
        </button>

        <div class="px-3 py-2 text-sm text-gray-600 rounded-md">
          Page {{ currentPage }} of {{ totalPages }}
        </div>

        <button
          class="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:border-blue-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white shadow-sm"
          :disabled="currentPage === totalPages"
          @click="nextPage"
        >
          <div class="flex items-center space-x-1">
            <span>Next</span>
          </div>
        </button>
      </div>
    </div>
    <div class="my-4">
      <NuxtLink
        to="/kazi/request-demo"
        class="text-blue-600 font-medium underline hover:text-blue-800 transition-colors"
      >
        View Demo Requests
      </NuxtLink>
    </div>

    <PasswordModal
      v-if="formStore.isPasswordModalVisible"
      @close="formStore.isPasswordModalVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from "vue";
  import PasswordModal from "~/components/PasswordModal.vue";

  const formStore = useFormStore();

  interface DemoData {
    id?: number | string;
    name: string;
    phone: string;
    email: string;
    message: string;
  }

  const data = ref<DemoData[]>([]);
  const loading = ref(false);
  const currentPage = ref(1);
  const perPage = 10;
  const expandedMessages = ref<Record<string | number, boolean>>({});
  const router = useRouter();
  const { Toast } = useToast();

  const totalPages = computed(() => Math.ceil(data.value.length / perPage));

  const paginatedData = computed(() => {
    const start = (currentPage.value - 1) * perPage;
    return data.value.slice(start, start + perPage);
  });

  const nextPage = () => {
    if (currentPage.value < totalPages.value) currentPage.value++;
  };

  const prevPage = () => {
    if (currentPage.value > 1) currentPage.value--;
  };

  const toggleMessage = (id: string | number) => {
    expandedMessages.value[id] = !expandedMessages.value[id];
  };

  const getContactForm = async () => {
    loading.value = true;
    try {
      const response = await formStore.getContactForm();
      data.value = response.data || [];
    } catch (err: any) {
      console.error("Get contact form error:", err);
      data.value = [];

      if (err.message === "Access denied") {
        Toast.error("Access denied. Redirecting to home page.");
        router.push("/");
      }
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    getContactForm();
  });
</script>

<style scoped>
  table {
    border-spacing: 0;
  }
  th,
  td {
    border-right: 1px solid #f3f4f6;
  }
  th:last-child,
  td:last-child {
    border-right: none;
  }

  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
