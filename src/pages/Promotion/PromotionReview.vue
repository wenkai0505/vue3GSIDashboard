<template>
  <div class="q-pa-md">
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
              <q-td key="settle_cycle" :props="props">
                {{ genTimeFormat(props.row.settle_start, "yyyy-MM-dd") }} -
                {{ genTimeFormat(props.row.settle_end, "yyyy-MM-dd") }}
              </q-td>
              <q-td key="event_type" :props="props">
                {{ $t(EVENT_TYPE.I18nKeys[props.row.event_type as EVENT_TYPE.Enums]) }}
              </q-td>
              <q-td key="event_name" :props="props">
                {{ props.row.event_name }}
              </q-td>
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>
              <q-td key="reward_amount" :props="props">
                {{ props.row.reward_amount }}
              </q-td>
              <q-td key="distribution_type" :props="props">
                {{ $t(REWARD_TYPE.I18nKeys[props.row.distribution_type as REWARD_TYPE.Enums]) }}
              </q-td>
              <q-td key="tag" :props="props">
                {{ props.row.tag }}
              </q-td>
              <q-td key="remark" :props="props">
                {{ props.row.remark }}
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(DISTRIBUTION_STATUS.I18nKeys[props.row.status as DISTRIBUTION_STATUS.Enums]) }}
              </q-td>

              <!-- 編輯 -->
              <q-td key="operate" :props="props">
                <q-btn
                  color="green"
                  class="q-mr-xs"
                  :disable="props.row.status !== DISTRIBUTION_STATUS.Enums.NotDistributed"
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
        </q-table>
      </template>
    </query>
  </div>
  <!-- 派發彈窗 -->
  <dialog-comp v-model="distributeDialog" :configs="dialogConfigs.distribute" :loading="distributeLoading">
    <template #mainContent>
      <div>{{ $t("common.sure_to_distribute_event") }}</div>
      <div class="distribute-tip">{{ $t("common.distributed_cannot_cancel") }}</div>
    </template>
  </dialog-comp>
  <!-- 拒絕彈窗 -->
  <dialog-comp v-model="rejectDialog" :configs="dialogConfigs.reject" :loading="rejectLoading">
    <template #mainContent>
      <div>{{ $t("common.suto_to_reject_event") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, computed, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { usePromotionStore } from "@/stores"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getPromotionReviewList } from "@/api/promotion"
  import type { GetPromotionList } from "@/api/request.type"
  import type { generalPromotionListItem } from "@/api/response.type"
  import { EVENT_TYPE, REWARD_TYPE, DISTRIBUTION_STATUS } from "@/utils/constants"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const { t } = useI18n()
  const $q = useQuasar()
  const store = usePromotionStore()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useEventName: true,
    useEventType: true,
    useCurrency: true,
    useDistributionStatus: true,
    useEnableStatus: true,
    useDatePicker: true,
    customDateTimeLabelI18nKey: "query_params.query_scope"
  })

  let { search, tableData, totalSize } = useSearch(getPromotionReviewList)
  const { genTimeFormat } = useCommon()

  let catchQueryForm: GetPromotionList
  async function onSubmit(queryForm: GetPromotionList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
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
      name: "remark",
      label: t("table_header.remark"),
      field: "remark",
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
  ])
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
    }
  })
  const dialogDataId = ref(0)

  const {
    dialog: distributeDialog,
    openDialog: openDistributeDialog,
    loading: distributeLoading,
    openLoading: openDistributeLoading,
    closeLoading: closeDistributeLoading
  } = useDialog()

  function onDistribute(item: generalPromotionListItem) {
    dialogDataId.value = item.id
    openDistributeDialog(item)
  }
  async function handleDistribute() {
    openDistributeLoading()
    // call api
    await store.distributePromotion(dialogDataId.value)
    onSubmit(catchQueryForm)
    $q.notify({
      type: "positive",
      message: t("message.distribute_success"),
      position: "top",
      timeout: 300
    })
    closeDistributeLoading()
  }

  const {
    dialog: rejectDialog,
    openDialog: openRejectDialog,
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
    // call api
    await store.rejectPromotion(dialogDataId.value)
    onSubmit(catchQueryForm)
    $q.notify({
      type: "positive",
      message: t("message.distribute_success"),
      position: "top",
      timeout: 300
    })
    closeRejectLoading()
  }
</script>

<style lang="scss" scoped>
  .distribute-tip {
    color: red;
  }
</style>
