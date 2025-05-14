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
              <q-td key="period" :props="props">
                {{ props.row.period }}
              </q-td>
              <!-- <q-td key="settlement_time" :props="props">
                {{ parseDate(props.row.settlement_time) }}
              </q-td>-->
              <q-td key="currency_id" :props="props">
                {{ $t(CURRENCY_TYPE.I18nKeys[props.row.currency_id as CURRENCY_TYPE.Enums]) || "" }}
              </q-td>
              <q-td key="status" :props="props">
                <span v-if="props.row.status === 0">{{ $t("common.unpublished") }}</span>
                <span v-else>{{ $t("common.published") }}</span>
              </q-td>
              <!-- 明細 -->
              <q-td key="actions" :props="props">
                <q-btn color="light-blue" class="q-mr-xs" @click="onAction(props.row)">{{ $t("common.detail") }}</q-btn>
                <q-btn color="green" v-if="props.row.status === 0" class="q-mr-xs" @click="onPost(props.row)">{{
                  $t("btn.publish")
                }}</q-btn>
                <q-btn color="red" v-else class="q-mr-xs" @click="onCancelPost(props.row)">{{
                  $t("btn.unpublish")
                }}</q-btn>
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
  import { reactive, ref, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { CustomQTableProps } from "quasar"
  import { useRoute, useRouter } from "vue-router"
  import { SEND_TYPE, CURRENCY_TYPE, REFERRAL_COMMISSION_STATUS, LANGUAGE_TYPE } from "@/utils/constants"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getShareholdersDetailList } from "@/api/shareholdersSetting"

  const { t, locale } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useCurrency: true,
    /*useRewardType: true,*/
    useDatePicker: true
  })
  let { search, tableData, totalSize } = useSearch(getShareholdersDetailList)
  const { parseDate, moneyFormat } = useCommon()
  const status = ref({
    currency: "",
    rewardType: 0
  })

  async function onSubmit(queryForm: any) {
    status.value = queryForm
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "period",
      label: t("table_header.settle_cycle"),
      field: "period",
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
      label: t("table_header.publication_status"),
      field: "status",
      sortable: false,
      align: "center"
    },

    {
      name: "actions",
      label: t("table_header.actions"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  const route = useRoute()
  const router = useRouter()
  const onAction = (row: any) => {
    const { start, end } = route.query
    const { currency, rewardType } = status.value
    //const currency = row.currency
    const payout_method = row.payout_method
    router.push({
      name: "ShareholdersDetail",
      params: {
        id: row.id
      },
      query: {
        currency,
        payout_method,
        start,
        end
      }
    })
  }
  const onPost = (row: any) => {}
  const onCancelPost = (row: any) => {}
</script>

<style lang="scss" scoped>
  // 調整disable樣式
  .drag-container {
    opacity: 1 !important;

    .drag-icon {
      font-size: 30px;
      cursor: pointer !important;
    }
  }

  ::v-deep([disabled]) * {
    cursor: default !important;
  }
</style>
