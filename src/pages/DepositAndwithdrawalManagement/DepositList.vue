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
                {{ props.row.number }}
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
</template>

<script lang="ts" setup>
  import { ref, reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"

  import { FUND_METHOD_TYPE, SAVE_STATUS_TYPE, FIRST_DEPOSIT_TYPE } from "@/utils/constants"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useDialog } from "@/hook/useDialog"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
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

  let { search, tableData, totalSize } = useSearch(getDepositAndWithdrawalList)
  const { genTimeFormat } = useCommon()

  async function onSubmit(queryForm: GetDepositAndWithdrawalList) {
    await search(queryForm)
  }
  const form = reactive({
    deposit_tag: false,
    withdraw_tag: false,
    promote_tag: false
  })
  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "number",
      label: t("table_header.deposit_number"),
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
      label: t("table_header.tier_when_depositing"),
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
      label: t("table_header.deposit_currency"),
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
      name: "discount",
      label: t("table_header.discount"),
      field: "discount",
      sortable: false,
      align: "center"
    },
    {
      name: "audit",
      label: t("table_header.audit"),
      field: "audit",
      sortable: false,
      align: "center"
    },
    {
      name: "actual_deposit",
      label: t("table_header.actual_deposit"),
      field: "actual_deposit",
      sortable: false,
      align: "center"
    },
    {
      name: "first_deposit",
      label: t("table_header.first_deposit"),
      field: "first_deposit",
      sortable: false,
      align: "center"
    },
    {
      name: "save_status",
      label: t("table_header.save_status"),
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
  const dialogData = reactive({})
  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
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

  async function onTagSetting() {
    console.log("openEditDialog")
    openEditDialog()
  }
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
  const onAction = (row: DepositAndWithdrawalItem) => {
    console.log(row)
  }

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
