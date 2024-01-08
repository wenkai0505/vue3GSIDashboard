<template>
  <div>
    <q-input v-model="dateRangeLabel" dense outlined :label="$t(label)">
      <template #prepend>
        <q-icon name="event" class="cursor-pointer" />
        <q-popup-proxy ref="qPopupProxy" cover transition-show="scale" transition-hide="scale">
          <q-date v-model="dateRange" range mask="YYYY/MM/DD" minimal />
        </q-popup-proxy>
      </template>
    </q-input>
  </div>
</template>

<script lang="ts" setup>
  import { PropType, ref, computed, watchEffect } from "vue"
  import { useCommon } from "@/hook/useCommon"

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
</script>
