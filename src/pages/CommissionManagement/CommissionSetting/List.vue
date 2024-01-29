<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onAdd">
            {{ $t("btn.add") }}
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
              <q-td key="group_name" :props="props">
                {{ props.row.group_name }}
              </q-td>
              <q-td key="settle_cycle" :props="props">
                {{ genTimeFormat(props.row.settle_cycle_start, "yyyy-MM-dd HH:mm") }}
                <span v-if="props.row.settle_cycle_end">
                  ~{{ genTimeFormat(props.row.settle_cycle_end, "yyyy-MM-dd HH:mm") }}
                </span>
              </q-td>

              <!-- 派發人數 -->
              <q-td key="commission_group" :props="props">
                {{ props.row.commission_group }}
              </q-td>

              <!-- 派發人數 -->
              <q-td key="reward_count" :props="props">
                {{ moneyFormat(props.row.reward_count) }}
              </q-td>

              <!-- 阻擋派發人數 -->
              <q-td key="block_reward_count" :props="props">
                {{ moneyFormat(props.row.block_count) }}
              </q-td>

              <!-- 派發方式 -->
              <q-td key="reward_type" :props="props">
                {{ $t(REWARD_TYPE.I18nKeys[props.row.distribute_type] || "common.unknow") }}
              </q-td>

              <q-td key="status" :props="props">
                <q-toggle v-model="props.row.status" color="green" :false-value="0" :true-value="1" keep-color />
              </q-td>

              <!-- 編輯 -->
              <q-td key="actions" :props="props">
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("btn.edit") }}</q-btn>
                <q-btn color="secondary" class="q-mr-xs" @click="onAdd">{{ $t("btn.copy") }}</q-btn>
                <q-btn color="red" class="q-mr-xs" @click="onTagSetting">{{ $t("common.delete") }}</q-btn>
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
  import { QTableProps } from "quasar"
  import { useRouter } from "vue-router"
  import { REWARD_TYPE } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getCommssionList } from "@/api/commissionManagement"

  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useCommissionGroup: true,
    useCurrency: true,
    useDatePicker: true,
    useMemberAccount: true,
    useStatus: true,
    useRewardType: true,
    useReset: true
  })

  let { search, tableData, totalSize } = useSearch(getCommssionList)
  const { genTimeFormat, moneyFormat } = useCommon()

  async function onSubmit(queryForm: any) {
    await search(queryForm)
  }

  const disabledDrag = ref(true)
  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "group_name",
      label: t("table_header.group_name"),
      field: "group_name",
      sortable: false,
      align: "center"
    },
    {
      name: "settle_cycle",
      label: t("table_header.settle_cycle"),
      field: "settle_cycle",
      sortable: false,
      align: "center"
    },
    {
      name: "commission_group",
      label: t("table_header.commission_group"),
      field: "commission_group",
      sortable: false,
      align: "center"
    },
    {
      name: "reward_count",
      label: t("table_header.reward_count"),
      field: "reward_count",
      sortable: false,
      align: "center"
    },
    {
      name: "block_reward_count",
      label: t("table_header.block_reward_count"),
      field: "block_reward_count",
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

  const router = useRouter()
  const onAction = (row: any) => {
    router.push({
      name: "CommissionSettingEdit",
      params: {
        id: row.id
      }
    })
  }

  function onAdd() {
    router.push({
      name: "CommissionSettingAdd"
    })
  }

  function onDragEnd() {
    console.log("drag end call api", tableData.value)
  }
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
