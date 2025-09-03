<template>
  <!-- <div>pageComponets : {{ pageComponets }}</div>
  <div>cmsForm : {{ cmsForm }}</div> -->
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPageOnlyTitle :backLabelI18nKey="isEditMode ? 'btn.edit' : 'btn.add'" />

    <!-- <div>
      targetList :
      <div v-for="item in targetList" :key="item.id">
        {{ item }}
      </div>
    </div> -->

    <q-form @submit="handleSubmit">
      <q-card flat class="cms-custom-page-wrapper">
        <!-- 標題 -->
        <q-card-section class="cms-custom-page-header row items-center q-gutter-md">
          <h3 class="text-subtitle1 text-weight-bold q-my-none">{{ $t("table_header.title") }}</h3>
          <q-input
            v-model="cmsForm.title"
            dense
            outlined
            class="cms-form-input"
            :placeholder="$t('common.please_enter_content')"
            lazy-rules
            :rules="[Rules.required()]"
          ></q-input>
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
            <PageComponentItem v-for="item in pageComponets" :key="item.type" :id="item.type" />
          </VueDraggableNext>

          <div class="custom-page">
            <VueDraggableNext v-model="cmsForm.entrance" group="shared" @end="onDragEnd" class="shared-content">
              <!-- TODO: handle click 彈窗設定 -->
              <div v-for="(entrance, entranceIndex) in cmsForm.entrance" :key="entranceIndex" class="my-4">
                {{ entrance }}
              </div>
            </VueDraggableNext>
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
  <!-- 批次彈窗 -->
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
  import { useCms } from "src/composables/useCms"
  import { useRule } from "src/hook/useRule"
  import { useDialog } from "@/hook/useDialog"
  import { CMS_TYPE, CMS_PAGE_COMPONENT_TYPE } from "src/utils/constants"
  import type * as Request from "src/api/request.type"
  import { VueDraggableNext } from "vue-draggable-next"
  import SubPageOnlyTitle from "layouts/SubPage/OnlyTitle.vue"
  import PageComponentItem from "./components/PageComponentItem.vue"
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
    const shared = document.querySelector(".shared-content") as HTMLElement | null
    if (!shared) return

    const rect = shared.getBoundingClientRect()

    // 滑鼠放開時的位置
    const x = evt.originalEvent.clientX
    const y = evt.originalEvent.clientY

    // 判斷是否還在 shared-content 範圍內
    const inside = x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom

    if (!inside && evt.oldIndex !== undefined) {
      onEntranceRemove(evt.oldIndex)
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
    }
  })
  const dialogData = reactive<{
    entrance: {
      index?: number
    }
  }>({
    entrance: { index: 0 }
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
    dialogData.entrance.index = index
    openEntranceRemoveDialog()
  }

  function handleEntranceRemove() {
    openEntranceRemoveLoading()
    if (dialogData.entrance.index) {
      cmsForm.value.entrance.splice(dialogData.entrance.index, 1)
    }
    closeEntranceRemoveDialog()
    closeEntranceRemoveLoading()
  }
  // dialog

  onMounted(async () => {
    if (isEditMode.value && cmsId.value) {
      await handleGetCmsDetail(cmsId.value)
    } else {
      initCmsForm(CMS_TYPE.Enums.CUSTOM_PAGE)
    }
  })
</script>

<style lang="scss" scoped>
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

        .shared-content {
          @apply mx-auto w-[400px] h-[900px] overflow-y-auto overflow-auto py-8;
          border: 1px solid #888;
        }
      }
    }
  }
</style>
