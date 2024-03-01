<template>
  <SubPage action-label-i18n-key="btn.add" />

  <div class="q-pa-md"></div>
  <q-card class="q-pa-md q-mx-auto addWrapper q-px-lg q-py-md">
    <q-form>
      <q-card-section>
        <div class="text-h5 text-bold text-dark">{{ $t("step_label.add_account") }}</div>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-6">
            <div class="q-pl-sm q-pb-sm">{{ $t("table_header.account") }}</div>
            <q-input v-model="form.name" outlined square :placeholder="$t('common.please_enter_content')" />
          </div>
          <div class="col-6">
            <div class="q-pl-sm q-pb-sm">{{ $t("table_header.remark") }}</div>
            <q-input v-model="form.remark" outlined square :placeholder="$t('common.please_enter_content')" />
          </div>
        </div>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>

      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-6">
            <div class="flex-column-top">
              <div class="custom-box">
                <div class="custom-box-label"></div>
                <div class="custom-edit">
                  <q-checkbox
                    v-model="editAll"
                    :label="$t('btn.select_all')"
                    color="main-color"
                    @click="AllToggle('edit')"
                    :class="{ visible: !showAllCheckbox('edit') }"
                  />
                  <q-checkbox
                    v-model="viewAll"
                    :label="$t('btn.select_all')"
                    color="main-color"
                    @click="AllToggle('view')"
                    :class="{ visible: !showAllCheckbox('view') }"
                  />
                  <q-checkbox
                    v-model="exportAll"
                    :label="$t('btn.select_all')"
                    color="main-color"
                    @click="AllToggle('export')"
                    :class="{ visible: !showAllCheckbox('export') }"
                  />
                </div>
              </div>
            </div>
            <div class="flex-column">
              <div v-for="(menu, menuIndex) in form.parent_permission" :key="menu.name" class="custom-box">
                {{ $t("account_management." + menu.permission_name) }}
                <div class="custom-edit">
                  <q-checkbox
                    v-model="menu.actions.edit"
                    :label="$t('common.edit')"
                    color="main-color"
                    :class="{ visible: menu.actions.edit === undefined }"
                  />
                  <q-checkbox
                    v-model="menu.actions.view"
                    :label="$t('common.check')"
                    color="main-color"
                    :class="{ visible: menu.actions.view === undefined }"
                  />
                  <q-checkbox
                    v-model="menu.actions.export"
                    :label="$t('common.export')"
                    color="main-color"
                    :class="{ visible: menu.actions.export === undefined }"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-card-actions class="q-py-md" align="center">
        <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
          {{ $t("btn.cancel") }}
        </q-btn>
        <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
      </q-card-actions>
    </q-form>
  </q-card>
</template>

