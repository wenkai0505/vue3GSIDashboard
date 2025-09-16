<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPageOnlyTitle :backLabelI18nKey="isEditMode ? 'btn.edit' : 'btn.add'" />

    <q-form @submit="handleSubmit">
      <q-card flat class="cms-custom-page-wrapper">
        <q-card-section class="cms-custom-page-header">
          <!-- 頁面標題 -->
          <div class="header-content">
            <div class="header-title">{{ $t("cms.page_title") }}</div>
            <q-input
              v-model="cmsForm.title"
              dense
              outlined
              class="cms-form-input"
              :placeholder="$t('common.please_enter_content')"
              lazy-rules
              :rules="[Rules.required()]"
              hide-bottom-space
            ></q-input>
          </div>
          <!-- 頁面網址 -->
          <div v-if="isEditMode" class="header-content">
            <div class="header-title">{{ $t("cms.page_url") }}</div>
            <div class="header-url">cmsCustomPage/{{ cmsId }}</div>
          </div>
        </q-card-section>

        <!-- 自訂頁面 -->
        <q-card-section class="cms-custom-page-body">
          <div class="page-componets">
            <div class="page-components-header-content">
              <div class="page-components-header-title">{{ $t("cms.add_block") }}</div>
              <div class="page-components-header-tip">
                <q-icon name="info"></q-icon> {{ $t("cms.click_or_drag_to_add") }}
              </div>
            </div>
            <VueDraggableNext
              v-model="pageComponets"
              :group="{ name: 'shared', pull: 'clone', put: false }"
              :clone="cloneItem"
              :sort="false"
              class="drag-componets"
            >
              <DragComponents
                v-for="item in pageComponets"
                :key="item.type"
                :id="item.type"
                @click="handleEntranceAdd(item)"
                class="cursor-pointer"
              />
            </VueDraggableNext>
          </div>

          <div class="custom-page">
            <div class="shared-wrapper">
              <VueDraggableNext v-model="cmsForm.entrance" group="shared" @end="onDragEnd" class="shared-content">
                <div
                  v-for="(entrance, entranceIndex) in cmsForm.entrance"
                  :key="entranceIndex"
                  class="shared-item"
                  @click="onCustomComponent(entrance, entranceIndex)"
                >
                  <DisplayComponents :entrance="entrance" />
                </div>
              </VueDraggableNext>
            </div>
          </div>
        </q-card-section>
        <!-- btns -->
        <q-card-actions class="submit-btns" align="center">
          <q-btn
            outline
            color="main-color"
            class="submit-btn"
            size="md"
            :to="{ name: backRouteName }"
            :loading="isLoading"
          >
            {{ $t("btn.cancel") }}
          </q-btn>
          <q-btn color="main-color" class="submit-btn" size="md" type="submit" :loading="isLoading">
            {{ $t("btn.save") }}
          </q-btn>
        </q-card-actions>
      </q-card>
    </q-form>
  </div>
  <!-- 刪除彈窗 -->
  <dialog-comp
    v-model="entranceRemoveDialog"
    :configs="dialogConfigs.remove"
    :loading="entranceRemoveLoading"
    width="400px"
  >
    <template #mainContent>
      <div>{{ $t("common.sure_to_delete_information") }}</div>
    </template>
  </dialog-comp>

  <!-- 組件彈窗 -->

  <template v-if="CMS_PAGE_COMPONENT_TYPE.UseFakeDialog[dialogData.entrance?.type as  CMS_PAGE_COMPONENT_TYPE.Enums] ">
    <fake-dialog-comp
      v-model="customComponentDialog"
      :configs="dialogConfigs.customComponent"
      :loading="customComponentLoading"
      :max-width="CMS_PAGE_COMPONENT_TYPE.DialogWidth[dialogData.entrance?.type as  CMS_PAGE_COMPONENT_TYPE.Enums] || '' "
      persistent
    >
      <template #mainContent>
        <EditComponents :entrance="dialogData.entrance" />
      </template>
    </fake-dialog-comp>
  </template>
  <template v-else>
    <dialog-comp
      v-model="customComponentDialog"
      :configs="dialogConfigs.customComponent"
      :loading="customComponentLoading"
      :max-width="CMS_PAGE_COMPONENT_TYPE.DialogWidth[dialogData.entrance?.type as  CMS_PAGE_COMPONENT_TYPE.Enums] || '' "
      persistent
    >
      <template #mainContent>
        <EditComponents :entrance="dialogData.entrance" />
      </template>
    </dialog-comp>
  </template>
</template>

