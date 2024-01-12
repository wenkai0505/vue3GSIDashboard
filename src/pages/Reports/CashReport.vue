<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start button-area">
      <q-btn icon-right="archive" class="icon" @click="onExport">
        <span>{{ $t("btn.export") }}</span>
      </q-btn>
    </div>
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
              <q-td key="date" :props="props">
                {{ genTimeFormat(props.row.date) }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(REPORT_TYPE.CurrencyKeys[props.row.currency] || "common.unknow") }}
              </q-td>
              <q-td key="deposit_amount" :props="props">
                {{ props.row.deposit_amount }}
              </q-td>
              <q-td key="withdrawal_amount" :props="props">
                {{ props.row.withdrawal_amount }}
              </q-td>
              <q-td key="total_amount" :props="props">
                {{ props.row.total_amount }}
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
  import { QTableProps } from "quasar"
  import { reactive } from "vue"
  import { useI18n } from "vue-i18n"

  import { getCashReportList } from "@/api/report"
  import type { GetCashReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { REPORT_TYPE } from "@/utils/constants"
  import { useDialog } from "src/hook/useDialog"
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useCurrency: true
  })

  const { search, tableData, totalSize, tableTotal } = useSearch(getCashReportList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetCashReportList) {
    await search(queryForm)
  }

  const tableColumn: QTableProps["columns"] = [
    {
      name: "date",
      label: t("table_header.date"),
      field: "date",
      sortable: false,
      align: "center"
    },
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "deposit_amount",
      label: t("table_header.deposit_amount"),
      field: "deposit_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "withdrawal_amount",
      label: t("table_header.withdrawal_amount"),
      field: "withdrawal_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "total_amount",
      label: t("table_header.total_amount"),
      field: "total_amount",
      sortable: false,
      align: "center"
    }
  ]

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
