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
      <template #body-cell-actions="props">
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
          key: "payerName",
          inputType: "input",
          type: "text",
          value: "",
          get label() {
            return t("table_header.payer_name")
          }
        },
        {
          key: "password",
          inputType: "input",
          type: "password",
          value: "",
          get label() {
            return t("table_header.password")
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
          key: "service",
          inputType: "checkbox",
          type: "text",
          value: [],
          get label() {
            return t("table_header.services")
          },
          options: [
            {
              get label() {
                return t("table_header.deposit")
              },
              value: "deposit"
            },
            {
              get label() {
                return t("table_header.withdrawal")
              },
              value: "withdrawal"
            }
          ]
        },
        {
          key: "fundMethod",
          inputType: "checkbox",
          type: "text",
          value: [],
          get label() {
            return t("table_header.deposit_number")
          },
          options: [
            {
              get label() {
                return t("table_header.deposit")
              },
              value: "deposit"
            },
            {
              get label() {
                return t("table_header.withdrawal")
              },
              value: "withdrawal"
            }
          ]
        },
        {
          key: "select",
          inputType: "select",
          type: "text",
          value: "",
          get label() {
            return t("table_header.currency")
          },
          options: [
            {
              label: "All",
              value: "All"
            },
            {
              label: "USD",
              value: "USD"
            }
          ]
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
        {
          name: "id",
          label: "NO.",
          field: "id",
          sortable: false,
          align: "center"
        },
        {
          name: "name",
          label: t("table_header.payer_name"),
          field: "name",
          sortable: false,
          align: "center"
        },
        {
          name: "method",
          label: t("table_header.deposit_number"),
          field: "method",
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
          name: "service",
          label: t("table_header.services"),
          field: "service",
          sortable: false,
          align: "center"
        },
        {
          name: "count",
          label: t("table_header.activate_master_agent"),
          field: "count",
          sortable: false,
          align: "center"
        },
        {
          name: "status",
          label: t("table_header.active_disabled"),
          field: "status",
          sortable: false,
          align: "center"
        },
        {
          name: "actions",
          label: t("table_header.action"),
          field: "actions",
          sortable: false,
          align: "center",
          dataType: "custom",
          width: "80px"
        }
      ])

      const searchColumn = computed((): SearchColumn[] => [
        {
          name: "payer_name",
          label: t("table_header.payer_name"),
          field: "payer_name",
          align: "center",
          inputType: "text"
        },
        {
          name: "fund_method",
          label: t("table_header.deposit_number"),
          field: "fund_method",
          align: "center",
          inputType: "select",
          options: ["Slot", "Bbin", "Cq9"]
        },
        {
          name: "name",
          label: t("table_header.currency"),
          field: "keyword",
          align: "center",
          inputType: "text"
        },
        {
          name: "contact",
          label: t("table_header.services"),
          field: "contact",
          align: "center",
          inputType: "text"
        },
        {
          name: "contact",
          label: t("table_header.master_agent"),
          field: "contact",
          align: "center",
          inputType: "text"
        },
        {
          name: "contact",
          label: t("table_header.agent"),
          field: "contact",
          align: "center",
          inputType: "text"
        },
        {
          name: "contact",
          label: t("table_header.active_disabled"),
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

      const { isOpen, openDialog } = useDialog()

      const handleCreate = () => {
        openDialog()
      }

      const handleEdit = (tableData: any) => {
        openDialog(tableData)
      }

      const openActionDialog = (tableData: any) => {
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
