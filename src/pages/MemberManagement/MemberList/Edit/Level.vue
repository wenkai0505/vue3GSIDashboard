<template>
  <q-card class="q-py-md no-shadow editWrapper">
    <q-form>
      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-6 q-flex">
            <q-tabs v-model="formData.type" class="text-main-color">
              <q-tab name="english" :label="$t('common.english')" />
              <q-tab name="thai" :label="$t('common.thai')" />
              <q-tab name="india" :label="$t('common.india')" />
              <q-tab name="vietnam" :label="$t('common.vietnam')" />
              <q-tab name="simple" :label="$t('common.simple')" />
              <q-tab name="traditional" :label="$t('common.traditional')" />
            </q-tabs>
          </div>
          <div class="col-12" style="padding-top: 0">
            <q-tab-panels v-model="formData.type" animated style="width: 100%">
              <q-tab-panel name="english" class="q-flex">
                <div style="width: 16%" class="q-mr-lg">
                  <span class="label"></span>
                  <q-input v-model="formData.title" outlined disable />
                </div>
                <div style="width: 40%">
                  <span class="label">{{ $t("table_header.remark") }}</span>
                  <q-input v-model="formData.remark" outlined disable />
                </div>
              </q-tab-panel>

              <q-tab-panel name="thai" class="q-flex">
                <div style="width: 16%" class="q-mr-lg">
                  <span class="label"></span>
                  <q-input v-model="formData.title" outlined disable />
                </div>
                <div style="width: 40%">
                  <span class="label">{{ $t("table_header.remark") }}</span>
                  <q-input v-model="formData.remark" outlined disable />
                </div>
              </q-tab-panel>
              <q-tab-panel name="india" class="q-flex">
                <div style="width: 16%" class="q-mr-lg">
                  <span class="label"></span>
                  <q-input v-model="formData.title" outlined disable />
                </div>
                <div style="width: 40%">
                  <span class="label">{{ $t("table_header.remark") }}</span>
                  <q-input v-model="formData.remark" outlined disable />
                </div>
              </q-tab-panel>
              <q-tab-panel name="vietnam" class="q-flex">
                <div style="width: 16%" class="q-mr-lg">
                  <span class="label"></span>
                  <q-input v-model="formData.title" outlined disable />
                </div>
                <div style="width: 40%">
                  <span class="label">{{ $t("table_header.remark") }}</span>
                  <q-input v-model="formData.remark" outlined disable />
                </div>
              </q-tab-panel>
              <q-tab-panel name="simple" class="q-flex">
                <div style="width: 16%" class="q-mr-lg">
                  <span class="label"></span>
                  <q-input v-model="formData.title" outlined disable />
                </div>
                <div style="width: 40%">
                  <span class="label">{{ $t("table_header.remark") }}</span>
                  <q-input v-model="formData.remark" outlined disable />
                </div>
              </q-tab-panel>
              <q-tab-panel name="traditional" class="q-flex">
                <div style="width: 16%" class="q-mr-lg">
                  <span class="label"></span>
                  <q-input v-model="formData.title" outlined disable />
                </div>
                <div style="width: 40%">
                  <span class="label">{{ $t("table_header.remark") }}</span>
                  <q-input v-model="formData.remark" outlined disable />
                </div>
              </q-tab-panel>
            </q-tab-panels>
          </div>
        </div>
      </q-card-section>

      <q-card-section>
        <q-separator />
      </q-card-section>

      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-6 multiTable">
            <div class="text-h6 text-bold">{{ $t("common.promotion_settings") }}</div>

            <q-table
              hide-pagination
              :rows-per-page-options="[0]"
              :rows="(formData.promotion as any)"
              :columns="promotionTableColumn"
              row-key="id"
              class="no-hover no-box-shadow"
            >
              <template #header="props">
                <q-th key="currency" :props="props" width="10%">
                  <div class="title2">{{ props.cols[0].label }}</div>
                </q-th>
                <q-th key="validate_bet" :props="props" width="42%">
                  <div class="title1">{{ $t("table_header.level_up_condition") }}</div>
                  <div class="title2">
                    <span>{{ props.cols[1].label }}</span>
                    <span class="left_border">{{ props.cols[2].label }}</span>
                  </div>
                </q-th>
                <q-th key="level_up_reward" :props="props" width="42%">
                  <div class="title1">{{ $t("table_header.level_up_offer") }}</div>
                  <div class="title2">
                    <span>{{ props.cols[3].label }}</span>
                    <span class="left_border">{{ props.cols[4].label }}</span>
                  </div>
                </q-th>
              </template>
              <template #body="props" class="body_td">
                <q-tr>
                  <q-td key="currency" :props="props">
                    {{ props.row.currency }}
                  </q-td>
                  <q-td key="validate_bet" :props="props">
                    <div class="q-flex">
                      <div class="q-mr-md">
                        <q-input v-model="props.row.validate_bet" standout="text-black bg-grey" autocomplete="off" />
                      </div>
                      <div class="">
                        <q-input v-model="props.row.deposit_amount" standout="text-black bg-grey" autocomplete="off" />
                      </div>
                    </div>
                  </q-td>
                  <q-td key="deposit_amount" :props="props">
                    <div class="q-flex">
                      <div class="q-mr-md">
                        <q-input v-model="props.row.level_up_reward" standout="text-black bg-grey" />
                      </div>
                      <div class="">
                        <q-input v-model="props.row.birthday_reward" standout="text-black bg-grey" />
                      </div>
                    </div>
                  </q-td>
                </q-tr>
              </template>
            </q-table>
          </div>

          <div class="col-6 multiTable">
            <div class="text-h6 text-bold">{{ $t("table_header.deposit_settings") }}</div>
            <q-table
              hide-pagination
              :rows-per-page-options="[0]"
              :rows="formData.withdrawal_setting as any"
              :columns="withdrawalSettingsTableColumn"
              row-key="id"
              class="no-hover no-box-shadow"
            >
              <template #header="props">
                <q-th key="currency" :props="props" width="10%">
                  <div class="title2">{{ props.cols[0].label }}</div>
                </q-th>
                <q-th key="bank_card" :props="props" width="90%">
                  <div class="title1">{{ $t("table_header.deposit_fee") }}</div>
                  <div class="title2">
                    <span>{{ props.cols[1].label }}</span>
                    <span class="left_border">{{ props.cols[2].label }}</span>
                    <span class="left_border">{{ props.cols[3].label }}</span>
                    <span class="left_border">{{ props.cols[4].label }}</span>
                  </div>
                </q-th>
              </template>
              <template #body="props" class="body_td">
                <q-tr>
                  <q-td key="currency" :props="props">
                    {{ props.row.currency }}
                  </q-td>
                  <q-td key="bank_card" :props="props">
                    <div class="q-flex">
                      <div class="q-mr-md">
                        <q-input v-model="props.row.bank_card" standout="text-black bg-grey" autocomplete="off" />
                      </div>
                      <div class="q-mr-md">
                        <q-input
                          v-model="props.row.third_party_payment"
                          standout="text-black bg-grey"
                          autocomplete="off"
                        />
                      </div>
                      <div class="q-mr-md">
                        <q-input
                          v-model="props.row.electronic_wallet"
                          standout="text-black bg-grey"
                          autocomplete="off"
                        />
                      </div>
                      <div class="">
                        <q-input v-model="props.row.audit_ratio" standout="text-black bg-grey" autocomplete="off" />
                      </div>
                    </div>
                  </q-td>
                </q-tr>
              </template>
            </q-table>
          </div>
        </div>
      </q-card-section>

      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-12 multiTable">
            <div class="text-h6 text-bold">{{ $t("table_header.withdrawal_settings") }}</div>

            <q-table
              hide-pagination
              :rows-per-page-options="[0]"
              :rows="formData.withdrawal_limit as any"
              :columns="WithdrawLimitTableColumn"
              row-key="id"
              class="no-hover no-box-shadow"
            >
              <template #header="props">
                <q-th key="currency" :props="props" width="5%">
                  <div class="title2">{{ props.cols[0].label }}</div>
                </q-th>
                <q-th key="withdraw_limit_amount" :props="props" width="42%">
                  <div class="title1">{{ $t("table_header.withdraw_limit_by_day") }}</div>
                  <div class="title2">
                    <span style="width: 100%">{{ props.cols[1].label }}</span>
                    <span class="left_border">{{ props.cols[2].label }}</span>
                  </div>
                </q-th>
                <q-th key="bank_card" :props="props" width="90%">
                  <div class="title1">{{ $t("table_header.withdrawal_fee") }}</div>
                  <div class="title2">
                    <span>{{ props.cols[1].label }}</span>
                    <span class="left_border">{{ props.cols[2].label }}</span>
                    <span class="left_border">{{ props.cols[3].label }}</span>
                    <span class="left_border">{{ props.cols[4].label }}</span>
                  </div>
                </q-th>
              </template>
              <template #body="props" class="body_td">
                <q-tr>
                  <q-td key="currency" :props="props">
                    {{ props.row.currency }}
                  </q-td>

                  <q-td key="withdraw_limit_amount" :props="props">
                    <div class="q-flex">
                      <div class="q-mr-md m_input">
                        <q-input
                          v-model="props.row.withdraw_limit_amount_min"
                          standout="text-black bg-grey"
                          autocomplete="off"
                          class="q-mr-sm"
                          style="width: 50%"
                        />
                        -
                        <q-input
                          v-model="props.row.withdraw_limit_amount_max"
                          standout="text-black bg-grey"
                          autocomplete="off"
                          class="q-ml-sm"
                          style="width: 50%"
                        />
                      </div>
                      <div class="" style="width: 32%">
                        <q-input v-model="props.row.withdraw_count" standout="text-black bg-grey" autocomplete="off" />
                      </div>
                    </div>
                  </q-td>
                  <q-td key="bank_card" :props="props">
                    <div class="q-flex">
                      <div class="q-mr-md m_input2">
                        <q-input v-model="props.row.bank_card" standout="text-black bg-grey" autocomplete="off" />
                      </div>
                      <div class="q-mr-md m_input2">
                        <q-input
                          v-model="props.row.third_party_payment"
                          standout="text-black bg-grey"
                          autocomplete="off"
                        />
                      </div>
                      <div class="q-mr-md m_input2">
                        <q-input
                          v-model="props.row.electronic_wallet"
                          standout="text-black bg-grey"
                          autocomplete="off"
                        />
                      </div>
                      <div class="m_input2">
                        <q-input
                          v-model="props.row.failure_to_meet_fees"
                          standout="text-black bg-grey"
                          autocomplete="off"
                        />
                      </div>
                    </div>
                  </q-td>
                </q-tr>
              </template>
            </q-table>
          </div>
        </div>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="q-pb-xs">
        <div class="text-h6 text-bold">{{ $t("common.deposit_method_settings") }}</div>
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div v-for="(item, index) in depositTag" :key="index" class="row q-col-gutter-md">
          <div class="col-12">
            <q-checkbox v-model="item.check" :label="$t(`table_header.${item.title}`)" color="main-color" />
          </div>
          <div class="col-12 q-pt-xs q-pb-xs q-flex">
            <div v-for="(children, menuIndex) in item.children" :key="menuIndex" class="q-mr-lg">
              <q-checkbox
                v-model="children.check"
                :label="$t(`table_header.${children.name}`) + menuIndex"
                color="main-color"
              />
            </div>
          </div>
        </div>
      </q-card-section>
      <q-card-section class="q-pb-xs">
        <div class="text-h6 text-bold">{{ $t("common.withdrawal_method_settings") }}</div>
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div v-for="(item, index) in withdrawTag" :key="index" class="row q-col-gutter-md">
          <div class="col-12">
            <q-checkbox v-model="item.check" :label="$t(`table_header.${item.title}`)" color="main-color" />
          </div>
          <div class="col-12 q-pt-xs q-pb-xs q-flex">
            <div v-for="(children, menuIndex) in item.children" :key="menuIndex" class="q-mr-lg">
              <q-checkbox
                v-model="children.check"
                :label="$t(`table_header.${children.name}`) + menuIndex"
                color="main-color"
              />
            </div>
          </div>
        </div>
      </q-card-section>
      <q-card-actions class="q-py-md" align="center">
        <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
          {{ $t("btn.cancel") }}
        </q-btn>
        <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{ $t("btn.check") }}</q-btn>
      </q-card-actions>
    </q-form>
  </q-card>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"

  import { useSearch } from "@/hook/useSearch"
  import { getMemberLevel } from "@/api/member"
  import { QTableProps } from "quasar"

  import type { GetMemberLevel } from "@/api/response.type"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const tab = ref("mails")

  const form = reactive<GetMemberLevel>([
    {
      id: 10,
      type: "english",
      title: "",
      remark: "",
      promotion: [
        {
          id: 1,
          currency: "CNY",
          validate_bet: 100,
          deposit_amount: 100,
          level_up_reward: 100,
          birthday_reward: 100
        },
        {
          id: 2,
          currency: "CNY",
          validate_bet: 0,
          deposit_amount: 0,
          level_up_reward: 100,
          birthday_reward: 100
        },
        {
          id: 3,
          currency: "CNY",
          validate_bet: 0,
          deposit_amount: 0,
          level_up_reward: 100,
          birthday_reward: 100
        },
        {
          id: 4,
          currency: "CNY",
          validate_bet: 0,
          deposit_amount: 0,
          level_up_reward: 100,
          birthday_reward: 100
        }
      ],
      withdrawal_setting: [
        {
          id: 1,
          currency: "CNY",
          bank_card: 100,
          third_party_payment: 100,
          electronic_wallet: 100,
          audit_ratio: 100
        },
        {
          id: 2,
          currency: "CNY",
          bank_card: 100,
          third_party_payment: 100,
          electronic_wallet: 100,
          audit_ratio: 100
        },
        {
          id: 3,
          currency: "CNY",
          bank_card: 100,
          third_party_payment: 100,
          electronic_wallet: 100,
          audit_ratio: 100
        },
        {
          id: 4,
          currency: "CNY",
          bank_card: 100,
          third_party_payment: 100,
          electronic_wallet: 100,
          audit_ratio: 100
        }
      ],
      withdrawal_limit: [
        {
          id: 1,
          currency: "CNY",
          withdraw_limit_amount_min: 100,
          withdraw_limit_amount_max: 100,
          withdraw_count: 100,
          bank_card: 100,
          third_party_payment: 100,
          electronic_wallet: 100,
          failure_to_meet_fees: 100
        },
        {
          id: 2,
          currency: "CNY",
          withdraw_limit_amount_min: 100,
          withdraw_limit_amount_max: 100,
          withdraw_count: 100,
          bank_card: 100,
          third_party_payment: 100,
          electronic_wallet: 100,
          failure_to_meet_fees: 100
        },
        {
          id: 3,
          currency: "CNY",
          withdraw_limit_amount_min: 100,
          withdraw_limit_amount_max: 100,
          withdraw_count: 100,
          bank_card: 100,
          third_party_payment: 100,
          electronic_wallet: 100,
          failure_to_meet_fees: 100
        },
        {
          id: 4,
          currency: "CNY",
          withdraw_limit_amount_min: 100,
          withdraw_limit_amount_max: 100,
          withdraw_count: 100,
          bank_card: 100,
          third_party_payment: 100,
          electronic_wallet: 100,
          failure_to_meet_fees: 100
        }
      ]
    }
  ])

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getMemberLevel)
  const [formData] = form
  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        let data = tableData.value[0]
        formData.type = data.type
        formData.title = data.title
        formData.remark = data.remark
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  const genderList = ref([
    {
      label: t("common.man"),
      value: 1
    },
    {
      label: t("common.woman"),
      value: 2
    }
  ])
  const countryCode = ref([
    {
      label: "+886",
      value: 0
    },
    {
      label: "+86",
      value: 1
    }
  ])
  const depositTag = reactive([
    {
      title: "electronic_wallet",
      check: false,
      children: [
        { name: "bank", check: false },
        { name: "bank", check: false },
        { name: "bank", check: false }
      ]
    },
    {
      title: "bank_card",
      check: false,
      children: [
        { name: "bank", check: false },
        { name: "bank", check: false },
        { name: "bank", check: false }
      ]
    },
    {
      title: "third_party_payment",
      check: false,
      children: [
        { name: "bank", check: false },
        { name: "bank", check: false },
        { name: "bank", check: false }
      ]
    }
  ])
  const withdrawTag = reactive([
    {
      title: "electronic_wallet",
      check: false,
      children: [
        { name: "bank", check: false },
        { name: "bank", check: false },
        { name: "bank", check: false }
      ]
    },
    {
      title: "bank_card",
      check: false,
      children: [
        { name: "bank", check: false },
        { name: "bank", check: false },
        { name: "bank", check: false }
      ]
    },
    {
      title: "third_party_payment",
      check: false,
      children: [
        { name: "bank", check: false },
        { name: "bank", check: false },
        { name: "bank", check: false }
      ]
    }
  ])

  const promotionTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "validate_bet",
      label: t("table_header.validate_bet"),
      field: "validate_bet",
      sortable: false,
      align: "center"
    },
    {
      name: "deposit_amount",
      label: t("table_header.deposit_amount"),
      field: "deposit_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "level_up_reward",
      label: t("table_header.level_up_reward"),
      field: "level_up_reward",
      sortable: false,
      align: "center"
    },
    {
      name: "birthday_reward",
      label: t("table_header.birthday_reward"),
      field: "birthday_reward",
      sortable: false,
      align: "center"
    }
  ])
  const withdrawalSettingsTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "bank_card",
      label: t("table_header.bank_card"),
      field: "bank_card",
      sortable: false,
      align: "center"
    },
    {
      name: "third_party_payment",
      label: t("table_header.third_party_payment"),
      field: "third_party_payment",
      sortable: false,
      align: "center"
    },
    {
      name: "electronic_wallet",
      label: t("table_header.electronic_wallet"),
      field: "electronic_wallet",
      sortable: false,
      align: "center"
    },
    {
      name: "audit_ratio",
      label: t("table_header.audit_ratio"),
      field: "audit_ratio",
      sortable: false,
      align: "center"
    }
  ])
  const WithdrawLimitTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: false,
      align: "center"
    },
    {
      name: "withdraw_limit_amount",
      label: t("table_header.withdraw_limit_amount"),
      field: "withdraw_limit_amount",
      sortable: false,
      align: "center"
    },
    {
      name: "withdraw_count",
      label: t("table_header.withdraw_count"),
      field: "withdraw_count",
      sortable: false,
      align: "center"
    },
    {
      name: "bank_card",
      label: t("table_header.bank_card"),
      field: "bank_card",
      sortable: false,
      align: "center"
    },
    {
      name: "third_party_payment",
      label: t("table_header.third_party_payment"),
      field: "third_party_payment",
      sortable: false,
      align: "center"
    },
    {
      name: "electronic_wallet",
      label: t("table_header.electronic_wallet"),
      field: "electronic_wallet",
      sortable: false,
      align: "center"
    },
    {
      name: "failure_to_meet_fees",
      label: t("table_header.failure_to_meet_fees"),
      field: "failure_to_meet_fees",
      sortable: false,
      align: "center"
    }
  ])
  function onCancel() {
    router.push({ name: "MemberList" })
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

    // 待確定修改後是否退回到會員列表
    setTimeout(() => {
      router.push({ name: "MemberList" })
      isLoading.value = false
    }, 500)
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  ::v-deep(.q-tab) {
    width: 8%;
    flex: 0 0 auto;
  }

  .q-tab-panel {
    padding: 0 0 0 0;
  }
  /*輸入框相關*/
  ::v-deep(.q-field--outlined .q-field__control) {
    border-radius: 7px;
    height: 36px;
  }

  ::v-deep(.q-field--outlined .q-field__control:before) {
    border: 1px solid rgba(0, 0, 0, 0.24) !important;
    transition: border-color 0.36s cubic-bezier(0.4, 0, 0.2, 1) !important;
  }

  ::v-deep(.q-field--outlined .q-field__control:hover:before) {
    border: 1px solid rgba(0, 0, 0, 0.24);
    box-shadow: unset;
  }

  ::v-deep(.q-field--disabled .q-field__control) {
    background-color: rgba(194, 194, 202, 0.3);
  }

  .multiTable {
    .no-hover .q-td:hover,
    .no-hover .q-tr:hover {
      background-color: transparent !important;
      color: inherit !important;
    }
    .no-box-shadow {
      box-shadow: none !important;
    }

    ::v-deep(.q-table) {
      border: none !important;
    }
    .m_input {
      display: flex;
      width: 68%;
      justify-self: center;
      align-items: center;
    }
    .m_input2 {
      width: 24%;
    }
    .q-table__container .q-table tbody tr:nth-child(even) {
      background-color: initial !important;
    }

    ::v-deep(.q-field__native, .q-field__input) {
      text-align: end !important;
    }
    ::v-deep(.q-field--standout .q-field__control) {
      background: rgba(194, 194, 202, 0.4);
      border-radius: 6px;
      height: 36px;
      text-align: end;
    }

    ::v-deep(.q-table th) {
      padding: 0 0 0 0 !important;
      border: white 1px solid;
    }
    ::v-deep(.q-table__container .q-table thead) {
      background-color: #652dcc !important;
      color: white;

      .title1 {
        height: 40px;
        display: flex;
        justify-content: center;
        align-items: center;
        border-bottom: white 1px solid;
      }
      .title2 {
        height: 26px;
        display: flex;
        justify-content: space-around;
        align-items: center;
        span {
          display: inline-block;
          width: 50%;
          height: inherit;
          display: flex;
          align-items: center;
          justify-content: right;
          padding-right: 1.5em;
        }
      }
      .left_border {
        border-left: white 1px solid;
      }
    }
  }
</style>
