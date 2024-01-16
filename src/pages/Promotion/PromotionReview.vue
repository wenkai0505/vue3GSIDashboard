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
              <q-td key="settle_cycle" :props="props">
                {{ genTimeFormat(props.row.settle_start, "yyyy-MM-dd") }} -
                {{ genTimeFormat(props.row.settle_end, "yyyy-MM-dd") }}
              </q-td>
              <q-td key="event_type" :props="props">
                {{ props.row.event_type }}
              </q-td>
              <q-td key="event_name" :props="props">
                {{ props.row.event_name }}
              </q-td>
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>
              <q-td key="reward_amount" :props="props">
                {{ props.row.reward_amount }}
              </q-td>
              <q-td key="distribution_type" :props="props">
                {{ props.row.distribution_type }}
              </q-td>
              <q-td key="tag" :props="props">
                {{ props.row.tag }}
              </q-td>
              <q-td key="remark" :props="props">
                {{ props.row.remark }}
              </q-td>
              <q-td key="status" :props="props">
                {{ props.row.status }}
              </q-td>

              <!-- 編輯 -->
              <q-td key="operate" :props="props">
                <q-btn
                  color="green"
                  class="q-mr-xs"
                  @click="onAction(props.row)"
                  :disable="props.row.status === '已派發'"
                  >{{ $t("btn.distribute") }}</q-btn
                >
                <q-btn color="red" @click="onTagSetting" :disable="props.row.status === '已派發'">{{
                  $t("btn.reject")
                }}</q-btn>
              </q-td>
            </q-tr>
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"

  import { SORT_BY } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getPromotionReviewList } from "@/api/generalPromotionReview"
  import type { GetPromotionList } from "@/api/request.type"
  import type { generalPromotionListItem } from "@/api/response.type"
  import { VueDraggableNext } from "vue-draggable-next"

  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useCurrency: true,
    useEventName: true,
    useEventType: true,
    useDistributionStatus: true,
    customDateTimeLabelI18nKey: "query_params.query_scope"
  })

  let { search, tableData, totalSize } = useSearch(getPromotionReviewList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetPromotionList) {
    await search(queryForm)
  }

  const disabledDrag = ref(true)

  const tableColumn: QTableProps["columns"] = [
    {
      name: "settle_cycle",
      label: t("table_header.settle_cycle"),
      field: "settle_cycle",
      sortable: false,
      align: "center"
    },
    {
      name: "event_type",
      label: t("query_params.event_type"),
      field: "event_type",
      sortable: false,
      align: "center"
    },
    {
      name: "event_name",
      label: t("query_params.event_name"),
      field: "event_name",
      sortable: false,
      align: "center"
    },
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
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
      name: "reward_amount",
      label: t("table_header.reward_amount"),
      field: "reward_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "distribution_type",
      label: t("query_params.distribution_type"),
      field: "distribution_type",
      sortable: false,
      align: "center"
    },
    {
      name: "tag",
      label: t("table_header.tag"),
      field: "tag",
      sortable: false,
      align: "center"
    },
    {
      name: "remark",
      label: t("table_header.remark"),
      field: "remark",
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
      name: "operate",
      label: t("table_header.operate"),
      field: "operate",
      sortable: false,
      align: "center"
    }
  ]

  const { isOpen } = useDialog()
  const onAction = (row: generalPromotionListItem) => {
    console.log(row)
  }
  function onTagSetting() {
    isOpen.value = true
  }
  function onDragEnd() {
    console.log("drag end call api", tableData.value)
  }
</script>

<style lang="scss" scoped>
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
