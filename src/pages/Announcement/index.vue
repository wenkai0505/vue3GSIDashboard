<template>
  <div class="q-pa-md">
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
              <q-td key="type" :props="props">
                {{ $t(ANNOUNCEMENT_TYPE.I18nKeys[props.row.type] || "common.unknow") }}
              </q-td>
              <q-td key="object" :props="props">
                {{ props.row.object }}
              </q-td>
              <q-td key="title" :props="props">
                {{ props.row.title }}
              </q-td>
              <q-td key="content" :props="props">
                {{ props.row.content }}
              </q-td>
              <q-td key="time" :props="props">
                {{ genTimeFormat(props.row.time) }}
              </q-td>
              <q-td key="enable_disable" :props="props">
                <q-toggle v-model="props.row.enable_disable" color="green" />
              </q-td>
              <q-td key="action" :props="props">
                <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
                <q-btn flat fab-mini icon="delete" color="grey" @click="onAction(props.row)">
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
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"

  import { getAnnouncementList } from "@/api/announcement"
  import type { GetAnnouncementList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"
  import { ANNOUNCEMENT_TYPE } from "@/utils/constants"
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useCurrency: true,
    useKeyword: true,
    useStopOrEnable: true
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(getAnnouncementList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetAnnouncementList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    { name: "id", label: t("table_header.sequence"), field: "id", sortable: true, align: "left" },
    { name: "type", label: t("table_header.type"), field: "type", sortable: true, align: "left" },
    { name: "object", label: t("table_header.announcement_target"), field: "object", sortable: true, align: "left" },
    { name: "title", label: t("table_header.title"), field: "title", sortable: false, align: "center" },
    { name: "content", label: t("table_header.content"), field: "content", sortable: false, align: "center" },
    {
      name: "time",
      label: t("table_header.announcement_time"),
      field: "Time",
      sortable: false,
      align: "center"
    },
    {
      name: "enable_disable",
      label: t("table_header.active_disabled"),
      field: "enable_disable",
      sortable: false,
      align: "center"
    },
    {
      name: "action",
      label: t("table_header.action"),
      field: "action",
      sortable: false,
      align: "center"
    }
  ])

  function onAction() {
    console.log("onAction")
    isOpen.value = true
  }
</script>
