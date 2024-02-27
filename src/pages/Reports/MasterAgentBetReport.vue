<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="archive" />
          </q-btn>
        </div>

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
              <q-td key="master_agent_account" :props="props">
                {{ props.row.master_agent_account }}
              </q-td>
              <q-td key="master_agent_name" :props="props">
                {{ props.row.master_agent_name }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") }}
              </q-td>
              <q-td key="bet_people_count" :props="props">
                {{ props.row.bet_people_count }}
              </q-td>
              <q-td key="quantity_count" :props="props">
                {{ props.row.quantity_count }}
              </q-td>
              <q-td key="jackpot_count" :props="props">
                {{ props.row.jackpot_count }}
              </q-td>
              <q-td key="bet_amount" :props="props">
                {{ props.row.bet_amount }}
              </q-td>
              <q-td key="valid_bet_amount" :props="props">
                {{ props.row.valid_bet_amount }}
              </q-td>
              <q-td key="winlose_amount" :props="props">
                {{ props.row.winlose_amount }}
              </q-td>
              <q-td key="winrate_count" :props="props">
                {{ props.row.winrate_count }}
              </q-td>
              <q-td key="event_amount" :props="props">
                {{ props.row.event_amount }}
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
  import { GetMasterAgentBetReportList } from "@/api/report"
  import { MasterAgentBetReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { CURRENCY_TYPE } from "@/utils/constants"
  import { QTableProps } from "quasar"
  import { useDialog } from "src/hook/useDialog"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useGeneralAgentAccount: true,
    useAgent: true,
    useCurrency: true,
    useProductType: true,
    useProduct: true,
    useDatePicker: true,
    useDateType: true
  })

  const { search, tableData, totalSize, tableTotal } = useSearch(GetMasterAgentBetReportList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: MasterAgentBetReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "master_agent_account",
      label: "總代帳號",
      field: "master_agent_account",
      sortable: false,
      align: "center"
    },
    {
      name: "master_agent_name",
      label: "總代名稱",
      field: "master_agent_name",
      sortable: false,
      align: "center"
    },
    {
      name: "currency",
      label: "幣別",
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_people_count",
      label: "下注人數",
      field: "bet_people_count",
      sortable: false,
      align: "center"
    },
    {
      name: "quantity_count",
      label: "單量",
      field: "quantity_count",
      sortable: false,
      align: "center"
    },
    {
      name: "jackpot_count",
      label: "中獎數",
      field: "jackpot_count",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_amount",
      label: "投注金額",
      field: "bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bet_amount",
      label: "有效投注",
      field: "valid_bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "winlose_amount",
      label: "盈虧",
      field: "winlose_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "winrate_count",
      label: "盈虧比",
      field: "winrate_count",
      sortable: false,
      align: "center"
    },
    {
      name: "event_amount",
      label: "活動獎金",
      field: "event_amount",
      sortable: false,
      align: "center"
    }
  ])

  function onExport() {
    console.log("onExport")
  }
</script>

<style lang="scss" scoped>
  .button-area {
    span {
      padding-top: 0.2rem;
    }
  }
</style>
