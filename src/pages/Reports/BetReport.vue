<template>
  <div class="q-pa-md">
    <!-- Use the TableShared component and pass required props -->
    <table-shared
      :isAddbutton="false"
      :loading="loading"
      :searchColumn="searchColumn"
      :tableData="tableData"
      :tableColumn="tableColumn"
      :page="currentPage"
      :pageSize="currentPageSize"
      :totalSize="totalSize"
      @update:page="currentPage = $event"
      @update:pageSize="currentPageSize = $event"
    >
      <!-- Slot content goes here, if needed -->
    </table-shared>
  </div>
</template>

<script lang="ts">
  import { defineComponent, ref, computed } from "vue"
  import TableShared from "src/components/tables/TableShared.vue"
  import useTable from "src/hook/useTable"
  import { generateMockData } from "src/hook/mockData"
  import { TableColumn, SearchColumn } from "src/interface/common"
  import { useI18n } from "vue-i18n"

  export default defineComponent({
    components: {
      TableShared
    },
    setup() {
      const { t } = useI18n()

      const tableColumn = computed((): TableColumn[] => [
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
        }
      ])

      const searchColumn = computed((): SearchColumn[] => [
        {
          name: "masterAgent",
          label: t("table_header.master_agent"),
          field: "masterAgent",
          align: "center",
          inputType: "select",
          options: ["Mtest1", "Mtest2", "Mtest3"]
        },
        {
          name: "agent",
          label: t("table_header.agent"),
          field: "agent",
          align: "center",
          inputType: "select",
          options: ["Atest1", "Atest2", "Atest3"]
        },
        {
          name: "currency",
          label: t("table_header.currency"),
          field: "currency",
          align: "center",
          inputType: "select",
          options: ["IDR", "MYR", "SGD", "USD"]
        },
        {
          name: "date",
          label: t("table_header.date"),
          field: "date",
          align: "center",
          inputType: "range"
        },
        {
          name: "product_type",
          label: t("table_header.product_type"),
          field: "product_type",
          align: "center",
          inputType: "select",
          options: ["Slot", "Live Casino", "Sport", "Fishing"]
        },
        {
          name: "product",
          label: t("table_header.product"),
          field: "product",
          align: "center",
          inputType: "select",
          options: ["WOW Gaming", "Pragmatic Play", "PG Soft"]
        },
        {
          name: "bet_number",
          label: t("table_header.bet_number"),
          field: "bet_number",
          align: "center",
          inputType: "text"
        },
        {
          name: "member_account",
          label: t("table_header.member_account"),
          field: "member_account",
          align: "center",
          inputType: "text"
        }
      ])

      // Create a function that fetches data
      const fetchDataFunction = (params: { offset: number; limit: number }) => {
        const data = generateMockData(100, tableColumn.value)
        return Promise.resolve({
          results: data.slice(params.offset, params.offset + params.limit),
          total: data.length
        })
      }

      const { loading, tableData, currentPage, currentPageSize, totalSize, fetchTableData } =
        useTable(fetchDataFunction)

      return {
        t,
        loading,
        tableData,
        tableColumn,
        currentPage,
        currentPageSize,
        totalSize,
        searchColumn,
        fetchTableData
      }
    }
  })
</script>
