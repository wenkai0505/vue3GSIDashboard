<template>
  <!-- 今日流量排行 -->
  <q-card>
    <q-card-section class="q-pb-none">
      <div class="text-grey-8 text-bold row items-center dash-title">
        <span>{{ datas && datas.label ? $t(datas.label) : $t("common.unknow") }}</span>
        <q-space />
        <q-btn outline color="success" @click="onDetails()" class="dash-detail">
          {{ $t("btn.view_details") }}
        </q-btn>
      </div>
    </q-card-section>

    <q-card-section class="q-pa-md">
      <q-table
        class="table"
        flat
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="datas.list"
        :columns="tableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr>
            <!-- 站點 -->
            <q-td key="agent_code" :props="props">
              {{ props.row.agent_title || props.row.agent_code }}
            </q-td>

            <!-- 瀏覽數 -->
            <q-td key="view_count" :props="props">
              {{ moneyFormat(props.row.view_count) }}
            </q-td>

            <!-- 登入數 -->
            <q-td key="login_count" :props="props">
              {{ moneyFormat(props.row.login_count) }}
            </q-td>

            <!-- 下注人數 -->
            <q-td key="bet_count" :props="props">
              {{ moneyFormat(props.row.bet_count) }}
            </q-td>
          </q-tr>
        </template>

        <!-- 查無資料 -->
        <template #no-data>
          <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
        </template>
      </q-table>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { PropType, defineProps, reactive, computed, onMounted } from "vue"
  import { CustomQTableProps, CustomColumn } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRouter } from "vue-router"
  import { startOfDay, endOfDay } from "date-fns"
  import { useCommon } from "@/hook/useCommon"
  import * as Response from "@/api/response.type"

  interface IDatas {
    label: string
    list: Response.TrafficRankItem[]
  }

  const { moneyFormat } = useCommon()
  const { t } = useI18n()

  const props = defineProps({
    datas: {
      type: Object as PropType<IDatas>,
      required: false,
      default: () => {
        return {
          label: "",
          list: []
        }
      }
    }
  })

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "agent_code",
      label: t("table_header.site"),
      field: "agent_code",
      sortable: false,
      align: "center"
    },
    {
      name: "view_count",
      label: t("table_header.browse_quantity"),
      field: "view_count",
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
      name: "bet_count",
      label: t("table_header.bet_quantity"),
      field: "bet_count",
      sortable: false,
      align: "center"
    }
  ])

  onMounted(() => {})

  const router = useRouter()
  function onDetails() {
    const today = new Date()
    router.push({
      name: "UserReportList",
      query: {
        start: startOfDay(today).getTime(),
        end: endOfDay(today).getTime()
      }
    })
  }
</script>
<style lang="scss" scoped>
  .h-100 {
    height: 100%;
  }

  .table {
    height: 750px;

    :deep(.q-table) {
      thead tr th {
        position: sticky;
        z-index: 1999;
        background: #652dcc !important;
      }

      thead tr:first-child th {
        top: 0;
      }

      &.q-table--loading thead tr:last-child th {
        top: 48px;
      }

      tbody {
        scroll-margin-top: 48px;
      }
    }
  }
</style>
