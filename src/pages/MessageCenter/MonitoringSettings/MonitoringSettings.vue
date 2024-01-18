<template>
  <div class="q-pa-md">
    <div class="row q-mb-md justify-start">
      <q-btn color="secondary">{{ $t("btn.add") }}</q-btn>
    </div>
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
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
              <q-td key="sequence" :props="props">
                {{ props.row.id }}
              </q-td>
              <q-td key="monitoring_type" :props="props">
                {{ props.row.monitoring_type }}
              </q-td>
              <q-td key="monitoring_cycle" :props="props">
                {{ props.row.monitoring_cycle }}
              </q-td>
              <q-td key="time" :props="props">
                {{ genTimeFormat(props.row.time) }}
              </q-td>
              <q-td key="enable_disable" :props="props">
                <q-toggle
                  v-model="props.row.enable_disable"
                  color="green"
                  disable
                  :false-value="0"
                  :true-value="1"
                  keep-color
                />
              </q-td>
              <!-- 功能 -->
              <q-td key="function" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
                <q-btn flat fab-mini icon="delete" color="grey">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
                </q-btn>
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
  import { useI18n } from "vue-i18n"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { reactive, onMounted } from "vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"

  import { getMonitoringSettingList } from "@/api/monitoringSettings"
  import type { GetMonitoringSettingList } from "@/api/request.type"

  const { t } = useI18n()

  let { search, tableData, totalSize } = useSearch(getMonitoringSettingList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(params: GetMonitoringSettingList) {
    await search(params)
  }

  const queryConfigs = reactive<IQueryConfig>({
    usePagination: true,
    submitOnLoaded: true,
    useStopOrEnable: true,
  })

  const tableColumn: QTableProps["columns"] = [
    { name: "sequence", label: t("table_header.sequence"), field: "sequence", sortable: true, align: "center" },
    {
      name: "monitoring_type",
      label: t("table_header.monitoring_type"),
      field: "monitoring_type",
      sortable: false,
      align: "center"
    },
    {
      name: "monitoring_cycle",
      label: t("table_header.monitoring_cycle"),
      field: "monitoring_cycle",
      sortable: false,
      align: "center"
    },
    { name: "time", label: t("table_header.created_on"), field: "time", sortable: false, align: "center" },
    { name: "enable_disable", label: t("table_header.enable_or_disable"), field: "enable_disable", sortable: false, align: "center" },
    { name: "function", label: t("table_header.function"), field: "function", sortable: false, align: "center" }
  ]
</script>

<style scoped>
:deep(.row.q-mb-md:not(.justify-start)) {
  display: none;
}
</style>