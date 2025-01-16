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
              <q-td key="type" :props="props">
                {{ $t(GIFT_TYPE.I18nKeys[props.row.type as GIFT_TYPE.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(GIFT_RECEIVE_STATUS.I18nKeys[props.row.status as GIFT_RECEIVE_STATUS.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="created_at" :props="props">
                {{ format(new Date(props.row.created_at), "yyyy-MM-dd HH:MM:SS") }}
              </q-td>
              <q-td key="received_at" :props="props">
                <span v-if="props.row.status === 2">
                  {{ format(new Date(props.row.received_at), "yyyy-MM-dd HH:MM:SS") }}</span
                >
                <span v-else>-</span>
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("common.detail") }}</q-btn>
                <q-btn
                  color="red"
                  @click="onRemove(props.row)"
                  v-if="permission.edit"
                  :disable="props.row.status !== 1"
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
  </div>
  <!-- 彈窗 -->
  <dialog-comp v-model="viewDialog" :configs="dialogConfigs.view" :loading="viewLoading">
    <template #label>
      <div>{{ dialogData.view.member_account }}</div>
    </template>
    <template #mainContent>
      <!-- 內容 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-3">{{ $t("table_header.gift_type_name") }} :</div>
        <div class="col-12 col-sm-8">
          <p>{{ $t(GIFT_TYPE.I18nKeys[dialogData.view.type as GIFT_TYPE.Enums] || "common.unknow") }}</p>
        </div>
        <div class="col-12 col-sm-3">{{ $t("common.currency") }} :</div>
        <div class="col-12 col-sm-8">
          <p>{{ dialogData.view.currency }}</p>
        </div>
        <div class="col-12 col-sm-3" v-if="dialogData.view.status === 2">{{ $t("common.get_currency") }} :</div>
        <div class="col-12 col-sm-8" v-if="dialogData.view.status === 2">
          <p>{{ dialogData.view.recive_currency }}</p>
        </div>
        <div class="col-12 col-sm-3">{{ $t("table_header.amount") }} :</div>
        <div class="col-12 col-sm-8">
          <p>{{ dialogData.view.amount }}</p>
        </div>
      </div>
    </template>
  </dialog-comp>
  <!-- 取消彈窗 -->
  <dialog-comp v-model="removeDialog" :configs="dialogConfigs.remove" :loading="removeLoading">
    <template #mainContent>
      <div>{{ $t("table_header.cancel_gift_content") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { QTableProps } from "quasar"
  import { reactive, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"

  import { getGiftDetailList, updateGiftDetailStatus } from "@/api/giftDetail"
  import type { GetGiftDetailList } from "@/api/request.type"
  import type { giftDetailItem } from "@/api/response.type"
  import { GIFT_TYPE, GIFT_RECEIVE_STATUS, CURRENCY_TYPE } from "@/utils/constants"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { useQueryStore } from "@/stores/queryStore"
  import { format } from "date-fns"
  import { usePermission } from "@/hook/usePermission"

  const { permission } = usePermission()
  const { t } = useI18n()
  const $q = useQuasar()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useCurrency: true,
    useGiftType: true,
    useReceiveStatus: true,
    useDatePicker: true
  })
  const store = useQueryStore()

  onMounted(() => {
    store.getCurrencyList()
  })

  let { search, tableData, totalSize, tableTotal } = useSearch(getGiftDetailList)
  let catchQueryForm: GetGiftDetailList

  async function onSubmit(queryForm: GetGiftDetailList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const tableColumn: QTableProps["columns"] = [
    {
      name: "type",
      label: t("table_header.gift_type_name"),
      field: "type",
      sortable: false,
      align: "center"
    },
    {
      name: "member_account",
      label: t("table_header.account"),
      field: "member_account",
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
      name: "created_at",
      label: t("table_header.created_on"),
      field: "created_at",
      sortable: false,
      align: "center"
    },
    {
      name: "received_at",
      label: t("table_header.collection_time"),
      field: "received_at",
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
  const dialogConfigs = reactive<{ [key: string]: IDialogConfig }>({
    view: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.VIEW
    },
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleRemove
    }
  })
  const dialogData = reactive<{
    view: {
      id: number
      member_account: string
      type: number
      amount: number
      currency: string
      recive_currency: string
      recive_amount: number
      status: number
    }
    remove: {
      id: number
    }
  }>({
    view: {
      id: 0,
      member_account: "",
      type: 0,
      amount: 0,
      currency: "",
      recive_currency: "",
      recive_amount: 0,
      status: 0
    },
    remove: { id: 0 }
  })
  const { dialog: viewDialog, openDialog: openViewDialog, loading: viewLoading } = useDialog()

  const onAction = (row: giftDetailItem) => {
    console.log(row)
    dialogData.view.id = row.id
    dialogData.view.member_account = row.member_account
    dialogData.view.type = row.type

    const currency_id = row.options.currency
    const currency_labels = store.currencyList
      .filter((item) => currency_id.includes(item.value))
      .map((item) => t(item.label))
    dialogData.view.currency = currency_labels.join("/")

    dialogData.view.status = row.status
    if (row.status === 2) {
      const rcurrency = store.currencyList.filter((item) => item.value === row.recevied.currency_id) // 找到符合的物件

      dialogData.view.recive_currency = t(rcurrency[0].label)
      dialogData.view.amount = row.recevied.amount
    } else {
      dialogData.view.amount = row.options.amount[0]
    }

    openViewDialog()
  }

  const {
    dialog: removeDialog,
    openDialog: openRemoveDialog,
    loading: removeLoading,
    openLoading: openRemoveLoading,
    closeLoading: closeRemoveLoading,
    closeDialog: closeRemove
  } = useDialog()

  function onRemove(row: giftDetailItem) {
    dialogData.remove.id = row.id
    openRemoveDialog(row.id)
  }

  async function handleRemove() {
    openRemoveLoading()

    const res = await updateGiftDetailStatus(dialogData.remove.id)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      onSubmit(catchQueryForm)
      closeRemoveLoading()
      closeRemove()
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 1000
      })
    }
  }
</script>
