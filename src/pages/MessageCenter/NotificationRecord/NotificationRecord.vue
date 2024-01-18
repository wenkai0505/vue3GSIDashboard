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
                  {{ props.row.monitoring_type }}
                </q-td>
                <q-td key="warning_message" :props="props">
                  {{ props.row.warning_message }}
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
  </template>

  <script lang="ts" setup>
    import { QTableProps } from "quasar"
    import { reactive } from "vue"
    import { useI18n } from "vue-i18n"

    import { getNotificationRecordList } from "@/api/monitoringSettings"
    import type { GetNotificationRecordList } from "@/api/request.type"
    import query, { IQueryConfig } from "@/components/query/common.vue"
    import { useCommon } from "@/hook/useCommon"
    import { useSearch } from "@/hook/useSearch"
    import { useDialog } from "src/hook/useDialog"
    const { isOpen, openDialog } = useDialog()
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

    const { genTimeFormat } = useCommon()

    async function onSubmit(queryForm: GetNotificationRecordList) {
      await search(queryForm)
    }

    const tableColumn: QTableProps["columns"] = [
      { name: "id", label: t("table_header.event_id"), field: "id", sortable: true, align: "center" },
      { name: "monitoring_type", label: t("table_header.monitoring_type"), field: "monitoring_type", sortable: true, align: "center" },
      { name: "warning_message", label: t("table_header.warning_message"), field: "warning_message", sortable: false, align: "center" },
      { name: "time", label: t("table_header.notification_time"), field: "time", sortable: false, align: "center" },
    ]
    function onAction() {
      console.log("onAction")
      isOpen.value = true
    }
    function onExport() {
      console.log("onExport")
    }
  </script>
