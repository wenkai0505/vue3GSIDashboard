<template>
  <div class="q-pa-md">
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
      <!-- <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                    <div class="q-gutter-sm">
                        <q-btn color="red">立即維護</q-btn>
                        <q-btn color="green">撤銷</q-btn>
                    </div>
                </q-td>
            </template> -->
    </table-shared>
  </div>
</template>

<script lang="ts">
  import TableShared from "src/components/tables/TableShared.vue"
import { generateMockData } from "src/hook/mockData"
import { useEnv } from "src/hook/useEnv"
import useTable from "src/hook/useTable"
import { SearchColumn, TableColumn } from "src/interface/common"
import { computed, defineComponent } from "vue"
import { useI18n } from "vue-i18n"

  export default defineComponent({
    components: {
      TableShared
    },
    setup() {
      const { t } = useI18n()
      let { envData } = useEnv()
      console.log(import.meta.env)
      console.log(process.env)

      const tableColumn = computed((): TableColumn[] => [
        {
          name: "id",
          label: "NO",
          field: "id",
          sortable: false,
          align: "center"
        },
        {
          name: "product_type",
          label: t("table_header.product_type"),
          field: "product_type",
          sortable: false,
          align: "center",
          searchable: true,
          searchLabel: "產品類型",
          inputType: "select", // or 'text' for q-input
          options: ["All", "Free", "Paid"] // Options for q-select
        },
        {
          name: "product",
          label: t("table_header.product"),
          field: "product",
          sortable: false,
          align: "center",
          searchable: true,
          searchLabel: "產品",
          inputType: "select", // or 'text' for q-input
          options: ["All", "Free", "Paid"] // Options for q-select
        },
        {
          name: "activated_quantity",
          label: t("table_header.activated_quantity"),
          field: "activated_quantity",
          sortable: false,
          align: "center"
        },
        {
          name: "personnel_switch",
          label: t("table_header.personnel_switch"),
          field: "personnel_switch",
          sortable: false,
          align: "center",
          dataType: "switch"
        },
        {
          name: "route_switch",
          label: t("table_header.route_switch"),
          field: "route_switch",
          sortable: false,
          align: "center",
          dataType: "switch"
        }
      ])

      const searchColumn = computed((): SearchColumn[] => [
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
          name: "keyword",
          label: t("table_header.keyword"),
          field: "keyword",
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
