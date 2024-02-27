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
              <q-td key="number" :props="props">
                <q-btn flat fab-mini color="blue" @click="onOpenDetail(props.row)">
                  {{ props.row.number }}
                </q-btn>
              </q-td>
              <q-td key="account" :props="props">
                <q-btn flat fab-mini color="blue">
                  {{ props.row.account }}
                </q-btn>
              </q-td>
              <q-td key="name" :props="props">
                {{ props.row.name }}
              </q-td>
              <q-td key="tier_when_depositing" :props="props">
                {{ props.row.tier_when_depositing }}
              </q-td>
              <q-td key="fund_method" :props="props">
                {{ $t(FUND_METHOD_TYPE.I18nKeys[props.row.fund_method]) }}
              </q-td>
              <q-td key="payment_provider" :props="props">
                {{ props.row.payment_provider }}
              </q-td>
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>
              <q-td key="deposit_currency" :props="props">
                {{ props.row.deposit_currency }}
              </q-td>
              <q-td key="expense_deductions" :props="props">
                {{ props.row.expense_deductions }}
              </q-td>
              <q-td key="discount" :props="props">
                {{ props.row.discount }}
              </q-td>
              <q-td key="audit" :props="props">
                {{ props.row.audit }}
              </q-td>
              <q-td key="actual_deposit" :props="props">
                {{ props.row.actual_deposit }}
              </q-td>
              <q-td key="first_deposit" :props="props">
                {{ $t(FIRST_DEPOSIT_TYPE.I18nKeys[props.row.first_deposit] || "common.unknow") }}
              </q-td>
              <q-td key="save_status" :props="props">
                {{ $t(SAVE_STATUS_TYPE.I18nKeys[props.row.save_status]) }}
              </q-td>
              <q-td key="member_tag" :props="props">
                {{ props.row.member_tag }}
              </q-td>
              <!-- 編輯 -->
              <q-td key="actions" :props="props">
                <q-btn color="green" class="q-mr-xs" @click="onAction(props.row)">{{ $t("btn.pass") }}</q-btn>
                <q-btn color="red">{{ $t("btn.reject") }}</q-btn>
              </q-td>
              <!-- 審核日期 -->
              <q-td key="review_date" :props="props">
                {{ genTimeFormat(props.row.review_date) }}
              </q-td>
              <q-td key="date_of_application" :props="props">
                {{ genTimeFormat(props.row.date_of_application) }}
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
            <span class="text-blue">{{ dialogData.detail.number }}</span>
          </div>
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
        </div>
        <div class="col-12">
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
                  {{ props.row.content }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("query_params.account_status") }}
                </q-td>
                <q-td key="content" :props="props">
                  {{ props.row.enable_or_disable }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("query_params.member_tag") }}
                </q-td>
                <!--會員標籤-->
                <q-td key="content" :props="props">
                  <div class="q-pt-md">
                    <p v-if="props.row.member_tag[0] !== 0">{{ $t("common.deposit_prohibited") }}</p>
                    <p v-if="props.row.member_tag[1] !== 0">
                      {{ $t("common.withdrawal_prohibite") }}
                    </p>
                    <p v-if="props.row.member_tag[2] !== 0">{{ $t("common.receiving_offers") }}</p>
                  </div>
                </q-td>
              </q-tr>
            </template>
          </q-table>
          <div class="q-my-md">
            {{ $t("table_header.cash_flow_details") }}
          </div>
          <q-table
            square
            hide-pagination
            :rows="dialogCashFlowData"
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
                  {{ props.row.currency }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("query_params.tier_when_withdrawal") }}
                </q-td>
                <q-td key="content" :props="props">
                  {{ props.row.fund_method }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("query_params.account_status") }}
                </q-td>
                <q-td key="content" :props="props">
                  {{ props.row.payer }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="cash_flow_project" :props="props">
                  {{ $t("query_params.member_tag") }}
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
            :rows="dialogWithdrawalData"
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
                  {{ props.row.currency }}
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="project" :props="props">
                  {{ $t("table_header.fee") }}
                </q-td>
                <q-td key="withdrawal_currency" :props="props">
                  <span class="text-deep-pink">{{ props.row.fund_method }}</span>
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="project" :props="props">
                  {{ $t("table_header.failure_to_meet_audit") }}
                </q-td>
                <q-td key="withdrawal_currency" :props="props">
                  <span class="text-deep-pink">{{ props.row.payer }}</span>
                </q-td>
              </q-tr>
              <q-tr>
                <q-td key="project" :props="props">
                  {{ $t("common.total") }}
                </q-td>
                <q-td key="withdrawal_currency" :props="props">
                  {{ props.row.bank_account }}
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
  import { reactive, computed, ref } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { FUND_METHOD_TYPE, SAVE_STATUS_TYPE, FIRST_DEPOSIT_TYPE } from "@/utils/constants"
  import { SORT_BY } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getDepositAndWithdrawalList } from "@/api/depositAndwithdrawal"
  import type { GetDepositAndWithdrawalList } from "@/api/request.type"
  import type { DepositAndWithdrawalItem } from "@/api/response.type"
  import DialogComp from "@/components/dialogs/index.vue"
  const { t } = useI18n()
  const $q = useQuasar()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useWithdrawalNumber: true,
    useMemberAccount: true,
    usePaymentType: true,
    usePayer: true,
    useTierWhenWithdrawal: true,
    useCurrency: true,
    useFirstDeposit: true,
    useSaveStatus: true,
    useOperator: true,
    useDatePicker: true,
    useDateType: true
  })

  let { search, tableData, totalSize } = useSearch(getDepositAndWithdrawalList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetDepositAndWithdrawalList) {
    await search(queryForm)
  }
  const dialogMemberData = ref([
    {
      account: "andy00123",
      content: "黃金 VIP",
      enable_or_disable: t("common.enable"),
      member_tag: [1, 1, 1]
    }
  ])
  const dialogCashFlowData = ref([
    {
      currency: "MYR",
      fund_method: "銀行轉帳",
      payer: "Help2Pay",
      bank_account: "000024158621712254741"
    }
  ])
  const dialogWithdrawalData = ref([
    {
      currency: "2,200.00",
      fund_method: "-100.00",
      payer: "-500.00",
      bank_account: "1,600.00"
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
  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "number",
      label: t("table_header.withdrawal_number"),
      field: "number",
      sortable: false,
      align: "center"
    },
    {
      name: "account",
      label: t("table_header.member_account"),
      field: "account",
      sortable: false,
      align: "center"
    },
    {
      name: "name",
      label: t("table_header.member_name"),
      field: "name",
      sortable: false,
      align: "center"
    },
    {
      name: "tier_when_depositing",
      label: t("table_header.tier_when_withdrawal"),
      field: "tier_when_depositing",
      sortable: false,
      align: "center"
    },
    {
      name: "fund_method",
      label: t("table_header.fund_method"),
      field: "fund_method",
      sortable: false,
      align: "center"
    },
    {
      name: "payment_provider",
      label: t("table_header.payment_provider"),
      field: "payment_provider",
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
      name: "deposit_currency",
      label: t("table_header.withdrawal_currency"),
      field: "deposit_currency",
      sortable: false,
      align: "center"
    },
    {
      name: "expense_deductions",
      label: t("table_header.expense_deductions"),
      field: "expense_deductions",
      sortable: false,
      align: "center"
    },
    {
      name: "actual_deposit",
      label: t("table_header.actual_withdrawal"),
      field: "actual_deposit",
      sortable: false,
      align: "center"
    },
    {
      name: "first_deposit",
      label: t("table_header.first_withdrawal"),
      field: "first_deposit",
      sortable: false,
      align: "center"
    },
    {
      name: "save_status",
      label: t("table_header.save_withdrawal_status"),
      field: "save_status",
      sortable: false,
      align: "center"
    },
    {
      name: "member_tag",
      label: t("table_header.member_tag"),
      field: "member_tag",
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
      name: "review_date",
      label: t("table_header.review_date"),
      field: "review_date",
      sortable: false,
      align: "center"
    },
    {
      name: "date_of_application",
      label: t("table_header.date_of_application"),
      field: "date_of_application",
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
  const form = reactive({
    deposit_tag: false,
    withdraw_tag: false,
    promote_tag: false
  })
  const dialogData = reactive({
    detail: {},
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

  function onExport() {
    console.log("onExport")
  }

  const {
    dialog: detailDialog,
    openDialog: openDetailDialog,
    loading: detailLoading,
    openLoading: openDetailLoading,
    closeLoading: closeDetailLoading
  } = useDialog()

  function onOpenDetail(row) {
    dialogData.detail.number = row.number

    openDetailDialog()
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
</script>

<style lang="scss" scoped>
  .q-table {
    tbody {
      td {
        text-align: left;
      }
    }
  }
</style>
