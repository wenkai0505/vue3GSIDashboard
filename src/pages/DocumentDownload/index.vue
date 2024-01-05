<!-- eslint-disable vue/multi-word-component-names -->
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
          <div class="action-area">
            <q-btn flat round icon="edit" size="sm" @click="handleEdit(tableData)">
              <q-tooltip anchor="top middle" self="bottom middle" class="bg-blue">{{ $t("common.edit") }}</q-tooltip>
            </q-btn>
            <q-btn flat round icon="download" size="sm">
              <q-tooltip anchor="top middle" self="bottom middle" class="bg-blue">{{ $t("btn.download") }}</q-tooltip>
            </q-btn>
            <q-btn flat round @click="handleDelete" icon="delete" size="sm">
              <q-tooltip anchor="top middle" self="bottom middle" class="bg-blue">{{ $t("common.delete") }}</q-tooltip>
            </q-btn>
          </div>
        </q-td>
      </template>
    </table-shared>

    <dialog-shared v-model="isOpen" :title="$t('table_header.add_edit_account')">
      <template #body>
        <form-shared :dialogForm="dialogForm">
          <template #activeDisabled="{ item }">
            <q-toggle v-model="item.value" color="green" />
          </template>
        </form-shared>
      </template>
    </dialog-shared>

    <dialog-shared v-model="isDelete" :title="$t('table_header.delete_account')">
      <template #body>
        <div class="popup-area">
          <div class="body">
            <q-avatar icon="warning" color="red" text-color="white" size="lg" />
            {{ $t("table_header.delete_account_content") }}
          </div>
          <div class="footer">
            <q-btn type="submit" label="確定" class="button-submit col-5" v-close-popup />
            <q-btn type="reset" outline label="取消" class="button-cancel col-5" v-close-popup />
          </div>
        </div>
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
        { name: "Object", label: t("table_header.display_target"), field: "Object", sortable: true, align: "left" },
        { name: "Title", label: t("table_header.title"), field: "Title", sortable: false, align: "center" },
        {
          name: "CreatedTime",
          label: t("table_header.created_on"),
          field: "CreatedTime",
          sortable: false,
          align: "center",
          dataType: "date"
        },
        {
          name: "Time",
          label: t("table_header.display_time"),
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
          align: "center",
          dataType: "switch"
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
          name: "product",
          label: t("table_header.display_target"),
          field: "product",
          align: "center",
          inputType: "text"
        },
        {
          name: "contact",
          label: t("table_header.keyword"),
          field: "contact",
          align: "center",
          inputType: "text"
        },
        {
          name: "product",
          label: t("table_header.active_disabled"),
          field: "product",
          align: "center",
          inputType: "select",
          options: [t("table_header.active"), t("table_header.inactive")]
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

      const isDelete = ref(false)

      const handleDelete = () => {
        isDelete.value = true
      }

      const openActionDialog = () => {
        console.log("open:dialog")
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
        isDelete,
        handleDelete,
        openActionDialog
      }
    }
  })
</script>
