<script setup lang="ts">
  import { computed, ref } from "vue"

  import {
    getCaptionToneOptions,
    getFashionOptions,
    getLanguageStyleOptions,
    getPersonalityOptions,
    getPhotoTopicOptions,
    getPoseOptions,
    getSceneOptions
  } from "src/utils/constants/kolOptions"
  import { useKolStore } from "src/stores/kol"

  const emits = defineEmits(["prevStep", "nextStep"])

  const store = useKolStore()

  const FASHION_OPTS = computed(() => getFashionOptions())
  const SCENE_OPTS = computed(() => getSceneOptions())
  const POSE_OPTS = computed(() => getPoseOptions())
  const CAPTION_TONE_OPTS = computed(() => getCaptionToneOptions())
  const LANGUAGE_STYLE_OPTS = computed(() => getLanguageStyleOptions())
  const PERSONALITY_OPTS = computed(() => getPersonalityOptions())
  const PHOTO_TOPIC_OPTS = computed(() => getPhotoTopicOptions())
  const inputVisible = ref(false)
  const scrollEl = ref<HTMLDivElement | null>(null)
  const inputValue = ref("")

  const showInput = () => {
    inputVisible.value = true
    inputValue.value = ""
  }

  const handleInputConfirm = () => {
    if (inputValue.value.trim()) {
      store.life.catchphrases.push(inputValue.value.trim())
    }
    inputVisible.value = false
    inputValue.value = ""
  }

  const removeTag = (index: number) => {
    store.life.catchphrases.splice(index, 1)
  }

  defineExpose({ scrollEl })
</script>

<template>
  <div ref="scrollEl" class="flex flex-col gap-[.625rem]">
    <!-- Visual 區塊 -->
    <q-card shadow="never" class="life-style-section">
      <h3 class="life-style-section-title">
        {{ $t("services.virtualKOL.management_scene_preference") }}
      </h3>
      <div class="grid grid-cols-2 gap-5">
        <!-- 服裝風格 -->
        <div class="flex flex-col gap-[.375rem] w-full">
          <div class="basic-label required-label">
            {{ $t("services.virtualKOL.management_clothing_style") }}
          </div>
          <q-select
            v-model="store.visual.clothing_styles"
            :options="FASHION_OPTS"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            multiple
          >
          </q-select>
        </div>
        <!-- 場景偏好 -->
        <div class="flex flex-col gap-[.375rem] w-full">
          <div class="basic-label required-label">
            {{ $t("services.virtualKOL.management_scene_preference") }}
          </div>
          <q-select
            v-model="store.visual.scenes_pref"
            :options="SCENE_OPTS"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            multiple
          >
          </q-select>
        </div>
        <!-- 姿勢偏好 -->
        <div class="flex flex-col gap-[.375rem] w-full">
          <div class="basic-label required-label">
            {{ $t("services.virtualKOL.management_pose_preference") }}
          </div>
          <q-select
            v-model="store.visual.poses_pref"
            :options="POSE_OPTS"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            multiple
          >
          </q-select>
        </div>
      </div>
    </q-card>

    <!-- Life 區塊 -->
    <q-card shadow="never" class="life-style-section">
      <h3 class="life-style-section-title">
        {{ $t("services.virtualKOL.management_lifestyle_traits") }}
      </h3>
      <div class="grid grid-cols-2 gap-5">
        <!-- 人格特質 -->
        <div class="flex flex-col gap-[.375rem] w-full">
          <div class="basic-label required-label">
            {{ $t("services.virtualKOL.management_personality_traits") }}
          </div>
          <q-select
            v-model="store.life.traits"
            :options="PERSONALITY_OPTS"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            multiple
          >
          </q-select>
        </div>
        <!-- 說話風格 -->
        <div class="flex flex-col gap-[.375rem] w-full">
          <div class="basic-label required-label">
            {{ $t("services.virtualKOL.management_speaking_style") }}
          </div>
          <q-select
            v-model="store.life.speech_style"
            :options="LANGUAGE_STYLE_OPTS"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            multiple
          >
          </q-select>
        </div>
      </div>
    </q-card>

    <!-- Content Style 區塊 -->
    <q-card shadow="never" class="life-style-section">
      <h3 class="life-style-section-title">
        {{ $t("services.virtualKOL.management_content_style") }}
      </h3>
      <div class="grid grid-cols-2 gap-5">
        <!-- 文案語調 -->
        <div class="flex flex-col gap-[.375rem] w-full">
          <div class="basic-label required-label">
            {{ $t("services.virtualKOL.management_tone") }}
          </div>
          <q-select
            v-model="store.content_style.caption_tones"
            :options="CAPTION_TONE_OPTS"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            multiple
          >
          </q-select>
        </div>
        <!-- 照片主題 -->
        <div class="flex flex-col gap-[.375rem] w-full">
          <div class="basic-label required-label">
            {{ $t("services.virtualKOL.management_photo_theme") }}
          </div>
          <q-select
            v-model="store.content_style.photo_topics"
            :options="PHOTO_TOPIC_OPTS"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            multiple
          >
          </q-select>
        </div>
      </div>
    </q-card>

    <div class="flex w-full justify-center items-center gap-5 mt-[.625rem]">
      <q-btn class="btn-prev" @click="emits('prevStep')">
        {{ $t("services.virtualKOL.management_prev_step") }}
      </q-btn>
      <q-btn class="btn-next" @click="emits('nextStep')">
        {{ $t("services.virtualKOL.management_next_step") }}
      </q-btn>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .life-style-section {
    @apply rounded-[.625rem] p-5 flex flex-col gap-5 bg-[#EFF7FF] shadow-none;
  }

  .life-style-section-title {
    @apply font-[NotoSansTC] font-bold text-[1.125rem] leading-[1.375rem] text-[#535252];
  }

  .basic-label {
    @apply font-[NotoSansTC] font-normal text-[.875rem] leading-[1.0625rem] text-black flex items-center gap-[.375rem];
  }

  .required-label::after {
    content: "";
    display: block;
    width: 0.375rem;
    height: 0.375rem;
    border-radius: 50%;
    background-color: #f56c6c;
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
