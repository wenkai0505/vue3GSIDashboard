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
          row-key="id"
        >
          <template #body="props">
            <q-tr>
              <!-- 結算週期 -->
              <q-td key="settle_cycle" :props="props">
                {{ genTimeFormat(props.row.settle_cycle_start, "yyyy-MM-dd HH:mm") }}
                <span v-if="props.row.settle_cycle_end">
                  ~{{ genTimeFormat(props.row.settle_cycle_end, "yyyy-MM-dd HH:mm") }}
                </span>
              </q-td>

              <!-- 層級名稱 -->
              <q-td key="level_name" :props="props">
                {{ props.row.level_name }}
              </q-td>

              <!-- 晉級禮金人數 -->
              <q-td key="level_up_count" :props="props">
                {{ moneyFormat(props.row.level_up_count) }}
              </q-td>

              <!-- 生日禮金人數 -->
              <q-td key="birthday_count" :props="props">
                {{ moneyFormat(props.row.birthday_count) }}
              </q-td>

              <!-- 阻擋派發人數 -->
              <q-td key="block_count" :props="props">
                {{ moneyFormat(props.row.block_count) }}
              </q-td>

              <!-- 派發方式 -->
              <q-td key="reward_type" :props="props">
                {{ $t(REWARD_TYPE.I18nKeys[props.row.distribute_type] || "common.unknow") }}
              </q-td>

              <!-- 明細 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini icon="report" color="secondary" @click="onAction(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.modify_detail") }}</q-tooltip>
                </q-btn>
              </q-td>
            </q-tr>
          </template>

          <!-- 查無資料 -->
          <template #no-data>
            <div class="full-width row flex-center q-gutter-sm">{{ $t("common.detail") }}</div>
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"

  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { useCommon } from "@/hook/useCommon"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { REWARD_TYPE } from "@/utils/constants"
  import { getMemberLevelRewardDetail } from "@/api/member"
  import type { GetMemberLevelRewardDetail } from "@/api/request.type"
  import type { MemberLevelRewardDetailItem } from "@/api/response.type"

  const { t } = useI18n()
  const { genTimeFormat, moneyFormat } = useCommon()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useCurrency: true,
    everyColumnsClass: "col-12 col-sm-6 col-md-6 col-lg-2",
    useDatePicker: true,
    customDateTimeLabelI18nKey: "common.reward_range"
  })

  const { search, tableData, totalSize } = useSearch(getMemberLevelRewardDetail)

  async function onSubmit(queryForm: GetMemberLevelRewardDetail) {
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
      name: "level_up_count",
      label: t("table_header.level_up_count"),
      field: "level_up_count",
      sortable: false,
      align: "center"
    },
    {
      name: "birthday_count",
      label: t("table_header.birthday_count"),
      field: "birthday_count",
      sortable: false,
      align: "center"
    },
    {
      name: "block_count",
      label: t("table_header.block_reward_count"),
      field: "block_count",
      sortable: false,
      align: "center"
    },
    {
      name: "reward_type",
      label: t("table_header.reward_type"),
      field: "reward_type",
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

  const { isOpen } = useDialog()
  const onAction = (row: MemberLevelRewardDetailItem) => {
    console.log(row)
  }
</script>
