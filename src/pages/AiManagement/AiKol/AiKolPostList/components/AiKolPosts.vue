<template>
  <div class="posts-wrapper">
    <div class="flex-container">
      <div v-for="(post, index) in posts" :key="post.id" class="post-item">
        <q-img
          :src="getShowImg(post)"
          :ratio="1"
          fit="contain"
          class="rounded-borders cursor-pointer post-img"
          @click="emit('click-post', index)"
        >
          <div
            class="absolute-bottom text-white min-h-[2.3125rem] flex column justify-end custom-overlay leading-1 !p-2.5"
          >
            <div class="text-caption text-center">
              {{ t("ai_kol.generation_time") }} : {{ `${formatDuration(post.generated_at)} ${t("table_header.ago")}` }}
            </div>
          </div>

          <template v-slot:error>
            <div class="absolute-full flex flex-center bg-grey-3 text-grey-6 column">
              <q-icon name="broken_image" size="md" />
              <div class="text-caption q-mt-xs">圖片失效</div>
            </div>
          </template>
        </q-img>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import type * as Response from "src/api/response.type"
  import { useI18n } from "vue-i18n"
  import { useFormateTime } from "../composables/useFormateTime"
  import { useImage } from "@/hook/useImage"

  const { t } = useI18n()
  const { formatDuration } = useFormateTime()
  const { noDataImg } = useImage()

  defineProps<{
    posts: Response.AiKolPostItem[]
  }>()

  const emit = defineEmits(["click-post"])

  const getShowImg = (post: Response.AiKolPostItem) => {
    if (post.error_code === 9001 || post.error_message) {
      return noDataImg("/ai_kol_post_img_no_data.png")
    }
    return post.image_url
  }
</script>

<style scoped lang="scss">
  /* 外框樣式 */
  .posts-wrapper {
    width: 100%;
  }

  .dashed-border {
    border: 1px dashed #d1d5db; /* 淺灰色虛線 */
    border-radius: 8px;
  }

  .flex-container {
    @apply flex flex-wrap gap-3;
  }

  .post-item {
    /* 核心計算公式：
    寬度 = (100% - (間距 * 4)) / 5

    解釋：5 欄中間會有 4 個間距。
    12px * 4 = 48px
  */
    width: calc((100% - 48px) / 5);

    /* 確保圖片不變形 */
    box-sizing: border-box;
  }

  /* 樣式美化 */
  .post-img {
    transition: transform 0.2s;
    background-color: #f5f5f5; /* 圖片還沒載入前的底色 */

    &:hover {
      transform: scale(1.02);
      z-index: 1; /* hover 時浮起來 */
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
  }

  .custom-overlay {
    /* 從下到上的漸層：黑色 -> 透明 */
    background: linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.6) 50%, rgba(0, 0, 0, 0) 100%);
    backdrop-filter: blur(2px); /* 讓字更清楚一點 */
  }
</style>
