<template>
  <q-dialog v-model="dialogModel" transition-show="scale" transition-hide="scale">
    <q-card :class="`bg-white overflow-y-auto shadow-2xl rounded-borders w-[33.75rem] ${SCROLLBAR_HIDDEN}`">
      <div class="row items-center justify-between q-px-md q-py-sm border-b border-gray-100">
        <div class="text-subtitle1 text-weight-bold text-grey-9">
          {{ t("ai_kol.post_detail") || "貼文詳情" }}
        </div>
        <q-btn icon="close" flat round dense v-close-popup color="grey-7" />
      </div>

      <div class="relative-position bg-grey-1 flex flex-center py-2.5">
        <q-img :src="displayImg" fit="contain" class="w-[31.25rem] h-[31.25rem] rounded-xl">
          <template v-slot:error>
            <div class="absolute-full flex flex-center column text-grey-5 bg-grey-2">
              <q-icon name="broken_image" size="xl" />
              <div class="q-mt-sm">Image Load Failed</div>
            </div>
          </template>
        </q-img>

        <div class="absolute-left flex flex-center h-full" v-if="!isFirst">
          <q-btn
            round
            color="primary"
            text-color="white"
            icon="chevron_left"
            unelevated
            size="md"
            class="shadow-2 opacity-90 hover:opacity-100"
            @click.stop="emit('prev')"
          />
        </div>

        <div class="absolute-right flex flex-center q-pr-sm" style="height: 100%" v-if="!isLast">
          <q-btn
            round
            color="primary"
            text-color="white"
            icon="chevron_right"
            unelevated
            size="md"
            class="shadow-2 opacity-90 hover:opacity-100"
            @click.stop="emit('next')"
          />
        </div>
      </div>

      <div class="q-pa-md">
        <div class="row justify-between items-start no-wrap">
          <div class="col q-pr-md">
            <div class="text-subtitle1 text-weight-bold text-grey-9 q-mb-xs leading-tight">
              {{ post.kol_name || "Unknown KOL" }}
            </div>
            <div class="text-caption text-grey-7 whitespace-pre-wrap leading-normal" style="word-break: break-word">
              {{ post.caption || "No caption provided." }}
            </div>
          </div>

          <div class="col-auto text-caption text-grey-5 whitespace-nowrap q-pt-xs">
            {{ formatDuration(post.generated_at) }} {{ t("table_header.ago") }}
          </div>
        </div>
      </div>
    </q-card>
  </q-dialog>
</template>

<script lang="ts" setup>
  import { computed } from "vue"
  import { useI18n } from "vue-i18n"
  import type * as Response from "src/api/response.type"
  import { useFormateTime } from "../composables/useFormateTime"
  import { useImage } from "@/hook/useImage"

  const SCROLLBAR_HIDDEN = "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"

  const { t } = useI18n()
  const { formatDuration } = useFormateTime()
  const { noDataImg } = useImage()

  const props = defineProps<{
    modelValue: boolean
    post: Response.AiKolPostItem
    isFirst: boolean
    isLast: boolean
  }>()

  const emit = defineEmits(["update:modelValue", "prev", "next"])

  const dialogModel = computed({
    get: () => props.modelValue,
    set: (val) => emit("update:modelValue", val)
  })

  const displayImg = computed(() => {
    if (props.post.error_code === 9001 || props.post.error_message) {
      return noDataImg("/ai_kol_post_img_no_data.png")
    }
    return props.post.image_url
  })
</script>

<style scoped>
  /* 如果有 Tailwind 可以直接用，沒有的話這裡補強一些細節 */
  .leading-tight {
    line-height: 1.25;
  }
  .leading-normal {
    line-height: 1.5;
  }
</style>
