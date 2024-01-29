<template>
  <q-card class="no-shadow bg-transparent">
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

    <q-card-section align="center" class="q-mt-xl">
      <q-btn color="main-color q-px-xl" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted, reactive } from "vue"
  import { useQueryStore } from "@/stores"
  import { useI18n } from "vue-i18n"
  import { useStepper } from "@/hook/useStepper"
  import type { adminAccountItem } from "@/api/response.type"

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

  const store = useQueryStore()
  const { t } = useI18n()
  const { nextPrevStep } = useStepper()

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

  onMounted(() => {
    store.getPermissionLevel()
    store.permissionLevel.forEach((level) => {
      dropdownData.permissionLevelList.push({
        label: level === "All" ? t("common.all") : level,
        value: level
      })
    })
  })

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>

<style lang="scss" scoped>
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
</style>
