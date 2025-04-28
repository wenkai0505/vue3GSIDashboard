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
  import { getThirdGatewayList } from "@/api/paymentGateway"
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
    const params = { id: props.gateway }
    const { data } = await getThirdGatewayList(params)
    bankList.value = data.list
  }

  watch(optionDate, (newOptions) => {
    /*if (props.selectedOption === 0 && newOptions.length > 0) {
      emit("update:parentValue", newOptions[0].value)
    } else {
      emit("update:parentValue", 0)
    }*/
    /*if (newOptions.length > 0) {
      emit("update:parentValue", newOptions[0].value)
    } else {
      emit("update:parentValue", 0)
    }*/
  })
  watch(
    () => props.gateway,
    (newValue) => {
      updateGateway()
      emit("update:parentValue", 0)
    }
  )
  const emit = defineEmits(["update:parentValue"])

  onMounted(async () => {
    if (props.gateway !== 0) {
      console.log("bank" + props.gateway)
      updateGateway()
    }
  })
</script>

<style lang="scss" scoped></style>
