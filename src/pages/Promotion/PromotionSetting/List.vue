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
                {{ item.sorts }}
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
              <!-- TODO: api error -->
              <td>{{ item.title }}</td>
              <td>{{ $t(EVENT_TYPE.I18nKeys[item.type as EVENT_TYPE.Enums]) }}</td>
              <td>{{ $t(REWARD_TYPE.I18nKeys[convertRewardType(item.auto_payout)]) }}</td>
              <td>
                {{ item.start_date }} -
                {{ item.end_date }}
              </td>
              <td>{{ item.currencies.join("、") }}</td>
              <td>
                <q-toggle
                  v-model="item.enable"
                  color="green"
                  @update:model-value="updatePromotionStatus($event, item.id)"
                />
              </td>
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
  import { getPromotionList, updatePromotionItem, deletePromotionItem } from "@/api/promotion"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { EVENT_TYPE, REWARD_TYPE } from "@/utils/constants"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const router = useRouter()
  const { t } = useI18n()
  const $q = useQuasar()
  const store = usePromotionStore()
  const languageStore = useLanguageStore()
  const {
    dialog: deleteDialog,
    openDialog: openDeleteDialog,
    closeDialog: closDeleteDialog,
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
  const disabledDrag = ref(true)

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "sorts",
      label: t("table_header.order"),
      field: "sorts",
      sortable: false,
      align: "center"
    },
    {
      name: "title",
      label: t("query_params.event_name"),
      field: "title",
      sortable: false,
      align: "center"
    },
    {
      name: "type",
      label: t("query_params.event_type"),
      field: "type",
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
      name: "currencies",
      label: t("table_header.currency"),
      field: "currencies",
      sortable: false,
      align: "center"
    },
    {
      name: "enable",
      label: t("table_header.active_disabled"),
      field: "enable",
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

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useEventName: true,
    useEventType: true,
    useCurrency: true,
    useEnableStatus: true,
    useDatePicker: true,
    customDateTimeLabelI18nKey: "query_params.event_time"
  })
  let { search, tableData, totalSize } = useSearch(getPromotionList)
  let catchQueryForm: Request.GetPromotionList
  async function onSubmit(queryForm: Request.GetPromotionList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  function onAction(row: Response.generalPromotionListItem) {
    router.push({
      name: "PromotionSettingEdit",
      params: {
        id: row.id
      }
    })
  }
  function convertRewardType(isAutoPayout: boolean): REWARD_TYPE.Enums {
    if (isAutoPayout) {
      return REWARD_TYPE.Enums.Auto
    } else {
      return REWARD_TYPE.Enums.Manual
    }
  }

  // TODO: wait api
  async function updatePromotionStatus(show: boolean, promotion_id: number) {
    console.log("updatePromotionStatus", show, promotion_id)
    const payload: Request.UpdatePromotionItem = {
      id: promotion_id,
      show: show
    }
    $q.loading.show()
    try {
      const { code, msg } = await updatePromotionItem(payload)
      if (code === 0) {
        $q.notify({
          color: "green",
          message: t("message.edit_success"),
          position: "top",
          timeout: 1000
        })
      } else {
        onSubmit(catchQueryForm)
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
      }
    } catch (error) {
      $q.loading.hide()
    }
    $q.loading.hide()
  }

  function onAdd() {
    router.push({
      name: "PromotionSettingAdd"
    })
  }
  async function onDragEnd() {
    // TODO: call api
    await store.setPromotionList(tableData.value)
    onSubmit(catchQueryForm)
  }

  function onDelete(item: Response.generalPromotionListItem) {
    dialogDataId.value = item.id
    openDeleteDialog(item)
  }
  async function handleDelete() {
    openDeleteLoading()
    try {
      const { code, msg } = await deletePromotionItem(dialogDataId.value)
      if (code === 0) {
        onSubmit(catchQueryForm)
        $q.notify({
          type: "positive",
          message: t("message.delete_success"),
          position: "top",
          timeout: 300
        })
      } else {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 300
        })
      }
    } catch (error) {
      closeDeleteLoading()
    }
    closeDeleteLoading()
    closDeleteDialog()
  }
</script>

<style lang="scss" scoped>
  @import "@/css/dragTable.scss";
</style>
