<template>
  <q-card class="q-py-md no-shadow editWrapper">
    <q-form>
      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-3">
            <q-input v-model="formData.account" outlined readonly stack-label :label="$t('table_header.account')" />
          </div>
          <div class="col-3">
            <q-input
              v-model="formData.password"
              outlined
              type="password"
              stack-label
              :loading="spinShow"
              :label="$t('table_header.password')"
            />
          </div>
          <div class="col-3">
            <q-input
              v-model="formData.member_level"
              outlined
              stack-label
              :loading="spinShow"
              :label="$t('table_header.member_level')"
            />
          </div>
          <div class="col-3">
            <q-input
              v-model="formData.recommender"
              outlined
              stack-label
              :loading="spinShow"
              :label="$t('table_header.recommender')"
            />
          </div>

          <q-card class="my-card col-3 q-mr-xl q-mt-sm bg-transparent">
            <q-card-section class="text-black q-pa-sm">
              <div>{{ $t("table_header.status") }}</div>
            </q-card-section>

            <q-card-actions align="left">
              <!--<q-btn-toggle
                  v-model="formData.enable_or_disable"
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
                  v-model="formData.enable_or_disable"
                  :color="formData.enable_or_disable ? 'positive' : 'negative'"
                  :false-value="0"
                  :true-value="1"
                  stack-label
                  map-options
                  :loading="spinShow"
                  :label="formData.enable_or_disable ? $t('common.enable') : $t('common.disable')"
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
                v-model="formData.account_frozen"
                toggle-color="main-color"
                map-options
                :options="[
                  { label: t('common.un_frozen'), value: false },
                  { label: t('common.frozen'), value: true }
                ]"
              />
            </q-card-actions>
          </q-card>

          <!-- <div class="col-6 col-md-3 col-lg-auto">
              <q-toggle
                v-model="formData.enable_or_disable"
                :color="formData.enable_or_disable ? 'positive' : 'negative'"
                :false-value="0"
                :true-value="1"

                stack-label
                :loading="spinShow"
                :label="formData.enable_or_disable ? $t('common.enable') : $t('common.disable')"
              />
            </div>-->
        </div>
      </q-card-section>

      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="q-pb-xs">
        <div class="text-h6 text-bold">{{ $t("table_header.member_tag") }}</div>
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div class="col-12">
          <SelectAllOptionGroup
            :parent-value="formData.blockDepositTags"
            :group-options="depositTags"
            :select-all-label="$t('member_tag_type.deposit')"
            @update:parentValue="handelBlockDepositTags"
          />
          <SelectAllOptionGroup
            :parent-value="formData.blockWithdrawalTags"
            :group-options="withdrawalTags"
            :select-all-label="$t('member_tag_type.withdraw')"
            @update:parentValue="handelBlockWithDrawalTags"
          />
          <SelectAllOptionGroup
            :parent-value="formData.blockPromotionTags"
            :group-options="promotionTags"
            :select-all-label="$t('member_tag_type.promotion')"
            @update:parentValue="handelBlockPromotionTags"
          />
        </div>
      </q-card-section>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="q-pb-xs">
        <div class="text-h6 text-bold">{{ $t("common.account_info") }}</div>
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-3">
            <q-input v-model="formData.realName" outlined stack-label :label="$t('table_header.real_name')" />
          </div>
          <div class="col-3">
            <q-input
              v-model="formData.nickName"
              outlined
              stack-label
              :loading="spinShow"
              :label="$t('table_header.nick_name')"
            />
          </div>
          <div class="col-3">
            <q-input v-model="formatBirthDay" outlined stack-label :label="$t('table_header.birthday')">
              <template #prepend>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="formatBirthDay" mask="YYYY-MM-DD">
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </div>
          <div class="col-3">
            <q-select
              v-model="formData.gender"
              :label="$t('table_header.gender')"
              outlined
              stack-label
              :options="genderList"
              map-options
            />
          </div>
          <div class="col-4 q-flex">
            <q-select
              v-model="formData.countryCode"
              :label="$t('common.country_code')"
              outlined
              stack-label
              :options="countryCode"
              style="width: 28%"
              class="q-mr-xs"
            />

            <q-input
              v-model="formData.phone"
              bottom-slots
              outlined
              stack-label
              :label="$t('table_header.phone_number')"
              style="width: 50%"
              class="q-mr-xs"
            >
              <template #append>
                <span class="verified">{{ $t("common.verified") }}</span>
              </template>
            </q-input>

            <q-btn outline color="main-color" style="height: 54px">
              {{ $t("btn.lift") }}
            </q-btn>
          </div>
          <div class="col-4 q-flex">
            <q-input
              v-model="formData.email"
              bottom-slots
              outlined
              stack-label
              :label="$t('table_header.email')"
              style="width: 80%"
              class="q-mr-xs"
            >
              <template #append>
                <span class="verified">{{ $t("common.verified") }}</span>
              </template>
            </q-input>

            <q-btn outline color="main-color" style="height: 54px">
              {{ $t("btn.verify") }}
            </q-btn>
          </div>

          <div class="col-2">
            <q-input
              v-model="formData.communicationSoftware1"
              outlined
              stack-label
              :loading="spinShow"
              :label="`${$t('table_header.communication_software')}1`"
            />
          </div>
          <div class="col-2">
            <q-input
              v-model="formData.communicationSoftware2"
              outlined
              stack-label
              :loading="spinShow"
              :label="`${$t('table_header.communication_software')}2`"
            />
          </div>
        </div>
      </q-card-section>
      <q-table
        square
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="tableData"
        :columns="tableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #header="props">
          <q-tr>
            <q-th>{{ props.cols[0].label }}</q-th>

            <q-th>{{ props.cols[1].label }}</q-th>

            <q-th>{{ props.cols[2].label }}</q-th>

            <q-th>{{ props.cols[3].label }}</q-th>

            <q-th>{{ props.cols[4].label }}</q-th>

            <q-th>{{ props.cols[5].label }}</q-th>

            <q-th
              >{{ props.cols[6].label }}<q-btn icon="content_copy" size="sm" flat dense @click="onCopy(props.row)"
            /></q-th>
          </q-tr>
        </template>
        <template #body="props">
          <q-tr>
            <q-td key="registration_time" :props="props">
              {{ genTimeFormat(props.row.registration_time, "yyyy-MM-dd HH:mm") }}
            </q-td>
            <q-td key="way_to_register" :props="props">
              {{ props.row.way_to_register }}
            </q-td>
            <q-td key="last_login_time" :props="props">
              {{ genTimeFormat(props.row.last_login_time, "yyyy-MM-dd HH:mm") }}
            </q-td>
            <q-td key="last_login_ip" :props="props">
              {{ props.row.last_login_ip }}
            </q-td>
            <q-td key="last_deposit_time" :props="props">
              {{ genTimeFormat(props.row.last_deposit_time, "yyyy-MM-dd HH:mm") }}
            </q-td>
            <q-td key="last_withdrawal_time" :props="props">
              {{ genTimeFormat(props.row.last_withdrawal_time, "yyyy-MM-dd HH:mm") }}
            </q-td>
            <q-td key="referral_code" :props="props">
              {{ props.row.referral_code }}
            </q-td>
          </q-tr>
        </template>
      </q-table>
      <q-card-section>
        <q-separator />
      </q-card-section>
      <q-card-section class="q-pb-xs">
        <div class="text-h6 text-bold">{{ $t("common.current_balance") }}</div>
      </q-card-section>
      <q-table
        square
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="tableData"
        :columns="balanceTableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr>
            <q-td key="php" :props="props">
              {{ props.row.php }}
            </q-td>
            <q-td key="kvnd" :props="props">
              {{ props.row.kvnd }}
            </q-td>
            <q-td key="sgd" :props="props">
              {{ props.row.sgd }}
            </q-td>
            <q-td key="myr" :props="props">
              {{ props.row.myr }}
            </q-td>
            <q-td key="rmb" :props="props">
              {{ props.row.rmb }}
            </q-td>
            <q-td key="thb" :props="props">
              {{ props.row.thb }}
            </q-td>
            <q-td key="usdt" :props="props">
              {{ props.row.usdt }}
            </q-td>
            <q-td key="idr" :props="props">
              {{ props.row.idr }}
            </q-td>
          </q-tr>
        </template>
      </q-table>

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
  import { getMemberDetail } from "@/api/member"
  import { GENDER } from "@/utils/constants"
  import { QTableProps } from "quasar"
  import { useCommon } from "@/hook/useCommon"

  import type { GetMemberInformation } from "@/api/response.type"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat } = useCommon()

  const form = reactive<GetMemberInformation>([
    {
      id: 0,
      account: "",
      password: "",
      recommender: "",
      last_login_time: 0,
      registration_time: 0,
      member_level: 0,
      member_tag: 0,
      enable_or_disable: 0,
      account_frozen: false,
      countryCode: "",
      way_to_register: "",
      last_login_ip: "",
      last_deposit_time: 0,
      last_withdrawal_time: 0,
      referral_code: "",
      php: 0,
      kvnd: 0,
      sgd: 0,
      myr: 0,
      rmb: 0,
      thb: 0,
      usdt: 0,
      idr: 0,
      realName: "",
      nickName: "",
      birthDay: undefined,
      gender: GENDER.Enums.Unknow,
      phone: "",
      email: "",
      communicationSoftware1: "",
      communicationSoftware2: "",
      blockDepositTags: [],
      blockWithdrawalTags: [],
      blockPromotionTags: []
    }
  ])

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getMemberDetail)
  const [formData] = form
  const formatBirthDay = ref("")
  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        let data = tableData.value[0]
        formData.account = data.account
        formData.password = data.password
        formData.recommender = data.recommender
        formData.last_login_time = data.last_login_time
        formData.registration_time = data.registration_time
        formData.member_level = data.member_level
        formData.member_tag = data.member_tag
        formData.enable_or_disable = data.enable_or_disable
        formData.account_frozen = data.account_frozen
        formData.realName = data.realName
        formData.nickName = data.nickName
        formData.birthDay = data.birthDay
        formData.gender = data.gender
        formData.phone = data.phone
        formData.email = data.email
        formData.communicationSoftware1 = data.communicationSoftware1
        formData.communicationSoftware2 = data.communicationSoftware2
        formData.countryCode = data.countryCode
        formData.way_to_register = data.way_to_register
        formData.last_login_ip = data.last_login_ip
        formData.last_deposit_time = data.last_deposit_time
        formData.last_withdrawal_time = data.last_withdrawal_time
        formData.referral_code = data.referral_code
        formData.php = data.php
        formData.kvnd = data.kvnd
        formData.sgd = data.sgd
        formData.rmb = data.rmb
        formData.thb = data.thb
        formData.usdt = data.usdt
        formData.idr = data.idr
        formatBirthDay.value = genTimeFormat(data.birthDay!, "yyyy-MM-dd") as string
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })
  const depositTags = computed(() => [
    { label: t("block_dispatch_tag.deposit_prohibited"), value: 0 },
    { label: t("block_dispatch_tag.deposit_prohibited_apay"), value: 1 },
    { label: t("block_dispatch_tag.deposit_prohibited_gcash"), value: 2 },
    { label: t("block_dispatch_tag.deposit_prohibited_help2"), value: 3 }
  ])
  const withdrawalTags = computed(() => [
    { label: t("block_dispatch_tag.withdrawal_prohibited"), value: 0 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_bank_card"), value: 1 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_gcash"), value: 2 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_help2"), value: 3 }
  ])
  const promotionTags = computed(() => [
    { label: t("block_dispatch_tag.distribution_prohibited_rebate"), value: 0 },
    { label: t("block_dispatch_tag.distribution_prohibited_referral"), value: 1 },
    { label: t("block_dispatch_tag.distribution_prohibited_promotions"), value: 2 },
    { label: t("block_dispatch_tag.distribution_prohibited_vip_upgrade"), value: 3 },
    { label: t("block_dispatch_tag.distribution_prohibited_relief_funds"), value: 4 }
  ])
  const handelBlockDepositTags = (value: []) => {
    formData.blockDepositTags = value
  }
  const handelBlockWithDrawalTags = (value: []) => {
    formData.blockWithdrawalTags = value
  }
  const handelBlockPromotionTags = (value: []) => {
    formData.blockPromotionTags = value
  }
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
  const countryCode = ref(["+886", "+86"])

  const memberTag = reactive([
    {
      title: "deposit",
      check: false,
      children: [
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false }
      ]
    },
    {
      title: "withdraw",
      check: false,
      children: [
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false }
      ]
    },
    {
      title: "betting",
      check: false,
      children: [
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false }
      ]
    }
  ])

  const balanceTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "php",
      label: "PHP",
      field: "php",
      sortable: false,
      align: "center"
    },
    {
      name: "kvnd",
      label: "KVND",
      field: "kvnd",
      sortable: false,
      align: "center"
    },
    {
      name: "sgd",
      label: "SGD",
      field: "sgd",
      sortable: false,
      align: "center"
    },
    {
      name: "myr",
      label: "MYR",
      field: "myr",
      sortable: false,
      align: "center"
    },
    {
      name: "rmb",
      label: "RMB",
      field: "rmb",
      sortable: false,
      align: "center"
    },
    {
      name: "thb",
      label: "THB",
      field: "thb",
      sortable: false,
      align: "center"
    },
    {
      name: "usdt",
      label: "USDT",
      field: "usdt",
      sortable: false,
      align: "center"
    },
    {
      name: "idr",
      label: "IDR",
      field: "idr",
      sortable: false,
      align: "center"
    }
  ])
  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "registration_time",
      label: t("table_header.created_on"),
      field: "registration_time",
      sortable: false,
      align: "center"
    },
    {
      name: "way_to_register",
      label: t("table_header.way_to_register"),
      field: "way_to_register",
      sortable: false,
      align: "center"
    },
    {
      name: "last_login_time",
      label: t("table_header.last_login_time"),
      field: "last_login_time",
      sortable: false,
      align: "center"
    },
    {
      name: "last_login_ip",
      label: t("table_header.last_login_ip"),
      field: "last_login_ip",
      sortable: false,
      align: "center"
    },
    {
      name: "last_deposit_time",
      label: t("table_header.last_deposit_time"),
      field: "last_deposit_time",
      sortable: false,
      align: "center"
    },
    {
      name: "last_withdrawal_time",
      label: t("table_header.last_withdrawal_time"),
      field: "last_withdrawal_time",
      sortable: false,
      align: "center"
    },
    {
      name: "referral_code",
      label: t("table_header.referral_code"),
      field: "referral_code",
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
  function onCopy(row: GetMemberInformation) {
    $q.notify({
      type: "positive",
      message: t("message.copy_completed"),
      position: "top",
      timeout: 300
    })
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  /*::v-deep(.q-textarea .q-field__control) {
    height: 56px;
  }
    ::v-deep(.q-select .q-field__control) {
    min-height: auto;
  }
  ::v-deep(.q-field--auto-height.q-field--labeled .q-field__control-container) {
    padding-top: 18px;
  }

  ::v-deep(.q-field__marginal) {
    height: auto;
  }*/
  .bg-transparent {
    box-shadow: none;
    background-color: transparent;
  }
  .enable {
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }

  .verified {
    font-size: 12px;
    color: #26bf94;
  }
</style>
