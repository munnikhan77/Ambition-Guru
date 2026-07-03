<template>
<div>
  
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        back_button: true,
      }"
      :title="$t(`${title}`)"
    />
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="add"
    :api-url="apiUrlPath"
  >
  </CreateForm>
</div>


</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

import { createDynamicStore } from 'src/stores/dynamicCrudStore';

import UiImageEditor from 'src/components/common/UiImageEditor.vue';
import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue';
import UiChipInput from 'components/common/UiChipInput.vue';
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue';
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue';
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue';
import {
  ImageUploadIcon,
  ImageAdd01Icon,
  Edit01Icon,
  Delete02Icon,
} from '@hugeicons-pro/core-stroke-standard';

const router = useRouter();

const routePath = 'admin/testimonials';
const apiUrlPath = 'admin/testimonials';
const title = 'Testimonials';
const storeName = 'testimonial';

const dynamicStore = createDynamicStore(storeName, apiUrlPath);
const dStore = dynamicStore();

const goBack = () => {
  router.back();
};

onMounted(() => {
  dStore.formData = { status: 1 };
});

const imageToCrop = ref('');
const imageToCropIndex = ref(0);
const imageCropperDialog = ref(false);

const editImage = (image: any, ind: any) => {
  imageToCrop.value = image.path;
  imageToCropIndex.value = ind;
  imageCropperDialog.value = true;
};

const finishCropper = (croppedImage: any) => {
  console.log(croppedImage);
  // Make sure formData and imageToCropIndex are defined and accessible
  if (dStore.formData && dStore.formData.image && imageToCropIndex.value !== undefined) {
    dStore.formData.image[imageToCropIndex.value] = croppedImage;
  }

  imageCropperDialog.value = false;
};


// const handleFileDelete = (image: any) => {
//   publishStore.handleRemoveImage(image)
// }
</script>
