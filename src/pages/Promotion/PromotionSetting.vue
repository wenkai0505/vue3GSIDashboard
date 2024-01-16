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
              <q-td key="promotion_id" :props="props">
                {{ props.row.id }}
              </q-td>
              <q-td key="event_name" :props="props">
                {{ props.row.event_name }}
              </q-td>
              <q-td key="event_type" :props="props">
                {{ props.row.event_type }}
              </q-td>
              <q-td key="distribution_type" :props="props">
                {{ props.row.distribution_type }}
              </q-td>
              <q-td key="event_time" :props="props">
                {{ genTimeFormat(props.row.event_start, "yyyy-MM-dd") }} -
                {{ genTimeFormat(props.row.event_end, "yyyy-MM-dd") }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency.join("、") }}
              </q-td>
              <q-td key="active" :props="props">
                <q-toggle v-model="props.row.active" color="green" />
              </q-td>
              <!-- 編輯 -->
              <q-td key="actions" :props="props">
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("btn.edit") }}</q-btn>
                <q-btn color="red" @click="onTagSetting">{{ $t("common.delete") }}</q-btn>
              </q-td>
            </q-tr>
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

  import { SORT_BY } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getPromotionList } from "@/api/generalPromotion"
  import type { GetPromotionList } from "@/api/request.type"
  import type { generalPromotionListItem } from "@/api/response.type"

  const { t } = useI18n()

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useCurrency: true,
    useStatus: true,
    useEventName: true,
    useEventType: true,
    useDistributionType: true,
    customDateTimeLabelI18nKey: "query_params.event_time"
  })

  let { search, tableData, totalSize } = useSearch(getPromotionList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetPromotionList) {
    await search(queryForm)
  }

  // TODO: 調整顯示名稱、參數
  const tableColumn: QTableProps["columns"] = [
    {
      name: "promotion_id",
      label: t("table_header.order"),
      field: "promotion_id",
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
      name: "event_type",
      label: t("query_params.event_type"),
      field: "event_type",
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
      name: "event_time",
      label: t("query_params.event_time"),
      field: "event_time",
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
      name: "active",
      label: t("table_header.active_disabled"),
      field: "active",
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
  ]

  const { isOpen } = useDialog()
  const onAction = (row: generalPromotionListItem) => {
    console.log(row)
  }

  function onExport() {
    console.log("onExport")
  }
  function onTagSetting() {
    isOpen.value = true
  }
</script>
