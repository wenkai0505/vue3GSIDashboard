<template>
  <div class="q-pa-md">
    <!-- 銀行轉帳 -->
    <q-card-section>
      <div class="text-h6 text-grey-8">
        {{ $t("table_header.money_transfer") }}
        <q-btn
          color="main-color"
          outline
          class="float-right text-capitalize text-indigo-8 shadow-3"
          @click="handleOpenDialog"
          >{{ $t("btn.add") }} <q-icon class="q-ml-xs" size="xs" name="add_circle_outline"
        /></q-btn>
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

          <!-- 備註 -->
          <q-td key="action" :props="props">
            <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
            </q-btn>
            <q-btn flat fab-mini icon="delete" color="grey" @click="onAction(props.row)">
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
            <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
            </q-btn>
            <q-btn flat fab-mini icon="delete" color="grey" @click="onAction(props.row)">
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
          <q-td key="withdraw_wallet" :props="props">
            {{ props.row.withdraw_wallet }}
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
            <q-btn flat fab-mini icon="settings" color="secondary" @click="onAction(props.row)">
              <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
            </q-btn>
            <q-btn flat fab-mini icon="delete" color="grey" @click="onAction(props.row)">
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
      <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
    </q-card-actions>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  import { QTableProps } from "quasar"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { getBankSettingList, getElectronicWalletList, getVirtualCurrencyList } from "@/api/member"

  import type { GetBankSettingItem } from "@/api/request.type"
  import { CURRENCY_TYPE } from "@/utils/constants"
  const { isOpen, openDialog } = useDialog()
  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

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
      name: "withdraw_wallet",
      label: t("table_header.withdraw_wallet"),
      field: "withdraw_wallet",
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
  function handleOpenDialog() {
    console.log("handleOpenDialog")
    isOpen.value = true
  }
  function onAction() {
    console.log("onAction")
    isOpen.value = true
  }
  function onCancel() {
    router.push({ name: "MemberList" })
  }
  onMounted(() => {
    const id = route.params.id as string

    Promise.all([
      searchBankSettingList({ id: parseInt(id) }),
      searchElectronicWalletList({ id: parseInt(id) }),
      ,
      searchVirtualCurrencyList({ id: parseInt(id) })
    ])
  })
</script>
