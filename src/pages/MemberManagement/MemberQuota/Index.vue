<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-btn outline color="main-color" @click="onExport">
            {{ $t("btn.export") }}
            <q-icon class="q-ml-xs" size="xs" name="file_upload" />
          </q-btn>

          <q-btn outline color="amber-9" class="q-ml-md" @click="onAdd('deposit')">
            {{ $t("btn.manual_deposit") }}
            <q-icon class="q-ml-xs" size="xs" name="savings" />
          </q-btn>

          <q-btn outline color="pink-6" class="q-ml-md" @click="onAdd('Withdraw')">
            {{ $t("btn.manual_withdraw") }}
            <q-icon class="q-ml-xs" size="xs" name="money_off" />
          </q-btn>
        </div>

        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="id"
          table-header-class="bg-success"
        >
          <template #body="props">
            <q-tr>
              <!-- 單號 -->
              <q-td key="order_number" :props="props">
                <span class="order_btn" @click="onEdit(props.row)">{{ props.row.order_number }}</span>
              </q-td>

              <!-- 異動時間 -->
              <q-td key="update_time" :props="props">
                {{ genTimeFormat(props.row.update_time) }}
              </q-td>

              <!-- 會員帳號 -->
              <q-td key="member_account" :props="props">
                {{ props.row.member_account }}
              </q-td>

              <!-- 調整類型 -->
              <q-td key="modify_type" :props="props">
                {{ $t(QUOTA_TYPE.I18nKeys[props.row.modify_type] || "common.unknow") }}
              </q-td>

              <!-- 幣別 -->
              <q-td key="currency" :props="props">
                {{ props.row.currency }}
              </q-td>

              <!-- 異動原因 -->
              <q-td key="modify_reason" :props="props">
                {{ $t(QUOTA_MODIFY_REASON.I18nKeys[props.row.modify_reason] || "common.unknow") }}
              </q-td>

              <!-- 異動金額 -->
              <q-td key="modify_amount" :props="props">
                {{ moneyFormat(props.row.modify_amount) }}
              </q-td>

              <!-- 稽核 -->
              <q-td key="check_amount" :props="props">
                {{ moneyFormat(props.row.check_amount) }}
              </q-td>

              <!-- 操作人 -->
              <q-td key="operator" :props="props">
                {{ props.row.operator }}
              </q-td>

              <!-- 備註 -->
              <q-td key="remark" :props="props">
                {{ props.row.remark }}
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

  <!-- 編輯彈窗 -->
  <dialog-comp v-model="editDialog" :configs="dialogConfigs.edit" :loading="editLoading">
    <template #mainContent>
      <div class="row q-col-gutter-md">
        <div class="col-12 q-mb-sm">
          <div class="q-pb-md q-pt-md">{{ $t("common.manual_deposit") }} {{ dialogData.edit.order_number }}</div>
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
        </div>

        <!--會員帳號-->
        <div class="col-12">
          <q-select
            v-model="dialogData.edit.member_account"
            :options="accountOption"
            use-input
            hide-selected
            fill-input
            input-debounce="0"
            @filter="filterAccount"
            @input-value="setAccount"
            :label="`* ${$t('query_params.member_account')}`"
            outlined
          />
        </div>

        <div class="col-12">
          <q-table
            square
            hide-pagination
            :rows="dialogAccountData"
            :columns="dialogAccountColumn"
            row-key="order_number"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <!-- 會員層級 -->
                <q-td key="member_level" :props="props"> VIP {{ props.row.member_level }} </q-td>
                <!-- 啟/停用 -->
                <q-td key="enable_or_disable" :props="props">
                  <span v-if="props.row.enable_or_disable === 0">{{ $t("common.enable") }}</span>
                  <span v-else>{{ $t("common.disable") }}</span>
                </q-td>
                <!--會員標籤-->
                <q-td key="member_tag" :props="props">
                  <div class="q-pt-md">
                    <p v-if="props.row.member_tag[0] !== 0" class="color_blue">{{ $t("common.deposit_prohibited") }}</p>
                    <p v-if="props.row.member_tag[1] !== 0" class="color_blue">
                      {{ $t("common.withdrawal_prohibite") }}
                    </p>
                    <p v-if="props.row.member_tag[2] !== 0" class="color_blue">{{ $t("common.receiving_offers") }}</p>
                  </div>
                </q-td>
              </q-tr>
            </template>
          </q-table>
        </div>
        <!-- 幣別 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.edit.currency"
            :options="dropdownData.currencyList"
            emit-value
            :label="`* ${$t('common.currency')}`"
            map-options
            outlined
          />
        </div>

        <!-- 異動原因 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.edit.modify_reason"
            type="text"
            class=""
            outlined
            :label="`* ${$t('table_header.modify_reason')}`"
          />
        </div>
        <!-- 異動金額 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.edit.modify_amount"
            type="text"
            class=""
            outlined
            :label="`* ${$t('table_header.modify_amount')}`"
          />
        </div>

        <!--活動-->
        <div class="col-12">
          <q-select
            v-model="dialogData.edit.promotion"
            :options="promotionDropdownList"
            emit-value
            :label="`* ${$t('common.matching_offer')}`"
            map-options
            outlined
          />
        </div>
        <!-- 備註 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.edit.remark"
            type="text"
            class=""
            outlined
            :label="`${$t('table_header.remark')}`"
          />
        </div>
        <div class="col-12 q-mb-sm">
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
          <div class="q-pb-md q-pt-md">{{ $t("btn.modify_detail") }}</div>

          <q-table
            square
            hide-pagination
            :rows="dialogModifyData"
            :columns="dialogModifyColumn"
            row-key="id"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <q-td key="deposit_project" :props="props"> {{ props.row.deposit_project }} </q-td>
                <!-- 存入金額 -->
                <q-td key="deposits" :props="props"> {{ props.row.deposits }} </q-td>
                <!-- 稽核倍數 -->
                <q-td key="audit_multiple" :props="props"> {{ props.row.audit_multiple }} </q-td>
                <!-- 稽核 -->
                <q-td key="audit" :props="props"> {{ props.row.audit }} </q-td>
              </q-tr>
            </template>
            <!-- 本頁總計/搜尋結果總計 -->
            <template #bottom-row="props">
              <q-tr :props="props">
                <q-td v-for="col in dialogModifyColumn" :key="col.name">
                  <!-- 檢查是否是要加總的列 -->
                  {{ isTotalColumn(col.name) ? sumTotal(col.name) : $t("common.total") }}
                </q-td>
              </q-tr>
            </template>
          </q-table>
        </div>
      </div>
    </template>
  </dialog-comp>

  <!-- 新增彈窗 -->
  <dialog-comp v-model="addDialog" :configs="dialogConfigs.add">
    <template #mainContent>
      <div class="row q-col-gutter-md">
        <div class="col-12 q-mb-sm">
          <div v-if="dialogData.add.type === 'deposit'" class="q-pb-md q-pt-md">{{ $t("btn.manual_deposit") }}</div>
          <div v-else class="q-pb-md q-pt-md">{{ $t("btn.manual_withdraw") }}</div>
          <q-card-section style="padding: 0">
            <q-separator />
          </q-card-section>
        </div>
        <!--會員帳號-->
        <div class="col-12">
          <q-select
            v-model="dialogData.add.member_account"
            :options="accountOption"
            use-input
            hide-selected
            fill-input
            input-debounce="0"
            @filter="filterAccount"
            @input-value="setAccount"
            :label="`* ${$t('query_params.member_account')}`"
            outlined
          />
        </div>

        <div class="col-12">
          <q-table
            square
            hide-pagination
            :rows="dialogAccountData"
            :columns="dialogAccountColumn"
            row-key="order_number"
            table-header-class="bg-success"
          >
            <template #body="props">
              <q-tr>
                <!-- 會員層級 -->
                <q-td key="member_level" :props="props"> VIP {{ props.row.member_level }} </q-td>
                <!-- 啟/停用 -->
                <q-td key="enable_or_disable" :props="props">
                  <span v-if="props.row.enable_or_disable == 0">{{ $t("common.enable") }}</span>
                  <span v-else>{{ $t("common.disable") }}</span>
                </q-td>
                <!--會員標籤-->
                <q-td key="member_tag" :props="props">
                  <div class="q-pt-md">
                    <p v-if="props.row.member_tag[0] !== 0" class="color_blue">{{ $t("common.deposit_prohibited") }}</p>
                    <p v-if="props.row.member_tag[1] !== 0" class="color_blue">
                      {{ $t("common.withdrawal_prohibite") }}
                    </p>
                    <p v-if="props.row.member_tag[2] !== 0" class="color_blue">{{ $t("common.receiving_offers") }}</p>
                  </div>
                </q-td>
              </q-tr>
            </template>
          </q-table>
        </div>
        <!-- 幣別 -->
        <div class="col-12">
          <q-select
            v-model="dialogData.add.currency"
            :options="dropdownData.currencyList"
            emit-value
            :label="`* ${$t('common.currency')}`"
            map-options
            outlined
          />
        </div>

        <!-- 異動原因 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.modify_reason"
            type="text"
            class=""
            outlined
            :label="`* ${$t('table_header.modify_reason')}`"
          />
        </div>
        <!-- 異動金額 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.modify_amount"
            type="text"
            class=""
            outlined
            :label="`* ${$t('table_header.modify_amount')}`"
          />
        </div>

        <!--活動-->
        <!-- <div class="col-12">
          <q-select
            v-model="dialogData.add.promotion"
            :options="promotionDropdownList"
            dense
            emit-value
            :label="`* ${$t('common.matching_offer')}`"
            map-options
            outlined
          />
        </div>-->
        <!-- 備註 -->
        <div class="col-12">
          <q-input
            v-model.trim="dialogData.add.remark"
            type="text"
            class=""
            outlined
            :label="`${$t('table_header.remark')}`"
          />
        </div>
      </div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, computed, ref, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps } from "quasar"
  import { useQueryStore } from "@/stores"
  import { useQuasar } from "quasar"
  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "@/hook/useDialog"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { QUOTA_TYPE, QUOTA_MODIFY_REASON } from "@/utils/constants"
  import { getMemberQuota } from "@/api/member"
  import type { GetMemberQuota } from "@/api/request.type"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import DialogComp from "@/components/dialogs/index.vue"
  import type { MemberQuotaItem, EditQuota, AddQuota } from "@/api/response.type"

  import { getPromotionList } from "@/api/promotion"
  import type { generalPromotionListItem, I18nTab } from "@/api/response.type"
  import { useLanguageStore } from "src/stores/languageStore"

  const { t } = useI18n()
  const store = useQueryStore()
  const $q = useQuasar()
  const languageStore = useLanguageStore()
  type i18nKeys = keyof I18nTab<undefined>
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useMemberAccount: true,
    useQuotaType: true,
    useCurrency: true,
    useQuotaModifyReason: true,
    useOrderNumber: true,
    useDatePicker: true,
    customDateTimeLabelI18nKey: "query_params.modify_time"
  })

  const tableTotal = reactive({ total_deposit: 1537.44, total_entry_exit: 1537.44, total_withdrawal_amount: 1537.44 })

  const { search, tableData, totalSize } = useSearch(getMemberQuota)
  const { genTimeFormat, moneyFormat } = useCommon()

  async function onSubmit(queryForm: GetMemberQuota) {
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "order_number",
      label: t("table_header.order_number"),
      field: "order_number",
      sortable: false,
      align: "center"
    },
    {
      name: "update_time",
      label: t("table_header.modify_time"),
      field: "update_time",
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
      name: "modify_type",
      label: t("table_header.modify_type"),
      field: "modify_type",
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
      name: "modify_reason",
      label: t("table_header.modify_reason"),
      field: "modify_reason",
      sortable: false,
      align: "center"
    },
    {
      name: "modify_amount",
      label: t("table_header.modify_amount"),
      field: "modify_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "check_amount",
      label: t("table_header.check_amount"),
      field: "check_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "operator",
      label: t("table_header.operator"),
      field: "operator",
      sortable: false,
      align: "center"
    },
    {
      name: "remark",
      label: t("table_header.remark"),
      field: "remark",
      sortable: false,
      align: "center"
    }
  ])
  const dialogAccountColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "member_level",
      label: t("table_header.member_level"),
      field: "member_level",
      sortable: false,
      align: "center"
    },
    {
      name: "enable_or_disable",
      label: t("table_header.enable_or_disable"),
      field: "enable_or_disable",
      sortable: false,
      align: "center"
    },
    {
      name: "member_tag",
      label: t("table_header.member_tag"),
      field: "member_tag",
      sortable: false,
      align: "center"
    }
  ])
  const dialogModifyColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "deposit_project",
      label: t("table_header.deposit_project"),
      field: "deposit_project",
      sortable: false,
      align: "center"
    },
    {
      name: "deposits",
      label: t("table_header.deposits"),
      field: "deposits",
      sortable: false,
      align: "center"
    },
    {
      name: "audit_multiple",
      label: t("edit_form.audit_multiple"),
      field: "audit_multiple",
      sortable: false,
      align: "center"
    },
    {
      name: "audit",
      label: t("table_header.audit"),
      field: "audit",
      sortable: false,
      align: "center"
    }
  ])

  const dialogModifyData = ref([
    {
      id: 1,
      deposit_project: t("common.abnormal_compensation"),
      deposits: 1000,
      audit_multiple: 1.0,
      audit: 1200
    },
    {
      id: 2,
      deposit_project: t("common.abnormal_compensation"),
      deposits: 1300,
      audit_multiple: 1.0,
      audit: 1400
    }
  ])

  const dialogAccountData = ref([
    {
      id: 1,
      member_level: 0,
      enable_or_disable: 0,
      member_tag: [1, 1, 1]
    }
  ])
  const dropdownData = reactive<{
    currencyList: {
      label: string
      value: string
    }[]
  }>({
    currencyList: []
  })
  const { search: searchPromotionList, tableData: promotionList } = useSearch(getPromotionList)

  const promotionDropdownList = computed(() => {
    return promotionList.value.map((e: generalPromotionListItem) => {
      const languageKey = languageStore.currentLanguageOption.i18nKey as i18nKeys
      const value = e.id
      const label = e.event_info[languageKey].event_name
      return {
        value,
        label
      }
    })
  })
  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    add: {
      dialogLabelI18nKey: "",
      type: DialogType.ADD,
      useActions: true,
      submitFunction: handleAdd
    },
    edit: {
      dialogLabelI18nKey: "",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleEdit
    }
  })

  onMounted(() => {
    dropdownData.currencyList.length = 0
    store.getCurrencyList()
    store.currencyList.forEach((currency) => {
      dropdownData.currencyList.push({
        label: currency,
        value: currency
      })
    })
    // 取沿用設定下拉選單
    searchPromotionList()
  })
  const dialogData = reactive({
    add: {} as AddQuota,
    edit: {} as EditQuota
  })
  const {
    dialog: addDialog,
    openDialog: openAddDialog,
    loading: addLoading,
    openLoading: openAddLoading,
    closeLoading: closeAddLoading
  } = useDialog()

  function onAdd(mode: string) {
    dialogData.add.type = mode
    dialogData.add.order_number = ""
    dialogData.add.member_account = ""
    dialogData.add.currency = "USD"
    dialogData.add.modify_reason = ""
    dialogData.add.modify_amount = 0
    dialogData.add.promotion = 1
    dialogData.add.remark = ""

    openAddDialog()
  }

  function handleAdd() {
    console.log(dialogData.add)
    openAddLoading()

    // call api
    $q.notify({
      type: "positive",
      message: t("message.add_success"),
      position: "top",
      timeout: 300
    })

    closeAddLoading()
  }

  const {
    dialog: editDialog,
    openDialog: openEditDialog,
    loading: editLoading,
    openLoading: openEditLoading,
    closeLoading: closeEditLoading
  } = useDialog()

  async function onEdit(item: MemberQuotaItem) {
    dialogData.edit.order_number = item.order_number
    dialogData.edit.member_account = item.member_account
    dialogData.edit.currency = item.currency
    dialogData.edit.modify_reason = t(QUOTA_MODIFY_REASON.I18nKeys[item.modify_reason] || "common.unknow")
    dialogData.edit.modify_amount = item.modify_amount
    dialogData.edit.promotion = 1
    dialogData.edit.remark = item.remark

    openEditDialog(item)
  }

  const sumTotal = (columnName: string) => {
    // 在這裡計算總和
    return dialogModifyData.value.reduce((sum, rows: any) => sum + rows[columnName], 0)
  }

  const isTotalColumn = (columnName: string) => {
    // 檢查是否是要加總的列
    return ["deposits", "audit_multiple", "audit"].includes(columnName)
  }
  function handleEdit() {
    console.log(dialogData.edit)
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
  const stringOptions = ["Jack001", "mick01", "andy001", "ccaaf001"]

  const accountOption = ref(stringOptions)

  const filterAccount = (val: string, update: Function, abort: Function) => {
    update(() => {
      const needle = val.toLowerCase()
      accountOption.value = stringOptions.filter((v) => v.toLowerCase().indexOf(needle) > -1)
    })
  }

  const setAccount = (value: string) => {
    console.log(value)
  }

  function onExport() {
    console.log("export")
  }

  function onDeposit() {
    console.log("deposit")
  }

  function onWithdraw() {
    console.log("withdraw")
  }
</script>
<style>
  .order_btn {
    cursor: pointer;
    color: #1673d0;
  }
</style>
