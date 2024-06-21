<template>
  <div>
    <q-input
      ref="inputElement"
      v-model="dateRangeLabel"
      dense
      :outlined="withOutlined"
      :borderless="withBorderless"
      :label="label ? $t(label) : ''"
      @click="openDateTimePicker"
    >
      <template #prepend>
        <q-icon name="event" class="cursor-pointer" />
        <q-popup-proxy
          ref="proxyPopup"
          cover
          transition-show="scale"
          transition-hide="scale"
          @show="isProxyShow = true"
          @hide="isProxyShow = false"
        >
          <q-date v-model="bindDateRange" range mask="YYYY/MM/DD" minimal />
        </q-popup-proxy>
      </template>
    </q-input>
  </div>
</template>

<script lang="ts" setup>
  import { PropType, ref, computed, watchEffect, Ref } from "vue"
  import { useCommon } from "@/hook/useCommon"
  import { QPopupProxy, QInput } from "quasar"

  const { genTimeFormat } = useCommon()

  const props = defineProps({
    dateTimeModel: {
      type: Object as PropType<{ from?: string; to?: string }>,
      required: true,
      default: (value?: { from?: string; to?: string }) => {
        return {
          from: value?.from || "",
          to: value?.to || ""
        }
      }
    },
    label: {
      type: [String],
      required: false,
      default: "query_params.date_time_range"
    },
    onUpdateDateTime: {
      type: [Function],
      required: true,
      default: (value: { to: string; from: string }) => {
        console.log(`function onUpdateDateTime is not exists.`)
      }
    },
    withOutlined: {
      type: Boolean,
      required: false,
      default: true
    },
    withBorderless: {
      type: Boolean,
      required: false,
      default: false
    }
  })

  watchEffect(() => {})

  const dateRangeLabel = computed(() => {
    return dateRange.value.from && dateRange.value.to ? `${dateRange.value.from} ~ ${dateRange.value.to}` : ""
  })

  /**
   * 用於中介，接收與傳輸至外層的 model
   *
   * 型別固定為 { from: string, to: string }
   */
  const dateRange = computed({
    get() {
      return props.dateTimeModel
    },
    set(value: { from?: string; to?: string }) {
      props.onUpdateDateTime(value)
    }
  })

  /**
   * 因 q-date range 綁定的資料需要為 string 型別，才能顯示單一日期
   * 故使用 bindDateModel 作為 q-date 的 v-model
   *
   * 型別可能為 { from: string; to: string } 或 string
   */
  const bindDateRange = computed<any>({
    get() {
      if (dateRange.value.from === dateRange.value.to) {
        return dateRange.value.from
      }
      return {
        from: dateRange.value.from,
        to: dateRange.value.to
      }
    },
    set(value: { from?: string; to?: string } | string) {
      if (typeof value === "string") {
        dateRange.value.from = value
        dateRange.value.to = value
        return
      }

      dateRange.value = value
    }
  })

  const inputElement = ref() as Ref<QInput>
  const proxyPopup = ref() as Ref<QPopupProxy>
  const isProxyShow = ref(false)
  const openDateTimePicker = () => {
    if (!isProxyShow.value) {
      proxyPopup.value.show()
    } else {
      inputElement.value.blur()
    }
  }
</script>
