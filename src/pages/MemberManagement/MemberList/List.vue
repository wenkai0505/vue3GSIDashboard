<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onAdd" v-if="permission.edit">
            {{ $t("btn.add") }}
            <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
          </q-btn>
          <q-select
            v-model="currentCurrency"
            :options="queryStore.currencyList"
            outlined
            dense
            emit-value
            map-options
            color="primary"
            class="q-ml-md"
            style="min-width: 4.6875rem"
            :option-label="(item) => (item && item.label ? $t(`currency.${item.label}`) : item.value)"
          />
        </div>

        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="id"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <!-- 會員帳號 -->
              <q-td key="account" :props="props">
                {{ props.row.account }}
              </q-td>

              <!-- 推薦人 -->
              <q-td key="ref_account" :props="props">
                {{ props.row.ref_account || "-" }}
              </q-td>

              <!-- 最後登入 -->
              <q-td key="last_login" :props="props">
                {{ props.row.last_login ? genTimeFormat(props.row.last_login) : "-" }}
              </q-td>

              <!-- 註冊時間 -->
              <q-td key="created_at" :props="props">
                {{ props.row.created_at ? genTimeFormat(props.row.created_at) : "-" }}
              </q-td>

              <!-- 會員層級 -->
              <q-td key="member_level" :props="props"> {{ getLevel(props.row.member_level) }} </q-td>

              <!-- 餘額 -->
              <q-td key="balance" :props="props"> {{ getBalance(props.row.wallets) }} </q-td>

              <!-- 會員標籤 -->
              <q-td key="labels" :props="props">
                {{ props.row.labels }}
              </q-td>

              <!-- 啟/停用 -->
              <q-td key="enabled" :props="props">
                <q-toggle
                  v-model="props.row.enabled"
                  color="green"
                  disable
                  :false-value="false"
                  :true-value="true"
                  keep-color
                />
              </q-td>

              <!-- 帳號凍結 -->
              <q-td key="block" :props="props">
                <template v-if="props.row.block">
                  <q-btn flat text :ripple="false" color="red" :label="$t('common.frozen')" />
                </template>
                <template v-else>
                  <q-btn flat text :ripple="false" color="green" :label="$t('common.un_frozen')" />
                </template>
              </q-td>

              <!-- 編輯 -->
              <q-td key="actions" :props="props">
                <q-btn
                  flat
                  fab-mini
                  icon="settings"
                  color="secondary"
                  @click="onAction(props.row)"
                  :disable="!permission.edit"
                >
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.edit") }}</q-tooltip>
                </q-btn>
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
</template>

<script lang="ts" setup>
  import { reactive, computed, onMounted, watch, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"
  import { useRouter, useRoute } from "vue-router"

  import { SORT_BY } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getMemberList } from "@/api/member"
  import type { GetMemberList } from "@/api/request.type"
  import type { MemberItem } from "@/api/response.type"
  import { useQueryStore } from "@/stores/queryStore"
  import { useLanguageStore } from "@/stores/languageStore"
  import { usePermission } from "@/hook/usePermission"
  interface Wallet {
    currency_id: number
    balance: number
  }
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useEnableStatus: true,
    useFrozenStatus: true,
    useRecommender: true,
    useMemberTag: true,
    useDatePicker: true,
    customDateTimeLabelI18nKey: "table_header.registration_time",
    dateTimeIsUnnecessary: true
  })
  const currentCurrency = ref(0)

  const languageStore = useLanguageStore()
  const { search, tableData, totalSize } = useSearch(getMemberList)
  const { genTimeFormat, moneyFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberList) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => {
    const columns: QTableProps["columns"] = [
      {
        name: "account",
        label: t("table_header.member_account"),
        field: "account",
        sortable: false,
        align: "center"
      },
      {
        name: "ref_account",
        label: t("table_header.recommender"),
        field: "ref_account",
        sortable: false,
        align: "center"
      },
      {
        name: "last_login",
        label: t("table_header.last_login_time"),
        field: "last_login",
        sortable: false,
        align: "center"
      },
      {
        name: "created_at",
        label: t("table_header.registration_time"),
        field: "created_at",
        sortable: false,
        align: "center"
      },
      {
        name: "member_level",
        label: t("table_header.member_level"),
        field: "member_level",
        sortable: false,
        align: "center"
      },
      {
        name: "balance",
        label: t("common.balance"),
        field: "balance",
        sortable: false,
        align: "center"
      },
      {
        name: "labels",
        label: t("table_header.member_tag"),
        field: "labels",
        sortable: false,
        align: "center"
      },
      {
        name: "enabled",
        label: t("table_header.enable_or_disable"),
        field: "enabled",
        sortable: false,
        align: "center"
      },
      {
        name: "block",
        label: t("table_header.account_frozen"),
        field: "block",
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

    return permission.value.edit ? columns : columns.filter((column) => column.name !== "actions")
  })

  const router = useRouter()
  const onAction = (row: MemberItem) => {
    router.push({
      name: "MemberListEdit",
      params: {
        id: row.id
      }
    })
  }

  function onAdd() {
    router.push({
      name: "AddMemberSetting"
    })
  }
  const queryStore = useQueryStore()
  const { permission } = usePermission()

  onMounted(async () => {
    await queryStore.getMemberLevel()
    await queryStore.getCurrencyList()
    if (queryStore.currencyList.length > 0) {
      currentCurrency.value = queryStore.currencyList[0].value
    }
  })
  function getLevel(memberLevel: number) {
    for (const item of queryStore.memberLevel) {
      if (item.value === memberLevel) {
        return item.label
      }
    }
    return ""
  }
  function getBalance(wallets: Wallet[]) {
    const format = wallets?.find((item) => item.currency_id === currentCurrency.value)
    return moneyFormat(format?.balance) || ""
  }

  watch(
    () => languageStore.currentLanguageOption.backendKey,
    (val) => {
      queryStore.getMemberLevel()
    },
    { immediate: false }
  )
</script>
