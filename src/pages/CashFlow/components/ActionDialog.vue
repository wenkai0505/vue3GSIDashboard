<template>
  <q-dialog>
    <q-card style="max-width: 2000px;" class="no-shadow" bordered>
      <q-card-section class="flex justify-end">
        <q-btn icon="close" color="black" flat round v-close-popup />
      </q-card-section>
      <q-card-section class="flex flex-center">
        <q-tabs v-model="tab" narrow-indicator dense align="justify">
          <q-tab class="text-primary" name="mails" label="英" />
          <q-tab class="text-primary" name="alarms" label="泰" />
          <q-tab class="text-primary" name="movies" label="印" />
        </q-tabs>
        <span>套用到其他語系</span>
        <q-select class="q-mx-md" dense outlined style="min-width: 200px" v-model="form.type"
          :options="['All', 'Free', 'Paid']" label="英文" />
        <q-btn color="primary">套用</q-btn>
      </q-card-section>
      <q-form class="q-gutter-md">
        <div class="row">

        </div>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
const tab = ref('mails')
const form = ref({
  type: ''
})
export default defineComponent({
  name: 'action-dialog',
  setup() {
    return {
      tab,
      form
    }
  }
})
</script>