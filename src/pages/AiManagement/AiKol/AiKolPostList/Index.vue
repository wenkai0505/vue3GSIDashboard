<template>
  <div class="q-pa-md">
    <q-card class="p-5 pb-12">
      <AiKolPostListSelect v-model="currentKol" :options="kols" :loading="isLoading" />
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, onMounted } from "vue"
  import { useAIKol } from "@/composables/useAIKol"
  import AiKolPostListSelect from "./components/AiKolPostListSelect.vue"
  import type * as Response from "src/api/response.type"

  const { isLoading, kols, getKolsList } = useAIKol()

  // 定義選中的 KOL 變數
  const currentKol = ref<Response.Kol | null>(null)

  onMounted(() => {
    getKolsList()
  })
</script>

<style scoped lang="scss"></style>
