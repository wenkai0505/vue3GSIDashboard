<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.edit_account") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("common.account_info") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-input v-model="form.name" outlined readonly stack-label :label="$t('table_header.account')" />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.remark"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.remark')"
              />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div v-for="(item, index) in form.parent_permission" :key="item.id" class="col-6">
              <div class="flex-column-top">
                <div class="custom-box">
                  <div class="custom-box-label">{{ $t("account_management." + item.name) }}</div>
                  <div class="custom-edit">
                    <q-checkbox
                      v-model="item.editAll"
                      :label="$t('btn.select_all')"
                      color="main-color"
                      @click="AllToggle(item.id, 'edit')"
                      v-if="showAllCheckbox(item.sub_permission, 'edit')"
                    />
                    <q-checkbox
                      v-model="item.viewAll"
                      :label="$t('btn.select_all')"
                      color="main-color"
                      @click="AllToggle(item.id, 'view')"
                      v-if="showAllCheckbox(item.sub_permission, 'view')"
                    />
                    <q-checkbox
                      v-model="item.exportAll"
                      :label="$t('btn.select_all')"
                      color="main-color"
                      @click="AllToggle(item.id, 'export')"
                      v-if="showAllCheckbox(item.sub_permission, 'export')"
                    />
                  </div>
                </div>
              </div>
              <div class="flex-column">
                <div v-for="(menu, menuIndex) in item.sub_permission" :key="menu.name" class="custom-box">
                  {{ $t("account_management." + menu.name) }}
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
          <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{
            $t("btn.check")
          }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, watch } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useQueryStore } from "@/stores"

  import { useSearch } from "@/hook/useSearch"
  import { GetAdminAccountPermissionDetail, UpdateAdminAccountPermissionDetail } from "@/api/adminAccount"

  import type { adminAccountPermissionItem } from "@/api/response.type"
  const store = useQueryStore()
  const route = useRoute()
  const router = useRouter()

  const { t } = useI18n()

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

  const { search, spinShow, isSuccess, tableData } = useSearch(GetAdminAccountPermissionDetail)

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        form.name = tableData.value.name
        form.remark = tableData.value.remark
        form.parent_permission = tableData.value.parent_permission
        form.parent_permission?.forEach((parent) => {
          parent.editAll = false
          parent.viewAll = false
          parent.exportAll = false
          /* parent.sub_permission.forEach((menu) => {
            menu.actions = {
              edit: menu.actions.edit !== undefined ? menu.actions.edit : false,
              view: menu.actions.view !== undefined ? menu.actions.view : false,
              export: menu.actions.export !== undefined ? menu.actions.export : false
            }
          })*/
        })
      })

      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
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
  /*watch(
    () => form.parent_permission?.map((group: any) => ({ editAll: group.editAll, checkAll: group.checkAll })),
    (newValues, oldValues) => {
      newValues?.forEach((newVal: any, index: any) => {
        // 只在主選單發生變化時更新子選單
        if (newVal.editAll !== (oldValues && oldValues[index]?.editAll)) {
          form.parent_permission[index].menus.forEach((menu: any) => {
            menu.edit = newVal.editAll
          })
        }

        if (newVal.checkAll !== (oldValues && oldValues[index]?.checkAll)) {
          form.parent_permission[index].menus.forEach((menu: any) => {
            menu.check = newVal.checkAll
          })
        }
      })
    },
    { deep: true }
  )*/

  function onCancel() {
    router.push({ name: "PermissionSettingList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  const onSubmit = async () => {
    isLoading.value = true

    const id = route.params.id as string

    const permission = form.parent_permission
      ?.map((item) => {
        return item.sub_permission.map((subItem) => {
          return {
            sub_permission_id: subItem.id,
            actions: subItem.actions
          }
        })
      })
      .flat()
    const sendData = {
      id: parseInt(id),
      Name: form.name,
      Remark: form.remark,
      permission: permission
    }

    const res = await UpdateAdminAccountPermissionDetail(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      setTimeout(() => {
        router.push({ name: "PermissionSettingList" })
        isLoading.value = false
      }, 500)
    }

    isLoading.value = false
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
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
</style>
