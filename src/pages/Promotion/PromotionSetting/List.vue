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
              <td>{{ item.event_info[currentLanguageKey]?.event_name }}</td>
              <td>{{ $t(EVENT_TYPE.I18nKeys[item.event_type as EVENT_TYPE.Enums]) }}</td>
              <td>{{ $t(DISTRIBUTION_TYPE.I18nKeys[item.distribution_type as DISTRIBUTION_TYPE.Enums]) }}</td>
              <td>
                {{ item.event_start }} -
                {{ item.event_end }}
              </td>
              <td>{{ item.currency.join("、") }}</td>
              <td><q-toggle v-model="item.active" color="green" /></td>
              <td>
                <q-btn color="green" class="q-mr-xs" @click="onAction(item)">{{ $t("btn.edit") }}</q-btn>
                <q-btn color="red" @click="onDelete(item)">{{ $t("common.delete") }}</q-btn>
              </td>
            </tr>
          </VueDraggableNext>
        </q-markup-table>
      </template>
    </query>
  </div>
  <!-- 刪除彈窗 -->
  <!-- mainContent -->
  <dialog-comp v-model="deleteDialog" :configs="dialogConfigs.delete" :loading="deleteLoading">
    <template #mainContent>
      <div>{{ $t("common.sure_to_delete_event") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { useRouter } from "vue-router"
  import { VueDraggableNext } from "vue-draggable-next"
  import { useLanguageStore } from "src/stores/languageStore"
  import { usePromotionStore } from "@/stores"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { getPromotionList } from "@/api/promotion"
  import type { GetPromotionList } from "@/api/request.type"
  import type { generalPromotionListItem } from "@/api/response.type"
  import { EVENT_TYPE, DISTRIBUTION_TYPE } from "@/utils/constants"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const { t } = useI18n()
  const $q = useQuasar()
  const store = usePromotionStore()
  const languageStore = useLanguageStore()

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

  let catchQueryForm: GetPromotionList
  async function onSubmit(queryForm: GetPromotionList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const disabledDrag = ref(true)

  const tableColumn = computed<QTableProps["columns"]>(() => [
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
  ])

  const currentLanguageKey = computed<string>(() => languageStore.currentLanguageOption.i18nKey)
  const router = useRouter()
  const onAction = (row: generalPromotionListItem) => {
    router.push({
      name: "PromotionSettingEdit",
      params: {
        id: row.id
      }
    })
  }

  function onAdd() {
    router.push({
      name: "PromotionSettingAdd"
    })
  }
  async function onDragEnd() {
    await store.setPromotionList(tableData.value)
    onSubmit(catchQueryForm)
  }
  const {
    dialog: deleteDialog,
    openDialog: openDeleteDialog,
    loading: deleteLoading,
    openLoading: openDeleteLoading,
    closeLoading: closeDeleteLoading
  } = useDialog()
  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    delete: {
      dialogLabelI18nKey: "common.delete",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleDelete
    }
  })
  const dialogDataId = ref(0)
  function onDelete(item: generalPromotionListItem) {
    dialogDataId.value = item.id
    openDeleteDialog(item)
  }
  async function handleDelete() {
    openDeleteLoading()
    // call api
    await store.removePromotionListById(dialogDataId.value)
    onSubmit(catchQueryForm)
    $q.notify({
      type: "positive",
      message: t("message.delete_success"),
      position: "top",
      timeout: 300
    })
    closeDeleteLoading()
  }
  onMounted(async () => {
    await store.initPromotionList()
    await store.initPormotionItem()
    await store.initPromotionReviewList()
  })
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
