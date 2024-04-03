<template>
  <!-- 統計板 -->
  <div class="statisticsWrapper">
    <q-card round class="no-shadow main-radius" :class="`bg-${datas.bgColor}`">
      <q-card-section>
        <q-img class="q-mb-sm" :src="statisticsImg(datas.icon)" width="1.875rem" ratio="1" />
        <div class="text-subtitle2 text-bold">{{ $t(datas.label || "common.unknow") }}</div>
        <div class="text-h6 row" :class="`text-${datas.color}`">
          {{ parseInt(datas.quota) >= 0 ? "+" : "-" }}$
          <span>
            {{ moneyFormat(Math.abs(parseInt(datas.quota))) }}
          </span>
          <q-space style="min-width: 1.25rem" />
          <div v-if="false" class="q-px-xs percentageWrapper">
            {{ parseInt(datas.percentage) >= 0 ? "+" : "" }}
            <span v-number-animation>{{ moneyFormat(datas.percentage) }}</span>
            %
          </div>
        </div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { PropType, defineProps, reactive, computed, onMounted } from "vue"
  import { CustomQTableProps, CustomColumn } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useCommon } from "@/hook/useCommon"
  import { useImage } from "@/hook/useImage"
  import { STATISTICS } from "@/utils/constants"

  interface IDatas {
    label: string
    icon: STATISTICS.Enums
    color: string
    bgColor: string
    quota: string
    percentage: string
  }

  const { statisticsImg } = useImage()
  const { moneyFormat } = useCommon()
  const { t } = useI18n()

  const props = defineProps({
    datas: {
      type: Object as PropType<IDatas>,
      required: false,
      default: () => {
        return {
          label: "common.unknow",
          icon: STATISTICS.Enums.TodayBetting,
          bgColor: "grey",
          color: "grey",
          quota: "0",
          percentage: "0"
        }
      }
    }
  })

  onMounted(() => {})

  function onDetails() {
    console.log("on details")
  }
</script>

<style lang="scss" scoped>
  .statisticsWrapper {
    min-width: auto;
    width: 100%;

    .percentageWrapper {
      background: rgba(255, 255, 255, 0.6);
      border-radius: 50em;
    }
  }

  @media screen and (min-width: 1024px) {
    .statisticsWrapper {
      min-width: 12.5rem;
    }
  }
</style>