<script lang="ts" setup>
  import { reactive, computed, onMounted, ref } from "vue"
  import { useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { clone } from "ramda"
  import { useCommon } from "src/hook/useCommon"
  import { useCms } from "src/composables/useCms"
  import { useRule } from "src/hook/useRule"
  import { useDialog } from "@/hook/useDialog"
  import { CMS_TYPE, CMS_PAGE_COMPONENT_TYPE, GAME_TYPE, CMS_OPENING_METHOD } from "src/utils/constants"
  import type * as Request from "src/api/request.type"
  import { VueDraggableNext } from "vue-draggable-next"
  import SubPageOnlyTitle from "layouts/SubPage/OnlyTitle.vue"
  import DragComponents from "./components/DragComponents/Index.vue"
  import DisplayComponents from "./components/DisplayComponents/Index.vue"
  import EditComponents from "./components/EditComponents/Index.vue"
  import DialogComp from "@/components/dialogs/index.vue"
  import FakeDialogComp from "@/components/dialogs/FakeDialog.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const route = useRoute()
  const { t } = useI18n()
  const $q = useQuasar()
  const { numberEnumToArray } = useCommon()
  const Rules = useRule()
  const {
    isLoading,
    cmsForm,
    handleGetCmsDetail,
    initCmsForm,
    handleEditCmsItem,
    handleAddCmsItem,
    initEntrance,
    pageLangObj
  } = useCms()

  const pageComponets = ref<{ type: CMS_PAGE_COMPONENT_TYPE.Enums; payload: Request.CmsEntranceItem["payload"] }[]>([])
  const backRouteName = "CmsCustomPageList"
  const cmsId = computed(() => Number(route.params.id) || 0)
  const isEditMode = computed(() => {
    const routeName = route.name as string
    return routeName.toLowerCase().includes("edit")
  })

  //#region drag
  const cloneItem = (original: Request.CmsEntranceItem) => {
    return {
      ...original
    }
  }

  const handleEntranceAdd = (item: {
    type: CMS_PAGE_COMPONENT_TYPE.Enums
    payload: Request.CmsEntranceItem["payload"]
  }) => {
    const clonedItem = cloneItem(item as Request.CmsEntranceItem)
    cmsForm.value.entrance.push(clonedItem)
  }

  interface DragEndEvent {
    oldIndex: number
    originalEvent: MouseEvent
  }

  const onDragEnd = (evt: DragEndEvent) => {
    const shared = document.querySelector(".shared-wrapper") as HTMLElement | null
    if (!shared) return

    const rect = shared.getBoundingClientRect()

    // 滑鼠放開時的位置
    const x = evt.originalEvent.clientX
    const y = evt.originalEvent.clientY

    // 判斷是否還在 shared-wrapper 範圍內
    const inside = x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom

    if (!inside && evt.oldIndex !== undefined) {
      onEntranceRemove(evt.oldIndex + 1)
    }
  }
  //#endregion drag

  const handleSubmit = () => {
    if (!cmsForm.value.entrance.length) {
      $q.notify({
        type: "negative",
        message: t("error_msg.entrance_required"),
        position: "top",
        timeout: 1000
      })
      return
    }

    if (isEditMode.value) {
      handleEditCmsItem(backRouteName)
      return
    }
    handleAddCmsItem(backRouteName)
  }

  // dialog
  const dialogConfigs = reactive<{ [key: string]: IDialogConfig }>({
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleEntranceRemove
    },
    customComponent: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleCustomComponent,
      showLabelCloseBtn: true
    }
  })
  const dialogData = reactive<{
    removeIndex: number
    entranceIndex: number
    entrance?: Request.CmsEntranceItem
  }>({
    removeIndex: 0,
    entranceIndex: 0
  })

  const {
    dialog: entranceRemoveDialog,
    openDialog: openEntranceRemoveDialog,
    closeDialog: closeEntranceRemoveDialog,
    loading: entranceRemoveLoading,
    openLoading: openEntranceRemoveLoading,
    closeLoading: closeEntranceRemoveLoading
  } = useDialog()

  function onEntranceRemove(index: number) {
    dialogData.removeIndex = index
    openEntranceRemoveDialog()
  }

  function handleEntranceRemove() {
    openEntranceRemoveLoading()
    if (dialogData.removeIndex) {
      cmsForm.value.entrance.splice(dialogData.removeIndex - 1, 1)
    }
    closeEntranceRemoveDialog()
    closeEntranceRemoveLoading()
  }

  const {
    dialog: customComponentDialog,
    openDialog: openCustomComponentDialog,
    closeDialog: closeCustomComponentDialog,
    loading: customComponentLoading,
    openLoading: openCustomComponentLoading,
    closeLoading: closeCustomComponentLoading
  } = useDialog()

  function onCustomComponent(entrance: Request.CmsEntranceItem, entranceIndex: number) {
    dialogConfigs.customComponent.dialogLabelI18nKey =
      CMS_PAGE_COMPONENT_TYPE.I18nKeys[entrance.type as CMS_PAGE_COMPONENT_TYPE.Enums]
    dialogData.entrance = clone(entrance)
    dialogData.entranceIndex = entranceIndex
    openCustomComponentDialog()
  }

  function handleCustomComponent() {
    openCustomComponentLoading()
    cmsForm.value.entrance.splice(dialogData.entranceIndex, 1, {
      ...dialogData.entrance
    } as Request.CmsEntranceItem)
    closeCustomComponentDialog()
    closeCustomComponentLoading()
  }
  // dialog

  onMounted(async () => {
    const list = await Promise.all(
      numberEnumToArray(CMS_PAGE_COMPONENT_TYPE.Enums).map(async (e) => {
        const type = e as CMS_PAGE_COMPONENT_TYPE.Enums
        let payload: Request.CmsEntranceItem["payload"] = {}

        if (type === CMS_PAGE_COMPONENT_TYPE.Enums.SLIDER) {
          payload = {
            nested_entrance: [await initEntrance()]
          }
          if (payload.nested_entrance && payload.nested_entrance.length) {
            payload.nested_entrance[0].payload.opening_method = CMS_OPENING_METHOD.Enums.NEW_TAB
          }
        }
        if (type === CMS_PAGE_COMPONENT_TYPE.Enums.IMAGE) {
          payload = {
            row_show: 1,
            nested_entrance: [await initEntrance()]
          }
          if (payload.nested_entrance && payload.nested_entrance.length) {
            payload.nested_entrance[0].payload.opening_method = CMS_OPENING_METHOD.Enums.NEW_TAB
          }
        }
        if (type === CMS_PAGE_COMPONENT_TYPE.Enums.TEXT) {
          payload = {
            page: clone(pageLangObj.value)
          }
        }
        if (type === CMS_PAGE_COMPONENT_TYPE.Enums.GAME_ENTRANCE) {
          payload = {
            row_show: 3,
            row_num: 3,
            game_type_entrance_type: GAME_TYPE.ENTRANCE_TYPE.SINGLE_ENTRY,
            game_type_id: GAME_TYPE.Enums.LIVECASINO
          }
        }

        return { type, payload }
      })
    )

    pageComponets.value = list

    if (isEditMode.value && cmsId.value) {
      await handleGetCmsDetail(cmsId.value, CMS_TYPE.Enums.CUSTOM_PAGE)
    } else {
      initCmsForm(CMS_TYPE.Enums.CUSTOM_PAGE)
    }
  })
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
  @import "../../../../css/cms.scss";
  @import "../../../../css/dragTable.scss";

  .cms-custom-page-wrapper {
    @apply p-5 bg-white;
    border-radius: 0.625rem;
    box-shadow: 0px 0px 16px 0px #0000001a;

    .cms-custom-page-header {
      @apply p-5 flex gap-5;
      border-radius: 0.625rem;
      background-color: #fcf8ff;

      .header-content {
        @apply flex flex-col gap-[.375rem];
        .header-title {
          font-family: NotoSansTC;
          font-weight: 400;
          font-style: Regular;
          font-size: 14px;
          line-height: 17px;
          color: #000000;
        }

        .header-url {
          line-height: 2.5rem;
          font-family: NotoSansTC;
          font-weight: 500;
          font-style: Medium;
          font-size: 14px;
          color: #535252;
        }
      }
    }

    .cms-custom-page-body {
      @apply py-[30px] px-0;
      @apply flex gap-[1.875rem];

      .page-componets {
        @apply flex flex-col gap-5;
        padding: 1.25rem;
        border-radius: 0.625rem;
        background-color: #fcf8ff;
        width: 382px;

        .page-components-header-content {
          @apply flex flex-col gap-1.5;
          .page-components-header-title {
            font-family: NotoSansTC;
            font-weight: 700;
            font-style: Bold;
            font-size: 18px;
            line-height: 22px;
            color: #535252;
          }
          .page-components-header-tip {
            @apply flex items-center gap-1;
            font-family: Noto Sans TC;
            font-weight: 400;
            font-style: Regular;
            font-size: 12px;
            line-height: 14px;
            color: #6b6b6b;
          }
        }

        .drag-componets {
          @apply flex flex-col gap-5 flex-[1] max-w-[382px];
        }
      }

      .custom-page {
        @apply flex-[2];

        .shared-wrapper {
          @apply mx-auto w-[400px] h-[800px] overflow-hidden px-6 py-16;
          background-image: url("src/assets/images/cms/custom-page/bg-phone.png");
          background-repeat: no-repeat;
          background-size: contain;

          .shared-content {
            @apply h-[672px] overflow-y-scroll flex flex-col gap-2.5 px-2 pt-4 pb-20;
          }
        }
      }
    }
  }

  .submit-btns {
    .submit-btn {
      padding: 7.5px 136px;

      :deep(.q-btn__content) {
        font-family: Noto Sans TC;
        font-weight: 500;
        font-size: 14px;
        line-height: 17px;
        text-align: center;
        text-transform: capitalize;
      }
    }
  }
</style>
