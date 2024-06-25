<template>
  <q-card-section class="q-pb-xs">
    <!-- 阻擋派發標籤 -->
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
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed, onMounted, reactive, watch, ref } from "vue"
  import { getMemberTags } from "@/api/member"
  import type * as Response from "@/api/response.type"
  import { MEMBER_TAG_TYPE } from "@/utils/constants"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const props = defineProps({
    parentValue: {
      type: Array<any>,
      required: true,
      default: () => ({})
    }
  })

  const memberTags = reactive<{
    list: Response.MemberTags[]
  }>({ list: [] })

  //記錄勾選的tag
  const blockDepositTags = ref<number[]>([])
  const blockWithdrawalTags = ref<number[]>([])
  const blockPromotionTags = ref<number[]>([])
  const blockBetTags = ref<number[]>([])
  const blockOtherTags = ref<number[]>([])

  const depositTags = computed(() => {
    const tags = memberTags.list.filter((e) => e.type === MEMBER_TAG_TYPE.Enums.Deposit)
    return tags.map((e) => {
      const label = e.name
      const value = e.id
      return {
        label,
        value
      }
    })
  })
  const withdrawalTags = computed(() => {
    const tags = memberTags.list.filter((e) => e.type === MEMBER_TAG_TYPE.Enums.Withdraw)
    return tags.map((e) => {
      const label = e.name
      const value = e.id
      return {
        label,
        value
      }
    })
  })
  const promotionTags = computed(() => {
    const tags = memberTags.list.filter((e) => e.type === MEMBER_TAG_TYPE.Enums.Promotion)
    return tags.map((e) => {
      const label = e.name
      const value = e.id
      return {
        label,
        value
      }
    })
  })
  const betTags = computed(() => {
    const tags = memberTags.list.filter((e) => e.type === MEMBER_TAG_TYPE.Enums.Betting)
    return tags.map((e) => {
      const label = e.name
      const value = e.id
      return {
        label,
        value
      }
    })
  })

  const otherTags = computed(() => {
    const tags = memberTags.list.filter((e) => e.type === MEMBER_TAG_TYPE.Enums.Other)
    return tags.map((e) => {
      const label = e.name
      const value = e.id
      return {
        label,
        value
      }
    })
  })

  const emit = defineEmits(["update:parentValue"])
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
  //把勾選的合併起來
  const handelMergeTags = () => {
    const mergedTags = [
      ...blockDepositTags.value,
      ...blockWithdrawalTags.value,
      ...blockPromotionTags.value,
      ...blockBetTags.value,
      ...blockOtherTags.value
    ]
    emit("update:parentValue", mergedTags)
  }

  const initializeTags = (enableTags) => {
    if (props.parentValue.length > 0) {
      enableTags.forEach((tag: Response.MemberTags) => {
        if (props.parentValue.includes(tag.id)) {
          switch (tag.type) {
            case MEMBER_TAG_TYPE.Enums.Deposit:
              blockDepositTags.value.push(tag.id)
              break
            case MEMBER_TAG_TYPE.Enums.Withdraw:
              blockWithdrawalTags.value.push(tag.id)
              break
            case MEMBER_TAG_TYPE.Enums.Promotion:
              blockPromotionTags.value.push(tag.id)
              break
            case MEMBER_TAG_TYPE.Enums.Betting:
              blockBetTags.value.push(tag.id)
              break
            case MEMBER_TAG_TYPE.Enums.Other:
              blockOtherTags.value.push(tag.id)
              break
            default:
              break
          }
        }
      })
    }
  }

  onMounted(async () => {
    const payload = {
      enableStatus: true,
      offset: 0,
      size: 10000
    }
    const { data } = await getMemberTags(payload)

    if (!data || !data.list.length) {
      memberTags.list.length = 0
      return
    }
    const enableTags = data.list.filter((e) => e.enabled === true)
    memberTags.list = enableTags
    initializeTags(enableTags)
  })
  watch(
    () => props.parentValue,
    (newValue) => {
      if (newValue.length > 0) {
        const enableTags = memberTags.list.filter((e) => e.enabled === true)
        initializeTags(enableTags)
      }
    },
    { immediate: true }
  )
</script>

<style lang="scss" scoped></style>
