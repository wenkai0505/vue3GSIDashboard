<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start" v-if="permission.edit">
          <q-btn outline color="main-color" class="q-mr-md" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="archive" />
          </q-btn>

          <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onDistributeAll()">
            {{ $t("btn.distribute_all") }}
          </q-btn>
          <span style="align-items: center" class="q-flex"> {{ $t("common.sure_to_distribute_all_tip") }}</span>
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
              <q-td key="settle_cycle" :props="props">
                {{ genTimeFormat(props.row.start_date, "yyyy-MM-dd") }} -
                {{ genTimeFormat(props.row.end_date, "yyyy-MM-dd") }}
              </q-td>
              <q-td key="event_type" :props="props">
                {{ $t(EVENT_TYPE.I18nKeys[props.row.promotion_type as EVENT_TYPE.Enums]) }}
              </q-td>
              <q-td key="event_name" :props="props">
                {{ props.row.promotion_title }}
              </q-td>
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>
              <q-td key="wallet_type" :props="props">
                {{
                  props.row.wallet_type
                    ? $t(BONUS_WALLET_TYPE.I18nKeys[props.row.wallet_type as BONUS_WALLET_TYPE.Enums])
                    : "-"
                }}
              </q-td>
              <q-td key="reward_amount" :props="props">
                {{ props.row.amount }}
              </q-td>
              <q-td key="distribution_type" :props="props">
                <span v-if="props.row.is_auto">{{ $t(REWARD_TYPE.I18nKeys[REWARD_TYPE.Enums.Auto]) }}</span>
                <span v-else>{{ $t(REWARD_TYPE.I18nKeys[REWARD_TYPE.Enums.Manual]) }}</span>
              </q-td>
              <q-td key="tag" :props="props">
                {{ props.row.block_label_count }}
              </q-td>
              <q-td key="reason" :props="props">
                {{ $t(AUTO_PAYOUT_REASON.I18nKeys[props.row.reason as AUTO_PAYOUT_REASON.Enums]) }}
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(DISTRIBUTION_STATUS.I18nKeys[props.row.status as DISTRIBUTION_STATUS.Enums]) }}
              </q-td>
              <!-- 操作 -->
              <q-td key="operate" :props="props" v-if="permission.edit">
                <!-- Disabled when distrubution status not equal to not distributed  -->
                <q-btn
                  :disable="props.row.status !== DISTRIBUTION_STATUS.Enums.NotDistributed"
                  color="green"
                  class="q-mr-xs"
                  @click="onDistribute(props.row)"
                  >{{ $t("btn.distribute") }}</q-btn
                >
                <q-btn
                  color="red"
                  :disable="props.row.status !== DISTRIBUTION_STATUS.Enums.NotDistributed"
                  @click="onReject(props.row)"
                  >{{ $t("btn.reject") }}</q-btn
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
  </div>
  <!-- 派發彈窗 -->
  <dialog-comp v-model="distributeDialog" :configs="dialogConfigs.distribute" :loading="distributeLoading">
    <template #mainContent v-if="dialogReason === ''">
      <div>{{ $t("common.sure_to_distribute_event") }}</div>
      <div class="distribute-tip">{{ $t("common.distributed_cannot_cancel") }}</div>
    </template>
    <template #mainContent v-else>
      <span>{{ $t("common.this_offer_blocked_tip1") }}</span>
      <span class="distribute-tip">{{ dialogReason }}</span>
      <span>{{ $t("common.this_offer_blocked_tip2") }}</span>
    </template>
  </dialog-comp>
  <!-- 拒絕彈窗 -->
  <dialog-comp v-model="rejectDialog" :configs="dialogConfigs.reject" :loading="rejectLoading">
    <template #mainContent>
      <div>{{ $t("common.suto_to_reject_event") }}</div>
    </template>
  </dialog-comp>

  <!-- 全部派發 -->
  <dialog-comp v-model="distributeAllDialog" :configs="dialogConfigs.distributeAll" :loading="distributeAllLoading">
    <template #mainContent>
      <div>{{ $t("common.sure_to_distribute_all_event") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, computed, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { CustomQTableProps, useQuasar, Notify } from "quasar"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { usePromotionStore } from "@/stores/promotionStore"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import {
    getPromotionReviewList,
    rejectPromotionReviewItem,
    passPromotionReviewItem,
    passPromotionReviewItemAll
  } from "@/api/promotion"
  import type { GetPromotionList } from "@/api/request.type"
  import type { generalPromotionListItem } from "@/api/response.type"
  import {
    EVENT_TYPE,
    REWARD_TYPE,
    DISTRIBUTION_STATUS,
    AUTO_PAYOUT_REASON,
    BONUS_WALLET_TYPE
  } from "@/utils/constants"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { usePermission } from "@/hook/usePermission"
  import { useWalletBouns } from "@/hook/useWalletBouns"
  import { getPromotionExport } from "@/api/report"
  import * as XLSX from "xlsx"

  const { permission } = usePermission()
  const { walletSwitch } = useWalletBouns()
  const { t } = useI18n()
  const $q = useQuasar()
  const store = usePromotionStore()

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true,
      useEventName: true,
      useEventType: true,
      useCurrency: true,
      customDateTimeLabelI18nKey: "query_params.query_scope"
    }

    if (Object.keys(walletSwitch.value).length !== 0 || walletSwitch.value) {
      baseConfig.useWalletType = true
    }
    baseConfig.useDistributionStatus = true
    baseConfig.useDatePicker = true

    return baseConfig
  })

  let { search, tableData, totalSize } = useSearch(getPromotionReviewList)
  const { genTimeFormat } = useCommon()

  let catchQueryForm: GetPromotionList
  async function onSubmit(queryForm: GetPromotionList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => {
    const baseColumns: CustomQTableProps["columns"] = [
      {
        name: "settle_cycle",
        label: t("table_header.settle_cycle"),
        field: "settle_cycle",
        sortable: false,
        align: "center"
      },
      {
        name: "event_type",
        label: t("query_params.event_type"),
        field: "event_type",
        sortable: false,
        align: "center"
      },
      {
        name: "event_name",
        label: t("query_params.event_name"),
        field: "event_name",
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
        name: "currency",
        label: t("table_header.currency"),
        field: "currency",
        sortable: false,
        align: "center"
      },
      {
        name: "wallet_type",
        label: t("table_header.wallet_type"),
        field: "wallet_type",
        sortable: false,
        align: "center"
      },
      {
        name: "reward_amount",
        label: t("table_header.reward_amount"),
        field: "reward_amount",
        sortable: false,
        align: "center"
      },
      {
        name: "distribution_type",
        label: t("query_params.distribution_type"),
        field: "distribution_type",
        sortable: false,
        align: "center"
      },
      {
        name: "tag",
        label: t("table_header.tag"),
        field: "tag",
        sortable: false,
        align: "center"
      },
      {
        name: "reason",
        label: t("table_header.no_distribute_reason"),
        field: "reason",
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
        name: "operate",
        label: t("table_header.operate"),
        field: "operate",
        sortable: false,
        align: "center"
      }
    ]

    return walletSwitch.value ? baseColumns : baseColumns.filter((column) => column.name !== "wallet_type")
  })

  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    distribute: {
      dialogLabelI18nKey: "btn.distribute",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleDistribute
    },
    reject: {
      dialogLabelI18nKey: "btn.reject",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleReject
    },
    distributeAll: {
      dialogLabelI18nKey: "btn.distribute",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleDistributeAll
    }
  })
  const dialogDataId = ref(0)
  const dialogReason = ref("")

  const {
    dialog: distributeDialog,
    openDialog: openDistributeDialog,
    closeDialog: closeDistributeDialog,
    loading: distributeLoading,
    openLoading: openDistributeLoading,
    closeLoading: closeDistributeLoading
  } = useDialog()

  interface BlockLabel {
    name: string
  }
  function onDistribute(item: generalPromotionListItem) {
    dialogDataId.value = item.id
    dialogReason.value = ""
    const filteredData = tableData.value.filter((items: DataItem) => items.id === dialogDataId.value)

    if (filteredData[0].block_label.length > 0) {
      let tip = filteredData[0].block_label.map((label: BlockLabel) => label.name)
      console.log(tip)
      dialogReason.value = tip.join(", ")
    }

    openDistributeDialog(item)
  }
  async function handleDistribute() {
    try {
      openDistributeLoading()
      const { code, msg } = await passPromotionReviewItem(dialogDataId.value)
      console.log(code)

      if (code !== 0) {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
        return
      }

      onSubmit(catchQueryForm)
      $q.notify({
        type: "positive",
        message: t("message.distribute_success"),
        position: "top",
        timeout: 1000
      })

      closeDistributeDialog()
    } catch (error) {
      // used for error handling and avoid keep loading issue
      console.error("Error during distribution:", error)
      $q.notify({
        type: "negative",
        message: "error",
        position: "top",
        timeout: 3000
      })
    } finally {
      closeDistributeLoading()
    }
  }

  const {
    dialog: rejectDialog,
    openDialog: openRejectDialog,
    closeDialog: closeRejectDialog,
    loading: rejectLoading,
    openLoading: openRejectLoading,
    closeLoading: closeRejectLoading
  } = useDialog()

  function onReject(item: generalPromotionListItem) {
    dialogDataId.value = item.id
    openRejectDialog(item)
  }
  async function handleReject() {
    openRejectLoading()
    const { code, msg } = await rejectPromotionReviewItem(dialogDataId.value)
    if (code !== 0) {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 1000
      })
      return
    }
    onSubmit(catchQueryForm)
    $q.notify({
      type: "positive",
      message: t("message.distribute_success"),
      position: "top",
      timeout: 1000
    })
    closeRejectDialog()
    closeRejectLoading()
  }
  interface DataItem {
    id: number
    status: number
    block_label_count: number
    block_label: any[]
  }

  const {
    dialog: distributeAllDialog,
    openDialog: openDistributeAllDialog,
    closeDialog: closeDistributeAllDialog,
    loading: distributeAllLoading,
    openLoading: openDistributeAllLoading,
    closeLoading: closeDistributeAllLoading
  } = useDialog()

  function onDistributeAll() {
    openDistributeAllDialog()
  }

  // 匯出
  const onExport = async (params: GetPromotionList) => {
    const response: any = await getPromotionExport(params)
    if (!response?.status) {
      Notify.create({
        type: "negative",
        position: "top",
        message: `${response.msg}${response.code ? " (" + response.code + ")" : ""}`,
        icon: "warning",
        timeout: 1000
      })
    } else {
      if (Array.isArray(response.data.list) && response.data.list.length > 0) {
        const exportData = response.data.list
        const worksheet = XLSX.utils.json_to_sheet(exportData)
        const workbook = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(workbook, worksheet, "Promotions")

        const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" })
        const blob = new Blob([excelBuffer], { type: "application/octet-stream" })

        const link = document.createElement("a")
        link.href = URL.createObjectURL(blob)
        link.download = "promotion_export.xlsx"
        link.click()
      }
    }
  }

  async function handleDistributeAll() {
    const filteredData = tableData.value.filter((item: DataItem) => item.block_label_count === 0 && item.status === 0)
    const ids = filteredData.map((item: DataItem) => item.id)

    const sendData = {
      ids: ids
    }
    openDistributeAllLoading()
    /*待API完成
        const { code, msg } = await passPromotionReviewItemAll(sendData)
        if (code !== 0) {
          $q.notify({
            type: "negative",
            message: msg,
            position: "top",
            timeout: 1000
          })
          return
        }
        onSubmit(catchQueryForm)*/
    $q.notify({
      type: "positive",
      message: t("message.distribute_success"),
      position: "top",
      timeout: 1000
    })
    closeDistributeAllLoading()
    closeDistributeAllDialog()
  }
</script>

<style lang="scss" scoped>
  .distribute-tip {
    color: red;
  }
</style>
