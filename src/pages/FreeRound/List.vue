<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="amber-9" @click="onAddTimes()">
            {{ $t("btn.add_times") }}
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
              <q-td key="bonus_code" :props="props">
                {{ props.row.bonus_code }}
              </q-td>
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <q-td key="currency_id" :props="props">
                {{ $t(CURRENCY.I18nKeys[props.row.currency_id as CURRENCY.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(FREE_ROUND_STATUS.I18nKeys[props.row.status as FREE_ROUND_STATUS.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="product_name" :props="props">
                {{ props.row.product_name }}
              </q-td>
              <q-td key="game_name" :props="props">
                {{ props.row.game_name }}
              </q-td>
              <q-td key="rounds" :props="props">
                {{ props.row.rounds }}
              </q-td>
              <q-td key="rounds_played" :props="props">
                {{ props.row.rounds_played }}
              </q-td>
              <q-td key="remark" :props="props">
                {{ props.row.remark }}
              </q-td>
              <q-td key="begin_date" :props="props">
                {{ genTimeFormat(props.row.begin_date * 1000, "yyyy-MM-dd HH:mm:ss") }} ~ <br />
                {{ genTimeFormat(props.row.end_date * 1000, "yyyy-MM-dd HH:mm:ss") }}
              </q-td>
              <q-td key="update_at" :props="props">
                {{ props.row.update_at ? genTimeFormat(props.row.update_at * 1000, "yyyy-MM-dd HH:mm:ss") : "-" }}
              </q-td>
              <q-td key="created_at" :props="props">
                {{ props.row.created_at ? genTimeFormat(props.row.created_at * 1000, "yyyy-MM-dd HH:mm:ss") : "-" }}
              </q-td>
              <q-td key="update_by" :props="props">
                {{ props.row.update_by }}
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn
                  :disable="props.row.status !== FREE_ROUND_STATUS.Enums.Active"
                  color="negative"
                  @click="handleDelete(props.row.bonus_code)"
                  >{{ $t("btn.cancel") }}</q-btn
                >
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
    <AddFreeRoundTimes />
  </div>
</template>

<script lang="ts" setup>
  import { reactive, computed, onMounted, ref } from "vue"
  import { CustomQTableProps, useQuasar, Notify } from "quasar"
  import { useRouter } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useEnv } from "@/hook/useEnv"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { getFreeRound, deleteFreeRound } from "@/api/freeRound"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"

  import { useExport } from "@/hook/useExport"
  import { usePermission } from "@/hook/usePermission"
  import { useSearch } from "@/hook/useSearch"
  import * as CURRENCY from "@/utils/constants/currency"
  import * as FREE_ROUND_STATUS from "@/utils/constants/freeRoundStatus"
  import AddFreeRoundTimes from "@/components/dialogs/AddFreeRoundTimes.vue"
  import { injectStrict } from "@/utils/injectTyped"
  import { EventBusKey } from "@/symbols"
  import { useQueryStore } from "@/stores/queryStore"
  import { storeToRefs } from "pinia"
  const { genTimeFormat } = useCommon()
  const eventbus = injectStrict(EventBusKey)

  const { permission } = usePermission()

  const router = useRouter()
  const { t } = useI18n()
  const $q = useQuasar()
  const { isAdminMode, isGeneralAgentMode, isAgentMode } = useEnv()

  const queryStore = useQueryStore()
  const { spinShow } = storeToRefs(queryStore)
  const { toggleSpinner } = queryStore

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true,
      useMemberAccount: true,
      useFreeRoundStatus: true,
      useCurrency: true,
      useFreeRoundProduct: true,
      useFreeRoundGame: true,
      useDatePicker: true,
      useTimePicker: true,
      customDateTimeLabelI18nKey: "table_header.valid_time"
    }

    return baseConfig
  })

  const tableColumn = computed<CustomQTableProps["columns"]>(() => {
    return [
      {
        name: "bonus_code",
        label: t("table_header.number"),
        field: "bonus_code",
        sortable: false,
        align: "center"
      },
      {
        name: "member_account",
        label: t("table_header.member_account"),
        field: "member_account",
        sortable: false,
        align: "center"
      },
      {
        name: "currency_id",
        label: t("table_header.currency"),
        field: "currency_id",
        sortable: false,
        align: "center"
      },
      {
        name: "status",
        label: t("table_header.status"),
        field: "status",
        sortable: false,
        align: "center"
      },
      {
        name: "product_name",
        label: t("table_header.product"),
        field: "product_name",
        sortable: false,
        align: "center"
      },
      {
        name: "game_name",
        label: t("table_header.game"),
        field: "game_name",
        sortable: false,
        align: "center"
      },
      {
        name: "rounds",
        label: t("table_header.given_time"),
        field: "rounds",
        sortable: false,
        align: "center"
      },
      {
        name: "rounds_played",
        label: t("table_header.used"),
        field: "rounds_played",
        sortable: false,
        align: "center"
      },
      {
        name: "remark",
        label: t("table_header.remark"),
        field: "remark",
        sortable: false,
        align: "center"
      },
      {
        name: "begin_date",
        label: t("table_header.valid_time"),
        field: "begin_date",
        sortable: false,
        align: "center"
      },
      {
        name: "update_at",
        label: t("table_header.modify_time"),
        field: "update_at",
        sortable: false,
        align: "center"
      },
      {
        name: "created_at",
        label: t("table_header.created_on"),
        field: "created_at",
        sortable: false,
        align: "center"
      },
      {
        name: "update_by",
        label: t("table_header.operator"),
        field: "update_by",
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
  })

  const tableData = ref<Response.GetFreeRoundItem[]>([])
  const totalSize = ref(1)

  const onSubmit = async (queryForm: any) => {
    console.log(queryForm)

    // 設置 loading 狀態
    toggleSpinner()

    try {
      tableData.value.length = 0
      totalSize.value = 0

      const params = {
        begin_date: queryForm.start ? Math.floor(queryForm.start / 1000) : undefined,
        currency_id: queryForm.currency,
        end_date: queryForm.end ? Math.floor(queryForm.end / 1000) : undefined,
        game_code: queryForm.freeRoundGame,
        member_account: queryForm.memberAccount,
        offset: queryForm.offset,
        product_code: queryForm.freeRoundProduct,
        size: queryForm.size,
        status: queryForm.freeRoundStatus
      }
      const res = await getFreeRound(params)
      console.log(res)
      if (res.data) {
        tableData.value.push(...res?.data?.list)
        totalSize.value = res?.data?.pagination?.total || 0
      }
    } catch (error) {
      console.error("查詢失敗:", error)
    } finally {
      // 結束 loading 狀態
      toggleSpinner()
    }
  }

  onMounted(() => {
    eventbus.on("handleAddFreeRoundTimesFinish", () => {
      onSubmit({})
    })
  })

  const handleDelete = async (bonus_code: string) => {
    const res = await deleteFreeRound(bonus_code)
    console.log(res)
    if (res.msg === "success") {
      Notify.create({
        message: t("message.cancellation_successful"),
        color: "positive"
      })
      // 重新加载数据
      await onSubmit({})
    }
  }

  const onAddTimes = () => {
    eventbus.emit("handleAddFreeRoundTimesShow", true)
  }
</script>
