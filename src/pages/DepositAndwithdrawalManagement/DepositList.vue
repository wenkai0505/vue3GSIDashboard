<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start q-gutter-xs">
          <q-btn outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="file_upload" />
          </q-btn>
          <q-btn color="primary" @click="onTagSetting">{{ $t("btn.tag_settings") }}</q-btn>
        </div>
        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          table-header-class="bg-success"
          row-key="id"
        >
          <template #body="props">
            <q-tr>
              <q-td key="id" :props="props">
                <q-btn flat fab-mini color="blue" @click="onOpenDetail(props.row)">{{ props.row.id }}</q-btn>
              </q-td>
              <q-td key="member_account" :props="props" @click="onOpenDetail(props.row)">
                <q-btn flat fab-mini color="blue">
                  {{ props.row.member_account }}
                </q-btn>
              </q-td>
              <q-td key="member_name" :props="props">
                {{ props.row.member_name }}
              </q-td>
              <q-td key="level_name" :props="props">
                {{ props.row.level_name }}
              </q-td>
              <q-td key="payment_type" :props="props">
                {{ $t(FUND_METHOD_TYPE.I18nKeys[props.row.payment_type]) }}
              </q-td>
              <q-td key="payment_gateway_name" :props="props">
                {{ props.row.payment_gateway_name }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>
              <q-td key="amount" :props="props">
                {{ moneyFormat(props.row.amount, 2) }}
              </q-td>
              <q-td key="deduction_fee" :props="props">
                {{ props.row.deduction_fee }}
              </q-td>
              <q-td key="promotion_amount" :props="props">
                {{ props.row.promotion_amount }}
              </q-td>
              <q-td key="audit_amount" :props="props">
                {{ props.row.audit_amount }}
              </q-td>
              <q-td key="actual_amount" :props="props">
                {{ moneyFormat(props.row.actual_amount, 2) }}
              </q-td>
              <q-td key="is_first" :props="props">
                <span v-if="props.row.first_deposit"> Y </span>
                <span v-else> N </span>
              </q-td>
              <q-td key="status" :props="props">
                {{ $t(SAVE_STATUS_TYPE.I18nKeys[props.row.status]) }}
              </q-td>
              <q-td key="label_count" :props="props">
                {{ props.row.label_count }}
              </q-td>
              <!-- 編輯 -->
              <q-td key="actions" :props="props">
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("btn.pass") }}</q-btn>
                <q-btn color="red">{{ $t("btn.reject") }}</q-btn>
              </q-td>
              <!-- 審核日期 -->
              <q-td key="verified_date" :props="props">
                {{ genTimeFormat(props.row.verified_date) }}
              </q-td>
              <q-td key="submit_date" :props="props">
                {{ genTimeFormat(props.row.submit_date) }}
              </q-td>
              <q-td key="operator" :props="props">
                {{ props.row.operator }}
              </q-td>
            </q-tr>
          </template>

          <!-- 查無資料 -->
          <template #no-data>
            <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
          </template>
        </q-table>
      </template>
    </query>
  </div>
  <!-- 設定彈窗 -->
  <dialog-comp v-model="editDialog" :configs="dialogConfigs.edit" :loading="editLoading">
    <template #mainContent>
      <div class="text-grey-8 flex flex-column q-mb-md">
        <span>{{ $t("common.illustrate") }}</span>
        <span>{{ $t("common.sends_a_deposit_request_detail_one") }}</span>
        <span>{{ $t("common.sends_a_deposit_request_detail_two") }}</span>
        <span>{{ $t("common.sends_a_deposit_request_detail_three") }}</span>
      </div>
      <span>{{ $t("common.tag_choice") }}</span>
      <div class="row q-col-gutter-md">
        <div class="col-12">
          <q-item>
            <q-item-section avatar>
              <q-checkbox v-model="form.deposit_tag" color="primary" />
            </q-item-section>
            <q-item-section class="text-body1 text-wrap">
              <q-item-label>{{ $t("common.deposit_tag") }}</q-item-label>
            </q-item-section>
          </q-item>
          <q-list bordered class="bg-white no-shadow text-black flex no-border">
            <q-item v-for="tag in depositTags" :key="tag.id">
              <q-item-section avatar>
                <q-checkbox :id="tag.id" v-model="tag.completed" color="primary" />
              </q-item-section>
              <q-item-section class="text-body1 text-wrap">
                <q-item-label>{{ tag.title }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </div>
        <div class="col-12">
          <q-item>
            <q-item-section avatar>
              <q-checkbox v-model="form.withdraw_tag" color="primary" />
            </q-item-section>
            <q-item-section class="text-body1 text-wrap">
              <q-item-label>{{ $t("common.withdraw_tag") }}</q-item-label>
            </q-item-section>
          </q-item>
          <q-list bordered class="bg-white no-shadow text-black flex no-border">
            <q-item v-for="tag in withdrawTags" :key="tag.id">
              <q-item-section avatar>
                <q-checkbox :id="tag.id" v-model="tag.completed" color="primary" />
              </q-item-section>
              <q-item-section class="text-body1 text-wrap">
                <q-item-label>{{ tag.title }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </div>
        <div class="col-12">
          <q-item>
            <q-item-section avatar>
              <q-checkbox v-model="form.promote_tag" color="primary" />
            </q-item-section>
            <q-item-section class="text-body1 text-wrap">
              <q-item-label>{{ $t("common.promote_tag") }}</q-item-label>
            </q-item-section>
          </q-item>
          <q-list bordered class="bg-white no-shadow text-black flex no-border">
            <q-item v-for="tag in promoteTags" :key="tag.id">
              <q-item-section avatar>
                <q-checkbox :id="tag.id" v-model="tag.completed" color="primary" />
              </q-item-section>
              <q-item-section class="text-body1 text-wrap">
                <q-item-label>{{ tag.title }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </div>
      </div>
    </template>
  </dialog-comp>

  <!-- 彈窗 -->
  <dialog-comp v-model="detailDialog" :configs="dialogConfigs.detail">
    <template #mainContent>
      <div class="row q-col-gutter-md">
        <div class="col-12 q-mb-sm">
          <div class="q-pb-md q-pt-md">
            {{ $t("table_header.withdrawal_number") }}
            <span class="text-blue">{{ dialogData.detail.trans_code }}</span>
          </div>
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
        </div>
        <!--會員資料-->
        <div class="col-12" v-if="dialogMemberData[0].id !== 0">
          <div class="q-mb-md">
            {{ $t("table_header.member_details") }}
          </div>
          <q-table
            square
            hide-pagination
            :rows="dialogMemberData"
            :columns="dialogAccountColumn"
            row-key="order_number"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("table_header.account") }}
                </q-td>
                <q-td key="content" :props="props">
                  {{ props.row.account }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("query_params.tier_when_withdrawal") }}
                </q-td>
                <q-td key="content" :props="props">
                  {{ props.row.member_level }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("query_params.account_status") }}
                </q-td>
                <q-td key="content" :props="props">
                  <span v-if="props.row.enable == 1">{{ $t("common.enable") }}</span>
                  <span v-else>{{ $t("common.disable") }}</span>
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props"> {{ $t("query_params.member_tag") }} </q-td>
                <!--會員標籤-->
                <q-td key="content" :props="props">
                  <div class="q-pt-md">
                    <p v-for="(item, Index) in props.row.member_tag" :key="item.id">
                      {{ item.name }}
                    </p>
                  </div>
                </q-td>
              </q-tr>
            </template>
          </q-table>
          <!--金流明細-->
          <div class="q-my-md">
            {{ $t("table_header.cash_flow_details") }}
          </div>
          <q-table
            square
            hide-pagination
            :rows="dialogBankData"
            :columns="dialogAccountColumn"
            row-key="order_number"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("table_header.currency") }}
                </q-td>
                <q-td key="content" :props="props">
                  {{ props.row.currency }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("query_params.fund_method") }}
                </q-td>
                <q-td key="content" :props="props">
                  {{ props.row.payment_type }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("table_header.payment_provider") }}
                </q-td>
                <q-td key="content" :props="props">
                  {{ props.row.payment_gateway_name }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("edit_form.bank_account") }}
                </q-td>
                <q-td key="content" :props="props">
                  {{ props.row.bank_account }}
                  <q-btn icon="content_copy" size="sm" color="primary" flat dense />
                </q-td>
              </q-tr>
            </template>
          </q-table>
          <div class="q-my-md">
            {{ $t("table_header.withdrawal_details") }}
          </div>
          <q-table
            square
            hide-pagination
            :rows="dialogAmountData"
            :columns="dialogWithdrawalColumn"
            row-key="order_number"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <q-td key="project" :props="props">
                  {{ $t("table_header.withdrawal_currency") }}
                </q-td>
                <q-td key="withdrawal_currency" :props="props">
                  {{ props.row.amount }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="project" :props="props">
                  {{ $t("table_header.fee") }}
                </q-td>
                <q-td key="withdrawal_currency" :props="props">
                  <span class="text-deep-pink">-{{ props.row.deduction_fee }}</span>
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="project" :props="props">
                  {{ $t("table_header.failure_to_meet_audit") }}
                </q-td>
                <q-td key="withdrawal_currency" :props="props">
                  <span class="text-deep-pink">-{{ props.row.audit_amount }}</span>
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="project" :props="props">
                  {{ $t("common.total") }}
                </q-td>
                <q-td key="withdrawal_currency" :props="props">
                  {{ props.row.actual_amount }}
                </q-td>
              </q-tr>
            </template>
          </q-table>
          <div class="q-my-md">
            {{ $t("table_header.private_remark") }}
          </div>
          <div class="row q-col-gutter-sm">
            <div class="col-8">
              <q-select
                v-model="dialogData.detail.template"
                :options="['template1', 'template2', 'template3', 'template4']"
                emit-value
                :label="`* ${$t('table_header.apply_template')}`"
                map-options
                outlined
              />
            </div>
            <div class="col-4">
              <q-btn outline color="main-color" @click="onAdd">
                {{ $t("btn.apply") }}
              </q-btn>
            </div>
          </div>
          <div class="row q-col-gutter-sm q-py-sm">
            <q-input
              v-model="dialogData.detail.remark"
              outlined
              stack-label
              type="textarea"
              :label="$t('table_header.remark')"
            />
          </div>
        </div>
      </div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"

  import { FUND_METHOD_TYPE, SAVE_STATUS_TYPE, FIRST_DEPOSIT_TYPE, CURRENCY_TYPE } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useDialog } from "@/hook/useDialog"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { getDepositListFake, getDepositList, getDepositDetail } from "@/api/depositAndwithdrawal"
  import type { GetDepositAndWithdrawalList } from "@/api/request.type"
  import type { DepositAndWithdrawalItem } from "@/api/response.type"
  import DialogComp from "@/components/dialogs/index.vue"

  import { getMemberDetail, getMemberTagList } from "@/api/member"
  import { getCurrencyList } from "@/api/common"

  const { t } = useI18n()
  const $q = useQuasar()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDepositNumber: true,
    useMemberAccount: true,
    usePaymentType: true,
    usePayer: true,
    useTierWhenDepositing: true,
    useCurrency: true,
    useFirstDeposit: true,
    useSaveStatus: true,
    useOperator: true,
    useDatePicker: true,
    useDateType: true
  })
  //正式
  //let { search, tableData, totalSize } = useSearch(getDepositList)

  //假資料
  let { search, tableData, totalSize } = useSearch(getDepositListFake)

  const { genTimeFormat, moneyFormat } = useCommon()

  async function onSubmit(queryForm: GetDepositAndWithdrawalList) {
    await search(queryForm)
  }
  const form = reactive({
    deposit_tag: false,
    withdraw_tag: false,
    promote_tag: false
  })
  onMounted(() => {
    //取得幣別
    //getCurrency()
    //取得所有標籤
    getMemberTag()
  })

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "id",
      label: t("table_header.deposit_number"),
      field: "id",
      sortable: false,
      align: "center"
    },
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "member_name",
      label: t("table_header.member_name"),
      field: "member_name",
      sortable: false,
      align: "center"
    },
    {
      name: "level_name",
      label: t("table_header.tier_when_depositing"),
      field: "level_name",
      sortable: false,
      align: "center"
    },
    {
      name: "payment_type",
      label: t("table_header.fund_method"),
      field: "payment_type",
      sortable: false,
      align: "center"
    },
    {
      name: "payment_gateway_name",
      label: t("table_header.payment_provider"),
      field: "payment_gateway_name",
      sortable: false,
      align: "center"
    },
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "amount",
      label: t("table_header.deposit_currency"),
      field: "amount",
      sortable: false,
      align: "center"
    },
    {
      name: "deduction_fee",
      label: t("table_header.expense_deductions"),
      field: "deduction_fee",
      sortable: false,
      align: "center"
    },
    {
      name: "promotion_amount",
      label: t("table_header.discount"),
      field: "promotion_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "audit_amount",
      label: t("table_header.audit"),
      field: "audit_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "actual_amount",
      label: t("table_header.actual_deposit"),
      field: "actual_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "is_first",
      label: t("table_header.first_deposit"),
      field: "is_first",
      sortable: false,
      align: "center"
    },
    {
      name: "status",
      label: t("table_header.save_status"),
      field: "status",
      sortable: false,
      align: "center"
    },
    {
      name: "label_count",
      label: t("table_header.member_tag"),
      field: "label_count",
      sortable: false,
      align: "center"
    },
    {
      name: "actions",
      label: t("table_header.actions"),
      field: "actions",
      sortable: false,
      align: "center"
    },
    {
      name: "verified_date",
      label: t("table_header.review_date"),
      field: "verified_date",
      sortable: false,
      align: "center"
    },
    {
      name: "submit_date",
      label: t("table_header.date_of_application"),
      field: "submit_date",
      sortable: false,
      align: "center"
    },
    {
      name: "operator",
      label: t("table_header.operator"),
      field: "operator",
      sortable: false,
      align: "center"
    }
  ])
  const dialogAccountColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "cash_flow_project",
      label: t("table_header.cash_flow_project"),
      field: "cash_flow_project",
      sortable: false,
      align: "center"
    },
    {
      name: "content",
      label: t("table_header.content"),
      field: "content",
      sortable: false,
      align: "center"
    }
  ])
  const dialogWithdrawalColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "project",
      label: t("table_header.project"),
      field: "project",
      sortable: false,
      align: "center"
    },
    {
      name: "withdrawal_currency",
      label: t("table_header.withdrawal_currency"),
      field: "withdrawal_currency",
      sortable: false,
      align: "center"
    }
  ])
  const dialogData = reactive({
    detail: {} as DepositAndWithdrawalItem,
    edit: {}
  })
  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    detail: {
      dialogLabelI18nKey: "",
      type: DialogType.ADD,
      useActions: true,
      submitFunction: handleOpenDetail
    },
    edit: {
      dialogLabelI18nKey: "btn.tag_settings",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleEdit
    }
  })
  const {
    dialog: editDialog,
    openDialog: openEditDialog,
    loading: editLoading,
    openLoading: openEditLoading,
    closeLoading: closeEditLoading
  } = useDialog()

  function handleEdit() {
    openEditLoading()

    // call api
    $q.notify({
      type: "positive",
      message: t("message.edit_success"),
      position: "top",
      timeout: 300
    })

    closeEditLoading()
  }

  async function onTagSetting() {
    console.log("openEditDialog")
    openEditDialog()
  }

  const {
    dialog: detailDialog,
    openDialog: openDetailDialog,
    loading: detailLoading,
    openLoading: openDetailLoading,
    closeLoading: closeDetailLoading
  } = useDialog()

  function onOpenDetail(row: DepositAndWithdrawalItem) {
    dialogData.detail.id = row.id
    dialogData.detail.member_id = 0
    getDepositInfo(row.id)

    openDetailDialog()
  }

  const dialogBankData = reactive([
    {
      currency: "",
      payment_type: "",
      payment_gateway_name: "",
      bank_account: ""
    }
  ])

  const dialogAmountData = reactive([
    {
      amount: 0,
      deduction_fee: 0,
      promotion_amount: 0,
      audit_amount: 0,
      actual_amount: 0
    }
  ])

  //取得該筆存款詳細內容
  const getDepositInfo = async (id: number) => {
    const sendData = {
      id: id
    }
    const { data } = await getDepositDetail(sendData)

    dialogData.detail.member_id = data.member_id
    dialogData.detail.trans_code = data.trans_code
    //紀錄存款時的層級
    dialogMemberData[0].member_level = data.level_id

    //彈窗-金流明細
    /* const currencyLabel = currencyList?.find((item) => item.value === parseInt(data.currency))
    console.log(data.currency)*/
    dialogBankData[0].currency = data.currency
    dialogBankData[0].payment_type = t(FUND_METHOD_TYPE.I18nKeys[data.payment_type as Enums])
    dialogBankData[0].payment_gateway_name = data.payment_gateway_name
    dialogBankData[0].bank_account = "123456"

    //彈窗存款明細
    dialogAmountData[0].amount = data.amount
    dialogAmountData[0].deduction_fee = data.deduction_fee
    dialogAmountData[0].promotion_amount = data.promotion_amount
    dialogAmountData[0].audit_amount = data.audit_amount
    dialogAmountData[0].actual_amount = data.actual_amount

    getMemberInfo(dialogData.detail.member_id)

    console.log(data)
  }

  const memberData = reactive({ id: 0, account: "", member_level: 0, enable: 0, labels: [] })
  const dialogMemberData = reactive([
    {
      id: 0,
      account: "",
      member_level: 0,
      enable: 0,
      member_tag: [] as Tag[]
    }
  ])
  interface Tag {
    id: number
  }

  let memberFilterTag: Tag[]
  const getMemberInfo = async (id: number) => {
    const sendData = {
      id: id
    }
    const res = await getMemberDetail(sendData)

    Object.assign(memberData, res.data)
    dialogMemberData[0].id = memberData.id
    dialogMemberData[0].account = memberData.account
    //dialogMemberData[0].member_level = memberData.member_level
    dialogMemberData[0].enable = memberData.enable

    const memberTagIds = memberData.labels ? (memberData.labels as number[]) : []

    //會員標籤
    memberFilterTag = memberTag.filter((tag) => memberTagIds.includes(tag.id))
    dialogMemberData[0].member_tag = memberFilterTag
  }

  //取得所有會員標籤
  const memberTag: Tag[] = reactive([])
  const getMemberTag = async () => {
    const sendData = {
      enableStatus: true,
      offset: 0,
      size: 100
    }
    const res = await getMemberTagList(sendData)

    Object.assign(memberTag, res.data.list)
  }

  function handleOpenDetail() {
    console.log(dialogData.detail, "detail")
    openDetailLoading()

    // call api
    $q.notify({
      type: "positive",
      message: t("message.add_success"),
      position: "top",
      timeout: 300
    })

    closeDetailLoading()
  }

  //取得幣別
  /*const currencyList: { label: string; value: number }[] = []
  const getCurrency = async () => {
    const { data } = await getCurrencyList()

    if (!data || !Object.keys(data).length) {
      return
    }
    for (const [currency, value] of Object.entries(data)) {
      const newItem = {
        label: CURRENCY_TYPE.I18nKeys[currency as keyof typeof CURRENCY_TYPE.I18nKeys] ?? currency,
        value: value
      }
      currencyList.push(newItem as never)
    }
  }*/
  function onExport() {
    console.log("onExport")
  }
  const depositTags = ref([
    {
      id: 1,
      completed: false,
      title: "禁止入款"
    },
    {
      id: 2,
      completed: false,
      title: "禁止XXX PAY入款"
    },
    {
      id: 3,
      completed: false,
      title: "禁止GCASH入款"
    },
    {
      id: 4,
      completed: false,
      title: "禁止Help2Pay入款"
    }
  ])
  const withdrawTags = ref([
    {
      id: 1,
      completed: false,
      title: "禁止出款"
    },
    {
      id: 2,
      completed: false,
      title: "禁止XXX PAY出款"
    },
    {
      id: 3,
      completed: false,
      title: "禁止GCASH出款"
    },
    {
      id: 4,
      completed: false,
      title: "禁止Help2Pay出款"
    }
  ])
  const promoteTags = ref([
    {
      id: 1,
      completed: false,
      title: "禁止出款"
    },
    {
      id: 2,
      completed: false,
      title: "禁止XXX PAY出款"
    },
    {
      id: 3,
      completed: false,
      title: "禁止GCASH出款"
    },
    {
      id: 4,
      completed: false,
      title: "禁止Help2Pay出款"
    }
  ])
</script>
