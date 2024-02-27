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
              <q-td key="bet_number" :props="props">
                {{ props.row.bet_number }}
              </q-td>
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <q-td key="bet_date" :props="props">
                {{ genTimeFormat(props.row.bet_date) }}
              </q-td>
              <q-td key="end_date" :props="props">
                {{ genTimeFormat(props.row.end_date) }}
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(SETTLEMENT_TYPE.I18nKeys[props.row.status]) }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") }}
              </q-td>
              <q-td key="product" :props="props">
                {{ props.row.product }}
              </q-td>
              <q-td key="games" :props="props">
                {{ props.row.games }}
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
              <q-td key="detail" :props="props">
                <q-btn color="primary" @click="handleOpenDialog()">
                  <span>{{ $t("common.detail") }}</span>
                </q-btn>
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
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"

  import { getBetRecordList } from "@/api/report"
  import type { GetBetRecordList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { CURRENCY_TYPE, SETTLEMENT_TYPE } from "@/utils/constants"
  import { useDialog } from "src/hook/useDialog"
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCurrency: true,
    useOrderNumber: true,
    useMemberAccount: true,
    useProductType: true,
    useProduct: true,
    useDatePicker: true,
    useDateType: true
  })

  const { search, tableData, totalSize, tableTotal } = useSearch(getBetRecordList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetBetRecordList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "bet_number",
      label: t("table_header.bet_number"),
      field: "bet_number",
      sortable: false,
      align: "center"
    },
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_date",
      label: t("table_header.bet_date"),
      field: "bet_date",
      sortable: false,
      align: "center"
    },
    {
      name: "end_date",
      label: t("table_header.end_date"),
      field: "end_date",
      sortable: false,
      align: "center"
    },
    {
      name: "status",
      label: t("table_header.status"),
      field: "status",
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
      name: "product",
      label: t("table_header.product"),
      field: "product",
      sortable: false,
      align: "center"
    },
    {
      name: "games",
      label: t("table_header.game"),
      field: "games",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_amount",
      label: t("table_header.bet_amount"),
      field: "bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bet_amount",
      label: t("table_header.valid_bet"),
      field: "valid_bet_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "winlose_amount",
      label: t("table_header.winlose_amount"),
      field: "winlose_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "winrate_count",
      label: t("table_header.winrate_count"),
      field: "winrate_count",
      sortable: false,
      align: "center"
    },
    {
      name: "event_amount",
      label: t("table_header.event_amount"),
      field: "event_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "detail",
      label: t("table_header.detail"),
      field: "detail",
      sortable: false,
      align: "center"
    }
  ])

  function handleOpenDialog() {
    console.log("handleOpenDialog")
    isOpen.value = true
  }
  function onExport() {}
</script>
