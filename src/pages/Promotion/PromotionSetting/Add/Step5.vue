<template>
  <q-card class="no-shadow bg-transparent">
    <q-card-section align="center" class="q-pt-lg q-pb-lg">
      <img src="/src/assets/images/common/success.png" />
    </q-card-section>
    <q-card-section align="center">
      <q-btn class="q-px-xl" color="main-color" @click="onSubmit">{{ $t("step_label.finish") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { useRouter } from "vue-router"
  import { onMounted } from "vue"
  import { usePromotionStore } from "@/stores"

  const router = useRouter()
  const store = usePromotionStore()

  function onSubmit() {
    router.push({
      name: "PromotionSettingList"
    })
  }
  onMounted(() => {
    store.addPromotionList()
  })
</script>
