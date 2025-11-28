<script setup lang="ts">
  import { computed, ref, watch } from "vue"
  import { useI18n } from "vue-i18n"
  import { QSelectProps } from "quasar"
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
  import { useQSelectFilter } from "src/composables/useSelectFilter"
  import { useRule } from "src/hook/useRule"

  const emits = defineEmits(["prevStep", "nextStep"])
  const { createFilterFn } = useQSelectFilter()
  const { locale } = useI18n()
  const store = useKolStore()
  const Rules = useRule()

  const FASHION_OPTS = computed(() => getFashionOptions())
  const SCENE_OPTS = computed(() => getSceneOptions())
  const POSE_OPTS = computed(() => getPoseOptions())
  const CAPTION_TONE_OPTS = computed(() => getCaptionToneOptions())
  const LANGUAGE_STYLE_OPTS = computed(() => getLanguageStyleOptions())
  const PERSONALITY_OPTS = computed(() => getPersonalityOptions())
  const PHOTO_TOPIC_OPTS = computed(() => getPhotoTopicOptions())
  const scrollEl = ref<HTMLDivElement | null>(null)

  const fashionOptions = ref([...FASHION_OPTS.value])
  const sceneOptions = ref([...SCENE_OPTS.value])
  const poseOptions = ref([...POSE_OPTS.value])
  const personalityOptions = ref([...PERSONALITY_OPTS.value])
  const languageStyleOptions = ref([...LANGUAGE_STYLE_OPTS.value])
  const captionToneOptions = ref([...CAPTION_TONE_OPTS.value])
  const photoTopicOptions = ref([...PHOTO_TOPIC_OPTS.value])

  const onFilterFashion = createFilterFn(FASHION_OPTS, fashionOptions)
  const onFilterScene = createFilterFn(SCENE_OPTS, sceneOptions)
  const onFilterPose = createFilterFn(POSE_OPTS, poseOptions)
  const onFilterPersonality = createFilterFn(PERSONALITY_OPTS, personalityOptions)
  const onFilterLanguageStyle = createFilterFn(LANGUAGE_STYLE_OPTS, languageStyleOptions)
  const onFilterCaptionTone = createFilterFn(CAPTION_TONE_OPTS, captionToneOptions)
  const onFilterPhotoTopic = createFilterFn(PHOTO_TOPIC_OPTS, photoTopicOptions)

  const createValue: QSelectProps["onNewValue"] = (val, done) => {
    done(val, "add-unique")
  }
  watch(locale, () => {
    fashionOptions.value = [...FASHION_OPTS.value]
    sceneOptions.value = [...SCENE_OPTS.value]
    poseOptions.value = [...POSE_OPTS.value]
    personalityOptions.value = [...PERSONALITY_OPTS.value]
    languageStyleOptions.value = [...LANGUAGE_STYLE_OPTS.value]
    captionToneOptions.value = [...CAPTION_TONE_OPTS.value]
    photoTopicOptions.value = [...PHOTO_TOPIC_OPTS.value]
  })

  defineExpose({ scrollEl })
</script>

