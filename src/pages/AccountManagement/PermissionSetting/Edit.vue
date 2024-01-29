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
            <div v-for="(item, index) in form.permission_list" :key="index" class="col-6">
              <div class="flex-column-top">
                <div class="custom-box">
                  <div class="custom-box-label">{{ $t("menu." + item.main) }}</div>
                  <div class="custom-edit">
                    <q-checkbox v-model="item.editAll" :label="$t('btn.select_all')" color="main-color" />
                    <q-checkbox v-model="item.checkAll" :label="$t('btn.select_all')" color="main-color" />
                  </div>
                </div>
              </div>
              <div class="flex-column">
                <div v-for="(menu, menuIndex) in item.menus" :key="menuIndex" class="custom-box">
                  {{ $t("menu." + menu.name) }}
                  <div class="custom-edit">
                    <q-checkbox v-model="menu.edit" :label="$t('common.edit')" color="main-color" />
                    <q-checkbox v-model="menu.check" :label="$t('common.check')" color="main-color" />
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
  import { GetAdminAccountPermissionDetail } from "@/api/adminAccount"

  import type { adminAccountPermissionItem } from "@/api/response.type"
  const store = useQueryStore()
  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

  interface Permission {
    main: string
    editAll: boolean
    checkAll: boolean
    menus: { name: string; edit: boolean; check: boolean }[]
  }
  const form = reactive<
    adminAccountPermissionItem & {
      permission_list?: Permission[]
    }
  >({
    id: 0,
    name: "",
    permission_content: 0,
    enable_or_disable: 0,
    actions: 0,
    remark: "",
    permission_list: [
      {
        main: "account_management",
        editAll: false,
        checkAll: false,
        menus: [
          { name: "backoffice_account", edit: false, check: false },
          { name: "permission_setting", edit: false, check: false },
          { name: "user_action_log", edit: false, check: false }
        ]
      },
      {
        main: "product",
        editAll: false,
        checkAll: false,
        menus: [
          { name: "product_switch", edit: false, check: false },
          { name: "game_entrance_settings", edit: false, check: false },
          { name: "product_maintenance_settings", edit: false, check: false }
        ]
      }
    ] as Permission[]
  })

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(GetAdminAccountPermissionDetail)
  /*const permissionList = reactive<Permission[]>([
    {
      main: "account_management",
      editAll: false,
      checkAll: false,
      menus: [
        { name: "backoffice_account", edit: false, check: false },
        { name: "permission_setting", edit: false, check: false },
        { name: "user_action_log", edit: false, check: false }
      ]
    },
    {
      main: "product",
      editAll: false,
      checkAll: false,
      menus: [
        { name: "product_switch", edit: false, check: false },
        { name: "game_entrance_settings", edit: false, check: false },
        { name: "product_maintenance_settings", edit: false, check: false }
      ]
    }
  ])*/

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        form.name = tableData.value.name
        form.permission_content = tableData.value.permission_content
        form.enable_or_disable = tableData.value.enable_or_disable
        form.remark = tableData.value.remark
      })

      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  watch(
    () => form.permission_list?.map((group: any) => ({ editAll: group.editAll, checkAll: group.checkAll })),
    (newValues, oldValues) => {
      newValues?.forEach((newVal: any, index: any) => {
        // 只在主選單發生變化時更新子選單
        if (newVal.editAll !== (oldValues && oldValues[index]?.editAll)) {
          form.permission_list[index].menus.forEach((menu: any) => {
            menu.edit = newVal.editAll
          })
        }

        if (newVal.checkAll !== (oldValues && oldValues[index]?.checkAll)) {
          form.permission_list[index].menus.forEach((menu: any) => {
            menu.check = newVal.checkAll
          })
        }
      })
    },
    { deep: true }
  )

  function onCancel() {
    router.push({ name: "PermissionSettingList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  function onSubmit() {
    isLoading.value = true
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
