perrmissiosetting

<template>
  <SubPage action-label-i18n-key="btn.add" />

  <div class="q-pa-md"></div>
  <q-card class="q-pa-md q-mx-auto addWrapper q-px-lg q-py-md">
    <q-form>
      <q-card-section>
        <div class="text-h5 text-bold text-dark">{{ $t("common.add_permission_level") }}</div>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-6">
            <div class="q-pl-sm q-pb-sm">{{ $t("table_header.name") }}</div>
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
          <div v-for="(item, index) in form.parent_permission" :key="item.id" class="col-6">
            <div class="flex-column-top">
              <div class="custom-box">
                <div class="custom-box-label">
                  {{ $t(PERMISSION.I18nKeys[item.id as PERMISSION.Enums] || "common.unknow") }}
                </div>
                <div class="custom-edit">
                  <q-checkbox
                    v-model="item.editAll"
                    :label="$t('common.edit')"
                    color="main-color"
                    @click="AllToggle(item.id, 'edit')"
                    v-if="showAllCheckbox(item.sub_permission, 'edit')"
                  />
                  <q-checkbox
                    v-model="item.viewAll"
                    :label="$t('common.check')"
                    color="main-color"
                    @click="AllToggle(item.id, 'view')"
                    v-if="showAllCheckbox(item.sub_permission, 'view')"
                  />
                  <q-checkbox
                    v-model="item.exportAll"
                    :label="$t('common.export')"
                    color="main-color"
                    @click="AllToggle(item.id, 'export')"
                    v-if="showAllCheckbox(item.sub_permission, 'export')"
                  />
                </div>
              </div>
            </div>
            <div class="flex-column">
              <div v-for="(menu, menuIndex) in item.sub_permission" :key="menu.id" class="custom-box">
                <div>
                  {{ $t(PERMISSION.I18nKeys[menu.id as PERMISSION.Enums] || "common.unknow") }}
                </div>
                <div class="custom-edit">
                  <q-checkbox
                    v-if="menu.actions.edit !== undefined"
                    v-model="menu.actions.edit"
                    :label="$t('common.edit')"
                    color="main-color"
                  />
                  <q-checkbox
                    v-if="menu.actions.view !== undefined"
                    v-model="menu.actions.view"
                    :label="$t('common.check')"
                    color="main-color"
                  />
                  <q-checkbox
                    v-if="menu.actions.export !== undefined"
                    v-model="menu.actions.export"
                    :label="$t('common.export')"
                    color="main-color"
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
  import { getAdminAccountPermissionList, addAdminAccountPermission } from "@/api/adminAccount"
  import { PERMISSION } from "@/utils/constants"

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
    sub_permission: { id: number; actions: any }[]
  }
  interface SubPermission {
    id: number
    name: string
    layer: number
    actions: Record<string, boolean>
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

  const { search, spinShow, isSuccess, tableData } = useSearch(getAdminAccountPermissionList)

  onMounted(() => {
    Promise.all([search()])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        form.parent_permission = tableData.value.parent_permission
        /* form.parent_permission?.forEach((parent) => {

          parent.editAll = false
          parent.viewAll = false
          parent.exportAll = false
        })*/

        /* form.parent_permission?.forEach((parent) => {
          parent.editAll = false
          parent.viewAll = false
          parent.exportAll = false
            parent.sub_permission?.forEach((sub) => {
              if (sub.actions.edit) {
                sub.actions.edit = false
              }
              if (sub.actions.view) {
                sub.actions.view = false
              }
              if (sub.actions.export) {
                sub.actions.export = false
              }
            })
        })*/
        form.parent_permission = form.parent_permission?.filter((parent) => {
          if (!PERMISSION.I18nKeys[parent.id as PERMISSION.Enums]) {
            return false
          }

          parent.editAll = false
          parent.viewAll = false
          parent.exportAll = false

          parent.sub_permission = parent.sub_permission?.filter((sub) => {
            if (PERMISSION.I18nKeys[sub.id as PERMISSION.Enums]) {
              if (sub.actions.edit) {
                sub.actions.edit = false
              }
              if (sub.actions.view) {
                sub.actions.view = false
              }
              if (sub.actions.export !== undefined) {
                sub.actions.export = false
              }
              return true
            }
            return false
          })

          return parent.sub_permission.length > 0
        })
      })
      .catch((e: any) => {
        goBack()
      })
  })

  const AllToggle = (id: number, mode: string) => {
    const parentPermission = form.parent_permission?.find((item) => item.id === id)
    if (parentPermission) {
      parentPermission.sub_permission.forEach((menu) => {
        if (mode == "edit") {
          menu.actions.edit = parentPermission.editAll
        } else if (mode == "view") {
          menu.actions.view = parentPermission.viewAll
        } else if (mode == "export") {
          menu.actions.export = parentPermission.exportAll
        }
      })
    }
  }

  //是否顯示全選
  const showAllCheckbox = (sub_permission: any, mode: string) => {
    if (mode == "edit") {
      return sub_permission.some((menu: any) => menu.actions.edit !== undefined)
    } else if (mode == "view") {
      return sub_permission.some((menu: any) => menu.actions.view !== undefined)
    } else if (mode == "export") {
      return sub_permission.some((menu: any) => menu.actions.export !== undefined)
    }
  }

  watch(
    form,
    (newValue, oldValue) => {
      //如果子checkbox都勾選時 要讓全選變true
      newValue.parent_permission?.forEach((parent) => {
        const allEdit = parent.sub_permission.every((menu) => {
          return menu.actions && menu.actions.edit === true
        })
        const allView = parent.sub_permission.every((menu) => {
          return menu.actions && menu.actions.view === true
        })
        const allExport = parent.sub_permission.every((menu) => {
          return menu.actions && menu.actions.export === true
        })
        parent.editAll = allEdit
        parent.viewAll = allView
        parent.exportAll = allExport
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

    /* const filteredData = form.parent_permission?.flatMap((item) =>
      item.sub_permission.filter((sub) => Object.values(sub.actions).some((val) => val === true))
    )
    // Map the filtered data into the desired format
    const permission = filteredData?.map((item) => ({
      sub_permission_id: item.id,
      actions: Object.fromEntries(Object.entries(item.actions).filter(([key, value]) => value === true))
    }))*/

    const permission: { sub_permission_id: number; actions: Record<string, boolean> }[] = []
    form.parent_permission?.forEach((item) => {
      item.sub_permission.forEach((subPerm) => {
        const typedSubPerm = subPerm as SubPermission
        const hasTrue = Object.values(typedSubPerm.actions).includes(true)
        if (hasTrue) {
          permission.push({
            sub_permission_id: typedSubPerm.id,
            actions: typedSubPerm.actions
          })
        }
      })
    })
    console.log(permission)

    const forbiddenChars = /[^a-zA-Z0-9\u4e00-\u9fa5]/

    if (form.name === "") {
      errorMsg("common.please_enter_name")
      return
    } else if (form.name.length < 4) {
      errorMsg("error_msg.enter_name_four_characters_error")
      return
    } else if (forbiddenChars.test(form.name)) {
      errorMsg("error_msg.enter_account_forbidden_error")
      return
    } else if (permission.length <= 0) {
      errorMsg("error_msg.please_check_permissions")
      return
    }

    const sendData = {
      name: form.name,
      remark: form.remark,
      permission: permission
    }

    const res = await addAdminAccountPermission(sendData)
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

  function errorMsg(msg: string) {
    $q.notify({
      type: "negative",
      message: t(msg),
      position: "top",
      timeout: 1000
    })
    isLoading.value = false
  }
</script>

<style lang="scss" scoped>
  .addWrapper {
    width: 800px;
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
  ::v-deep(.q-checkbox__inner) {
    font-size: 36px;
  }
  .custom-edit {
    width: 60%;
    display: flex;
    justify-content: end;
  }
</style>
