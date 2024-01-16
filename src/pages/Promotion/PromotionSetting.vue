<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <q-markup-table square>
          <thead class="bg-success">
            <tr>
              <th v-for="item in tableColumn">{{ item.label }}</th>
            </tr>
          </thead>
          <!-- disabled => 讓整行不能拉取 -->
          <VueDraggableNext
            class="drag-container"
            :list="tableData"
            tag="tbody"
            :disabled="disabledDrag"
            @end="onDragEnd"
          >
            <tr v-for="item in tableData">
              <td>
                {{ item.id }}
                <!-- 事件判斷drag status -->
                <q-icon
                  name="menu"
                  class="drag-icon"
                  @mouseenter="disabledDrag = false"
                  @mouseleave="disabledDrag = true"
                  @touchstart="disabledDrag = false"
                  @touchend="disabledDrag = true"
                />
              </td>
              <td>{{ item.event_name }}</td>
              <td>{{ item.event_type }}</td>
              <td>{{ item.distribution_type }}</td>
              <td>
                {{ genTimeFormat(item.event_start, "yyyy-MM-dd") }} -
                {{ genTimeFormat(item.event_end, "yyyy-MM-dd") }}
              </td>
              <td>{{ item.currency.join("、") }}</td>
              <td><q-toggle v-model="item.active" color="green" /></td>
              <td>
                <q-btn color="green" class="q-mr-xs" @click="onAction(item)">{{ $t("btn.edit") }}</q-btn>
                <q-btn color="red" @click="onTagSetting">{{ $t("common.delete") }}</q-btn>
              </td>
            </tr>
          </VueDraggableNext>
        </q-markup-table>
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
  import { getPromotionList } from "@/api/generalPromotion"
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

  const disabledDrag = ref(true)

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
  function onTagSetting() {
    isOpen.value = true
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
