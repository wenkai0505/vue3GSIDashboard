<template>
  <q-card class="q-py-md no-shadow editWrapper">
    <q-form>
      <q-card-section>
        <div class="text-h5 text-bold text-dark">{{ $t("common.edit_account") }}</div>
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
            <q-input v-model="form.account" outlined readonly stack-label :label="$t('table_header.account')" />
          </div>
          <div class="col-3">
            <q-input
              v-model="form.password"
              outlined
              type="password"
              stack-label
              :loading="spinShow"
              :label="$t('table_header.password')"
            />
          </div>
          <div class="col-3">
            <q-input
              v-model="form.member_level"
              outlined
              stack-label
              :loading="spinShow"
              :label="$t('table_header.member_level')"
            />
          </div>
          <div class="col-3">
            <q-input
              v-model="form.recommender"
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
                  v-model="form.enable_or_disable"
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
                  v-model="form.enable_or_disable"
                  :color="form.enable_or_disable ? 'positive' : 'negative'"
                  :false-value="0"
                  :true-value="1"
                  stack-label
                  :loading="spinShow"
                  :label="form.enable_or_disable ? $t('common.enable') : $t('common.disable')"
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
                v-model="form.account_frozen"
                toggle-color="main-color"
                :options="[
                  { label: t('common.un_frozen'), value: 0 },
                  { label: t('common.frozen'), value: 1 }
                ]"
              />
            </q-card-actions>
          </q-card>

          <!-- <div class="col-6 col-md-3 col-lg-auto">
              <q-toggle
                v-model="form.enable_or_disable"
                :color="form.enable_or_disable ? 'positive' : 'negative'"
                :false-value="0"
                :true-value="1"

                stack-label
                :loading="spinShow"
                :label="form.enable_or_disable ? $t('common.enable') : $t('common.disable')"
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
        <div class="row q-col-gutter-md" v-for="(item, index) in memberTag" :key="index">
          <div class="col-12">
            <q-checkbox v-model="item.check" :label="$t(`member_tag_type.${item.title}`)" color="main-color" />
          </div>
          <div class="col-12 q-pt-xs q-pb-xs q-flex">
            <div v-for="(children, menuIndex) in item.children" :key="menuIndex" class="q-mr-lg">
              <q-checkbox v-model="children.check" :label="$t(`table_header.${children.name}`)" color="main-color" />
            </div>
          </div>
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
            <q-input v-model="form.realName" outlined stack-label :label="$t('table_header.real_name')" />
          </div>
          <div class="col-3">
            <q-input
              v-model="form.nickName"
              outlined
              stack-label
              :loading="spinShow"
              :label="$t('table_header.nick_name')"
            />
          </div>
          <div class="col-3">
            <!--<q-input v-model="form.birthDay" outlined stack-label type="date" :label="$t('table_header.birthday')" />-->
            <q-input outlined stack-labe v-model="form.birthDay" :label="$t('table_header.birthday')">
              <template v-slot:prepend>
                <q-icon name="event" color="main-color" />
              </template>
            </q-input>
          </div>
          <div class="col-3">
            <q-select
              :label="$t('table_header.gender')"
              outlined
              stack-label
              v-model="form.gender"
              :options="genderList"
            />
          </div>
          <div class="col-4 q-flex">
            <q-select
              :label="$t('common.country_code')"
              outlined
              stack-label
              v-model="form.countryCode"
              :options="countryCode"
              style="width: 28%"
              class="q-mr-xs"
            />

            <q-input
              bottom-slots
              v-model="form.phone"
              outlined
              stack-label
              :label="$t('table_header.phone_number')"
              style="width: 50%"
              class="q-mr-xs"
            >
              <template v-slot:append>
                <span class="verified">{{ $t("common.verified") }}</span>
              </template>
            </q-input>

            <q-btn outline color="main-color" style="height: 40px">
              {{ $t("btn.lift") }}
            </q-btn>
          </div>
          <div class="col-4 q-flex">
            <q-input
              bottom-slots
              v-model="form.email"
              outlined
              stack-label
              :label="$t('table_header.email')"
              class="q-mr-xs"
            >
              <template v-slot:append>
                <span class="verified">{{ $t("common.verified") }}</span>
              </template>
            </q-input>

            <q-btn outline color="main-color" style="height: 40px">
              {{ $t("btn.verify") }}
            </q-btn>
          </div>

          <div class="col-2">
            <q-input
              v-model="form.communicationSoftware1"
              outlined
              stack-label
              :loading="spinShow"
              :label="`${$t('table_header.communication_software')}1`"
            />
          </div>
          <div class="col-2">
            <q-input
              v-model="form.communicationSoftware2"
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
        <template #body="props">
          <q-tr>
            <q-td key="registration_time" :props="props">
              {{ genTimeFormat(props.row.registration_time, "yyyy-MM-dd HH:mm") }}
            </q-td>
            <q-td key="way_to_register" :props="props">
              {{ genTimeFormat(props.row.way_to_register, "yyyy-MM-dd HH:mm") }}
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

  import type { MemberItem } from "@/api/response.type"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat } = useCommon()
  /*
  const fakeData = [
    {
      id: 1,
      registration_time: 1693295184381,
      way_to_register: 1693295184381,
      last_login_time: 1693295184381,
      last_login_ip: "111.111.111",
      last_deposit_time: 1693295184381,
      last_withdrawal_time: 1693295184381,
      referral_code: "",
      php: 0,
      kvnd: 0,
      sgd: 0,
      myr: 0,
      rmb: 0,
      thb: 0,
      usdt: 0,
      idr: 0
    }
  ]*/

  const form = reactive<
    MemberItem & {
      password?: string
      realName?: string
      nickName?: string
      birthDay?: number
      gender?: GENDER.Enums
      phone?: string
      email?: string
      communicationSoftware1?: string
      communicationSoftware2?: string
    }
  >({
    id: 0,
    account: "",
    recommender: "",
    last_login_time: 0,
    registration_time: 0,
    member_level: 0,
    member_tag: 0,
    enable_or_disable: 0,
    account_frozen: false,
    countryCode: 0,
    way_to_register: 1695043325175,
    last_login_ip: "111.111.111.111",
    last_deposit_time: 1695043325175,
    last_withdrawal_time: 1695043325175,
    referral_code: "",
    php: 0,
    kvnd: 0,
    sgd: 0,
    myr: 0,
    rmb: 0,
    thb: 0,
    usdt: 0,
    idr: 0,
    password: "",
    realName: "",
    nickName: "",
    birthDay: undefined,
    gender: GENDER.Enums.Unknow,
    phone: "",
    email: "",
    communicationSoftware1: "",
    communicationSoftware2: ""
  })

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getMemberDetail)

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        form.account = tableData.value.account
        form.recommender = tableData.value.recommender
        form.last_login_time = tableData.value.last_login_time
        form.registration_time = tableData.value.registration_time
        form.member_level = tableData.value.member_level
        form.member_tag = tableData.value.member_tag
        form.enable_or_disable = tableData.value.enable_or_disable
        form.account_frozen = tableData.value.account_frozen
        form.realName = tableData.value.realName
        form.nickName = tableData.value.nickName
        form.birthDay = tableData.value.birthDay
        form.gender = tableData.value.gender
        form.phone = tableData.value.phone
        form.email = tableData.value.email
        form.communicationSoftware1 = tableData.value.communicationSoftware1
        form.communicationSoftware2 = tableData.value.communicationSoftware2
        form.countryCode = tableData.value.countryCode
        form.way_to_register = tableData.value.way_to_register
        form.last_login_ip = tableData.value.last_login_ip
        form.last_deposit_time = tableData.value.last_deposit_time
        form.last_withdrawal_time = tableData.value.last_withdrawal_time
        form.referral_code = tableData.value.referral_code
        form.php = tableData.value.php
        form.kvnd = tableData.value.kvnd
        form.sgd = tableData.value.sgd
        form.rmb = tableData.value.rmb
        form.thb = tableData.value.thb
        form.usdt = tableData.value.usdt
        form.idr = tableData.value.idr
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  const genderList = ref([
    {
      label: t("common.man"),
      value: 0
    },
    {
      label: t("common.woman"),
      value: 1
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
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  ::v-deep(.q-textarea .q-field__control) {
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
  }
  .bg-transparent {
    box-shadow: none;
    background-color: transparent;
  }
  .enable {
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
  .q-flex {
    display: flex;
  }
  .verified {
    font-size: 12px;
    color: #26bf94;
  }
</style>
