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
          <q-date v-model="dateRange" range mask="YYYY/MM/DD" minimal />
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

  const dateRange = computed({
    get() {
      return props.dateTimeModel
    },
    set(value: { from?: string; to?: string }) {
      props.onUpdateDateTime(value)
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
