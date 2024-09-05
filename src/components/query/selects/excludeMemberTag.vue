<template>
  <!-- 會員標籤 -->
  <q-select
    v-if="dropdownData.list.length"
    v-model="model"
    borderless
    dense
    standout="bg-white text-black"
    rounded
    clearable
    emit-value
    :label="$t('query_params.exclude_member_tags')"
    :option-label="(item) => (item && item.label ? $t(item.label) : item.value)"
    :options="dropdownData.list"
    :option-disable="(item) => item.value === -1"
    map-options
    options-dense
    popup-content-class="membet-tag-select"
  >
  </q-select>
</template>

<script lang="ts" setup>
  import { defineProps, defineModel, useAttrs, reactive, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute } from "vue-router"
  import { useCommon } from "@/hook/useCommon"
  import { MEMBER_TAG_TYPE } from "@/utils/constants"
  import { useQueryStore } from "@/stores/queryStore"
  import type * as Response from "@/api/response.type"

  const { t } = useI18n()
  const queryStore = useQueryStore()
  const route = useRoute()
  const props = defineProps({
    /** 欄位名稱 (必須與 v-model 欄位名稱一致才能匹配上 route.query) */
    name: {
      type: [String],
      required: true,
      default: () => ""
    }
  })

  const attrs = useAttrs()

  const model = defineModel<string | number | undefined>()

  const dropdownData = reactive<{
    list: {
      label: string
      value: number
    }[]
  }>({
    list: []
  })

  const {} = useCommon()

  function generateDropdown(data: Response.MemberTags[]) {
    let currentType: MEMBER_TAG_TYPE.Enums | null = null
    const list = data.sort((a, b) => a.type - b.type)
    list.forEach((item) => {
      let label = item.name
      let value = item.id
      if (currentType === null) {
        dropdownData.list.push({
          label: MEMBER_TAG_TYPE.I18nKeys[MEMBER_TAG_TYPE.Enums.Deposit],
          value: -1
        })
        currentType = item.type
      }
      if (currentType !== item.type) {
        dropdownData.list.push({
          label: MEMBER_TAG_TYPE.I18nKeys[item.type],
          value: -1
        })
        currentType = item.type
      }
      dropdownData.list.push({ label, value })
    })
  }

  onMounted(async () => {
    await queryStore.getMemberTag()
    generateDropdown(queryStore.memberTags)

    // 從 route.query 賦值
    const columnName = props.name
    if (columnName && !!route.query[columnName]) {
      let selectValue: string | number | undefined = undefined
      selectValue = parseInt(route.query[columnName] as string)

      if (dropdownData.list && dropdownData.list.find((item) => item.value === selectValue)) {
        model.value = selectValue
      }
      return
    }
  })
</script>

<style lang="scss">
  .membet-tag-select {
    .q-virtual-scroll__content {
      .q-item:not(.disabled) {
        text-indent: 1.5rem;
      }
      .q-item.disabled {
        .q-item__label {
          font-size: 0.7rem;
        }
      }
    }
  }
</style>
