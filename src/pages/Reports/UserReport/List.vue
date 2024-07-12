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
          <template #body="props">
            <q-tr>
              <q-td key="date" :props="props" class="text-blue cursor-pointer" @click="goDetail(props.row)">
                {{ genTimeFormat(props.row.date, "yyyy-MM-dd") }}
              </q-td>
              <q-td key="view_count" :props="props">
                {{ props.row.view_count }}
              </q-td>
              <q-td key="register_count" :props="props">
                <div :class="isAgentMode ? 'text-blue cursor-pointer' : ''" @click="goMember(props.row)">
                  {{ props.row.register_count }}
                </div>
              </q-td>
              <q-td key="login_count" :props="props">
                {{ props.row.login_count }}
              </q-td>
              <q-td key="active_player_count" :props="props">
                {{ props.row.active_player_count }}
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

          <!-- 本頁總計/搜尋結果總計 -->
          <template #bottom-row="props">
            <table-total-comp
              v-if="tableData.length"
              :columns="props.cols"
              :table-data="tableData"
              :sub-total-data="tableSubTotal"
              :total-data="tableTotal"
            />
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { CustomQTableProps } from "quasar"
  import { computed, reactive } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  import { getUserReportList, getUserReportExport } from "@/api/report"
  import type { GetUserReportList } from "@/api/request.type"
  import type { userReportItemDetail } from "@/api/response.type"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import tableTotalComp from "@/components/tableTotal/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useQueryStore } from "@/stores/queryStore"
  import { useEnv } from "src/hook/useEnv"
  import { usePermission } from "@/hook/usePermission"
  const { permission } = usePermission()

  const { envData } = useEnv()
  const appMode = envData().VITE_APP_MODE
  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()

  const { isAdminMode, isGeneralAgentMode, isAgentMode } = useEnv()

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true,
      useExport: permission.value.export
    }
    // 區分環境
    if (isGeneralAgentMode) {
      baseConfig.useAgentAccount = true
    }
    if (isAdminMode) {
      baseConfig.useAdminAgentAccount = true
    }
    baseConfig.useDatePicker = true
    return baseConfig
  })

  let { search, tableData, totalSize, tableTotal, tableSubTotal } = useSearch(getUserReportList)

  const { genTimeFormat, convertToTimestamp } = useCommon()

  async function onSubmit(queryForm: GetUserReportList) {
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
          useSubTotalColumn: false,
          align: "center"
        },
        {
          name: "view_count",
          label: t("table_header.browse_quantity"),
          field: "view_count",
          sortable: true,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "view_count",
          totalColumn: "view_count"
        },
        {
          name: "register_count",
          label: t("table_header.register_quantity"),
          field: "register_count",
          sortable: true,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "register_count",
          totalColumn: "register_count"
        },
        {
          name: "login_count",
          label: t("table_header.login_quantity"),
          field: "login_count",
          sortable: true,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "login_count",
          totalColumn: "login_count"
        },
        {
          name: "pc_login_count",
          label: t("table_header.pc_login"),
          field: "pc_login_count",
          sortable: true,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "pc_login_count",
          totalColumn: "pc_login_count"
        },
        {
          name: "android_login_count",
          label: t("table_header.android_login"),
          field: "android_login_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "android_login_count",
          totalColumn: "android_login_count"
        },
        {
          name: "ios_login_count",
          label: t("table_header.ios_login"),
          field: "ios_login_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "ios_login_count",
          totalColumn: "ios_login_count"
        },
        {
          name: "h5_login_count",
          label: t("table_header.h5_login"),
          field: "h5_login_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "h5_login_count",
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
          sortable: true,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "view_count",
          totalColumn: "view_count"
        },
        {
          name: "register_count",
          label: t("table_header.register_quantity"),
          field: "register_count",
          sortable: true,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "register_count",
          totalColumn: "register_count"
        },
        {
          name: "login_count",
          label: t("table_header.login_quantity"),
          field: "login_count",
          sortable: true,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "login_count",
          totalColumn: "login_count"
        },
        {
          name: "active_player_count",
          label: t("table_header.active_people"),
          field: "active_player_count",
          sortable: true,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "login_count",
          totalColumn: "login_count"
        },
        {
          name: "pc_login_count",
          label: t("table_header.pc_login"),
          field: "pc_login_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "pc_login_count",
          totalColumn: "pc_login_count"
        },
        {
          name: "android_login_count",
          label: t("table_header.android_login"),
          field: "android_login_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "android_login_count",
          totalColumn: "android_login_count"
        },
        {
          name: "ios_login_count",
          label: t("table_header.ios_login"),
          field: "ios_login_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "ios_login_count",
          totalColumn: "ios_login_count"
        },
        {
          name: "h5_login_count",
          label: t("table_header.h5_login"),
          field: "h5_login_count",
          sortable: false,
          align: "center",
          useSubTotalColumn: true,
          subTotalColumn: "h5_login_count",
          totalColumn: "h5_login_count"
        }
      ]
    }
  })

  const goDetail = async (item: userReportItemDetail) => {
    const { start, end } = route.query
    router.push({
      name: "UserReportDetail",
      params: {
        date: item.date
      },
      query: {
        start,
        end,
        export: permission.value.export === true ? "true" : "false"
      }
    })
  }

  // 匯出
  const onExport = async (params: GetUserReportList) => {
    try {
      const response = await getUserReportExport(params)
      const url = window.URL.createObjectURL(response as any)
      const link = document.createElement("a")
      link.href = url
      link.download = "export_user_report.xlsx"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error(error)
    }
  }
  const goMember = async (item: userReportItemDetail) => {
    if (!isAgentMode) return

    const startDate = `${item.date} 00:00:00`
    const endDate = `${item.date} 23:59:59`

    const startTimestamp = convertToTimestamp(startDate, "yyyy-MM-dd HH:mm:ss", true)
    const endTimestamp = convertToTimestamp(endDate, "yyyy-MM-dd HH:mm:ss", false)

    router.push({
      name: "MemberList",
      query: {
        start: startTimestamp,
        end: endTimestamp
      }
    })
  }
</script>
