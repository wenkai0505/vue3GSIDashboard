<template>
  <SubPage action-label-i18n-key="menu.send_rewards_list" :custom-back-func="onBack" />

  <q-table
    square
    hide-pagination
    :rows-per-page-options="[0]"
    :rows="tableData"
    :columns="tableColumn"
    row-key="id"
    class="q-mt-md"
  >
    <template #body="props">
      <q-tr>
        <!-- 會員帳號 -->
        <q-td key="member_account" :props="props">
          {{ props.row.member_account }}
        </q-td>

        <!-- 層級名稱 -->
        <q-td key="member_level" :props="props">
          {{ $t(MEMBER_LEVEL.I18nKeys[props.row.member_level] || "common.unknow") }}
        </q-td>

        <!-- 禮金類型 -->
        <q-td key="gift_type" :props="props">
          {{ $t(GIFT_TYPE.I18nKeys[props.row.gift_type] || "common.unknow") }}
        </q-td>

        <!-- 幣別 -->
        <q-td key="currency" :props="props">
          {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency] || "common.unknow") }}
        </q-td>

        <!-- 禮金 -->
        <q-td key="amount" :props="props">
          {{ moneyFormat(props.row.amount) }}
        </q-td>

        <!-- 阻擋派發標籤 -->
        <q-td key="block_tags_num" :props="props">
          {{ moneyFormat(props.row.block_tags_num) }}
        </q-td>

        <!-- 狀態 -->
        <q-td key="status" :props="props">
          <span :class="filterClass(props.row).classList">{{ $t(filterClass(props.row).i18nKey) }}</span>
        </q-td>

        <!-- 功能 -->
        <q-td key="actions" :props="props">
          <q-btn
            v-if="props.row.status === REWARD_STATUS.Enums.Pending"
            flat
            fab-mini
            icon="outbox"
            color="secondary"
            @click="onAction(props.row)"
          >
            <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.force_send") }}</q-tooltip>
          </q-btn>
        </q-td>
      </q-tr>
    </template>

    <!-- 查無資料 -->
    <template #no-data>
      <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
    </template>
  </q-table>

  <!-- 強制發送彈窗 -->
  <dialog-comp v-model="forceSendDialog" :configs="dialogConfigs.forceSend" :loading="forceSendLoading" />
</template>

<script lang="ts" setup>
  import { PropType, reactive, computed, defineProps, defineEmits } from "vue"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"

  import SubPage from "layouts/SubPage/Index.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useDialog } from "@/hook/useDialog"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import DialogComp from "@/components/dialogs/index.vue"
  import { CURRENCY_TYPE, MEMBER_LEVEL, GIFT_TYPE, REWARD_STATUS } from "@/utils/constants"
  import type { MemberLevelRewardDetailsItem } from "@/api/response.type"

  const $q = useQuasar()
  const { t } = useI18n()
  const { moneyFormat } = useCommon()

  const props = defineProps({
    tableData: {
      type: Object as PropType<MemberLevelRewardDetailsItem[]>,
      required: false,
      default: () => []
    }
  })

  interface IFilterStatus {
    classList: string
    i18nKey: string
  }
  function filterClass(item: MemberLevelRewardDetailsItem): IFilterStatus {
    switch (item.status) {
      case REWARD_STATUS.Enums.Done:
        return {
          classList: "text-blue",
          i18nKey: "common.send_success"
        }
      case REWARD_STATUS.Enums.Pending:
        return {
          classList: "text-negative",
          i18nKey: "common.send_pending"
        }
      default:
        return {
          classList: "",
          i18nKey: "common.unknown"
        }
    }
  }

  const emit = defineEmits(["changeId"])

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "member_level",
      label: t("table_header.level_name"),
      field: "member_level",
      sortable: false,
      align: "center"
    },
    {
      name: "gift_type",
      label: t("table_header.gift_type"),
      field: "gift_type",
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
      name: "amount",
      label: t("table_header.amount"),
      field: "amount",
      sortable: false,
      align: "center"
    },
    {
      name: "block_tags_num",
      label: t("table_header.block_tags_num"),
      field: "block_tags_num",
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
      name: "actions",
      label: t("table_header.function"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  const onBack = () => {
    emit("changeId", 0)
  }

  const dialogConfigs = reactive<{ forceSend: IDialogConfig }>({
    forceSend: {
      dialogLabelI18nKey: "common.sure_to_force_send_reward",
      type: DialogType.CONFIRM,
      useActions: true,
      submitFunction: handleForceSend
    }
  })
  const dialogData = reactive({
    forceSend: {
      id: 0
    }
  })
  const {
    dialog: forceSendDialog,
    openDialog: openForceSendDialog,
    loading: forceSendLoading,
    openLoading: openForceSendLoading,
    closeLoading: closeForceSendLoading
  } = useDialog()

  function onAction(item: MemberLevelRewardDetailsItem) {
    dialogData.forceSend.id = item.id
    openForceSendDialog(item)
  }

  function handleForceSend() {
    openForceSendLoading()

    // call api
    $q.notify({
      type: "positive",
      message: t("message.distribute_success"),
      position: "top",
      timeout: 300
    })

    closeForceSendLoading()
  }
</script>