<script lang="ts" setup>
  import SubPage from "layouts/SubPage/Index.vue"
  import { ref, reactive, onMounted, watch } from "vue"
  import { useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"

  import { useSearch } from "@/hook/useSearch"
  import { GetAdminAccountPermission, AddAdminAccountPermission } from "@/api/adminAccount"

  import type { adminAccountPermissionItem } from "@/api/response.type"
  const router = useRouter()
  const { t } = useI18n()

  const editAll = ref(false)
  const viewAll = ref(false)
  const exportAll = ref(false)

  interface Permission {
    actions: any
    permission_name: string
  }
  interface Permission {
    id: number
    name: string
    editAll: boolean
    viewAll: boolean
    exportAll: boolean
    sub_permission: { name: string; actions: any }[]
  }
  const form = reactive<
    adminAccountPermissionItem & {
      parent_permission?: Permission[]
    }
  >({
    id: 0,
    name: "",
    perm_count: 0,
    status: 0,
    remark: "",
    parent_permission: [] as Permission[]
  })

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(GetAdminAccountPermission)

  onMounted(() => {
    Promise.all([search()])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        form.parent_permission = tableData.value.permission
        form.parent_permission?.forEach((parent) => {
          parent.actions.edit = parent.actions.edit !== undefined ? false : parent.actions.edit
          parent.actions.view = parent.actions.view !== undefined ? false : parent.actions.view
          parent.actions.export = parent.actions.export !== undefined ? false : parent.actions.export
        })
      })
      .catch((e: any) => {
        goBack()
      })
  })
  const AllToggle = (mode: string) => {
    form.parent_permission?.forEach((menu) => {
      if (mode == "edit" && menu.actions.edit !== undefined) {
        menu.actions.edit = editAll.value
      } else if (mode == "view" && menu.actions.view !== undefined) {
        menu.actions.view = viewAll.value
      } else if (mode == "export" && menu.actions.export !== undefined) {
        menu.actions.export = exportAll.value
      }
    })
  }

  //是否顯示全選
  const showAllCheckbox = (mode: string) => {
    return form.parent_permission?.some((menu) => {
      if (mode == "edit" && menu.actions.edit !== undefined) {
        return true
      } else if (mode == "view" && menu.actions.view !== undefined) {
        return true
      } else if (mode == "export" && menu.actions.export !== undefined) {
        return true
      }
      return false
    })
  }

  watch(
    form,
    (newValue, oldValue) => {
      let allEdit = true
      let allView = true
      let allExport = true
      // 如果子复选框都选中，则将全选设置为 true
      newValue.parent_permission?.forEach((parent) => {
        if (parent.actions.edit !== undefined && !parent.actions.edit) {
          allEdit = false
        }
        if (parent.actions.view !== undefined && !parent.actions.view) {
          allView = false
        }
        if (parent.actions.export !== undefined && !parent.actions.export) {
          allExport = false
        }

        // 设置父级的全选状态
        editAll.value = allEdit
        viewAll.value = allView
        exportAll.value = allExport
      })
    },
    { deep: true }
  )

  function onCancel() {
    router.push({ name: "PermissionSettingList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  const onSubmit = async () => {
    isLoading.value = true

    if (form.name === "") {
      $q.notify({
        type: "negative",
        message: t("common.please_enter_account"),
        position: "top",
        timeout: 300
      })
      isLoading.value = false
      return
    }

    const permission = form.parent_permission?.map((item) => ({
      sub_permission_id: parseInt(item.sub_permission_id),
      actions: item.actions
    }))

    const sendData = {
      name: form.name,
      remark: form.remark,
      permission: permission
    }

    const res = await AddAdminAccountPermission(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.add_success"),
        position: "top",
        timeout: 300
      })
      setTimeout(() => {
        router.push({ name: "PermissionSettingList" })
        isLoading.value = false
      }, 500)
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 1000
      })
    }

    isLoading.value = false
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  .addWrapper {
    width: 800px;
  }
  .p_select {
    display: flex;
    span {
      align-items: center;
      display: flex;
      margin-right: 15px;
    }
    ::v-deep(.q-select) {
      width: 55%;
    }
  }
  ::v-deep(.q-textarea .q-field__control) {
    height: 56px;
  }
  ::v-deep(.q-select .q-field__control) {
    height: 56px;
  }

  .bg-transparent {
    box-shadow: none;
    background-color: transparent;
  }

  .flex-column {
    display: flex;
    flex-direction: column;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
  }
  .flex-column-top {
    display: flex;
    flex-direction: column;
  }

  .custom-box-label {
    font-family: Noto Sans TC;
    font-size: 14px;
    font-weight: 500;
    /*margin-bottom: 12px;*/
  }

  .custom-box {
    border: none;
    border-radius: 0px;
    margin-bottom: 4px;
    padding: 2px 8px;
    text-align: left;
    cursor: pointer;
    padding-top: 7px;
    padding-bottom: 7px;
    padding-left: 15px;
    border-bottom: 1px solid #c2c2ca;
    align-items: center;
    display: flex;
    justify-content: space-between;
  }
  .custom-box:last-child {
    border-bottom: none;
  }
  .enable {
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
  .visible {
    visibility: hidden !important;
  }
</style>
