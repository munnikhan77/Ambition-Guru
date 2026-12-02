import { defineAsyncComponent } from 'vue';

export const componentMap: Record<string, () => Promise<any>> = {
  // Add your custom component mappings here
  // Example format:
  // 'products-add': () => import('../components/products/add.vue'),
  // 'products-edit': () => import('../components/products/edit.vue'),
};
