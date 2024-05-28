<template>
  <q-card class="no-shadow bg-transparent add_card">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-6">
          <q-input
            v-model="form.account"
            outlined
            stack-label
            :label="$t('table_header.account')"
            :placeholder="$t('step_input_tip.member_account')"
          />
        </div>
        <div class="col-6">
          <q-input
            v-model="form.password"
            type="password"
            outlined
            stack-label
            :label="$t('table_header.password')"
            :placeholder="$t('step_input_tip.member_pw')"
          />
        </div>
        <div class="col-6">
          <q-select
            v-model="form.member_level"
            outlined
            :options="dropdownData.memberLevelList"
            map-options
            emit-value
            :label="$t('table_header.member_level')"
          />
        </div>

        <div class="col-6">
          <q-select
            v-model="form.ref_id"
            :options="accountOption"
            use-input
            hide-selected
            fill-input
            map-options
            input-debounce="0"
            @filter="filterAccount"
            :label="`* ${$t('table_header.recommender')}`"
            outlined
          />
        </div>
        <div class="col-6">
          <span>{{ $t("table_header.enable_or_disable") }}</span>
          <div class="enable">
            <q-toggle
              v-model="form.enabled"
              :color="form.enabled ? 'positive' : 'negative'"
              :false-value="false"
              :true-value="true"
              stack-label
              map-options
              :label="form.enabled ? $t('common.enable') : $t('common.disable')"
            />
          </div>
        </div>
        <div class="col-6">
          <span style="display: block">{{ $t("table_header.status") }}</span>
          <q-btn-toggle
            v-model="form.block"
            toggle-color="main-color"
            map-options
            :options="[
              { label: t('common.un_frozen'), value: false },
              { label: t('common.frozen'), value: true }
            ]"
          />
        </div>

        <div class="col-6">
          <q-input
            v-model="form.fullname"
            outlined
            stack-label
            :label="$t('table_header.real_name')"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>
        <div class="col-6">
          <q-input
            v-model="form.nickname"
            outlined
            stack-label
            :label="$t('table_header.nick_name')"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>

        <div class="col-6">
          <q-input
            v-model="form.dob"
            outlined
            stack-label
            :label="$t('table_header.birthday')"
            :placeholder="$t('common.please_enter_content')"
            disable
          >
            <template #prepend>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="form.dob" mask="YYYY-MM-DD">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </div>

        <div class="col-6">
          <q-select
            v-model="form.gender"
            outlined
            :options="genderList"
            map-options
            :label="$t('table_header.gender')"
          />
        </div>

        <div class="col-6">
          <div class="q-flex">
            <q-select
              v-model="form.country"
              :label="$t('common.country_code')"
              outlined
              stack-label
              :options="countryCode"
              class="q-mr-xs"
            />

            <q-input
              v-model="form.phone"
              outlined
              stack-label
              :label="$t('table_header.phone_number')"
              class="q-mr-xs"
              :placeholder="$t('common.please_enter_content')"
            >
            </q-input>
          </div>
        </div>

        <div class="col-6">
          <q-input
            v-model="form.email"
            outlined
            stack-label
            :label="$t('table_header.email')"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>
        <div class="col-6">
          <q-input
            v-model="form.contacts.contact1"
            outlined
            stack-label
            :label="$t('table_header.communication_software') + 1"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>
        <div class="col-6">
          <q-input
            v-model="form.contacts.contact2"
            outlined
            stack-label
            :label="$t('table_header.communication_software') + 2"
            :placeholder="$t('common.please_enter_content')"
          />
        </div>
      </div>
    </q-card-section>

    <q-card-section align="center">
      <q-btn color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, ref, defineEmits } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useQueryStore } from "@/stores/queryStore"
  import { getMemberQuotaMemberSearch } from "@/api/member"
  import { format } from "date-fns"
  import type { GetMemberDetail } from "@/api/request.type"

  // Define props
  const { formData } = defineProps<{
    formData: GetMemberDetail
  }>()

  const { nextPrevStep } = useStepper()
  const emits = defineEmits(["step1Submit"])
  const $q = useQuasar()
  const { t } = useI18n()
  const store = useQueryStore()
  interface IDropdownItem<T> {
    label: string
    value: string | number
  }
  let dropdownData = reactive({
    memberLevelList: [] as IDropdownItem<number>[]
  })
  const countryCode = ref(["+886", "+86"])

  let form = reactive({
    account: "",
    password: "",
    ref_id: 0,
    member_level: 0,
    enabled: true,
    block: false,
    fullname: "",
    nickname: "",
    //dob: "",
    gender: 0,
    phone: "",
    email: "",
    contacts: { contact1: "", contact2: "" },
    label: [],
    country: countryCode.value[0]
  })

  onMounted(async () => {
    await store.getMemberLevel()
    store.memberLevel.forEach((level) => {
      dropdownData.memberLevelList.push({
        label: level.label,
        value: level.value
      })
    })

    //搜尋會員
    getMember("")
    Object.assign(form, formData)

    form.member_level = dropdownData.memberLevelList[0].value
  })

  //8~20个字符，開頭不是 0，且不包含特殊字符
  const accountReg = /^(?!0)[A-Za-z1-9][A-Za-z0-9]{7,19}$/
  //8~20字內，至少包含1個大寫字母，1個小寫字母和1個號碼
  const passwordReg = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[A-Za-z\d]{8,20}$/
  function onSubmit() {
    if (form.account === "") {
      errorMsg("common.please_enter_account")
      return
    } else if (!accountReg.test(form.account)) {
      errorMsg("error_msg.enter_member_account_forbidden_error")
      return
    } else if (form.password === "") {
      errorMsg("common.please_enter_password")
      return
    } else if (!passwordReg.test(form.password)) {
      errorMsg("error_msg.enter_member_pw_forbidden_error")
      return
    }
    if (form.ref_id !== 0) {
      form.ref_id = (form.ref_id as unknown as { label: string; value: number }).value
    }

    // if (form.dob !== "" && form.dob !== undefined) {
    //   form.dob = format(new Date(form.dob), "yyyy-MM-dd'T'HH:mm:ss'Z'")
    // } else {
    //   form.dob = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss'Z'")
    // }

    // form.gender = (form.gender as unknown as { label: string; value: number }).value

    emits("step1Submit", form)

    nextPrevStep(true)
  }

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
  function errorMsg(msg: string) {
    $q.notify({
      type: "negative",
      message: t(msg),
      position: "top",
      timeout: 1000
    })
  }
  const accountOption = ref([])
  const filterAccount = (val: string, update: Function, abort: Function) => {
    update(() => {
      const needle = val.toLowerCase()
      if (needle === "") {
        form.ref_id = 0
      }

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

<style scoped>
  .enable {
    width: 47%;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
  .q-btn-group {
    box-shadow: none;
    border: 1px solid #6e39cb;
  }
</style>
