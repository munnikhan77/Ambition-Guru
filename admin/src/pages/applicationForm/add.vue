<template>
  <div class="flex q-pa-md tw-gap-3 tw-items-center tw-justify-between">
    <div class="flex tw-gap-3 tw-items-center">
      <q-btn
        @click="goBack()"
        color="grey-3"
        unelevated
        class="text-black"
        round
        icon="mdi-arrow-left"
      ></q-btn>
      <h6 class="tw-text-2xl">Add {{ title }}</h6>
    </div>
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="add"
    :api-url="apiUrlPath"
  ></CreateForm>
</template>

<script setup>
import { useRoute, useRouter } from "vue-router";
import { useQuasar } from "quasar";
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue';
import { useApplicationFormStore } from 'stores/applicationFormStore';
import {createDynamicStore} from "src/stores/dynamicCrudStore";
import {onMounted} from "vue";

const route = useRoute();
const router = useRouter();
const $q = useQuasar();

const routePath = 'application-form';
const apiUrlPath = 'application-form';
const title = 'ApplicationForm';
const storeName = 'applicationForm';

const dynamicStore = createDynamicStore(storeName,apiUrlPath);
const dStore = dynamicStore()
const store = useApplicationFormStore();

onMounted(()=>{
  dStore.formData = {}
})

const goBack = () =>{
  router.back()
}
</script>
