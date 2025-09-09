<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPageOnlyTitle :backLabelI18nKey="isEditMode ? 'btn.edit' : 'btn.add'" />

    <q-form @submit="handleSubmit">
      <q-card flat class="cms-custom-page-wrapper">
        <!-- 頁面標題 -->
        <q-card-section class="cms-custom-page-header flex items-center gap-4">
          <h3 class="text-subtitle1 text-weight-bold q-my-none">{{ $t("cms.page_title") }}</h3>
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
        </q-card-section>
        <!-- 頁面網址 -->
        <q-card-section v-if="isEditMode" class="cms-custom-page-header flex items-center gap-4">
          <h3 class="text-subtitle1 text-weight-bold q-my-none">{{ $t("cms.page_url") }}</h3>
          <div>cmspage/{{ cmsId }}</div>
        </q-card-section>
        <!-- 自訂頁面 -->
        <q-card-section class="cms-custom-page-body">
          <VueDraggableNext
            v-model="pageComponets"
            :group="{ name: 'shared', pull: 'clone', put: false }"
            :clone="cloneItem"
            :sort="false"
            class="page-componets"
          >
            <DragComponents v-for="item in pageComponets" :key="item.type" :id="item.type" />
          </VueDraggableNext>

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
        <q-card-actions class="btns q-mt-xl q-py-md" align="center">
          <q-btn
            outline
            color="main-color"
            class="q-mr-sm col-2"
            size="md"
            :to="{ name: backRouteName }"
            :loading="isLoading"
          >
            {{ $t("btn.cancel") }}
          </q-btn>
          <q-btn color="main-color" class="col-2" size="md" type="submit" :loading="isLoading">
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
  <dialog-comp
    v-model="customComponentDialog"
    :configs="dialogConfigs.customComponent"
    :loading="customComponentLoading"
    :max-width="CMS_PAGE_COMPONENT_TYPE.DialogWidth[dialogData.entrance?.type as  CMS_PAGE_COMPONENT_TYPE.Enums] || '' "
  >
    <template #mainContent>
      <EditComponents :entrance="dialogData.entrance" />
    </template>
  </dialog-comp>

  <!-- flex style -->
  <!-- <div class="clone-demo">
    <div class="source">
      <h3>Source (Clone)</h3>
      <VueDraggableNext
        v-model="pageComponets"
        :group="{ name: 'shared', pull: 'clone', put: false }"
        :clone="cloneItem"
        :sort="true"
      >
        <div v-for="item in pageComponets" :key="item.value">
          {{ item.label }}
        </div>
      </VueDraggableNext>
    </div>

    <div class="target">
      <h3>Target</h3>
      <VueDraggableNext v-model="targetList" group="shared">

        <div v-for="item in targetList" :key="item.value">
          {{ item.label }}
        </div>
      </VueDraggableNext>
    </div>
  </div> -->
</template>

<script lang="ts" setup>
  import { reactive, computed, onMounted } from "vue"
  import { useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { clone } from "ramda"
  import { useCms } from "src/composables/useCms"
  import { useRule } from "src/hook/useRule"
  import { useDialog } from "@/hook/useDialog"
  import { CMS_TYPE, CMS_PAGE_COMPONENT_TYPE } from "src/utils/constants"
  import type * as Request from "src/api/request.type"
  import { VueDraggableNext } from "vue-draggable-next"
  import SubPageOnlyTitle from "layouts/SubPage/OnlyTitle.vue"
  import DragComponents from "./components/DragComponents/Index.vue"
  import DisplayComponents from "./components/DisplayComponents/Index.vue"
  import EditComponents from "./components/EditComponents/Index.vue"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const route = useRoute()
  const { t } = useI18n()
  const $q = useQuasar()
  const Rules = useRule()
  const { isLoading, cmsForm, pageComponets, handleGetCmsDetail, initCmsForm, handleEditCmsItem, handleAddCmsItem } =
    useCms()

  const backRouteName = "CmsCustomPageList"
  const cmsId = computed(() => Number(route.params.id) || 0)
  const isEditMode = computed(() => {
    const routeName = route.name as string
    return routeName.toLowerCase().includes("edit")
  })

  //#region drag
  const cloneItem = (original: Request.CmsEntranceItem) => {
    console.log("original", original)
    return {
      ...original
    }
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
    console.log("handleSubmit")
    console.log("isEditMode", isEditMode.value)
    console.log("cmsForm", cmsForm.value)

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
      submitFunction: handleCustomComponent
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
    @apply p-8 bg-white rounded-lg;
    .cms-custom-page-body {
      @apply py-8;
      @apply flex gap-4;
      border-top: 1px solid #888;

      .page-componets {
        @apply flex flex-col gap-10 flex-[1] max-w-[300px] max-h-[900px] overflow-y-auto;
      }

      .custom-page {
        @apply flex-[2];

        .shared-wrapper {
          @apply mx-auto w-[400px] h-[800px] overflow-hidden  px-7 py-[70px];
          background-image: url("src/assets/images/cms/custom-page/bg-phone.png");
          background-repeat: no-repeat;
          background-size: contain;

          .shared-content {
            @apply h-[672px] overflow-y-scroll flex flex-col gap-6;
          }
        }
      }
    }
  }
</style>
