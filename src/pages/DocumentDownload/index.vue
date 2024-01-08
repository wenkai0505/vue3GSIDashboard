<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template v-slot:mainContent>
        <q-table square hide-pagination :rows-per-page-options="[0]" :rows="tableData" :columns="tableColumn"
          row-key="id">
          <template #body="props">
            <q-tr>
              <!-- NO. -->
              <q-td key="id" :props="props">
                {{ props.row.id }}
              </q-td>

              <!-- 類型 -->
              <q-td key="type" :props="props">
                {{ $t(DOCUMENTDOWNLOAD_TYPE.I18nKeys[props.row.type] || "common.unknow") }}
              </q-td>

              <!-- 標題 -->
              <q-td key="title" :props="props" @click="handleOpenDialog()">
                {{ props.row.title }}
              </q-td>

              <!-- 公告時間 -->
              <q-td key="time" :props="props">
                {{ genTimeFormat(props.row.announcement_time) }}
              </q-td>

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat round icon="download" size="sm" @click="onDownload(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle" class="bg-blue">{{ $t("btn.download") }}</q-tooltip>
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
import { reactive } from "vue"
import { useI18n } from "vue-i18n"
import { QTableProps } from "quasar"

import { useCommon } from "@/hook/useCommon"
import { useSearch } from "@/hook/useSearch"
import { useDialog } from "src/hook/useDialog"
import query, { IQueryConfig } from "@/components/query/common.vue"
import { DOCUMENTDOWNLOAD_TYPE } from "@/utils/constants"
import { getdocumentDownloadList } from "@/api/documentDownload"
import type { GetdocumentDownloadList } from "@/api/request.type"
const { isOpen, openDialog } = useDialog()
const { t } = useI18n()

const queryConfigs = reactive<IQueryConfig>({
  submitOnLoaded: true,
  allowSameSubmit: true,
  usePagination: true,
  useStatus: true,
  useName: true,
  useMemberTagType: true
})

let { search, tableData, totalSize } = useSearch(getdocumentDownloadList)
const { genTimeFormat } = useCommon()

async function onSubmit(queryForm: GetdocumentDownloadList) {
  await search(queryForm)
}

const tableColumn: QTableProps["columns"] = [
  {
    name: "id",
    label: t("table_header.id"),
    field: "id",
    sortable: false,
    align: "center"
  },
  {
    name: "type",
    label: t("table_header.type"),
    field: "type",
    sortable: false,
    align: "center"
  },
  {
    name: "title",
    label: t("table_header.title"),
    field: "title",
    sortable: false,
    align: "center"
  },
  {
    name: "time",
    label: t("table_header.announcement_time"),
    field: "time",
    sortable: false,
    align: "center"
  },
  {
    name: "actions",
    label: t("table_header.function"),
    field: "actions",
    sortable: false,
    align: "center"
  }
]
function handleOpenDialog() {
  console.log('handleOpenDialog')
  isOpen.value = true
}

function onDownload(row: GetdocumentDownloadList) {
  console.log(row)
}
</script>
