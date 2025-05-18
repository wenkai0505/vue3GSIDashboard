<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit" @query-export="onExport">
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
          <!-- 查無資料 -->
          <template #no-data>
            <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
          </template>

          <!-- 本頁總計/搜尋結果總計 -->
          <template #bottom-row="props">
            <table-total-comp
              v-if="tableData.length"
              :columns="props.cols"
              :table-data="tableData"
              :total-data="tableTotal"
              :sub-total-data="tableSubTotal"
            />
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps, Notify } from "quasar"
  import { computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { getAuroraOverviewReportList, getAuroraOverviewReportExport } from "@/api/report"
  import type { GetAuroraOverviewReportList } from "@/api/request.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useEnv } from "src/hook/useEnv"
  import { useExport } from "@/hook/useExport"

  const { t } = useI18n()

  const { isAdminMode, isGeneralAgentMode, isAgentMode } = useEnv()

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true,
      useAuroraAdminAgentAccount: true,
      useExport: true
    }
    baseConfig.useDatePicker = true
    return baseConfig
  })

  let { search, tableData, totalSize, tableTotal, tableSubTotal } = useSearch(getAuroraOverviewReportList)

  async function onSubmit(queryForm: GetAuroraOverviewReportList) {
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => {
    if (isAdminMode || isGeneralAgentMode) {
      return [
        {
          name: "date",
          label: t("table_header.date"),
          field: "date",
          sortable: false,
          align: "center",
          useSubTotalColumn: false
        },
        {
          name: "view_count",
          label: t("table_header.browse_quantity"),
          field: "view_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "view_count",
          totalColumn: "view_count"
        },
        {
          name: "register_count",
          label: t("table_header.register_quantity"),
          field: "register_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "register_count",
          totalColumn: "register_count"
        },
        {
          name: "login_count",
          label: t("table_header.login_quantity"),
          field: "login_count",
          sortable: false,
          align: "center",
          totalColumn: "login_count"
        },
        {
          name: "pc_login_count",
          label: t("table_header.pc_login"),
          field: "pc_login_count",
          sortable: false,
          align: "center",
          totalColumn: "pc_login_count"
        },
        {
          name: "android_login_count",
          label: t("table_header.android_login"),
          field: "android_login_count",
          sortable: false,
          align: "center",
          totalColumn: "android_login_count"
        },
        {
          name: "ios_login_count",
          label: t("table_header.ios_login"),
          field: "ios_login_count",
          sortable: false,
          align: "center",
          totalColumn: "ios_login_count"
        },
        {
          name: "h5_login_count",
          label: t("table_header.h5_login"),
          field: "h5_login_count",
          sortable: false,
          align: "center",
          totalColumn: "h5_login_count"
        }
      ]
    }
    if (isAgentMode) {
      return [
        {
          name: "date",
          label: t("table_header.date"),
          field: "date",
          sortable: false,
          useSubTotalColumn: false,
          align: "center"
        },
        {
          name: "view_count",
          label: t("table_header.browse_quantity"),
          field: "view_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "view_count",
          totalColumn: "view_count"
        },
        {
          name: "register_count",
          label: t("table_header.register_quantity"),
          field: "register_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "register_count",
          totalColumn: "register_count"
        },
        {
          name: "login_count",
          label: t("table_header.login_quantity"),
          field: "login_count",
          sortable: false,
          align: "center",
          totalColumn: "login_count"
        },
        {
          name: "active_player_count",
          label: t("table_header.active_people"),
          field: "active_player_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "active_player_count",
          totalColumn: "active_player_count"
        },
        {
          name: "pc_login_count",
          label: t("table_header.pc_login"),
          field: "pc_login_count",
          sortable: false,
          align: "center",
          totalColumn: "pc_login_count"
        },
        {
          name: "android_login_count",
          label: t("table_header.android_login"),
          field: "android_login_count",
          sortable: false,
          align: "center",
          totalColumn: "android_login_count"
        },
        {
          name: "ios_login_count",
          label: t("table_header.ios_login"),
          field: "ios_login_count",
          sortable: false,
          align: "center",
          totalColumn: "ios_login_count"
        },
        {
          name: "h5_login_count",
          label: t("table_header.h5_login"),
          field: "h5_login_count",
          sortable: false,
          align: "center",
          totalColumn: "h5_login_count"
        }
      ]
    }
  })

  // 匯出

  const { getExportPath } = useExport()
  const onExport = async (params: GetAuroraOverviewReportList) => {
    const response: any = await getAuroraOverviewReportExport(params)
    if (response?.code === 0) {
      getExportPath(response.data.export_uuid)
    } else {
      Notify.create({
        type: "negative",
        position: "top",
        message: `${response.msg}${response.code ? " (" + response.code + ")" : ""}`,
        icon: "warning",
        timeout: 1000
      })
    }
  }
</script>
