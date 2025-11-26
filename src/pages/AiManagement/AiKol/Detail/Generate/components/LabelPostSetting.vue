<script setup lang="ts">
  import { computed, ref, watch } from "vue"
  import { useRouter } from "vue-router"

  import { getTopicOptions } from "src/utils/constants/kolOptions"
  import { useKolStore } from "src/stores/kol"

  import KolDetailDialog from "./KolDetailDialog.vue"

  const emits = defineEmits(["prevStep", "toFirstStep"])

  const router = useRouter()
  const TOPIC_OPTS = computed(() => getTopicOptions())
  const kolInfo = {
    name: "Sarah Lee", // KOL 名稱
    locale: "en_MY", // 語言地區
    timezone: "Asia/Kuala_Lumpur", // 時區
    nationality: "Taiwan", // 國籍
    preview_image_url: "https://picsum.photos/200",
    // 姿勢偏好、服裝風格、場景偏好
    visual: {
      body_info: { height: 150, weight: 50, age: 20, gender: "female" },
      body_description: [],
      clothing_styles: ["casual", "street"],
      scenes_pref: ["cafe"],
      poses_pref: ["selfie", "finger-heart", "catwalk", "drinking-coffee", "jumping"]
    },
    life: {
      traits: ["extrovert", "optimistic", "creative"],
      speech_style: ["playful", "literary", "emoji"],
      catchphrases: ["123", "456"]
    },
    // 文案語調、照片主題
    content_style: {
      caption_tones: ["sweet", "sexy"],
      photo_topics: ["food", "pet", "cafe"]
    }
  }

  const store = useKolStore()

  // --- 禁止詞彙 ---
  const wordInputVisible = ref(false)
  const wordInput = ref("")
  const newQuietHour = ref<[number, number] | null>(null)
  const dialogVisible = ref(false)
  const generateKolInfo = ref<any>(kolInfo)

  const addWord = () => {
    if (wordInput.value.trim()) {
      store.hard_do_not.words.push(wordInput.value.trim())
    }
    wordInputVisible.value = false
    wordInput.value = ""
  }

  const removeWord = (idx: number) => {
    store.hard_do_not.words.splice(idx, 1)
  }

  const changeRoute = () => {
    router.push("/services/ai-kol/owner")
    dialogVisible.value = false
  }

  const formatHour = (h: number) => {
    const amPm = h < 12 ? "AM" : "PM"
    const hour12 = h % 12 === 0 ? 12 : h % 12
    return `${hour12}:00 ${amPm}`
  }

  const addQuietHour = () => {
    if (newQuietHour.value) {
      const [start, end] = newQuietHour.value
      store.cadence.quiet_hours.push([Number(start), Number(end)])
      newQuietHour.value = null
    }
  }

  const removeQuietHour = (idx: number) => {
    store.cadence.quiet_hours.splice(idx, 1)
  }

  const generateKol = async () => {
    // TODO: call api
    // if (!store.kolDataValidInfo.validate) {
    //   ElMessage.error(store.kolDataValidInfo.msg);
    //   return;
    // }
    // let loading: any;
    // try {
    //   loading = ElLoading.service({
    //     lock: true,
    //     text: $t('services.virtualKOL.labelPost_generating_kol'),
    //     background: 'rgba(0, 0, 0, 0.5)',
    //   });
    //   generateKolInfo.value = await postKolList(store.$state);
    //   dialogVisible.value = true;
    // } catch (error: unknown) {
    //   if (typeof error === 'object' && error && 'detail' in error) {
    //     ElMessage({
    //       showClose: true,
    //       message: (error as { detail: string }).detail,
    //       type: 'error',
    //     });
    //   } else {
    //     ElMessage({
    //       showClose: true,
    //       message: $t('services.virtualKOL.labelPost_generate_error'),
    //       type: 'error',
    //     });
    //   }
    // } finally {
    //   loading.close();
    // }
  }

  const scrollEl = ref<HTMLDivElement | null>(null)

  watch(
    () => dialogVisible.value,
    (newVal) => {
      if (!newVal) {
        store.resetKolState()
        emits("toFirstStep")
      }
    }
  )

  defineExpose({ scrollEl })
