<template>
  <div class="q-pa-md">
    <!-- 銀行轉帳 -->
    <q-card-section>
      <div class="text-h6 text-grey-8 row justify-between align-center">
        {{ $t("table_header.money_transfer") }}
      </div>
    </q-card-section>
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :rows="tableData.bank_transfer_list"
      :columns="bankTableColumn"
      row-key="id"
      table-header-class="bg-success"
    >
      <template #body="props">
        <q-tr>
          <q-td key="name" :props="props">
            {{ props.row.name }}
          </q-td>
          <q-td key="currency_code" :props="props">
            {{ props.row.currency_code }}
          </q-td>
          <q-td key="branch" :props="props">
            {{ props.row.branch }}
          </q-td>
          <q-td key="account_number" :props="props">
            {{ props.row.account_number }}
          </q-td>
          <q-td key="account_name" :props="props">
            {{ props.row.account_name }}
          </q-td>
          <q-td key="created_at" :props="props">
            {{ genTimeFormat(props.row.created_at, "yyyy-MM-dd HH:mm:ss") }}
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
      :rows="tableData.e_wallet_list"
      :columns="electronicWalletTableColumn"
      row-key="id"
      table-header-class="bg-success"
    >
      <template #body="props">
        <q-tr>
          <q-td key="name" :props="props">
            {{ props.row.name }}
          </q-td>
          <q-td key="currency_code" :props="props">
            {{ props.row.currency_code }}
          </q-td>
          <q-td key="branch" :props="props">
            {{ props.row.branch }}
          </q-td>
          <q-td key="account_number" :props="props">
            {{ props.row.account_number }}
          </q-td>
          <q-td key="account_name" :props="props">
            {{ props.row.account_name }}
          </q-td>
          <q-td key="created_at" :props="props">
            {{ genTimeFormat(props.row.created_at, "yyyy-MM-dd HH:mm:ss") }}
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
      <q-btn color="main-color" class="btnSubmit" @click="onCancel">{{ $t("btn.check") }}</q-btn>
    </q-card-actions>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, computed, onMounted } from "vue"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  import { CustomQTableProps } from "quasar"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { getWithdrawSettingList } from "@/api/member"
  import { useQueryStore } from "@/stores/queryStore"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const store = useQueryStore()
  const $q = useQuasar()

  const { search, tableData } = useSearch(getWithdrawSettingList)

  const { genTimeFormat } = useCommon()

  const bankTableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "name",
      label: t("table_header.bank_card_name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "currency_code",
      label: t("table_header.currency"),
      field: "currency_code",
      sortable: false,
      align: "center"
    },
    {
      name: "branch",
      label: t("table_header.bank"),
      field: "branch",
      sortable: false,
      align: "center"
    },
    {
      name: "account_number",
      label: t("table_header.card_number"),
      field: "account_number",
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
      name: "created_at",
      label: t("table_header.created_on"),
      field: "created_at",
      sortable: false,
      align: "center"
    }
  ])
  const electronicWalletTableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "name",
      label: t("table_header.bank_card_name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "currency_code",
      label: t("table_header.currency"),
      field: "currency_code",
      sortable: false,
      align: "center"
    },
    {
      name: "branch",
      label: t("table_header.bank"),
      field: "branch",
      sortable: false,
      align: "center"
    },
    {
      name: "account_number",
      label: t("table_header.card_number"),
      field: "account_number",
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
      name: "created_at",
      label: t("table_header.created_on"),
      field: "created_at",
      sortable: false,
      align: "center"
    }
  ])

  onMounted(() => {
    const id = route.params.id as string
    Promise.all([search({ id: parseInt(id) })])
  })

  function onCancel() {
    router.push({ name: "MemberList" })
  }
</script>
