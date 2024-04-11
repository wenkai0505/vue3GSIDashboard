<template>
  <q-card-section class="q-pb-xs">
    <!-- 可開幣別 -->
    <SelectAllOptionGroup
      :parent-value="form.currency"
      :group-options="currencyTags"
      @update:parentValue="handelCurrencyTags"
      :selectAllLabel="'All'"
      :title="$t('common.available_currencies')"
      :itemButtonStyle="itemButtonStyle"
      :hideSelectAll="hideSelectAll"
      :showSelecAllNextToTitle="showSelecAllNextToTitle"
    />
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed, onMounted, reactive, ref } from "vue"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import { getCurrencyList } from "@/api/common"

  interface newItemType {
    label?: string
    value?: number
  }

  const props = defineProps({
    itemButtonStyle: {
      type: Boolean,
      required: false,
      default: false
    },
    hideSelectAll: {
      type: Boolean,
      required: false,
      default: false
    },
    showSelecAllNextToTitle: {
      type: Boolean,
      required: false,
      default: false
    }
  })

  const form = ref({
    currency: [] as number[]
  })

  onMounted(() => {
    getCurrency()
  })
  const currencyList = reactive<newItemType[]>([])
  const getCurrency = async () => {
    const { data } = await getCurrencyList()

    if (!data || !Object.keys(data).length) {
      currencyList.length = 0
      return
    }
    for (const [currency, value] of Object.entries(data)) {
      const newItem = {
        label: currency,
        value: value
      } as newItemType
      currencyList.push(newItem)
    }
  }
  const currencyTags = computed(() =>
    currencyList.map((e) => {
      const label = e.label
      const value = e.value
      return { label, value }
    })
  )

  const handelCurrencyTags = (value: number[]) => {
    form.value.currency = value
  }
</script>

<style lang="scss" scoped></style>
