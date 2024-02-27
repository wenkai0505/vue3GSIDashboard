<template>
  <dialog-comp v-model="changePasswordDialogDialog" :configs="dialogConfig" :loading="changePasswordDialogLoading">
    <template #label>
      <div>{{ $t("btn.edit_level") }}</div>
    </template>
    <template #mainContent>
      <!-- 當前層級 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-6">* {{ $t("table_header.current_level") }}</div>
        <div class="col-12 col-sm-6">123</div>
      </div>

      <!-- 異動原因 -->
      <div class="row q-col-gutter-md items-baseline q-mb-md">
        <div class="col-12 col-sm-6">* {{ $t("table_header.modify_reason") }}</div>
        <div class="col-12 col-sm-6">
          <!-- <q-input v-model="dialogData.singleEdit.reason" type="textarea" class="" outlined /> -->
        </div>
      </div>

      <!-- 異動層級 -->
      <div class="row q-col-gutter-md items-baseline">
        <div class="col-12 col-sm-6">* {{ $t("table_header.modify_level") }}</div>
        <div class="col-12 col-sm-6">
          <!-- <q-select
            v-model="dialogData.singleEdit.level"
            :options="levelList"
            dense
            outlined
            emit-value
            map-options
            color="primary"
          /> -->
        </div>
      </div>
    </template>
  </dialog-comp>
</template>

<script setup lang="ts">
  import { useDialog } from "@/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const {
    dialog: changePasswordDialogDialog,
    openDialog: openChangePasswordDialog,
    closeDialog: closeChangePasswordDialog,
    loading: changePasswordDialogLoading,
    openLoading: openChangePasswordLoading,
    closeLoading: closeChangePasswordLoading
  } = useDialog()
  const onSubmit = async () => {
    openChangePasswordLoading()
    // call api
    closeChangePasswordLoading()
    // close dialog
    closeChangePasswordDialog()
  }
  const dialogConfig: IDialogConfig = {
    dialogLabelI18nKey: "btn.batch_edit",
    type: DialogType.EDIT,
    useActions: true,
    submitFunction: onSubmit
  }

  defineExpose({ openChangePasswordDialog })
</script>

<style lang="scss" scoped></style>
