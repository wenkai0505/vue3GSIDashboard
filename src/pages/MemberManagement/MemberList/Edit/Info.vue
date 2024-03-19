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
            <q-select
              v-model="formData.ref_id"
              :options="accountOption"
              use-input
              hide-selected
              fill-input
              map-options
              input-debounce="0"
              @filter="filterAccount"
              @input-value="setAccount"
              :label="`* ${$t('table_header.recommender')}`"
              outlined
            />
          </div>

          <q-card class="my-card col-3 q-mr-xl q-mt-sm bg-transparent">
            <q-card-section class="text-black q-pa-sm">
              <div>{{ $t("table_header.status") }}</div>
            </q-card-section>

            <q-card-actions align="left">
              <!--<q-btn-toggle
                  v-model="formData.enabled"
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
                  v-model="formData.enabled"
                  :color="formData.enabled ? 'positive' : 'negative'"
                  :false-value="false"
                  :true-value="true"
                  stack-label
                  map-options
                  :loading="spinShow"
                  :label="formData.enabled ? $t('common.enable') : $t('common.disable')"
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
                v-model="formData.is_ban"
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
                v-model="formData.enabled"
                :color="formData.enabled ? 'positive' : 'negative'"
                :false-value="0"
                :true-value="1"

                stack-label
                :loading="spinShow"
                :label="formData.enabled ? $t('common.enable') : $t('common.disable')"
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
            :parent-value="formData.label"
            :group-options="depositTags"
            :select-all-label="$t('member_tag_type.deposit')"
            @update:parentValue="handelBlockDepositTags"
          />
          <SelectAllOptionGroup
            :parent-value="formData.label"
            :group-options="withdrawalTags"
            :select-all-label="$t('member_tag_type.withdraw')"
            @update:parentValue="handelBlockWithDrawalTags"
          />
          <SelectAllOptionGroup
            :parent-value="formData.label"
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
            <q-input v-model="formData.real_name" outlined stack-label :label="$t('table_header.real_name')" />
          </div>
          <div class="col-3">
            <q-input
              v-model="formData.nick_name"
              outlined
              stack-label
              :loading="spinShow"
              :label="$t('table_header.nick_name')"
            />
          </div>
          <div class="col-3">
            <q-input v-model="formData.birthDay" outlined stack-label :label="$t('table_header.birthday')">
              <template #prepend>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="formData.birthDay" mask="YYYY-MM-DD">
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
          <div class="col-3 q-flex">
            <!-- <q-select
              v-model="formData.countryCode"
              :label="$t('common.country_code')"
              outlined
              stack-label
              :options="countryCode"
              style="width: 28%"
              class="q-mr-xs"
            />-->

            <q-input
              v-model="formData.phone"
              bottom-slots
              outlined
              stack-label
              :label="$t('table_header.phone_number')"
              style="width: 100%"
              class="q-mr-xs"
            >
              <!--<template #append>
                <span class="verified">{{ $t("common.verified") }}</span>
              </template>-->
            </q-input>

            <!--<q-btn outline color="main-color" style="height: 54px">
              {{ $t("btn.lift") }}
            </q-btn>-->
          </div>
          <div class="col-3 q-flex">
            <q-input
              v-model="formData.email"
              bottom-slots
              outlined
              stack-label
              :label="$t('table_header.email')"
              style="width: 100%"
              class="q-mr-xs"
            >
              <!--<template #append>
                <span class="verified">{{ $t("common.verified") }}</span>
              </template>-->
            </q-input>

            <!--<q-btn outline color="main-color" style="height: 54px">
              {{ $t("btn.verify") }}
            </q-btn>-->
          </div>

          <div class="col-3">
            <q-input
              v-model="formData.communicationSoftware1"
              outlined
              stack-label
              :loading="spinShow"
              :label="`${$t('table_header.communication_software')}1`"
            />
          </div>
          <div class="col-3">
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
        :rows="form"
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
              >{{ props.cols[6].label }}<q-btn icon="content_copy" size="sm" flat dense @click="onCopy(props.cols[6])"
            /></q-th>
          </q-tr>
        </template>
        <template #body="props">
          <q-tr>
            <q-td key="registration_time" :props="props">
              {{ props.row.registration_time }}
            </q-td>
            <q-td key="way_to_register" :props="props">
              {{ props.row.way_to_register }}
            </q-td>
            <q-td key="last_login_time" :props="props">
              {{ props.row.last_login_time }}
            </q-td>
            <q-td key="last_ip" :props="props">
              {{ props.row.last_ip }}
            </q-td>
            <q-td key="last_deposit_time" :props="props">
              {{ (props.row.last_deposit_time, "yyyy-MM-dd HH:mm") }}
            </q-td>
            <q-td key="last_withdrawal_time" :props="props">
              {{ (props.row.last_withdrawal_time, "yyyy-MM-dd HH:mm") }}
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
        :rows="currency"
        :columns="balanceTableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr>
            <q-td key="PHP" :props="props">
              {{ props.row.PHP }}
            </q-td>
            <q-td key="KVND" :props="props">
              {{ props.row.KVND }}
            </q-td>
            <q-td key="SGD" :props="props">
              {{ props.row.SGD }}
            </q-td>
            <q-td key="MYR" :props="props">
              {{ props.row.MYR }}
            </q-td>
            <q-td key="RMB" :props="props">
              {{ props.row.RMB }}
            </q-td>
            <q-td key="THB" :props="props">
              {{ props.row.THB }}
            </q-td>
            <q-td key="USDT" :props="props">
              {{ props.row.USDT }}
            </q-td>
            <q-td key="IDR" :props="props">
              {{ props.row.IDR }}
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
  import { getMemberDetail, updateMemberInfo, getMemberQuotaMemberSearch } from "@/api/member"
  import { GENDER } from "@/utils/constants"
  import { QTableProps } from "quasar"
  import { useCommon } from "@/hook/useCommon"

  import type { GetMemberInformation } from "@/api/response.type"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import { format } from "date-fns"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat, moneyFormat } = useCommon()

  const form = reactive<GetMemberInformation>([
    {
      id: 0,
      account: "",
      password: "",
      ref_id: "",
      member_level: 0,
      enabled: false,
      is_ban: false,
      last_login_time: "",
      registration_time: "",
      way_to_register: "",
      last_ip: "",
      last_deposit_time: "",
      last_withdrawal_time: "",
      countryCode: "+886",
      referral_code: "",
      real_name: "",
      nick_name: "",
      birthDay: undefined,
      gender: GENDER.Enums.Unknow,
      phone: "",
      email: "",
      communicationSoftware1: "",
      communicationSoftware2: "",
      label: [],
      blockDepositTags: [],
      blockWithdrawalTags: [],
      blockPromotionTags: [],
      agent_id: 0
    }
  ])
  const currency = reactive([
    {
      PHP: 0,
      KVND: 0,
      SGD: 0,
      MYR: 0,
      RMB: 0,
      THB: 0,
      USDT: 0,
      IDR: 0
    }
  ])

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getMemberDetail)
  const [formData] = form
  const formatBirthDay = ref("")
  onMounted(() => {
    //搜尋會員
    getMember("")

    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        let data = tableData.value
        formData.account = data.account
        formData.password = data.password
        formData.ref_id = data.ref_id
        formData.last_login_time = format(new Date(data.last_login.Time), "yyyy-MM-dd HH:mm:ss")
        formData.registration_time = format(new Date(data.created_at), "yyyy-MM-dd HH:mm:ss")
        formData.member_level = data.member_level
        formData.label = data.label
        formData.enabled = data.enabled
        formData.is_ban = data.block
        formData.real_name = data.real_name
        formData.nick_name = data.nickname
        formData.birthDay = format(new Date(data.date_of_birth), "yyyy-MM-dd")
        formData.gender = data.gender
        formData.phone = data.phone
        formData.email = data.email
        formData.communicationSoftware1 = data.contacts.contact1
        formData.communicationSoftware2 = data.contacts.contact2
        // formData.countryCode = data.countryCode
        formData.way_to_register = data.way_to_register
        formData.last_ip = data.last_ip.String
        formData.last_deposit_time = data.last_deposit_at == null ? data.last_deposit_at : ""
        formData.last_withdrawal_time = data.last_withdrawal_at == null ? data.last_withdrawal_at : ""
        formData.referral_code = data.referral_code
        //formData.agent_id = data.agent_id
        formData.label = data.labels !== null ? data.labels : []

        data.wallets.forEach((wallet: { currency: keyof (typeof currency)[0]; balance: number }) => {
          currency[0][wallet.currency] = moneyFormat(wallet.balance, 2) as unknown as number
        })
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
    { label: t("block_dispatch_tag.withdrawal_prohibited"), value: 4 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_bank_card"), value: 5 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_gcash"), value: 6 },
    { label: t("block_dispatch_tag.withdrawals_prohibited_help2"), value: 7 }
  ])
  const promotionTags = computed(() => [
    { label: t("block_dispatch_tag.distribution_prohibited_rebate"), value: 7 },
    { label: t("block_dispatch_tag.distribution_prohibited_referral"), value: 8 },
    { label: t("block_dispatch_tag.distribution_prohibited_promotions"), value: 9 },
    { label: t("block_dispatch_tag.distribution_prohibited_vip_upgrade"), value: 10 },
    { label: t("block_dispatch_tag.distribution_prohibited_relief_funds"), value: 11 }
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
      value: 0
    }
  ])
  const countryCode = ref(["+886", "+86"])

  const balanceTableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "PHP",
      label: "PHP",
      field: "PHP",
      sortable: false,
      align: "center"
    },
    {
      name: "KVND",
      label: "KVND",
      field: "KVND",
      sortable: false,
      align: "center"
    },
    {
      name: "SGD",
      label: "SGD",
      field: "SGD",
      sortable: false,
      align: "center"
    },
    {
      name: "MYR",
      label: "MYR",
      field: "MYR",
      sortable: false,
      align: "center"
    },
    {
      name: "RMB",
      label: "RMB",
      field: "RMB",
      sortable: false,
      align: "center"
    },
    {
      name: "THB",
      label: "THB",
      field: "THB",
      sortable: false,
      align: "center"
    },
    {
      name: "USDT",
      label: "USDT",
      field: "USDT",
      sortable: false,
      align: "center"
    },
    {
      name: "IDR",
      label: "IDR",
      field: "IDR",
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
      name: "last_ip",
      label: t("table_header.last_login_ip"),
      field: "last_ip",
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
  const onSubmit = async () => {
    isLoading.value = true

    if (!formData.password || formData.password.length < 6) {
      $q.notify({
        type: "negative",
        message: t("error_msg.enter_pw_six_characters_error"),
        position: "top",
        timeout: 1000
      })
      isLoading.value = false
      return
    }
    const id = route.params.id as string
    const mergedTags = [...formData.blockDepositTags, ...formData.blockWithdrawalTags, ...formData.blockPromotionTags]

    const sendData = {
      id: parseInt(id),
      account: formData.account,
      password: formData.password,
      ref_id: (formData.ref_id as unknown as { label: string; value: number }).value,
      member_level: formData.member_level,
      enabled: formData.enabled,
      block: formData.is_ban,
      fullname: formData.real_name,
      nickname: formData.nick_name,
      dob: format(formData.birthDay, "yyyy-MM-dd'T'HH:mm:ss'Z'"),
      gender: (formData.gender as unknown as { label: string; value: number }).value,
      phone: formData.phone,
      email: formData.email,
      contacts: { contact1: formData.communicationSoftware1, contact2: formData.communicationSoftware2 },
      label: mergedTags
    }

    const res = await updateMemberInfo(sendData)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      router.push({ name: "MemberList" })
      isLoading.value = false
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
      isLoading.value = false
    }
  }
  function onCopy(row: string) {
    console.log(row)
    $q.notify({
      type: "positive",
      message: t("message.copy_completed"),
      position: "top",
      timeout: 300
    })
  }
  const accountOption = ref([])
  const filterAccount = (val: string, update: Function, abort: Function) => {
    update(() => {
      const needle = val.toLowerCase()
      getMember(needle)
      //accountOption.value = stringOptions.value.filter((v) => v.toLowerCase().indexOf(needle) > -1)
    })
  }
  //搜尋會員
  const getMember = async (name: string | "") => {
    const sendData = {
      account: name + "%",
      offset: 0,
      size: 100
    }
    const { data } = await getMemberQuotaMemberSearch(sendData)
    if (!data || !Object.keys(data).length) {
      accountOption.value.length = 0
      return
    }
    accountOption.value.length = 0
    data.list.forEach((item: any) => {
      const newItem = {
        label: item.account,
        value: item.id
      }
      // 将新对象添加到 accountOption 数组中
      accountOption.value.push(newItem as never)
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
