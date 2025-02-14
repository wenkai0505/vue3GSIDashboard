<template>
  <q-select
    v-model="selectedOptionComputed"
    :options="optionDate"
    outlined
    dense
    emit-value
    map-options
    color="primary"
    :display-value="displayLabel"
  />
</template>

<script lang="ts" setup>
  import { computed, watch, ref, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { EVENT_TYPE, FUND_METHOD_TYPE } from "@/utils/constants"
  import type * as Request from "@/api/request.type"
  import { getGatewayDetail } from "@/api/paymentGateway"
  const test = 0
  const props = defineProps({
    gateway: {
      type: Number,
      required: true,
      default: 0
    },
    selectedOption: {
      type: Number,
      required: true,
      default: 0
    }
  })
  const { t } = useI18n()

  const optionDate = computed(() => mapFilteredBankList())

  const selectedOptionComputed = computed({
    get: () => props.selectedOption,
    set: (value) => emit("update:parentValue", value)
  })

  const mapFilteredBankList = () => {
    return (bankList.value || []).map((item) => ({
      label: item.name,
      value: item.id
    }))
  }
  const displayLabel = computed(() => {
    if (selectedOptionComputed.value === 0) {
      return t("table_header.please_select")
    }
    const selected = optionDate.value.find((item) => item.value === selectedOptionComputed.value)
    return selected ? selected.label : selectedOptionComputed.value
  })
  const bankList = ref<Request.promotionGatewayItem[]>([])

  const updateGateway = async () => {
    console.log("props.gateway " + props.gateway)
    const params = { id: props.gateway }
    const { data } = await getGatewayDetail(params)
    bankList.value = data.support_bank
  }

  watch(optionDate, (newOptions) => {
    if (props.selectedOption === 0 && newOptions.length > 0) {
      emit("update:parentValue", newOptions[0].value)
    } else {
      emit("update:parentValue", 0)
    }
  })
  watch(
    () => props.gateway,
    (newValue) => {
      updateGateway()
    }
  )
  const emit = defineEmits(["update:parentValue"])

  onMounted(async () => {
    if (props.gateway !== 0) {
      updateGateway()
    }
    /*if (data.support_bank.length) {
      gatewayList.value = data.list
      updateFilteredGatewayList()
    }*/

    /*if (Array.isArray(form.value.filteredGatewayList) && form.value.filteredGatewayList.length) {
      initializeTags()
    }*/
  })
</script>

<style lang="scss" scoped></style>
