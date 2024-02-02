<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.edit_payment") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-input v-model="form.payer_name" outlined readonly stack-label :label="$t('table_header.payer_name')" />
            </div>
            <q-card-section class="text-black q-pa-sm">
              <div class="q-ml-md q-mt-md">{{ $t("query_params.services") }}</div>
              <q-card class="col-3 q-ml-md q-mt-md bg-transparent">
                <q-card-actions align="left">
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
                </q-card-actions>
              </q-card>
            </q-card-section>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="q-ml-md q-mt-md">{{ $t("query_params.services") }}</div>
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-list bordered class="bg-white no-shadow text-black flex no-border">
                <q-item v-for="todo in serviceTodos" :key="todo.id">
                  <q-item-section avatar>
                    <q-checkbox :id="todo.id" v-model="todo.completed" color="primary" />
                  </q-item-section>
                  <q-item-section class="text-body1 text-wrap">
                    <q-item-label>{{ todo.todo }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="q-ml-md q-mt-md">{{ $t("query_params.fund_method") }}</div>
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-list bordered class="bg-white no-shadow text-black flex no-border">
                <q-item v-for="todo in fundMeethodTodos" :key="todo.id">
                  <q-item-section avatar>
                    <q-checkbox :id="todo.id" v-model="todo.completed" color="primary" />
                  </q-item-section>
                  <q-item-section class="text-body1 text-wrap">
                    <q-item-label>{{ todo.todo }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("common.currency_and_limit_settings") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md q-pt-md q-mb-md">
            <div class="col-4">
              <q-input
                v-model="form.supported_currencies"
                outlined
                readonly
                stack-label
                :label="$t('common.supported_currencies')"
              />
            </div>
          </div>
          <div class="row q-col-gutter-md">
            <div class="col-4">
              <q-input v-model="form.deposit_limit" outlined readonly stack-label :label="$t('common.deposit_limit')" />
            </div>
            <div class="row items-center justify-center">~</div>
            <div class="col-4">
              <q-input v-model="form.deposit_limit" outlined readonly stack-label :label="$t('common.deposit_limit')" />
            </div>
          </div>
          <div class="row q-col-gutter-md q-pt-md">
            <div class="col-4">
              <q-input
                v-model="form.withdrawal_limit"
                outlined
                readonly
                stack-label
                :label="$t('common.withdrawal_limit')"
              />
            </div>
            <div class="row items-center justify-center">~</div>
            <div class="col-4">
              <q-input
                v-model="form.withdrawal_limit"
                outlined
                readonly
                stack-label
                :label="$t('common.withdrawal_limit')"
              />
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("table_header.activate_master_agent") }}</div>
        </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-list bordered class="bg-white no-shadow text-black flex no-border">
                <q-item v-for="todo in agentTodos" :key="todo.id">
                  <q-item-section avatar>
                    <q-checkbox :id="todo.id" v-model="todo.completed" color="primary" />
                  </q-item-section>
                  <q-item-section class="text-body1 text-wrap">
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
  import { getSingleCashFlowList } from "@/api/cashFlow"

  import type { cashFlowItem } from "@/api/response.type"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

  const form = reactive<
    cashFlowItem & {
      id?: number
      payer_name?: string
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
    payer_name: "",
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
  const serviceTodos = ref([
    {
      id: 1,
      completed: false,
      todo: t("common.deposit_flow_type")
    },
    {
      id: 2,
      completed: false,
      todo: t("common.withdrawal_flow_type")
    }
  ])
  const fundMeethodTodos = ref([
    {
      id: 1,
      completed: false,
      todo: t("table_header.money_transfer")
    },
    {
      id: 2,
      completed: false,
      todo: "QR Code"
    },
    {
      id: 3,
      completed: false,
      todo: t("table_header.electronic_wallet")
    },
    {
      id: 4,
      completed: false,
      todo: "Apple pay"
    },
    {
      id: 5,
      completed: false,
      todo: "Paypal"
    }
  ])
  const agentTodos = ref([
    {
      id: 1,
      completed: false,
      todo: "總代名稱(總代ID)1",
      todo_desc: "Task Item 1 Desc"
    },
    {
      id: 2,
      completed: false,
      todo: "總代名稱(總代ID)2",
      todo_desc: "Task Item 2 Desc"
    },
    {
      id: 3,
      completed: false,
      todo: "總代名稱(總代ID)3",
      todo_desc: "Task Item 3 Desc"
    },
    {
      id: 4,
      completed: false,
      todo: "總代名稱(總代ID)4",
      todo_desc: "Task Item 4 Desc"
    },
    {
      id: 5,
      completed: false,
      todo: "總代名稱(總代ID)5",
      todo_desc: "Task Item 5 Desc"
    },
    {
      id: 6,
      completed: false,
      todo: "總代名稱(總代ID)6",
      todo_desc: "Task Item 6 Desc"
    },
    {
      id: 7,
      completed: false,
      todo: "總代名稱(總代ID)7",
      todo_desc: "Task Item 7 Desc"
    }
  ])
  const { search, spinShow, isSuccess, tableData } = useSearch(getSingleCashFlowList)

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }

        form.payer_name = tableData.value.payer_name
        form.enable_or_disable = tableData.value.enable_or_disable
        form.completed = tableData.value.completed
        form.supported_currencies = tableData.value.supported_currencies
        form.deposit_limit = tableData.value.deposit_limit
        form.withdrawal_limit = tableData.value.withdrawal_limit
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  function onCancel() {
    router.push({ name: "CashFlowList" })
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
      router.push({ name: "CashFlowList" })
      isLoading.value = false
    }, 500)
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  .enable {
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
</style>
