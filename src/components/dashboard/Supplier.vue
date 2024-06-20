<template>
  <!-- 今日熱門供應商 -->
  <q-card>
    <q-card-section class="q-pb-none">
      <div class="text-h5 text-grey-8 text-bold row">
        {{ datas && datas.label ? $t(datas.label) : $t("common.unknow") }}
        <q-space />
        <q-btn outline color="success" @click="onDetails()">
          {{ $t("btn.view_details") }}
          <q-icon class="q-ml-sm" size="xs" name="add" />
        </q-btn>
      </div>
    </q-card-section>

    <q-card-section class="q-pa-md">
      <q-table
        flat
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="datas.list"
        :columns="tableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr>
            <!-- 供應商 -->
            <q-td key="product_title" :props="props">
              {{ props.row.product_title || props.row.product_code }}
            </q-td>

            <!-- 投注人數 -->
            <q-td key="player_count" :props="props">
              {{ moneyFormat(props.row.player_count) }}
            </q-td>

            <!-- 有效投注 -->
            <q-td key="valid_bet_amount" :props="props">
              {{ moneyFormat(props.row.valid_bet_amount) }}
            </q-td>

            <!-- 盈虧 -->
            <q-td key="profit" :props="props">
              {{ moneyFormat(props.row.profit) }}
            </q-td>
          </q-tr>
        </template>

        <!-- 查無資料 -->
        <template #no-data>
          <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
        </template>
      </q-table>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { PropType, defineProps, reactive, computed, onMounted } from "vue"
  import { CustomQTableProps, CustomColumn } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  import { useCommon } from "@/hook/useCommon"
  import { CURRENCY_TYPE } from "@/utils/constants"
  import { addDays } from "date-fns"

  import * as Response from "@/api/response.type"

  interface IDatas {
    label: string
    list: Response.ProductDataItem[]
  }

  const { moneyFormat } = useCommon()
  const { t } = useI18n()

  const props = defineProps({
    datas: {
      type: Object as PropType<IDatas>,
      required: false,
      default: () => {
        return {
          label: "",
          list: []
        }
      }
    }
  })

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "product_title",
      label: t("table_header.supplier"),
      field: "product_title",
      sortable: false,
      align: "center"
    },
    {
      name: "player_count",
      label: t("table_header.betting_count"),
      field: "player_count",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bet_amount",
      label: t("table_header.validate_bet"),
      field: "valid_bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "profit",
      label: t("table_header.winlose"),
      field: "profit",
      sortable: false,
      align: "center"
    }
  ])

  onMounted(() => {})

  const route = useRoute()
  const router = useRouter()
  function onDetails() {
    const { currency = CURRENCY_TYPE.Enums.IDR, range = 1 } = {
      currency: Number(route.query.currency_id),
      range: Number(route.query.range)
    }

    const nowTime = new Date()
    const start = addDays(nowTime, -range).getTime()
    const end = nowTime.getTime()

    router.push({
      name: "ProductBetReportList",
      query: {
        currency,
        start,
        end
      }
    })
  }
</script>
