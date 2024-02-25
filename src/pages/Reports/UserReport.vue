<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="archive" />
          </q-btn>
        </div>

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
              <q-td key="date" :props="props" @click="handleOpenDialog()">
                {{ genTimeFormat(props.row.date) }}
              </q-td>
              <q-td key="online_count" :props="props">
                {{ props.row.online_count }}
              </q-td>
              <q-td key="register_count" :props="props">
                {{ props.row.register_count }}
              </q-td>
              <q-td key="login_count" :props="props">
                {{ props.row.login_count }}
              </q-td>
              <q-td key="pc_login_count" :props="props">
                {{ props.row.pc_login_count }}
              </q-td>
              <q-td key="android_login_count" :props="props">
                {{ props.row.android_login_count }}
              </q-td>
              <q-td key="ios_login_count" :props="props">
                {{ props.row.ios_login_count }}
              </q-td>
              <q-td key="h5_login_count" :props="props">
                {{ props.row.h5_login_count }}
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
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"

  import { getUserReportList } from "@/api/report"
  import type { GetUserReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useQueryStore } from "@/stores"
  import { useDialog } from "src/hook/useDialog"
  const { isOpen, openDialog } = useDialog()
  const { t } = useI18n()
  const store = useQueryStore()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useAgentAccount: true
  })

  const dropdownData = reactive<{
    agentDropdownList: {
      label: string
      value: string
    }[]
  }>({
    agentDropdownList: []
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(getUserReportList)

  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetUserReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "date",
      label: t("table_header.date"),
      field: "date",
      sortable: false,
      align: "center"
    },
    {
      name: "online_count",
      label: t("table_header.browse_quantity"),
      field: "online_count",
      sortable: false,
      align: "center"
    },
    {
      name: "register_count",
      label: t("table_header.register_quantity"),
      field: "register_count",
      sortable: false,
      align: "center"
    },
    {
      name: "login_count",
      label: t("table_header.login_quantity"),
      field: "login_count",
      sortable: false,
      align: "center"
    },
    {
      name: "pc_login_count",
      label: t("table_header.pc_login"),
      field: "pc_login_count",
      sortable: false,
      align: "center"
    },
    {
      name: "android_login_count",
      label: t("table_header.android_login"),
      field: "android_login_count",
      sortable: false,
      align: "center"
    },
    {
      name: "ios_login_count",
      label: t("table_header.ios_login"),
      field: "ios_login_count",
      sortable: false,
      align: "center"
    },
    {
      name: "h5_login_count",
      label: t("table_header.h5_login"),
      field: "h5_login_count",
      sortable: false,
      align: "center"
    }
  ])

  function handleOpenDialog() {
    console.log("handleOpenDialog")
    isOpen.value = true
  }
  function onExport() {}
</script>
