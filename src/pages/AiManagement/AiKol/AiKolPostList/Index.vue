<template>
  <div class="q-pa-md">
    <q-card class="p-5 pb-12 flex flex-col gap-5">
      <AiKolPostListSelect v-model="currentKol" :options="kols" :loading="isLoading" />

      <!-- 貼文內容 -->
      <div v-if="hasData" class="w-full h-auto">
        <AiKolPosts :posts="paginatedPosts" />

        <AiKolPostsPagination v-if="totalPages > 1" v-model="currentPage" :total-pages="totalPages" />
      </div>

      <!-- 沒資料的狀態 -->
      <div v-else class="w-full min-h-[47.5rem] flex flex-center column text-grey-6">
        <q-img :src="noDataImg('/ai_kol_post_no_data.png')" width="220px" class="q-mb-md" />

        <div class="font-bold text-sm">{{ $t("common.no_data") }}</div>
      </div>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import AiKolPostListSelect from "./components/AiKolPostListSelect.vue"
  import AiKolPosts from "./components/AiKolPosts.vue"
  import AiKolPostsPagination from "./components/AiKolPostsPagination.vue"

  import { useImage } from "@/hook/useImage"
  import { useAiKolPostListLogic } from "./composables/useAiKolPostListLogic"

  const { noDataImg } = useImage()

  // 一行代碼搞定所有邏輯
  const { isLoading, kols, currentKol, paginatedPosts, currentPage, totalPages, hasData } = useAiKolPostListLogic()
</script>

<style scoped lang="scss"></style>
