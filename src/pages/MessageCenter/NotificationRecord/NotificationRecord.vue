<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start button-area">
      <q-btn icon-right="archive" class="icon" @click="onExport">
        <span>{{ $t("btn.export") }}</span>
      </q-btn>
    </div>
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template v-slot:mainContent>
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
              <q-td key="id" :props="props">
                {{ props.row.id }}
              </q-td>
              <q-td key="monitoring_type" :props="props">
                {{
                  $t(MONITORING_TYPE.I18nKeys[props.row.monitoring_type as MONITORING_TYPE.Enums] || "common.unknow")
                }}
              </q-td>
              <q-td key="warning_message" :props="props">
                <q-btn
                  flat
                  color="blue-6"
                  :ripple="false"
                  :label="props.row.warning_message"
                  @click="onAction(props.row)"
                />
              </q-td>
              <q-td key="time" :props="props">
                {{ props.row.time }}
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
  <!-- 彈窗 -->
  <dialog-comp v-model="viewDialog" :configs="dialogConfigs.view" :loading="viewLoading">
    <template #label>
      <div>{{ $t("table_header.warning_message") }}</div>
    </template>
    <template #mainContent>
      <!-- 內容 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-2">{{ $t("table_header.content") }} :</div>
        <div class="col-12 col-sm-10">
          <p>{{ dialogData.view.warning_message }}</p>
        </div>
      </div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { QTableProps } from "quasar"
  import { reactive } from "vue"
  import { useI18n } from "vue-i18n"

  import { getNotificationRecordList } from "@/api/monitoringSettings"
  import type { GetNotificationRecordList } from "@/api/request.type"
  import type { notificationRecordItem } from "@/api/response.type"
  import { MONITORING_TYPE } from "@/utils/constants"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMonitoringType: true,
    useDatePicker: true,
    useKeyword: true
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(getNotificationRecordList)

  async function onSubmit(queryForm: GetNotificationRecordList) {
    await search(queryForm)
  }

  const tableColumn: QTableProps["columns"] = [
    { name: "id", label: t("table_header.event_id"), field: "id", sortable: true, align: "center" },
    {
      name: "monitoring_type",
      label: t("table_header.monitoring_type"),
      field: "monitoring_type",
      sortable: true,
      align: "center"
    },
    {
      name: "warning_message",
      label: t("table_header.warning_message"),
      field: "warning_message",
      sortable: false,
      align: "center"
    },
    { name: "time", label: t("table_header.notification_time"), field: "time", sortable: false, align: "center" }
  ]
  const dialogConfigs = reactive<{ [key: string]: IDialogConfig }>({
    view: {
      type: DialogType.VIEW,
      useActions: false
    }
  })
  const dialogData = reactive<{
    view: {
      warning_message: string
    }
  }>({
    view: {
      warning_message: ""
    }
  })
  const { dialog: viewDialog, openDialog: openViewDialog, loading: viewLoading } = useDialog()

  const onAction = (row: notificationRecordItem) => {
    dialogData.view.warning_message = row.warning_message
    openViewDialog()
  }

  function onExport() {
    console.log("onExport")
  }
</script>
