<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.edit_general_agency_management") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("common.general_agent_information") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-input
                v-model="form.master_agent_ID"
                outlined
                readonly
                stack-label
                :label="$t('table_header.master_agent_ID')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.master_agent_account"
                outlined
                type="password"
                stack-label
                :loading="spinShow"
                :label="$t('table_header.master_agent_account')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.password"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.password')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.confirm_password"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.confirm_password')"
              />
            </div>
            <div class="col-4">
              <q-input
                v-model="form.master_agent_name"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.master_agent_name')"
              />
            </div>
            <div class="col-4">
              <q-input
                v-model="form.contact_person"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('common.contact_person')"
              />
            </div>
            <div class="col-4">
              <q-input
                v-model="form.phone"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('query_params.phone')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.email"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.email')"
              />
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
            <div class="col-4 col-md-3 col-lg-auto">
              <q-toggle
                v-model="form.enable_or_disable"
                :color="form.enable_or_disable ? 'positive' : 'negative'"
                :false-value="0"
                :true-value="1"
                keep-color
                stack-label
                :loading="spinShow"
                :label="form.enable_or_disable ? $t('common.enable') : $t('common.disable')"
              />
            </div>
            <div class="col-4 col-md-3 col-lg-auto">
              <q-toggle
                v-model="form.account_frozen"
                :color="form.account_frozen ? 'negative' : 'positive'"
                :false-value="0"
                :true-value="1"
                keep-color
                stack-label
                :loading="spinShow"
                :label="form.account_frozen ? $t('common.frozen') : $t('common.un_frozen')"
              />
            </div>
            <div class="col-4 col-md-3 col-lg-auto">
              <q-toggle
                v-model="form.binding"
                :color="form.binding ? 'negative' : 'positive'"
                :false-value="0"
                :true-value="1"
                keep-color
                stack-label
                :loading="spinShow"
                :label="form.binding ? $t('common.binding') : $t('common.not_bound')"
              />
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("common.available_currencies") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-list bordered class="bg-white no-shadow text-black flex no-border">
                <q-item v-for="todo in todos" :key="todo.id">
                  <q-item-section avatar>
                    <q-checkbox :id="todo.id" v-model="todo.completed" color="primary" />
                  </q-item-section>
                  <q-item-section
                    class="text-body1 text-wrap"
                    :style="todo.completed ? { textDecoration: 'line-through' } : {}"
                  >
                    <q-item-label>{{ todo.todo }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("table_header.product_setting") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-list bordered class="bg-white no-shadow text-black flex no-border">
                <q-item v-for="todo in todos" :key="todo.id">
                  <q-item-section avatar>
                    <q-checkbox :id="todo.id" v-model="todo.completed" color="primary" />
                  </q-item-section>
                  <q-item-section
                    class="text-body1 text-wrap"
                    :style="todo.completed ? { textDecoration: 'line-through' } : {}"
                  >
                    <q-item-label>{{ todo.todo }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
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

  import { useSearch } from "@/hook/useSearch"
  import { getMemberDetail } from "@/api/member"
  import { GENDER } from "@/utils/constants"

  import type { generalAgencyItem } from "@/api/response.type"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

  const form = reactive<
    generalAgencyItem & {
      id?: number
      master_agent_ID?: string
      master_agent_account?: string
      master_agent_name?: string
      password?: string
      confirm_password?: string
      contact_person?: string
      phone?: string
      email?: string
      remark?: string
      enable_or_disable?: number
      account_frozen?: number
      binding?: number
    }
  >({
    id: 0,
    master_agent_ID: "",
    master_agent_account: "",
    password: "",
    master_agent_name: "",
    confirm_password: "",
    contact_person: "",
    phone: "",
    email: "",
    remark: "",
    enable_or_disable: 0,
    account_frozen: 0,
    binding: ""
  })

  function goBack() {
    router.back()
  }
  const todos = ref([
    {
      id: 1,
      completed: false,
      todo: "Task Item 1",
      todo_desc: "Task Item 1 Desc"
    },
    {
      id: 2,
      completed: false,
      todo: "Task Item 2",
      todo_desc: "Task Item 2 Desc"
    },
    {
      id: 3,
      completed: false,
      todo: "Task Item 3",
      todo_desc: "Task Item 3 Desc"
    },
    {
      id: 4,
      completed: false,
      todo: "Task Item 4",
      todo_desc: "Task Item 4 Desc"
    },
    {
      id: 5,
      completed: false,
      todo: "Task Item 5",
      todo_desc: "Task Item 5 Desc"
    },
    {
      id: 6,
      completed: false,
      todo: "Task Item 6",
      todo_desc: "Task Item 6 Desc"
    },
    {
      id: 7,
      completed: false,
      todo: "Task Item 7",
      todo_desc: "Task Item 7 Desc"
    }
  ])
  const { search, spinShow, isSuccess, tableData } = useSearch(getMemberDetail)

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }

        form.master_agent_ID = tableData.value.master_agent_ID
        form.master_agent_account = tableData.value.master_agent_account
        form.master_agent_name = tableData.value.master_agent_name
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  function onCancel() {
    router.push({ name: "GeneralAgencyManagementList" })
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
      router.push({ name: "GeneralAgencyManagementList" })
      isLoading.value = false
    }, 500)
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
</style>
