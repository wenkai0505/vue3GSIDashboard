<!-- eslint-disable vue/multi-word-component-names -->
<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
  <div class="q-pa-md">
    <table-shared
      :is-addbutton="true"
      :loading="loading"
      :search-column="searchColumn"
      :table-data="tableData"
      :table-column="tableColumn"
      :page="currentPage"
      :page-size="currentPageSize"
      :total-size="totalSize"
      :is-multiselect="false"
      @update:page="currentPage = $event"
      @update:page-size="currentPageSize = $event"
      @update:selected="handleSelectedRows"
      @open:dialog="openActionDialog"
    >
      <template #body-cell-action="props">
        <q-td :props="props">
          <div class="action-area">
            <q-btn flat round icon="edit" size="sm" @click="handleEdit(tableData)">
              <q-tooltip anchor="top middle" self="bottom middle" class="bg-blue">{{ $t("common.edit") }}</q-tooltip>
            </q-btn>
          </div>
        </q-td>
      </template>
    </table-shared>

    <dialog-shared v-model="isOpen" :title="$t('table_header.add_edit_account')">
      <template #body>
        <form-shared :dialog-form="dialogForm">
          <template #activeDisabled="{ item }">
            <q-toggle v-model="item.value" color="green" />
          </template>
        </form-shared>
      </template>
    </dialog-shared>
  </div>
</template>

<script lang="ts">
  import { useI18n } from "vue-i18n"
  import { defineComponent, ref, computed } from "vue"
  import TableShared from "src/components/tables/TableShared.vue"
  import useTable from "src/hook/useTable"
  import { generateMockData } from "src/hook/mockData"
  import { TableColumn, SearchColumn, DialogForm } from "src/interface/common"
  import { useDialog } from "src/hook/useDialog"
  import DialogShared from "src/components/dialogs/DialogShared.vue"
  import FormShared from "src/components/forms/FormShared.vue"

  export default defineComponent({
    components: {
      TableShared,
      DialogShared,
      FormShared
    },
    setup() {
      const { t } = useI18n()

      const dialogForm = ref<DialogForm[]>([
        {
          key: "type",
          inputType: "input",
          type: "text",
          value: "",
          get label() {
            return t("table_header.type")
          }
        },
        {
          key: "announcementTarget",
          inputType: "select",
          type: "text",
          value: "",
          get label() {
            return t("table_header.announcement_target")
          },
          options: [
            {
              label: "All",
              value: "All"
            },
            {
              label: "Client",
              value: "Client"
            }
          ]
        },
        {
          key: "announcementDate",
          inputType: "input",
          type: "date",
          value: "",
          get label() {
            return t("table_header.announcement_date")
          }
        },
        {
          key: "activeDisabled",
          inputType: "custom",
          type: "text",
          value: "",
          get label() {
            return t("table_header.active_disabled")
          }
        },
        {
          key: "remark",
          inputType: "input",
          type: "text",
          value: "",
          get label() {
            return t("dialog.remark")
          }
        }
      ])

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
        { name: "id", label: t("table_header.sequence"), field: "id", sortable: true, align: "left" },
        { name: "Type", label: t("table_header.type"), field: "Type", sortable: true, align: "left" },
        {
          name: "Object",
          label: t("table_header.announcement_target"),
          field: "Object",
          sortable: true,
          align: "left"
        },
        { name: "Title", label: t("table_header.title"), field: "Title", sortable: false, align: "center" },
        { name: "Content", label: t("table_header.content"), field: "Content", sortable: false, align: "center" },
        {
          name: "Time",
          label: t("table_header.announcement_time"),
          field: "Time",
          sortable: false,
          align: "center",
          dataType: "date"
        },
        {
          name: "Enable_disable",
          label: t("table_header.active_disabled"),
          field: "Enable_disable",
          sortable: false,
          align: "center"
        },
        {
          name: "action",
          label: t("table_header.action"),
          field: "action",
          sortable: false,
          align: "center",
          dataType: "custom"
        }
      ])

      const searchColumn = computed((): SearchColumn[] => [
        {
          name: "type",
          label: t("table_header.type"),
          field: "type",
          align: "center",
          inputType: "select",
          options: ["CNY", "USD", "TNY"]
        },
        {
          name: "announcement_target",
          label: t("table_header.announcement_target"),
          field: "announcement_target",
          align: "center",
          inputType: "select",
          options: ["Slot", "Bbin", "Cq9"]
        },
        {
          name: "keyword",
          label: t("table_header.keyword"),
          field: "keyword",
          align: "center",
          inputType: "text"
        },
        {
          name: "status",
          label: t("table_header.active_disabled"),
          field: "status",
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

      const { isOpen, openDialog } = useDialog()

      const handleCreate = () => {
        openDialog()
      }

      const handleEdit = (tableData: any) => {
        openDialog(tableData)
      }

      const openActionDialog = () => {
        console.log("openActionDialog")
      }

      return {
        t,
        loading,
        tableData,
        tableColumn,
        currentPage,
        currentPageSize,
        totalSize,
        searchColumn,
        hoverStates,
        fetchTableData,
        handleSelectedRows,
        initHoverStates,
        isOpen,
        openDialog,
        dialogForm,
        handleEdit,
        handleCreate,
        openActionDialog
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
