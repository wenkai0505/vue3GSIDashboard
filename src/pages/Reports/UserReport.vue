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
      @open:dialog="openActionDialog"
    >
      <!-- Slot content goes here, if needed -->
    </table-shared>

    <q-dialog v-model="show"> </q-dialog>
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
      const show = ref(false)
      const openActionDialog = () => {
        show.value = true
      }

      const tableColumn = computed((): TableColumn[] => [
        {
          name: "date",
          label: t("table_header.date"),
          field: "date",
          sortable: false,
          align: "center"
        },
        {
          name: "online_count",
          label: t("table_header.browse_quantity"),
          field: "online_count",
          sortable: false,
          align: "center"
        },
        {
          name: "register_count",
          label: t("table_header.register_quantity"),
          field: "register_count",
          sortable: false,
          align: "center"
        },
        {
          name: "login_count",
          label: t("table_header.login_quantity"),
          field: "login_count",
          sortable: false,
          align: "center"
        },
        {
          name: "pc_login_count",
          label: t("table_header.pc_login"),
          field: "pc_login_count",
          sortable: false,
          align: "center"
        },
        {
          name: "android_login_count",
          label: t("table_header.android_login"),
          field: "android_login_count",
          sortable: false,
          align: "center"
        },
        {
          name: "ios_login_count",
          label: t("table_header.ios_login"),
          field: "ios_login_count",
          sortable: false,
          align: "center"
        },
        {
          name: "h5_login_count",
          label: t("table_header.h5_login"),
          field: "h5_login_count",
          sortable: false,
          align: "center"
        }
      ])

      const searchColumn = computed((): SearchColumn[] => [
        {
          name: "agent",
          label: t("table_header.agent"),
          field: "agent",
          align: "center",
          inputType: "select",
          options: ["Atest1", "Atest2", "Atest3"]
        },
        {
          name: "date",
          label: t("table_header.date"),
          field: "date",
          align: "center",
          inputType: "range"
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
        loading,
        tableData,
        tableColumn,
        currentPage,
        currentPageSize,
        totalSize,
        show,
        searchColumn,
        fetchTableData,
        openActionDialog,
        t
      }
    }
  })
</script>
