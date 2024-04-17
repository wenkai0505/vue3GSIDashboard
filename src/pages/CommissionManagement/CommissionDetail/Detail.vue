<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start m-12-t">
          <q-btn outline color="main-color" @click="onDistributeAll">
            {{ $t("btn.distribute_all") }}
            <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
          </q-btn>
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
              <!-- 会员账号 -->
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>

              <!-- 币别 -->
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>

              <!-- 有效投注 -->
              <q-td key="validate_bet" :props="props">
                {{ moneyFormat(props.row.validate_bet) }}
              </q-td>

              <!-- 比例 -->
              <q-td key="ratio" :props="props">
                {{ props.row.ratio }}
              </q-td>
              <!-- 派發人數 -->
              <q-td key="commission_amount" :props="props">
                {{ moneyFormat(props.row.commission_amount) }}
              </q-td>

              <!-- 阻擋派發標籤 -->
              <q-td key="block_send_tag" :props="props">
                {{ props.row.block_send_tag }}
              </q-td>

              <q-td key="dispatch_date" :props="props">
                {{ genTimeFormat(props.row.dispatch_date, "yyyy-MM-dd HH:mm") }}
              </q-td>

              <!-- 状态 -->
              <q-td key="status" :props="props">
                {{ props.row.status }}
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
  import { CustomQTableProps, useQuasar } from "quasar"
  import { useRoute, useRouter } from "vue-router"
  import { REWARD_TYPE } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getCommssionDetail, postCommssionDetailDistributeAll } from "@/api/commissionManagement"
  import type { postCommssionDistributeAll } from "@/api/request.type"
  const $q = useQuasar()
  const route = useRoute()
  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    usePagination: true
  })

  let { search, tableData, totalSize } = useSearch(getCommssionDetail)
  const { genTimeFormat, moneyFormat } = useCommon()

  async function onSubmit(queryForm: any) {
    await search(queryForm)
  }

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "member_account",
      label: t("query_params.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "currency",
      label: t("query_params.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "validate_bet",
      label: t("table_header.validate_bet"),
      field: "validate_bet",
      sortable: false,
      align: "center"
    },
    {
      name: "ratio",
      label: t("table_header.ratio"),
      field: "ratio",
      sortable: false,
      align: "center"
    },
    {
      name: "commission_amount",
      label: t("table_header.commission_amount"),
      field: "commission_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "block_send_tag",
      label: t("common.block_send_tag"),
      field: "block_send_tag",
      sortable: false,
      align: "center"
    },
    {
      name: "dispatch_date",
      label: t("table_header.dispatch_date"),
      field: "dispatch_date",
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
      label: t("table_header.actions"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  async function onDistributeAll() {
    const payload: postCommssionDistributeAll = {
      id: route.params.id as string,
      currency_id: route.query.currency as string,
      dispatch_type: route.query.rewardType as string
    }
    try {
      await postCommssionDetailDistributeAll(payload)
      $q.notify({
        type: "positive",
        message: t("message.distributed_success"),
        position: "top",
        timeout: 300
      })
    } catch {
      $q.notify({
        type: "negative",
        message: t("message.distributed_failed"),
        position: "top",
        timeout: 300
      })
    }
  }
</script>

<style scoped>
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

  ::v-deep(.custom-hide) {
    display: none;
  }
  .m-12-t {
    margin-top: -1rem;
  }
</style>
