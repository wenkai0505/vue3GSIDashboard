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
              <q-input
                v-model="form.member_account"
                outlined
                readonly
                stack-label
                :label="$t('table_header.account')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.password"
                outlined
                type="password"
                stack-label
                :loading="spinShow"
                :label="$t('common.change_password')"
              />
            </div>
            <div class="col-4">
              <q-input v-model="form.name" outlined stack-label :loading="spinShow" :label="$t('table_header.name')" />
            </div>
            <div class="col-4">
              <q-input
                v-model="form.phone"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.phone_number')"
              />
            </div>
            <div class="col-4">
              <q-input
                v-model="form.email"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.email')"
              />
            </div>
            <div class="col-12">
              <q-input
                v-model="form.remark"
                outlined
                stack-label
                :loading="spinShow"
                type="textarea"
                :label="$t('table_header.remark')"
              />
            </div>

            <q-card class="my-card col-3 q-mr-xl q-mt-sm bg-transparent">
              <q-card-section class="text-black q-pa-sm">
                <div>{{ $t("table_header.status") }}</div>
              </q-card-section>

              <q-card-actions align="left">
                <!--<q-btn-toggle
                  v-model="form.enable_or_disable"
                  toggle-color="main-color"
                  :options="[
                    {
                      label: t('common.enable'),
                      value: 0
                    },
                    { label: t('common.disable'), value: 1 }
                  ]"
                />-->
                <div class="enable">
                  <q-toggle
                    v-model="form.enable_or_disable"
                    :color="form.enable_or_disable ? 'positive' : 'negative'"
                    :false-value="0"
                    :true-value="1"
                    stack-label
                    :loading="spinShow"
                    :label="form.enable_or_disable ? $t('common.enable') : $t('common.disable')"
                  />
                </div>
              </q-card-actions>
            </q-card>
            <q-card class="my-card col-3 q-mr-xl q-mt-sm bg-transparent">
              <q-card-section class="text-black q-pa-sm">
                <div>{{ $t("query_params.account_status") }}</div>
              </q-card-section>

              <q-card-actions align="left">
                <q-btn-toggle
                  v-model="form.status"
                  toggle-color="main-color"
                  :options="[
                    { label: t('common.un_frozen'), value: 0 },
                    { label: t('common.frozen'), value: 1 }
                  ]"
                />
              </q-card-actions>
            </q-card>
            <q-card class="my-card col-3 q-mr-xl q-mt-sm bg-transparent">
              <q-card-section class="text-black q-pa-sm">
                <div>{{ $t("common.verify_binding") }}</div>
              </q-card-section>

              <q-card-actions align="left">
                <q-btn-toggle
                  v-model="form.verify_binding"
                  toggle-color="main-color"
                  :options="[
                    { label: t('common.binding'), value: 0 },
                    { label: t('common.unbind'), value: 1 }
                  ]"
                />
              </q-card-actions>
            </q-card>

            <!-- <div class="col-6 col-md-3 col-lg-auto">
              <q-toggle
                v-model="form.enable_or_disable"
                :color="form.enable_or_disable ? 'positive' : 'negative'"
                :false-value="0"
                :true-value="1"

                stack-label
                :loading="spinShow"
                :label="form.enable_or_disable ? $t('common.enable') : $t('common.disable')"
              />
            </div>-->
          </div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("common.permission_information") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-4 p_select">
              <span>{{ $t("query_params.permission_level") }}</span>
              <q-select v-model="form.permission_content" outlined :options="dropdownData.permissionLevelList" />
            </div>
          </div>
        </q-card-section>

        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div v-for="(item, index) in form.permission_list" :key="index" class="col-6">
              <div class="custom-box-label">{{ $t("menu." + item.main) }}</div>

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
  import { ref, reactive, onMounted } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useQueryStore } from "@/stores"

  import { useSearch } from "@/hook/useSearch"
  import { getAccountDetail } from "@/api/adminAccount"

  import type { adminAccountItem } from "@/api/response.type"
  const store = useQueryStore()
  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  interface IDropdownItem<T> {
    label: string
    value: T
  }
  interface Permission {
    main: string
    editAll: boolean
    checkAll: boolean
    menus: { name: string; edit: boolean; check: boolean }[]
  }
  let dropdownData = reactive({
    permissionLevelList: [] as IDropdownItem<number>[]
  })
  const checkBox = ref(false)
  const form = reactive<
    adminAccountItem & {
      phone?: string
      email?: string
      password?: string
      remark?: string
      verify_binding?: number
      permission_list?: Permission[]
    }
  >({
    id: 0,
    account: "",
    name: "",
    update_time: 0,
    permission_level: "",
    permission_content: 0,
    enable_or_disable: 0,
    status: 0,
    actions: 0,
    phone: "",
    email: "",
    password: "",
    remark: "",
    verify_binding: 0,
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

  const { search, spinShow, isSuccess, tableData } = useSearch(getAccountDetail)

  onMounted(() => {
    const id = route.params.id as string
    store.getPermissionLevel()
    store.permissionLevel.forEach((level) => {
      dropdownData.permissionLevelList.push({
        label: level === "All" ? t("common.all") : level,
        value: level
      })
    })

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        form.member_account = tableData.value.member_account
        form.name = tableData.value.name
        form.update_time = tableData.value.update_time
        form.permission_level = tableData.value.permission_level
        form.permission_content = tableData.value.permission_content
        form.enable_or_disable = tableData.value.enable_or_disable
        form.status = tableData.value.status
        form.phone = tableData.value.phone
        form.email = tableData.value.email
        form.password = tableData.value.password
        form.remark = tableData.value.remark
        form.verify_binding = tableData.value.verify_binding
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  function onCancel() {
    router.push({ name: "BackofficeAccountList" })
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
      router.push({ name: "BackofficeAccountList" })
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

  .custom-box-label {
    font-family: Noto Sans TC;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0em;
    text-align: left;
    margin-bottom: 12px;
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
