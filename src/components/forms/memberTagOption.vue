<template>
  <div>
    <SelectAllOptionGroup
      v-if="depositTags.length > 0"
      :parent-value="blockDepositTags"
      :group-options="depositTags"
      :select-all-label="$t('member_tag_type.deposit')"
      @update:parentValue="handelBlockDepositTags"
    />
    <SelectAllOptionGroup
      v-if="withdrawalTags.length > 0"
      :parent-value="blockWithdrawalTags"
      :group-options="withdrawalTags"
      :select-all-label="$t('member_tag_type.withdraw')"
      @update:parentValue="handelBlockWithDrawalTags"
    />
    <SelectAllOptionGroup
      v-if="promotionTags.length > 0"
      :parent-value="blockPromotionTags"
      :group-options="promotionTags"
      :select-all-label="$t('member_tag_type.promotion')"
      @update:parentValue="handelBlockPromotionTags"
    />
    <SelectAllOptionGroup
      v-if="betTags.length > 0"
      :parent-value="blockBetTags"
      :group-options="betTags"
      :select-all-label="$t('member_tag_type.betting')"
      @update:parentValue="handelBlockBetTags"
    />
    <SelectAllOptionGroup
      v-if="otherTags.length > 0"
      :parent-value="blockOtherTags"
      :group-options="otherTags"
      :select-all-label="$t('member_tag_type.other')"
      @update:parentValue="handelBlockOtherTags"
    />
    <SelectAllOptionGroup
      v-if="aiTags.length > 0"
      :parent-value="blockAiTags"
      :group-options="aiTags"
      :select-all-label="$t('member_tag_type.ai')"
      @update:parentValue="handelBlockAiTags"
    />
  </div>
</template>

<script lang="ts" setup>
  import { watch, ref, toRefs, defineEmits, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { getMemberTagOptionList } from "@/api/member"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const props = defineProps({
    parentValue: {
      type: Array as () => number[],
      required: true,
      default: () => []
    }
  })
  interface TagItem {
    type: number
    name: string
    id: number
  }
  const { parentValue } = toRefs(props)
  //const groupValue = ref(parentValue.value)

  interface Tag {
    label: string
    value: number
  }
  const { t } = useI18n()
  const depositTags = ref<Tag[]>([])
  const withdrawalTags = ref<Tag[]>([])
  const promotionTags = ref<Tag[]>([])
  const betTags = ref<Tag[]>([])
  const otherTags = ref<Tag[]>([])
  const aiTags = ref<Tag[]>([])

  //記錄勾選的tag
  const blockDepositTags = ref<number[]>([])
  const blockWithdrawalTags = ref<number[]>([])
  const blockPromotionTags = ref<number[]>([])
  const blockBetTags = ref<number[]>([])
  const blockOtherTags = ref<number[]>([])
  const blockAiTags = ref<number[]>([])

  onMounted(() => {
    //取得會員標籤
    getTagList()
  })
  /*watch(parentValue, (newValue) => {
    groupValue.value = newValue
  })*/

  //會員標籤
  const getTagList = async () => {
    const { data } = await getMemberTagOptionList()
    if (!data || !Object.keys(data).length) {
      return
    }
    data.forEach((tagItem: { type: number; name: string; id: number }) => {
      switch (tagItem.type) {
        case 1:
          depositTags.value.push({ label: tagItem.name, value: tagItem.id })
          break
        case 2:
          withdrawalTags.value.push({ label: tagItem.name, value: tagItem.id })
          break
        case 3:
          promotionTags.value.push({ label: tagItem.name, value: tagItem.id })
          break
        case 4:
          betTags.value.push({ label: tagItem.name, value: tagItem.id })
          break
        case 5:
          otherTags.value.push({ label: tagItem.name, value: tagItem.id })
          break
        case 6:
          aiTags.value.push({ label: tagItem.name, value: tagItem.id })
          break
        default:
          break
      }
    })

    parentValue.value.forEach((labelValue: any) => {
      const matchedTag = data.find(
        (tagItem: { type: number; name: string; id: number }) => tagItem.id === (labelValue as number)
      )
      if (matchedTag) {
        switch (matchedTag.type) {
          case 1:
            blockDepositTags.value.push(labelValue)
            break
          case 2:
            blockWithdrawalTags.value.push(labelValue)
            break
          case 3:
            blockPromotionTags.value.push(labelValue)
            break
          case 4:
            blockBetTags.value.push(labelValue)
            break
          case 5:
            blockOtherTags.value.push(labelValue)
            break
          case 6:
            blockAiTags.value.push(labelValue)
            break
          default:
            break
        }
      }
    })
  }
  const emit = defineEmits(["update:labelValue"])

  const handelBlockDepositTags = (value: []) => {
    blockDepositTags.value = value
    handelMergeTags()
  }
  const handelBlockWithDrawalTags = (value: []) => {
    blockWithdrawalTags.value = value
    handelMergeTags()
  }
  const handelBlockPromotionTags = (value: []) => {
    blockPromotionTags.value = value
    handelMergeTags()
  }
  const handelBlockBetTags = (value: []) => {
    blockBetTags.value = value
    handelMergeTags()
  }
  const handelBlockOtherTags = (value: []) => {
    blockOtherTags.value = value
    handelMergeTags()
  }
  const handelBlockAiTags = (value: []) => {
    blockAiTags.value = value
    handelMergeTags()
  }
  //把勾選的合併起來
  const handelMergeTags = () => {
    const mergedTags = [
      ...blockDepositTags.value,
      ...blockWithdrawalTags.value,
      ...blockPromotionTags.value,
      ...blockBetTags.value,
      ...blockOtherTags.value,
      ...blockAiTags.value
    ]
    emit("update:labelValue", mergedTags)
  }
</script>

<style lang="scss" scoped>
  @import "../../css/_variable.sass";
  ::v-deep(.button-style) {
    margin-top: 1.25rem;
    .q-checkbox__inner {
      display: none;
    }
    .q-checkbox__label {
      display: flex;
      flex-direction: row-reverse;
      align-items: center;
      justify-content: center;
      border: 0.0625rem solid #3f3c4433;
      padding: 0.5rem 32px;
      border-radius: 62.4375rem;
      img {
        margin-right: 0.5rem;
      }
    }
    &[aria-checked="true"] {
      .q-checkbox__label {
        border-color: $mainColor;
        border-width: 0.125rem;
      }
    }
  }
</style>
