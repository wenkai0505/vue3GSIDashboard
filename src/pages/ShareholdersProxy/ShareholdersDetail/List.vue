<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          table-header-class="bg-success"
          row-key="id"
        >
          <template #body="props">
            <q-tr>
              <q-td key="period" :props="props">
                {{ props.row.period }}
              </q-td>
              <q-td key="settlement_time" :props="props">
                {{ parseDate(props.row.settlement_time) }}
              </q-td>
              <q-td key="currency_id" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency_id as CURRENCY_TYPE.Enums]) || "" }}
              </q-td>
              <!-- 派發人數 -->
              <q-td key="payout_count" :props="props">
                {{ moneyFormat(props.row.payout_count) }}
              </q-td>

              <!-- 阻擋派發人數 -->
              <q-td key="blocked_count" :props="props">
                {{ moneyFormat(props.row.blocked_count) }}
              </q-td>

              <!-- 派發方式 -->
              <q-td key="payout_method" :props="props">
                {{ $t(SEND_TYPE.I18nKeys[props.row.payout_method as SEND_TYPE.Enums] || "common.unknow") }}
              </q-td>

              <!-- 明細 -->
              <q-td key="actions" :props="props">
                <q-btn color="primary" class="q-mr-xs" @click="onAction(props.row)">{{ $t("common.detail") }}</q-btn>
              </q-td>
            </q-tr>
          </template>

          <!-- 查無資料 -->
          <template #no-data>
            <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { CustomQTableProps } from "quasar"
  import { useRoute, useRouter } from "vue-router"
  import { SEND_TYPE, CURRENCY_TYPE, REFERRAL_COMMISSION_STATUS, LANGUAGE_TYPE } from "@/utils/constants"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getShareholdersDetailList } from "@/api/shareholdersSetting"

  const { t, locale } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useCurrency: true,
    /*useRewardType: true,*/
    useDatePicker: true
  })
  let { search, tableData, totalSize } = useSearch(getShareholdersDetailList)
  const { parseDate, moneyFormat } = useCommon()
  const status = ref({
    currency: "",
    rewardType: 0
  })

  async function onSubmit(queryForm: any) {
    status.value = queryForm
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "period",
      label: t("table_header.settle_cycle"),
      field: "period",
      sortable: false,
      align: "center"
    },
    {
      name: "settlement_time",
      label: t("table_header.settlement_date"),
      field: "settlement_time",
      sortable: false,
      align: "center"
    },
    {
      name: "currency_id",
      label: t("table_header.currency"),
      field: "currency_id",
      sortable: false,
      align: "center"
    },
    {
      name: "payout_count",
      label: t("table_header.reward_count"),
      field: "payout_count",
      sortable: false,
      align: "center"
    },
    {
      name: "blocked_count",
      label: t("table_header.block_reward_count"),
      field: "blocked_count",
      sortable: false,
      align: "center"
    },
    {
      name: "payout_method",
      label: t("table_header.reward_type"),
      field: "payout_method",
      sortable: false,
      align: "center"
    },

    {
      name: "actions",
      label: t("table_header.actions"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  const route = useRoute()
  const router = useRouter()
  const onAction = (row: any) => {
    const { start, end } = route.query
    const { currency, rewardType } = status.value
    //const currency = row.currency
    const payout_method = row.payout_method
    router.push({
      name: "ShareholdersDetail",
      params: {
        id: row.id
      },
      query: {
        currency,
        payout_method,
        start,
        end
      }
    })
  }
</script>

<style lang="scss" scoped>
  // 調整disable樣式
  .drag-container {
    opacity: 1 !important;

    .drag-icon {
      font-size: 30px;
      cursor: pointer !important;
    }
  }

  ::v-deep([disabled]) * {
    cursor: default !important;
  }
</style>