</script>

<template>
  <div ref="scrollEl" class="flex flex-col gap-[.625rem]">
    >
    <q-card shadow="never" class="life-style-section">
      <h3 class="mb-4 text-base font-semibold">
        {{ $t("services.virtualKOL.management_post_frequency_settings") }}
      </h3>
      <div class="flex flex-col gap-[.625rem]">
        <div class="flex items-center gap-[4px]">
          <span class="font-[NotoSansTC] font-normal text-[.875rem] leading-[1.0625rem] text-black">
            {{ $t("services.virtualKOL.management_daily_post_average") }}
          </span>
          <small class="font-[NotoSansTC] font-normal text-[.75rem] leading-[.875rem] text-[#6B6B6B]">
            {{ $t("services.virtualKOL.management_post_hint") }}
          </small>
        </div>
        <div class="flex flex-nowrap items-center gap-5">
          <q-slider
            v-model="store.cadence.lambda_per_day"
            :min="0.1"
            :max="5.0"
            :step="0.1"
            track-size="10px"
            thumb-size="14px"
            thumb-color="white"
            class="basic-slider"
          />
          <q-input v-model="store.cadence.lambda_per_day" borderless dense class="input-btn-minus-add">
            <template v-slot:prepend>
              <div class="input-btn-minus">-</div>
            </template>
            <template v-slot:append>
              <div class="input-btn-add">+</div>
            </template>
          </q-input>
        </div>
      </div>
      <div class="flex flex-col gap-[.625rem]">
        <div class="flex items-center gap-[.625rem]">
          <div>{{ $t("services.virtualKOL.management_post_forbidden_time") }}</div>
          <div
            v-for="(range, idx) in store.cadence.quiet_hours"
            :key="idx"
            class="py-[.3125rem] px-3 rounded-[6.25rem] bg-[#FFF9E8] flex items-center gap-2"
          >
            <span class="font-[NotoSansTC] font-normal text-[.875rem] leading-[1.0625rem] text-[#6B6B6B]">
              {{ formatHour(range[0]) }} - {{ formatHour(range[1]) }}</span
            >
            <q-icon name="close" size="1rem" @click="removeQuietHour(idx)" class="cursor-pointer"></q-icon>
          </div>
        </div>
        <div>slect time</div>
      </div>
    </q-card>
  </div>
</template>
<style scoped lang="scss">
  .life-style-section {
    @apply rounded-[.625rem] p-5 flex flex-col gap-5 bg-[#EFF7FF] shadow-none;
  }

  .life-style-section-title {
    @apply font-[NotoSansTC] font-bold text-[1.125rem] leading-[1.375rem] text-[#535252];
  }

  .basic-slider {
    :deep(.q-slider__thumb-shape) {
      stroke-width: 10px;
      border: 1px solid #409eff;
      border-radius: 50%;
    }
  }

  .input-btn-minus-add {
    :deep(.q-field__control) {
      @apply px-0;

      &::before {
        border: 1px solid #e5e5e5;
      }

      .input-btn-minus,
      .input-btn-add {
        @apply px-[.6875rem]  text-[#535252] cursor-pointer;
      }

      .input-btn-minus {
        border-right: 1px solid #e5e5e5;
      }
      .input-btn-add {
        border-left: 1px solid #e5e5e5;
      }

      .q-field__native {
        text-align: center;
      }
    }
  }

  .btn-prev {
    @apply rounded py-[.3125rem] px-4 bg-[#409EFF] min-h-8  w-[18.75rem];

    :deep(.q-btn__content) {
      @apply font-[NotoSansTC] font-medium text-[.875rem] leading-[1.0625rem] text-white capitalize;
    }
  }

  .btn-next {
    @apply rounded py-[.3125rem] px-4 bg-[#409EFF] min-h-8  w-[18.75rem];

    :deep(.q-btn__content) {
      @apply font-[NotoSansTC] font-medium text-[.875rem] leading-[1.0625rem] text-white capitalize;
    }
  }
</style>
