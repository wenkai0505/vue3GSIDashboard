<template>
  <!-- 語音助理 -->
  <querySelect
    class="required"
    v-if="store.voiceBotList.length"
    :hide-bottom-space="true"
    v-bind="attrs"
    v-model="model"
    :name="name"
    borderless
    dense
    outlined
    standout="bg-white"
    :label="$t('table_header.voice_bot_name')"
    :list="store.voiceBotList"
  />
  <!-- <querySelect
    v-if="voiceBotList.length"
    :hide-bottom-space="true"
    v-bind="attrs"
    v-model="model"
    :name="name"
    outlined
    standout="bg-white"
    :label="$t('table_header.voice_bot_name')"
    :list="voiceBotList"
  /> -->
</template>

<script lang="ts" setup>
  // test //
  // const voiceBotList = [
  //   {
  //     label: '123',
  //     value: '123'
  //   },
  //   {
  //     label: '456',
  //     value: '456'
  //   },
  // ]
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import querySelect from "@/components/query/selects/base.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useQueryStore } from "@/stores/queryStore"
  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    }
  })
  const store = useQueryStore()

  const attrs = useAttrs()

  const model = defineModel<string | number | undefined>()

  onMounted(async () => {
    await store.getVoiceBotList()
  })
</script>
