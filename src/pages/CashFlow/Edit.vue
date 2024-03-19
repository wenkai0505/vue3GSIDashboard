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
        <q-card-section class="q-pb-xs">
          <div>{{ $t("table_header.payer_name") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-input v-model="form.name" readonly square borderless class="edit-input" />
            </div>
            <q-card-section class="text-black q-pa-sm">
              <div class="q-ml-md q-mt-md">{{ $t("query_params.services") }}</div>
              <q-card class="col-3 q-ml-md q-mt-md bg-transparent">
                <q-card-actions align="left">
                  <q-toggle
                    v-model="form.editEnable"
                    :color="form.editEnable ? 'positive' : 'negative'"
                    :false-value="false"
                    :true-value="true"
                    keep-color
                    stack-label
                    :loading="spinShow"
                    :label="form.editEnable ? $t('common.enable') : $t('common.disable')"
                  />
                </q-card-actions>
              </q-card>
            </q-card-section>
          </div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div>{{ $t("query_params.services") }}</div>
        </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-list bordered class="bg-white no-shadow text-black flex no-border">
                <q-item v-for="service in services" :key="service.id">
                  <q-item-section avatar>
                    <q-checkbox v-model="service.isChecked" color="primary" disable />
                  </q-item-section>
                  <q-item-section class="text-body1 text-wrap">
                    <q-item-label>{{ $t(SERVICE_TYPE.I18nKeys[service.id as SERVICE_TYPE.Enums]) }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="">{{ $t("query_params.fund_method") }}</div>
        </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-list bordered class="bg-white no-shadow text-black flex no-border">
                <q-item v-for="fundMethod in fundMethods" :key="fundMethod">
                  <q-item-section avatar>
                    <q-checkbox v-model="form.type" color="primary" :true-value="fundMethod" class="no-indet" disable />
                  </q-item-section>
                  <q-item-section class="text-body1 text-wrap">
                    <q-item-label>{{
                      $t(FUND_METHOD_TYPE.I18nKeys[fundMethod as FUND_METHOD_TYPE.Enums])
                    }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-subtitle2 text-bold">{{ $t("common.currency_and_limit_settings") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md q-pt-md q-mb-md items-center">
            <div>
              {{ $t("common.supported_currencies") }}
            </div>
            <div class="col-3">
              <CurrencySelect v-model="form.currency" readonly label="" name="currency" class="edit-input no-label" />
            </div>
          </div>
          <!--限額 -->
          <!-- <div class="row q-col-gutter-sm items-center">
            <div class="col-6 row q-col-gutter-md items-center">
              <div>{{ $t("common.deposit_limit") }}</div>
              <div class="col-4">
                <q-input v-model="form.deposit_limit" readonly square borderless class="edit-input" />
              </div>
              <div class="row items-center justify-center">~</div>
              <div class="col-4">
                <q-input v-model="form.deposit_limit" readonly square borderless class="edit-input" />
              </div>
            </div>
            <div class="col-6 row q-col-gutter-md items-center">
              <div>{{ $t("common.withdrawal_limit") }}</div>
              <div class="col-4">
                <q-input v-model="form.withdrawal_limit" readonly square borderless class="edit-input" />
              </div>
              <div class="row items-center justify-center">~</div>
              <div class="col-4">
                <q-input v-model="form.withdrawal_limit" readonly square borderless class="edit-input" />
              </div>
            </div>
          </div> -->
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-subtitle2 text-bold">{{ $t("table_header.activate_master_agent") }}</div>
        </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <q-list bordered class="bg-white no-shadow text-black flex no-border row">
                <q-item v-for="agent in agentList" :key="agent.id" class="col-4">
                  <q-item-section avatar>
                    <q-checkbox v-model="form.resultAgentIds" color="primary" :val="agent.id" />
                  </q-item-section>
                  <q-item-section class="text-body1 text-wrap">
                    <q-item-label>{{ agent.display_name }} ({{ agent.id }})</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </q-card-section>
        <div v-if="appMode === ENV_MODE_ENUM.ADMIN">
          <q-card-section class="q-pb-xs">
            <div>{{ $t("table_header.remark") }}</div>
          </q-card-section>
          <q-card-section>
            <div class="row q-col-gutter-md">
              <div class="col-12">
                <q-input v-model="form.editRemark" autogrow square borderless class="edit-input" />
              </div>
            </div>
          </q-card-section>
        </div>
        <q-card-actions class="q-py-xl" align="center">
          <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="goBack">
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
  import { ref, reactive, onMounted, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { equals } from "ramda"
  import { useSearch } from "@/hook/useSearch"
  import { useEnv, ENV_MODE_ENUM } from "@/hook/useEnv"
  import CurrencySelect from "@/components/query/selects/currency.vue"
  import { genEnumToArray } from "@/stores/queryStore"
  import { FUND_METHOD_TYPE, SERVICE_TYPE } from "@/utils/constants"
  import { getAdminAgentList, getGeneralAgentList } from "@/api/common"
  import { getGatewayDetail, setGatewayInfo, setGatewayMasterIds, setGatewayAgentIds } from "@/api/paymentGateway"
  import type * as Response from "@/api/response.type"
  import type * as Request from "@/api/request.type"

  const route = useRoute()
  const router = useRouter()
  const $q = useQuasar()
  const { t } = useI18n()
  const { appMode } = useEnv()

  const isLoading = ref(false)
  const gatewayId = ref(0)

  const form = reactive<
    Response.GatewatItemDetail & {
      originAgentIds: number[]
      resultAgentIds: number[]
      disable_agent_ids: number[]
      enable_agent_ids: number[]
      editRemark?: string
      editEnable?: boolean
    }
  >({
    id: 1,
    name: "",
    type: 0,
    enable: false,
    deposit: false,
    withdraw: false,
    currency: 0,
    remark: "",
    master_count: 0,
    agent_count: 0,
    master_ids: [],
    agent_ids: [],
    originAgentIds: [],
    resultAgentIds: [],
    disable_agent_ids: [],
    enable_agent_ids: []
  })

  const services = computed(() => {
    const serviceType = genEnumToArray(SERVICE_TYPE.Enums)
    return serviceType.map((e) => {
      const result = { id: e, isChecked: false }
      if (form.deposit && form.withdraw && e === SERVICE_TYPE.Enums.DepositAndWithdrawalFlow) {
        result.isChecked = true
      }
      if (form.deposit && e === SERVICE_TYPE.Enums.DepositFlow) {
        result.isChecked = true
      }
      if (form.withdraw && e === SERVICE_TYPE.Enums.WithdrawalFlow) {
        result.isChecked = true
      }
      return result
    })
  })

  const fundMethods = computed(() => genEnumToArray(FUND_METHOD_TYPE.Enums))

  const agentList = ref<Response.GetAdminAgentList>([])

  const { search, spinShow, isSuccess, tableData } = useSearch(getGatewayDetail)

  const handleAgentId = (originAgentIds: number[], resultAgentIds: number[]) => {
    const resultSet = new Set(resultAgentIds)
    form.enable_agent_ids = [...resultAgentIds]
    form.disable_agent_ids = originAgentIds.filter((item) => !resultSet.has(item))
  }

  const goBack = () => {
    router.push({ name: "CashFlowList" })
  }

  const onSubmit = async () => {
    const tasks: Promise<any>[] = []

    if (!equals(form.originAgentIds, form.resultAgentIds)) {
      handleAgentId(form.originAgentIds, form.resultAgentIds)
      const payload: Request.SetGatewayMasterIds = {
        id: gatewayId.value
      }
      if (appMode === ENV_MODE_ENUM.ADMIN) {
        payload.disable_master_ids = form.disable_agent_ids
        payload.enable_master_ids = form.enable_agent_ids
        tasks.push(setGatewayMasterIds(payload))
      }
      if (appMode === ENV_MODE_ENUM.GENERAL_AGENT) {
        payload.disable_agent_ids = form.disable_agent_ids
        payload.enable_agent_ids = form.enable_agent_ids
        tasks.push(setGatewayAgentIds(payload))
      }
    }

    if (form.remark !== form.editRemark || form.enable !== form.editEnable) {
      const payload: Request.SetGatewayInfo = {
        id: gatewayId.value,
        remark: form.editRemark,
        enable: form.editEnable
      }
      tasks.push(setGatewayInfo(payload))
    }

    if (tasks.length > 0) {
      isLoading.value = true
      Promise.all(tasks)
        .then((results) => {
          const allApiCodeZero = results.every((e) => e.code === 0)
          if (allApiCodeZero) {
            $q.notify({
              color: "green",
              message: t("message.edit_success"),
              position: "top",
              timeout: 1000
            })
            goBack()
          } else {
            results.forEach((e) => {
              if (e.code !== 0) {
                $q.notify({
                  type: "negative",
                  message: e.msg,
                  position: "top",
                  timeout: 1000
                })
              }
            })
          }
          isLoading.value = false
        })
        .catch((e: any) => {
          // 取得資料失敗則踢回上一頁
          isLoading.value = false
        })
    } else {
      goBack()
    }
  }

  onMounted(() => {
    gatewayId.value = parseInt(route.params.id as string)

    const tasks: Promise<any>[] = [search({ id: gatewayId.value })]

    if (appMode === ENV_MODE_ENUM.ADMIN) {
      tasks.push(getAdminAgentList())
    }
    if (appMode === ENV_MODE_ENUM.GENERAL_AGENT) {
      tasks.push(getGeneralAgentList())
    }

    Promise.all(tasks)
      .then((results) => {
        form.id = tableData.value.id
        form.name = tableData.value.name
        form.type = tableData.value.type
        form.enable = tableData.value.enable
        form.editEnable = tableData.value.enable
        form.deposit = tableData.value.deposit
        form.withdraw = tableData.value.withdraw
        form.currency = tableData.value.currency
        form.remark = tableData.value.remark
        form.editRemark = tableData.value.remark
        // TODO: 可能需要判斷環境
        if (appMode === ENV_MODE_ENUM.ADMIN) {
          form.originAgentIds = tableData.value.master_ids
          form.resultAgentIds = [...tableData.value.master_ids]
        }
        if (appMode === ENV_MODE_ENUM.GENERAL_AGENT) {
          form.originAgentIds = tableData.value.agent_ids
          form.resultAgentIds = [...tableData.value.agent_ids]
        }

        if (results[1]) {
          const { code, data } = results[1]
          if (code !== 0) {
            goBack()
          }
          agentList.value = data.list
        }

        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  @import "@/css/form.scss";
  .enable {
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
</style>
