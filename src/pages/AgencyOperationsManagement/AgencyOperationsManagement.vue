<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
  <div class="q-pa-md">
    <table-shared
      :isAddbutton="true"
      :loading="loading"
      :searchColumn="searchColumn"
      :tableData="tableData"
      :tableColumn="tableColumn"
      :page="currentPage"
      :pageSize="currentPageSize"
      :totalSize="totalSize"
      :isMultiselect="false"
      @update:page="currentPage = $event"
      @update:pageSize="currentPageSize = $event"
      @update:selected="handleSelectedRows"
      @open:dialog="openActionDialog"
    >
      <template v-slot:body-cell-action="props">
        <q-td :props="props">
          <div
            class="q-gutter-sm transition-button"
            @mouseover="hoverStates[props.row.id] = true"
            @mouseleave="hoverStates[props.row.id] = false"
          >
            <q-btn v-if="hoverStates[props.row.id]" color="green">
              {{ $t("table_header.access_agent_site") }}
            </q-btn>
            <q-btn v-else color="green" icon="forward"> </q-btn>
          </div>
        </q-td>
      </template>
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

      const handleSelectedRows = (selectedRows: any) => {
        console.log(selectedRows)
      }

      interface HoverStates {
        [key: string]: boolean
      }

      // Then use the interface to define hoverStates
      const hoverStates = ref<HoverStates>({})

      // Inside the init function or where you fetch the table data
      const initHoverStates = (rows: any[]) => {
        hoverStates.value = rows.reduce((acc: { [x: string]: boolean }, row: { id: string | number }) => {
          acc[row.id] = false
          return acc
        }, {})
      }

      const tableColumn = computed((): TableColumn[] => [
        {
          name: "master_agent_name",
          align: "center",
          label: t("table_header.master_agent_name"),
          field: "master_agent_name",
          sortable: true
        },
        {
          name: "agent_account",
          align: "center",
          label: t("table_header.agent_account"),
          field: "agent_account",
          sortable: true
        },
        { name: "agent_name", align: "center", label: t("table_header.agent_name"), field: "agent_name", sortable: true },
        { name: "website_name", align: "center", label: t("table_header.website_name"), field: "website_name", sortable: true },
        {
          name: "frontend_URL",
          align: "center",
          label: t("table_header.frontend_URL"),
          field: "frontend_URL",
          dataType: "switch",
          sortable: false
        },
        {
          name: "frontend_active_disable",
          align: "center",
          label: t("table_header.frontend_active_disable"),
          field: "frontend_active_disable",
          dataType: "switch",
          sortable: false
        },
        {
          name: "bo_active_disable",
          align: "center",
          label: t("table_header.bo_active_disable"),
          field: "bo_active_disable",
          dataType: "switch",
          sortable: false
        },
        {
          name: "action",
          align: "left",
          label: t("table_header.action"),
          field: "action",
          sortable: false,
          dataType: "custom",
          width: "80px"
        }
      ])

      const searchColumn = computed((): SearchColumn[] => [
        {
          name: "product_type",
          label: t("table_header.product_type"),
          field: "product_type",
          align: "center",
          inputType: "select",
          options: ["CNY", "USD", "TNY"]
        },
        {
          name: "product",
          label: t("table_header.product"),
          field: "product",
          align: "center",
          inputType: "select",
          options: ["Slot", "Bbin", "Cq9"]
        },
        {
          name: "name",
          label: t("table_header.game_name"),
          field: "keyword",
          align: "center",
          inputType: "text"
        },
        {
          name: "contact",
          label: t("table_header.keyword"),
          field: "contact",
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

      fetchTableData().then(() => {
        initHoverStates(tableData.value)
      })
      return {
        loading,
        tableData,
        tableColumn,
        currentPage,
        currentPageSize,
        totalSize,
        show,
        searchColumn,
        hoverStates,
        fetchTableData,
        openActionDialog,
        handleSelectedRows,
        initHoverStates,
        t
      }
    }
  })
</script>

<style>
  .label {
    margin-right: 1vw;
  }

  .q-card.q-card--bordered.no-shadow {
    background: unset;
    border: unset;
  }

  .date-row {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .justify-end {
    justify-content: flex-end !important;
  }

  .btn {
    margin: 0px 4px !important;
  }
</style>
