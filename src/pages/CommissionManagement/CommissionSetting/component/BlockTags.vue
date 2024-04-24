<template>
  <q-card-section class="q-pb-xs">
    <!-- 阻擋派發標籤 -->
    <SelectAllOptionGroup
      :parentValue="parentValue"
      :group-options="depositTags"
      @update:parentValue="handelBlockDepositTags"
      :selectAllLabel="$t('member_tag_type.deposit')"
      :title="$t('edit_form.block_dispatch_tag_title')"
    />
    <SelectAllOptionGroup
      :parentValue="parentValue"
      :group-options="withdrawalTags"
      @update:parentValue="handelBlockDepositTags"
      :selectAllLabel="$t('member_tag_type.withdraw')"
    />
    <SelectAllOptionGroup
      :parentValue="parentValue"
      :group-options="promotionTags"
      @update:parentValue="handelBlockDepositTags"
      :selectAllLabel="$t('member_tag_type.promotion')"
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
  const emit = defineEmits(["update:parentValue"])
  const handelBlockDepositTags = (value: number[]) => {
    emit("update:parentValue", value)
  }

  onMounted(async () => {
    const payload = {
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
    enableTags.forEach((tag) => {
      if (props.parentValue.includes(tag.id)) {
        if (tag.type === MEMBER_TAG_TYPE.Enums.Deposit) {
          props.parentValue.push(tag.id)
        }
        if (tag.type === MEMBER_TAG_TYPE.Enums.Withdraw) {
          props.parentValue.push(tag.id)
        }
        if (tag.type === MEMBER_TAG_TYPE.Enums.Promotion) {
          props.parentValue.push(tag.id)
        }
      }
    })
  })
</script>

<style lang="scss" scoped></style>
