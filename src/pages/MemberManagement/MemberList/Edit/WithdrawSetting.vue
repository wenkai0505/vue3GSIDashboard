<template>
  <div class="q-pa-md">
    <!-- 銀行轉帳 -->
    <q-card-section>
      <div class="text-h6 text-grey-8 row justify-between align-center">
        {{ $t("table_header.money_transfer") }}
        <q-btn color="main-color" outline class="" @click="onAdd">
          {{ $t("btn.add") }}
          <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
        </q-btn>
      </div>
    </q-card-section>
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :rows="bankSettingTableData"
      :columns="bankTableColumn"
      row-key="id"
      table-header-class="bg-success"
    >
      <template #body="props">
        <q-tr>
          <!-- NO. -->
          <q-td key="id" :props="props">
            {{ props.row.id }}
          </q-td>
          <q-td key="bank" :props="props">
            {{ props.row.bank }}
          </q-td>
          <q-td key="card_number" :props="props">
            {{ props.row.card_number }}
          </q-td>
          <q-td key="currency" :props="props">
            {{ t(CURRENCY_TYPE.I18nKeys[props.row.currency]) }}
          </q-td>
          <q-td key="account_name" :props="props">
            {{ props.row.account_name }}
          </q-td>
          <q-td key="created_on" :props="props">
            {{ genTimeFormat(props.row.created_on) }}
          </q-td>

          <q-td key="frequently_used_accounts" :props="props">
            {{ props.row.frequently_used_accounts }}
          </q-td>

          <!-- 功能 -->
          <q-td key="action" :props="props">
            <q-btn flat fab-mini icon="settings" color="secondary" @click="onEdit(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
            </q-btn>
            <q-btn flat fab-mini icon="delete" color="grey" @click="onDelete(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
            </q-btn>
          </q-td>
        </q-tr>
      </template>

      <!-- 查無資料 -->
      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
    <!-- 電子錢包 -->
    <q-card-section>
      <div class="text-h6 text-grey-8">
        {{ $t("table_header.electronic_wallet") }}
      </div>
    </q-card-section>
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :rows="electronicWalletTableData"
      :columns="electronicWalletTableColumn"
      row-key="id"
      table-header-class="bg-success"
    >
      <template #body="props">
        <q-tr>
          <!-- NO. -->
          <q-td key="id" :props="props">
            {{ props.row.id }}
          </q-td>
          <q-td key="payment_provider" :props="props">
            {{ props.row.payment_provider }}
          </q-td>
          <q-td key="wallet_address" :props="props">
            {{ props.row.wallet_address }}
          </q-td>

          <q-td key="currency" :props="props">
            {{ t(CURRENCY_TYPE.I18nKeys[props.row.currency]) }}
          </q-td>
          <q-td key="verify_information" :props="props">
            {{ props.row.verify_information }}
          </q-td>
          <q-td key="created_on" :props="props">
            {{ genTimeFormat(props.row.created_on) }}
          </q-td>
          <q-td key="frequently_used_accounts" :props="props">
            {{ props.row.frequently_used_accounts }}
          </q-td>
          <q-td key="action" :props="props">
            <q-btn flat fab-mini icon="settings" color="secondary" @click="onEdit(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
            </q-btn>
            <q-btn flat fab-mini icon="delete" color="grey" @click="onDelete(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
            </q-btn>
          </q-td>
        </q-tr>
      </template>

      <!-- 查無資料 -->
      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
    <!-- 虛擬貨幣 -->
    <q-card-section>
      <div class="text-h6 text-grey-8">
        {{ $t("table_header.virtual_currency") }}
      </div>
    </q-card-section>
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :rows="virtualCurrencyTableData"
      :columns="virtualCurrencyTableColumn"
      row-key="id"
      table-header-class="bg-success"
    >
      <template #body="props">
        <q-tr>
          <!-- NO. -->
          <q-td key="id" :props="props">
            {{ props.row.id }}
          </q-td>
          <q-td key="withdrawal_wallet" :props="props">
            {{ props.row.withdrawal_wallet }}
          </q-td>
          <q-td key="wallet_address" :props="props">
            {{ props.row.wallet_address }}
          </q-td>
          <q-td key="currency" :props="props">
            {{ t(CURRENCY_TYPE.I18nKeys[props.row.currency]) }}
          </q-td>
          <q-td key="verify_information" :props="props">
            {{ props.row.verify_information }}
          </q-td>
          <q-td key="created_on" :props="props">
            {{ genTimeFormat(props.row.created_on) }}
          </q-td>
          <q-td key="frequently_used_accounts" :props="props">
            {{ props.row.frequently_used_accounts }}
          </q-td>
          <q-td key="action" :props="props">
            <q-btn flat fab-mini icon="settings" color="secondary" @click="onEdit(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
            </q-btn>
            <q-btn flat fab-mini icon="delete" color="grey" @click="onDelete(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
            </q-btn>
          </q-td>
        </q-tr>
      </template>

      <!-- 查無資料 -->
      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
    <q-card-actions class="q-py-md" align="center">
      <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
        {{ $t("btn.cancel") }}
      </q-btn>
      <q-btn color="main-color" class="btnSubmit">{{ $t("btn.check") }}</q-btn>
    </q-card-actions>
  </div>

  <!-- 新增彈窗 -->
  <dialog-comp v-model="addDialog" :configs="dialogConfigs.add" :loading="addLoading">
    <template #mainContent>
      <div class="row q-col-gutter-md">
        <!-- 取款方式 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.add.type"
            :options="dropdownData.withdrawStatus"
            emit-value
            :label="`* ${$t('query_params.withdraw_status')}`"
            map-options
            outlined
            dense
          />
        </div>

        <!-- 銀行 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.bankName"
            type="text"
            class=""
            outlined
            :label="`* ${$t('common.bank')}`"
          />
        </div>

        <!-- 分行 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.subBankName"
            type="text"
            class=""
            outlined
            :label="`* ${$t('common.sub_bank')}`"
          />
        </div>

        <!-- 卡號 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.cardNumber"
            type="text"
            class=""
            outlined
            :label="`* ${$t('common.card_number')}`"
          />
        </div>

        <!-- 幣別 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.add.currency"
            :options="dropdownData.currencyList"
            dense
            emit-value
            :label="`* ${$t('common.currency')}`"
            map-options
            outlined
          />
        </div>

        <!-- 帳戶名稱 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.accountName"
            type="text"
            class=""
            outlined
            :label="`* ${$t('common.account_name')}`"
          />
        </div>
      </div>
    </template>
  </dialog-comp>

  <!-- 編輯彈窗 -->
  <dialog-comp v-model="editDialog" :configs="dialogConfigs.edit" :loading="editLoading">
    <template #mainContent>
      <div class="row q-col-gutter-md">
        <!-- 取款方式 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.edit.type"
            :options="dropdownData.withdrawStatus"
            emit-value
            :label="`* ${$t('query_params.withdraw_status')}`"
            map-options
            outlined
          />
        </div>

        <!-- 銀行 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.bankName"
            type="text"
            class=""
            outlined
            :label="`* ${$t('common.bank')}`"
          />
        </div>

        <!-- 分行 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.subBankName"
            type="text"
            class=""
            outlined
            :label="`* ${$t('common.sub_bank')}`"
          />
        </div>

        <!-- 卡號 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.cardNumber"
            type="text"
            class=""
            outlined
            :label="`* ${$t('common.card_number')}`"
          />
        </div>

        <!-- 幣別 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.edit.currency"
            :options="dropdownData.currencyList"
            dense
            emit-value
            :label="`* ${$t('common.currency')}`"
            map-options
            outlined
          />
        </div>

        <!-- 帳戶名稱 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.accountName"
            type="text"
            class=""
            outlined
            :label="`* ${$t('common.account_name')}`"
          />
        </div>
      </div>
    </template>
  </dialog-comp>

  <!-- 刪除彈窗 -->
  <dialog-comp v-model="deleteDialog" :configs="dialogConfigs.delete" :loading="deleteLoading" />
