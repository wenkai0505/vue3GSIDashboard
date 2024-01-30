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
  import { useLanguageStore } from "src/stores/languageStore"
  import type { I18nTab } from "@/api/response.type"

  const router = useRouter()
  const store = usePromotionStore()
  type i18nKeys = keyof I18nTab<undefined>
  const languageStore = useLanguageStore()
  const currentLanguageKey = languageStore.currentLanguageOption.i18nKey as i18nKeys

  function onSubmit() {
    router.push({
      name: "AgencyOperationManagementList"
    })
  }
  onMounted(() => {
    store.addPromotionList(currentLanguageKey)
  })
</script>
