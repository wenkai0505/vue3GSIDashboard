<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="id"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <!--帳號-->
              <q-td key="account" :props="props">
                {{ props.row.account }}
              </q-td>
              <!--名稱-->
              <q-td key="name" :props="props">
                {{ props.row.name }}
              </q-td>
              <!--頁  -->
              <q-td key="pageLog" :props="props">
                {{ props.row.pageLog }}
              </q-td>
              <!--紀錄-->
              <q-td key="operation" :props="props">
                {{ props.row.operation }}
              </q-td>
              <!--建立時間-->
              <q-td key="update_time" :props="props">
                {{ genTimeFormat(props.row.update_time, "yyyy-MM-dd HH:mm") }}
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
  import { reactive } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getUserActionLog } from "@/api/adminAccount"
  import type { GetUserActionLog } from "@/api/request.type"
  import { useEnv } from "src/hook/useEnv"

  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()

  let { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useName: true,
    useDatePicker: true,
    useMemberAccount: true,
    usePagelog: true,
    usekeyWord: true,
    customDateTimeLabelI18nKey: "query_params.date_time_range"
  })

  let { search, tableData, totalSize } = useSearch(getUserActionLog)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetUserActionLog) {
    await search(queryForm)
  }

  let tableColumn: QTableProps["columns"] = [
    {
      name: "account",
      label: t("table_header.account"),
      field: "account",
      sortable: false,
      align: "center"
    },
    {
      name: "name",
      label: t("table_header.name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "pageLog",
      label: t("table_header.page"),
      field: "pageLog",
      sortable: false,
      align: "center"
    },
    {
      name: "operation",
      label: t("table_header.record"),
      field: "operation",
      sortable: false,
      align: "center"
    },
    {
      name: "update_time",
      label: t("table_header.date"),
      field: "update_time",
      sortable: false,
      align: "center"
    }
  ]
  //判斷不同appMode哪些欄位顯示跟隱藏
  /*if (appMode != "admin") {
    queryConfigs.useStatus = false
    queryConfigs.useDatePicker = false
    tableColumn = tableColumn.filter((item) => item.name !== "enable_or_disable" && item.name !== "display_target")
  }*/
  function handleOpenDialog() {
    console.log("handleOpenDialog")
    isOpen.value = true
  }

  function onDownload(row: GetAdminAccount) {
    console.log(row)
  }
  function onAction(item: GetAdminAccount) {
    console.log(item)
  }
  function onAdd() {
    isOpen.value = true
  }
</script>