</template>

<script lang="ts" setup>
  import { reactive, computed, onMounted } from "vue"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  import { QTableProps } from "quasar"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { getBankSettingList, getElectronicWalletList, getVirtualCurrencyList } from "@/api/member"
  import DialogComp from "@/components/dialogs/index.vue"
  import { useQueryStore } from "@/stores/queryStore"
  import { WITHDRAW_STATUS, CURRENCY_TYPE } from "@/utils/constants"

  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import type { bankSettingItem, AddWithdraw, EditWithdraw, DeleteWithdraw } from "@/api/response.type"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const store = useQueryStore()
  const $q = useQuasar()

  const { search: searchBankSettingList, tableData: bankSettingTableData } = useSearch(getBankSettingList)
  const { search: searchElectronicWalletList, tableData: electronicWalletTableData } =
    useSearch(getElectronicWalletList)
  const { search: searchVirtualCurrencyList, tableData: virtualCurrencyTableData } = useSearch(getVirtualCurrencyList)

  const { genTimeFormat, moneyFormat } = useCommon()

  const bankTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "id",
      label: t("table_header.id"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "bank",
      label: t("table_header.bank"),
      field: "bank",
      sortable: false,
      align: "center"
    },
    {
      name: "card_number",
      label: t("table_header.card_number"),
      field: "card_number",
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
      name: "account_name",
      label: t("table_header.account_name"),
      field: "account_name",
      sortable: false,
      align: "center"
    },
    {
      name: "created_on",
      label: t("table_header.created_on"),
      field: "created_on",
      sortable: false,
      align: "center"
    },
    {
      name: "frequently_used_accounts",
      label: t("table_header.frequently_used_accounts"),
      field: "frequently_used_accounts",
      sortable: false,
      align: "center"
    },
    {
      name: "action",
      label: t("table_header.action"),
      field: "action",
      sortable: false,
      align: "center"
    }
  ])
  const electronicWalletTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "id",
      label: t("table_header.id"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "payment_provider",
      label: t("table_header.payment_provider"),
      field: "payment_provider",
      sortable: false,
      align: "center"
    },
    {
      name: "wallet_address",
      label: t("table_header.wallet_address"),
      field: "wallet_address",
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
      name: "verify_information",
      label: t("table_header.verify_information"),
      field: "verify_information",
      sortable: false,
      align: "center"
    },
    {
      name: "created_on",
      label: t("table_header.created_on"),
      field: "created_on",
      sortable: false,
      align: "center"
    },
    {
      name: "frequently_used_accounts",
      label: t("table_header.frequently_used_accounts"),
      field: "frequently_used_accounts",
      sortable: false,
      align: "center"
    },
    {
      name: "action",
      label: t("table_header.action"),
      field: "action",
      sortable: false,
      align: "center"
    }
  ])
  const virtualCurrencyTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "id",
      label: t("table_header.id"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "withdrawal_wallet",
      label: t("table_header.withdrawal_wallet"),
      field: "withdrawal_wallet",
      sortable: false,
      align: "center"
    },
    {
      name: "wallet_address",
      label: t("table_header.wallet_address"),
      field: "wallet_address",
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
      name: "verify_information",
      label: t("table_header.verify_information"),
      field: "verify_information",
      sortable: false,
      align: "center"
    },
    {
      name: "created_on",
      label: t("table_header.created_on"),
      field: "created_on",
      sortable: false,
      align: "center"
    },
    {
      name: "frequently_used_accounts",
      label: t("table_header.frequently_used_accounts"),
      field: "frequently_used_accounts",
      sortable: false,
      align: "center"
    },
    {
      name: "action",
      label: t("table_header.action"),
      field: "action",
      sortable: false,
      align: "center"
    }
  ])

  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    add: {
      dialogLabelI18nKey: "common.add_withdrawal_method",
      type: DialogType.ADD,
      useActions: true,
      submitFunction: handleAdd
    },
    edit: {
      dialogLabelI18nKey: "common.edit_withdrawal_method",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleEdit
    },
    delete: {
      dialogLabelI18nKey: "common.sure_to_delete_withdrawal_method",
      type: DialogType.CONFIRM,
      useActions: true,
      submitFunction: handleDelete
    }
  })

  const dialogData = reactive({
    add: {} as AddWithdraw,
    edit: {} as EditWithdraw,
    delete: {} as DeleteWithdraw
  })

  const {
    dialog: addDialog,
    openDialog: openAddDialog,
    loading: addLoading,
    openLoading: openAddLoading,
    closeLoading: closeAddLoading
  } = useDialog()

  function onAdd() {
    dialogData.add.type = dropdownData.withdrawStatus[0].value
    dialogData.add.currency = dropdownData.currencyList[0].value
    openAddDialog()
  }

  function handleAdd() {
    console.log(dialogData.add)
    openAddLoading()

    // call api
    $q.notify({
      type: "positive",
      message: t("message.add_success"),
      position: "top",
      timeout: 300
    })

    closeAddLoading()
  }

  const {
    dialog: editDialog,
    openDialog: openEditDialog,
    loading: editLoading,
    openLoading: openEditLoading,
    closeLoading: closeEditLoading
  } = useDialog()

  async function onEdit(item: bankSettingItem) {
    dialogData.edit.id = item.id
    dialogData.edit.walletPath = ""
    dialogData.edit.currency = item.currency
    dialogData.edit.verifyInfo1 = ""
    dialogData.edit.verifyInfo2 = ""
    dialogData.edit.verifyInfo3 = ""

    openEditDialog(item)
  }

  function handleEdit() {
    console.log(dialogData.edit)
    openEditLoading()

    // call api
    $q.notify({
      type: "positive",
      message: t("message.edit_success"),
      position: "top",
      timeout: 300
    })

    closeEditLoading()
  }

  const {
    dialog: deleteDialog,
    openDialog: openDeleteDialog,
    loading: deleteLoading,
    openLoading: openDeleteLoading,
    closeLoading: closeDeleteLoading
  } = useDialog()

  function onDelete(item: bankSettingItem) {
    dialogData.delete.id = item.id
    openDeleteDialog(item)
  }

  function handleDelete() {
    console.log(dialogData.delete)
    openDeleteLoading()

    // call api
    $q.notify({
      type: "positive",
      message: t("message.delete_success"),
      position: "top",
      timeout: 300
    })

    closeDeleteLoading()
  }

  function onCancel() {
    router.push({ name: "MemberList" })
  }

  const dropdownData = reactive<{
    withdrawStatus: {
      label: string
      value: WITHDRAW_STATUS.Enums
    }[]
    currencyList: {
      label: string
      value: string
    }[]
  }>({
    withdrawStatus: [],
    currencyList: []
  })

  onMounted(() => {
    const id = route.params.id as string

    dropdownData.withdrawStatus.length = 0
    store.getWithdrawStatus()

    store.withdrawStatus.forEach((status) => {
      dropdownData.withdrawStatus.push({
        label: t((WITHDRAW_STATUS.I18nKeys as any)[status] || "common.unknow"),
        value: status
      })
    })

    dropdownData.currencyList.length = 0
    store.getCurrencyList()
    store.currencyList.forEach((currency) => {
      dropdownData.currencyList.push({
        label: currency,
        value: currency
      })
    })

    Promise.all([
      searchBankSettingList({ id: parseInt(id) }),
      searchElectronicWalletList({ id: parseInt(id) }),
      searchVirtualCurrencyList({ id: parseInt(id) })
    ])
  })
</script>
