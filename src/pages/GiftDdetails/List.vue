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
              <q-td key="gift_type" :props="props">
                {{ $t(GIFT_TYPE.I18nKeys[props.row.gift_type as GIFT_TYPE.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="account" :props="props">
                {{ props.row.account }}
              </q-td>
              <q-td key="receive_status" :props="props">
                {{ $t(RECEIVE_STATUS.I18nKeys[props.row.receive_status as RECEIVE_STATUS.Enums] || "common.unknow") }}
              </q-td>
              <q-td key="created_at" :props="props">
                {{ props.row.created_at }}
              </q-td>
              <q-td key="time" :props="props">
                {{ props.row.time }}
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("common.detail") }}</q-btn>
                <q-btn color="red" @click="onRemove(props.row)">{{ $t("btn.cancel") }}</q-btn>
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
      <div>{{ dialogData.view.account }}</div>
    </template>
    <template #mainContent>
      <!-- 內容 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-4">{{ $t("table_header.gift_type_name") }} :</div>
        <div class="col-12 col-sm-8">
          <p>{{ $t(GIFT_TYPE.I18nKeys[dialogData.view.gift_type as GIFT_TYPE.Enums] || "common.unknow") }}</p>
        </div>
        <div class="col-12 col-sm-4">{{ $t("common.currency") }} :</div>
        <div class="col-12 col-sm-8">
          <p>{{ dialogData.view.currency }}</p>
        </div>
        <div class="col-12 col-sm-4">{{ $t("table_header.amount") }} :</div>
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

  import { getGiftDetailList, getGiftDetailListFake, getGiftDetail, updateGiftDetailStatus } from "@/api/giftDetail"
  import type { GetGiftDetailList } from "@/api/request.type"
  import type { giftDetailItem } from "@/api/response.type"
  import { GIFT_TYPE, RECEIVE_STATUS } from "@/utils/constants"

  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { useQueryStore } from "@/stores/queryStore"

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

  let { search, tableData, totalSize, tableTotal } = useSearch(getGiftDetailListFake)
  let catchQueryForm: GetGiftDetailList

  async function onSubmit(queryForm: GetGiftDetailList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const tableColumn: QTableProps["columns"] = [
    {
      name: "gift_type",
      label: t("table_header.gift_type_name"),
      field: "gift_type",
      sortable: false,
      align: "center"
    },
    {
      name: "account",
      label: t("table_header.account"),
      field: "account",
      sortable: false,
      align: "center"
    },
    {
      name: "receive_status",
      label: t("table_header.status"),
      field: "receive_status",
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
      name: "time",
      label: t("table_header.collection_time"),
      field: "time",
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
      account: string
      gift_type: number
      amount: number
      currency: string
    }
    remove: {
      id: number
    }
  }>({
    view: {
      id: 0,
      account: "",
      gift_type: 0,
      amount: 0,
      currency: ""
    },
    remove: { id: 0 }
  })
  const { dialog: viewDialog, openDialog: openViewDialog, loading: viewLoading } = useDialog()

  const onAction = (row: giftDetailItem) => {
    dialogData.view.id = row.id
    dialogData.view.account = row.account
    dialogData.view.gift_type = row.gift_type
    //暫時
    const currency_id = [1, 2, 3]
    const currency_labels = store.currencyList
      .filter((item) => currency_id.includes(item.value))
      .map((item) => item.label)
    dialogData.view.currency = currency_labels.join("/")
    openViewDialog()
    //end

    getDetail()
  }

  const getDetail = async () => {
    const res = await getGiftDetail(dialogData.view.id)
    if (res.code === 0) {
      // dialogData.view.account = res.data.account
      openViewDialog()
    }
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