<template>
  <q-form ref="scrollEl" class="flex flex-col gap-[.625rem]" @submit="emits('nextStep')">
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
            :options="fashionOptions"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            :class="{ 'has-value': store.visual.clothing_styles.length }"
            multiple
            use-input
            input-debounce="0"
            @filter="onFilterFashion"
            :rules="[Rules.arrayLength]"
            lazy-rules
            no-error-icon
            hide-bottom-space
            :display-value="store.visual.clothing_styles.length ? undefined : $t('table_header.please_select')"
            :use-chips="!!store.visual.clothing_styles.length"
            @new-value="createValue"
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
            :options="sceneOptions"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            :class="{ 'has-value': store.visual.scenes_pref.length }"
            multiple
            use-input
            input-debounce="0"
            @filter="onFilterScene"
            :rules="[Rules.arrayLength]"
            lazy-rules
            no-error-icon
            hide-bottom-space
            :display-value="store.visual.scenes_pref.length ? undefined : $t('table_header.please_select')"
            :use-chips="!!store.visual.scenes_pref.length"
            @new-value="createValue"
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
            :options="poseOptions"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            :class="{ 'has-value': store.visual.poses_pref.length }"
            multiple
            use-input
            input-debounce="0"
            @filter="onFilterPose"
            :rules="[Rules.arrayLength]"
            lazy-rules
            no-error-icon
            hide-bottom-space
            :display-value="store.visual.poses_pref.length ? undefined : $t('table_header.please_select')"
            :use-chips="!!store.visual.poses_pref.length"
            @new-value="createValue"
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
            :options="personalityOptions"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            :class="{ 'has-value': store.life.traits.length }"
            multiple
            use-input
            input-debounce="0"
            @filter="onFilterPersonality"
            :rules="[Rules.arrayLength]"
            lazy-rules
            no-error-icon
            hide-bottom-space
            :display-value="store.life.traits.length ? undefined : $t('table_header.please_select')"
            :use-chips="!!store.life.traits.length"
            @new-value="createValue"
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
            :options="languageStyleOptions"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            :class="{ 'has-value': store.life.speech_style.length }"
            multiple
            use-input
            input-debounce="0"
            @filter="onFilterLanguageStyle"
            :rules="[Rules.arrayLength]"
            lazy-rules
            no-error-icon
            hide-bottom-space
            :display-value="store.life.speech_style.length ? undefined : $t('table_header.please_select')"
            :use-chips="!!store.life.speech_style.length"
            @new-value="createValue"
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
            :options="captionToneOptions"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            :class="{ 'has-value': store.content_style.caption_tones.length }"
            multiple
            use-input
            input-debounce="0"
            @filter="onFilterCaptionTone"
            :rules="[Rules.arrayLength]"
            lazy-rules
            no-error-icon
            hide-bottom-space
            :display-value="store.content_style.caption_tones.length ? undefined : $t('table_header.please_select')"
            :use-chips="!!store.content_style.caption_tones.length"
            @new-value="createValue"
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
            :options="photoTopicOptions"
            outlined
            map-options
            emit-value
            dense
            class="basic-select"
            :class="{ 'has-value': store.content_style.photo_topics.length }"
            multiple
            use-input
            input-debounce="0"
            @filter="onFilterPhotoTopic"
            :rules="[Rules.arrayLength]"
            lazy-rules
            no-error-icon
            hide-bottom-space
            :display-value="store.content_style.photo_topics.length ? undefined : $t('table_header.please_select')"
            :use-chips="!!store.content_style.photo_topics.length"
            @new-value="createValue"
          >
          </q-select>
        </div>
      </div>
    </q-card>

    <div class="flex w-full justify-center items-center gap-5 mt-[.625rem]">
      <q-btn class="btn-prev" @click="emits('prevStep')">
        {{ $t("services.virtualKOL.management_prev_step") }}
      </q-btn>
      <q-btn class="btn-next" type="submit">
        {{ $t("services.virtualKOL.management_next_step") }}
      </q-btn>
    </div>
  </q-form>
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
    @apply rounded py-[.3125rem] px-4 bg-[#EFF7FF] min-h-8  w-[18.75rem] border border-solid border-[#409EFF];

    &::before {
      @apply shadow-none;
    }
    :deep(.q-btn__content) {
      @apply font-[NotoSansTC] font-medium text-[.875rem] leading-[1.0625rem] text-[#409EFF] capitalize;
    }
  }

  .btn-next {
    @apply rounded py-[.3125rem] px-4 bg-[#409EFF] min-h-8  w-[18.75rem];

    :deep(.q-btn__content) {
      @apply font-[NotoSansTC] font-medium text-[.875rem] leading-[1.0625rem] text-white capitalize;
    }
  }

  .basic-select {
    :deep(.q-field__native) {
      span {
        color: #9e9e9e;
      }
    }

    &.has-value {
      :deep(.q-field__native) {
        span {
          color: rgba(0, 0, 0, 0.87);
        }
      }
    }
  }
</style>
