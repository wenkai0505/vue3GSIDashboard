<template>
  <q-form @submit="onSubmit">
    <q-card class="no-shadow bg-transparent add_card">
      <q-card-section>
        <div class="row q-col-gutter-md">
          <div class="col-6">
            <q-input
              v-model="form.account"
              outlined
              stack-label
              :label="`* ${$t('table_header.account')}`"
              :placeholder="$t('step_input_tip.member_account')"
            />
          </div>
          <div class="col-6">
            <q-input
              v-model="form.password"
              type="password"
              outlined
              stack-label
              :label="`* ${$t('table_header.password')}`"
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
              :label="$t('table_header.recommender')"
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
              emit-value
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
              :label="$t('table_header.communication_software1')"
              :placeholder="$t('common.please_enter_content')"
            />
          </div>
          <div class="col-6">
            <q-input
              v-model="form.contacts.contact2"
              outlined
              stack-label
              :label="$t('table_header.communication_software2')"
              :placeholder="$t('common.please_enter_content')"
            />
          </div>
          <!-- <div class="col-12">KYC</div>
        <div class="col-6" v-for="(imgitem, index) in form.imgs" :key="index">
          <div class="q-mr-md">
            <PreviewImage
              :parentImage="form.imgs[index].img"
              :defaultImage="addKycDefault()"
              :aspectRatio="'212/120'"
              :max-file-size="2097152"
              @update:modelValue="updateListImgUrl($event, index)"
              imageToBase64
            />
          </div>
          <div class="col q-mr-md q-pt-md text-left">
            <div class="img_tool">
              <div class="left-btn">
                <span v-if="form.imgs[index].img === ''">*{{ $t("common.Image2mb") }}</span>
                <q-btn v-else outline color="main-color" @click="onShow(index)">
                  {{ $t("common.check") }}
                  <q-icon class="q-ml-xs" size="xs" name="visibility" />
                </q-btn>
              </div>
              <div class="right-btn">
                <q-btn outline color="deep-orange" @click="removePic(index)">
                  {{ $t("btn.remove") }}
                  <q-icon class="q-ml-xs" size="xs" name="delete_outline" />
                </q-btn>
              </div>
            </div>
          </div>
        </div> -->
        </div>
      </q-card-section>

      <q-card-section align="center">
        <q-btn color="main-color" type="submit">{{ $t("btn.next_step") }}</q-btn>
      </q-card-section>
      <Teleport to="body">
        <vue-easy-lightbox
          :visible="showFullscreenImage"
          :imgs="showPic"
          @hide="onHide"
          :rotateDisabled="true"
        ></vue-easy-lightbox>
      </Teleport>
    </q-card>
  </q-form>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, ref, defineEmits } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { storeToRefs } from "pinia"
  import { useQueryStore } from "@/stores/queryStore"
  import { useMemberColumnStore } from "src/stores/memberColumnStore"
  import { getMemberQuotaMemberSearch } from "@/api/member"
  import { format } from "date-fns"
  import type { GetMemberDetail } from "@/api/request.type"
  import { useImage } from "@/hook/useImage"
  import { countryPhoneCodes } from "@/utils/constants/countryPhoneCode"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import VueEasyLightbox from "vue-easy-lightbox"

  // Define props
  const { formData } = defineProps<{
    formData: GetMemberDetail
  }>()

  const { nextPrevStep } = useStepper()
  const emits = defineEmits(["step1Submit"])
  const $q = useQuasar()
  const { t } = useI18n()
  const queryStore = useQueryStore()
  const memberColumnStore = useMemberColumnStore()
  const { memberColumnMap, memberColumnList } = storeToRefs(memberColumnStore)
  const { getMemberColumn } = memberColumnStore
  interface IDropdownItem<T> {
    label: string
    value: string | number
  }
  let dropdownData = reactive({
    memberLevelList: [] as IDropdownItem<number>[]
  })
  const countryCode = ref(countryPhoneCodes)

  let form = reactive<GetMemberDetail>({
    account: "",
    password: "",
    ref_id: 0,
    member_level: 0,
    enabled: true,
    block: false,
    fullname: "",
    nickname: "",
    dob: "",
    gender: 0,
    phone: "",
    email: "",
    contacts: { contact1: "", contact2: "" },
    label: [],
    country: countryCode.value[0],
    imgs: []
  })

  export type ImageItem = {
    id: number
    member_id: number
    img: string
    created_at: string
    created_by: number
  }
  const { addKycDefault } = useImage()

  //刪除跟更換圖片都要寫入delImgId 給後端
  const delImgId: number[] = []
  const updateListImgUrl = (value: string, index: number) => {
    const imgData = form.imgs[index]
    imgData.img = value
    //只要是更換圖
    if (value.includes("base64,")) {
      if (imgData.id !== -1) {
        delImgId.push(imgData.id)
      } /*else {
        imgData.id = 0
      }*/
    }
    //如果是最後一張圖上傳再開啟下一個
    if (form.imgs.length < 5 && imgData.id == -1 && value.includes("base64,")) {
      imgData.id = 0
      form.imgs.push({
        id: -1,
        member_id: 0,
        img: "",
        created_at: "",
        created_by: 0
      })
    }
  }

  const removePic = (index: number) => {
    if (index >= 0 && index < form.imgs.length && form.imgs[index].img !== "" && form.imgs[index].id !== -1) {
      //form.img[index].img = ""
      delImgId.push(form.imgs[index].id)
      form.imgs.splice(index, 1)
    }
  }
  const showFullscreenImage = ref(false)
  let showPic = ""

  const onShow = (index: number) => {
    showPic = form.imgs[index].img
    showFullscreenImage.value = true
  }
  const onHide = () => (showFullscreenImage.value = false)

  onMounted(async () => {
    getMemberColumn()
    await queryStore.getMemberLevel()
    queryStore.memberLevel.forEach((level) => {
      dropdownData.memberLevelList.push({
        label: level.label,
        value: level.value
      })
    })

    //搜尋會員
    getMember("")
    Object.assign(form, formData)
    form.gender = 0
    form.member_level = dropdownData.memberLevelList[0].value

    if (form.imgs.length < 5) {
      form.imgs.push({
        id: -1,
        member_id: 0,
        img: "",
        created_at: "",
        created_by: 0
      })
    }
  })

  //8~20个字符，且不包含特殊字符
  const accountReg = /^[A-Za-z0-9]{7,19}$/
  const accountMaxLength = 20
  const accountMinLength = 8
  //8~20字內，至少包含1個大寫字母，1個小寫字母和1個號碼
  const passwordReg = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[A-Za-z\d]{8,20}$/
  function onSubmit() {
    if (!form.account || form.account === "") {
      errorMsg("common.please_enter_account")
      return
    } else if (!accountReg.test(form.account)) {
      errorMsg("error_msg.enter_member_account_forbidden_error")
      return
    } else if (form.account.length < accountMinLength) {
      errorMsg("error_msg.enter_member_account_forbidden_error")
      return
    } else if (form.account.length > accountMaxLength) {
      errorMsg("error_msg.enter_member_account_forbidden_error")
      return
    }

    if (form.password === "") {
      errorMsg("common.please_enter_password")
      return
    } else if (!passwordReg.test(form.password)) {
      errorMsg("error_msg.enter_member_pw_forbidden_error")
      return
    }
    if (form.ref_id !== 0) {
      form.ref_id = (form.ref_id as unknown as { label: string; value: number }).value
    }

    if (form.dob !== "" && form.dob !== undefined) {
      form.dob = format(new Date(form.dob), "yyyy-MM-dd'")
    }

    emits("step1Submit", form)

    nextPrevStep(true)
  }

  const genderList = ref([
    {
      label: "",
      value: 0
    },
    {
      label: t("common.man"),
      value: 1
    },
    {
      label: t("common.woman"),
      value: 2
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

<style lang="scss" scoped>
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
  .img_tool {
    display: flex;
    justify-content: space-between;
    align-items: center;
    span {
      font-size: 12px;
    }
  }
  .left-btn,
  .right-btn {
    flex: 1;
    display: flex;
    justify-content: center;
  }
  .vel-modal {
    ::v-deep(.vel-img-wrapper) {
      cursor: grab !important;
      &:active {
        cursor: grabbing !important;
      }
    }
    ::v-deep(.vel-toolbar) {
      background-color: transparent;
      .toolbar-btn {
        background-color: transparent;
        .vel-icon {
          width: 40px;
          height: 40px;
        }
      }
      .toolbar-btn__resize {
        display: none;
      }
    }
    ::v-deep(.btn__close) {
      width: 33px;
      height: 33px;
      background-color: rgba($color: #fff, $alpha: 0.2);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 1;
      .vel-icon {
        width: 18px;
        height: 18px;
      }
    }
  }
</style>
