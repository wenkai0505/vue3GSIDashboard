<template>
  <q-card ref="observedElement" class="q-py-xl no-shadow editWrapper">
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
            <q-select
              v-model="formData.member_level"
              outlined
              :options="dropdownData.memberLevelList"
              disable
              map-options
              emit-value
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
              :label="`* ${$t('table_header.recommender')}`"
              outlined
              disable
            />
          </div>
          <q-card class="my-card col-3 q-mt-sm bg-transparent">
            <q-card-section class="text-black q-pa-sm">
              <div>{{ $t("website_settings.withdrawal_password") }}</div>
            </q-card-section>

            <q-card-actions align="left">
              <q-btn color="grey-7" class="q-mr-sm" v-if="!formData.has_withdrawal_pass">
                {{ $t("website_settings.not_set") }}
              </q-btn>
              <q-btn color="red-7" class="q-mr-md" @click="removeWithdrawalPw" v-else>
                {{ $t("website_settings.remove") }}
              </q-btn>
            </q-card-actions>
          </q-card>
          <q-card class="my-card col-3 q-mt-sm bg-transparent">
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
          <q-card class="my-card col-3 q-mt-sm bg-transparent">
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

          <q-card class="my-card col-3 q-mt-sm bg-transparent">
            <q-card-section class="text-black q-pa-sm">
              <div>{{ $t("table_header.active_status") }} ： {{ $t(ACTIVE_STATUS_TYPE.I18nKeys[activeStatus]) }}</div>
            </q-card-section>
          </q-card>

          <q-card class="my-card q-mr-xl q-mt-sm bg-transparent">
            <q-card-section class="text-black q-pa-sm">
              <div>{{ $t("query_params.self_exclusion_status") }}</div>
            </q-card-section>

            <q-card-actions align="left">
              <div class="flex items-center no-wrap">
                <q-input class="q-mr-sm" dense filled :model-value="formattedDate">
                  <template v-slot:append>
                    <q-icon name="event" class="cursor-pointer">
                      <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                        <q-date v-model="formattedDate" @update:model-value="updateSelfExclusionAtToUnix">
                          <div class="row items-center justify-end">
                            <q-btn v-close-popup :label="$t('btn.check')" color="primary" flat />
                          </div>
                        </q-date>
                      </q-popup-proxy>
                    </q-icon>
                  </template>
                </q-input>

                <q-btn-toggle
                  readonly
                  :model-value="isSelfExcluded()"
                  toggle-color="main-color"
                  map-options
                  :options="[
                    { label: $t('common.self_active'), value: false },
                    { label: $t('common.self_excluded'), value: true }
                  ]"
                />
              </div>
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
        <div class="col-12" v-if="!spinShow">
          <memberTagOption :parent-value="formData.label" @update:labelValue="handelBlockTags" />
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
            <q-select
              v-model="formData.country"
              :label="$t('common.country_code')"
              outlined
              stack-label
              :options="countryCode"
              style="width: 40%"
              class="q-mr-xs"
            >
              <!--- <template #append>
                <q-btn flat fab-mini color="blue" class="opt" @click.stop="openOptDialog()">
                  {{ $t("btn.opt") }}
                </q-btn>
              </template>-->
            </q-select>

            <q-input
              v-model="formData.phone"
              bottom-slots
              outlined
              stack-label
              :label="$t('table_header.phone_number')"
              style="width: 60%"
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
              :label="`${$t('table_header.communication_software1')}`"
            />
          </div>
          <div class="col-3">
            <q-input
              v-model="formData.communicationSoftware2"
              outlined
              stack-label
              :loading="spinShow"
              :label="`${$t('table_header.communication_software2')}`"
            />
          </div>
          <!-- 出款密碼 -->
          <q-card class="my-card col-3 q-mr-xl q-mt-sm bg-transparent">
            <q-card-section class="text-black q-pa-sm">
              <div>{{ $t("website_settings.withdrawal_password") }}</div>
            </q-card-section>

            <q-card-actions align="left">
              <q-btn color="grey-7" class="q-mr-sm" v-if="!formData.has_withdrawal_pass">
                {{ $t("website_settings.not_set") }}
              </q-btn>
              <q-btn color="red-7" class="q-mr-md" @click="removeWithdrawalPw" v-else>
                {{ $t("website_settings.remove") }}
              </q-btn>
            </q-card-actions>
          </q-card>
          <!-- 啟停用 -->
          <q-card class="my-card col-3 q-mr-xl q-mt-sm bg-transparent">
            <q-card-section class="text-black q-pa-sm">
              <div>{{ $t("table_header.status123") }}</div>
            </q-card-section>
            <q-card-actions align="left">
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
          <!-- 凍結 -->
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
        </div>
      </q-card-section>

      <q-card-section class="q-pb-xs" v-if="false">
        <div class="row">
          <div class="text-h5 text-bold q-mr-md">KYC</div>
        </div>
        <div class="row items-center q-mt-md">
          <div class="text-subtitle1 text-bold q-mr-md">{{ $t("kyc_common.approve_status") }}</div>
          <div class="col-grow">
            <q-btn-toggle
              v-model="formData.approval_status"
              toggle-color="main-color"
              map-options
              :options="[
                { label: `${t('kyc_common.unverified')}`, value: 0 },
                { label: `${t('kyc_common.verified')}`, value: 1 }
              ]"
            />
          </div>
        </div>
      </q-card-section>

      <q-card-section v-if="false">
        <div class="row q-col-gutter-md">
          <KycCard
            v-for="kycSetting in kycSettings"
            :key="formData.kycs.length"
            :kycSetting="kycSetting"
            :kycItems="formData.kycs"
          />
        </div>
      </q-card-section>
      <q-card-section class="q-pb-xs">
        <div class="text-h6 text-bold" v-if="formData.img.length > 0">KYC</div>
      </q-card-section>
      <q-card-section class="q-pt-xs">
        <div class="row q-col-gutter-md">
          <div class="col-3" v-for="(imgitem, index) in formData.img" :key="index">
            <div class="q-mr-md">
              <PreviewImage
                :parentImage="formData.img[index].img"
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
                  <span v-if="formData.img[index].img === ''">*{{ $t("common.Image2mb") }}</span>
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
          </div>
        </div>
      </q-card-section>

      <!-- 帳戶狀態表單 -->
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
              {{ props.row.last_deposit_time }}
            </q-td>
            <q-td key="last_withdrawal_time" :props="props">
              {{ props.row.last_withdrawal_time }}
            </q-td>
            <q-td key="referral_code" :props="props">
              <span id="referral_code">{{ props.row.referral_code }}</span>
            </q-td>
          </q-tr>
        </template>
      </q-table>

      <!-- 當前餘額 -->
      <q-card-section class="q-pb-xs">
        <div class="text-h6 text-bold">{{ $t("common.current_balance") }}</div>
      </q-card-section>
      <q-table
        square
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="currency"
        :columns="balanceTableColumn"
        row-key="currency"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr :props="props">
            <q-td v-for="col in props.cols" :key="col.name" style="text-align: center">
              {{ props.row[col.name] }}
            </q-td>
          </q-tr>
        </template>
      </q-table>

      <!-- 當前稽核 -->
      <q-card-section class="q-pb-xs" v-if="!siteStore.isCredit">
        <div class="text-h6 text-bold">{{ $t("common.current_audit") }}</div>
      </q-card-section>
      <q-table
        square
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="currentAuditcurrency"
        :columns="balanceTableColumn"
        row-key="currency"
        table-header-class="bg-success"
        v-if="!siteStore.isCredit"
      >
        <template #body="props">
          <q-tr :props="props">
            <q-td v-for="col in props.cols" :key="col.name" style="text-align: center">
              {{ props.row[col.name] }}
            </q-td>
          </q-tr>
        </template>
      </q-table>
      <!-- :style="width: elementWidth+'px'" -->
      <q-card-actions class="action-btns" :style="{ width: elementWidth + 'px' }" align="center">
        <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
          {{ $t("btn.cancel") }}
        </q-btn>
        <q-btn color="main-color" class="btnSubmit" :loading="isLoading" type="submit">{{ $t("btn.check") }}</q-btn>
      </q-card-actions>
    </q-form>
  </q-card>

  <Teleport to="body">
    <vue-easy-lightbox
      :visible="showFullscreenImage"
      :imgs="showPic"
      @hide="onHide"
      :rotateDisabled="true"
    ></vue-easy-lightbox>
  </Teleport>
  <!--opt-->
  <dialog-comp v-model="viewDialog" :configs="dialogConfigs.view" :loading="viewLoading">
    <template #label>
      <div>{{ $t("btn.opt") }}</div>
    </template>
    <template #mainContent>
      <q-card class="custom-modal">
        <div class="q-px-sm">
          <q-scroll-area style="height: 300px">
            <q-table
              square
              hide-pagination
              :rows-per-page-options="[0]"
              :rows="currency"
              :columns="optColumn"
              row-key="id"
              table-header-class="bg-success"
            >
              <template #body="props">
                <q-tr :props="props">
                  <q-td v-for="col in props.cols" :key="col.name" style="text-align: center">
                    {{ props.row[col.name] }}
                  </q-td>
                </q-tr>
              </template>
            </q-table>
          </q-scroll-area>
        </div>
      </q-card>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { Ref, ref, reactive, onMounted, onBeforeUnmount, computed, nextTick } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar, date } from "quasar"
  import { useI18n } from "vue-i18n"

  import { useSearch } from "@/hook/useSearch"
  import {
    getMemberDetail,
    updateMemberInfo,
    getMemberQuotaMemberSearch,
    updateMemberRestWithdrawalPw
  } from "@/api/member"
  import {
    GENDER,
    COUNTRY_PHONE_CODE,
    KYC_TYPE,
    KYC_STATUS_CODE,
    BONUS_WALLET_TYPE,
    ACTIVE_STATUS_TYPE
  } from "@/utils/constants"
  import { QTableProps } from "quasar"
  import { useCommon } from "@/hook/useCommon"

  import type { KycSetting } from "@/api/request.type"
  import type { KycItem, GetMemberInformation, GetSettings } from "@/api/response.type"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import memberTagOption from "@/components/forms/memberTagOption.vue"
  import { useQueryStore } from "@/stores/queryStore"

  import { format } from "date-fns"
  import { useImage } from "@/hook/useImage"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import relativeToAbsoluteResource from "@/utils/relativeToAbsoluteResource"
  import VueEasyLightbox from "vue-easy-lightbox"
  import { useEnv } from "src/hook/useEnv"
  import { useSiteStore } from "@/stores/siteStore"

  import { useDialog } from "src/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  import { getSettings } from "src/api/common"
  import KycCard from "./Kyc/KycCard.vue"

  import { useMember } from "src/composables/useMember"
  import { MEMBER_COLUMN_TYPE, MEMBER_COLUMN_NAME, INPUT_TYPE } from "src/utils/constants"
  import InputColumn from "src/pages/MemberManagement/MemberList/components/InputColumn.vue"
  import SelectColumn from "src/pages/MemberManagement/MemberList/components/SelectColumn.vue"
  import DateColumn from "src/pages/MemberManagement/MemberList/components/DateColumn.vue"
  import RefAccountColumn from "src/pages/MemberManagement/MemberList/components/RefAccountColumn.vue"

  type CurrencyBalances = {
    [key: string]: number
  }
  const { envData } = useEnv()
  const { VITE_APP_BASE_API } = envData()
  const { memberAddForm, memberColumnList, needCountryCodePhone, columnCountryCode, handleGetMemberColumn } =
    useMember()
  const { addKycDefault } = useImage()
  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const { genTimeFormat, moneyFormat } = useCommon()
  const labelLoaded = ref(false)
  const store = useQueryStore()
  const siteStore = useSiteStore()

  interface IDropdownItem<T> {
    label: string
    value: string | number
  }
  let dropdownData = reactive({
    memberLevelList: [] as IDropdownItem<number>[]
  })
  export type ImageItem = {
    id: number
    member_id: number
    img: string
    created_at: string
    created_by: number
  }

  const elementWidth = ref<number>(0)
  const observedElement = ref<any>(null)
  let resizeObserver: ResizeObserver | null = null
  const activeStatus = ref<ACTIVE_STATUS_TYPE.Enums>(ACTIVE_STATUS_TYPE.Enums.Active)

  const form = reactive<GetMemberInformation>([
    {
      id: 0,
      account: "",
      password: "",
      ref_id: 0,
      member_level: 0,
      enabled: false,
      is_ban: false,
      last_login_time: "",
      registration_time: "",
      way_to_register: "",
      last_ip: "",
      last_deposit_time: "",
      last_withdrawal_time: "",
      country: COUNTRY_PHONE_CODE.Enums.JAPAN,
      referral_code: "",
      real_name: "",
      nick_name: "",
      birthDay: "",
      gender: GENDER.Enums.Unknow,
      phone: "",
      email: "",
      communicationSoftware1: "",
      communicationSoftware2: "",
      label: [],
      blockDepositTags: [],
      blockWithdrawalTags: [],
      blockPromotionTags: [],
      agent_id: 0,
      img: [],
      self_exclusion_at: 0,
      has_withdrawal_pass: false,
      kycs: [],
      approval_status: 0
    }
  ])
  //刪除跟更換圖片都要寫入delImgId 給後端
  const delImgId: number[] = []
  const updateListImgUrl = (value: string, index: number) => {
    const imgData = formData.img[index]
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
    if (formData.img.length < 5 && imgData.id == -1 && value.includes("base64,")) {
      imgData.id = 0
      formData.img.push({
        id: -1,
        member_id: 0,
        img: "",
        created_at: "",
        created_by: 0
      })
    }
  }

  const removePic = (index: number) => {
    if (index >= 0 && index < formData.img.length && formData.img[index].img !== "" && formData.img[index].id !== -1) {
      //formData.img[index].img = ""
      delImgId.push(formData.img[index].id)
      formData.img.splice(index, 1)
    }
  }
  const showFullscreenImage = ref(false)
  let showPic = ""

  const onShow = (index: number) => {
    showPic = formData.img[index].img
    showFullscreenImage.value = true
  }
  const onHide = () => (showFullscreenImage.value = false)

  const currency: Ref<CurrencyBalances[]> = ref([])
  const currentAuditcurrency: Ref<CurrencyBalances[]> = ref([])

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getMemberDetail)
  const [formData] = form

  onMounted(async () => {
    await handleGetMemberColumn(MEMBER_COLUMN_TYPE.Enums.EDIT)
    await store.getMemberLevel()
    store.memberLevel.forEach((level) => {
      dropdownData.memberLevelList.push({
        label: level.label,
        value: level.value
      })
    })
    //搜尋會員
    getMember("")
    await parseKycSetting()

    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        let data = tableData.value
        activeStatus.value = data.active_status
        formData.account = data.account
        formData.ref_id = data.ref_id
        formData.member_level = data.member_level

        formData.last_login_time = data.last_login ? format(new Date(data.last_login), "yyyy-MM-dd HH:mm:ss") : ""
        formData.registration_time = data.created_at ? format(new Date(data.created_at), "yyyy-MM-dd HH:mm:ss") : ""

        formData.enabled = data.enabled
        formData.is_ban = data.block
        formData.real_name = data.real_name
        formData.nick_name = data.nickname
        formData.birthDay = data.date_of_birth ? format(new Date(data.date_of_birth), "yyyy-MM-dd") : ""

        formData.gender = data.gender
        formData.phone = data.phone
        formData.email = data.email
        formData.communicationSoftware1 = data.contacts.contact1
        formData.communicationSoftware2 = data.contacts.contact2
        formData.country = data.country
        formData.way_to_register = data.way_to_register
        formData.last_ip = data.last_ip.String

        formData.has_withdrawal_pass = data.has_withdrawal_pass

        formData.last_deposit_time = data.last_deposit_at
          ? format(new Date(data.last_deposit_at), "yyyy-MM-dd HH:mm:ss")
          : ""
        formData.last_withdrawal_time = data.last_withdrawal_at
          ? format(new Date(data.last_withdrawal_at), "yyyy-MM-dd HH:mm:ss")
          : ""

        formData.self_exclusion_at = data.self_exclusion_at

        //formData.referral_code = window.location.hostname + "#/Register?Referral=" + data.account

        formData.label = data.labels ? data.labels : []

        const addedCurrencies = new Set<string>()
        data.wallets.forEach(
          (wallet: { wallet_type: number; currency: string; balance: string; remaining_turnover: string }) => {
            if (!addedCurrencies.has(wallet.currency)) {
              // 如果沒有，則添加到 balanceTableColumn
              balanceTableColumn.value?.push({
                name: wallet.currency,
                label: wallet.currency,
                field: wallet.currency,
                sortable: false,
                align: "center"
              })

              // 將該幣別標記為已添加
              addedCurrencies.add(wallet.currency)
            }
            if (!currency.value[wallet.wallet_type]) {
              currency.value[wallet.wallet_type] = {
                wallet_type:
                  t(BONUS_WALLET_TYPE.I18nKeys[wallet.wallet_type as keyof typeof BONUS_WALLET_TYPE.I18nKeys]) ||
                  "common.unknow"
              }
            }
            if (!currentAuditcurrency.value[wallet.wallet_type]) {
              currentAuditcurrency.value[wallet.wallet_type] = {
                wallet_type:
                  t(BONUS_WALLET_TYPE.I18nKeys[wallet.wallet_type as keyof typeof BONUS_WALLET_TYPE.I18nKeys]) ||
                  "common.unknow"
              }
            }
            // 將當前錢包的 balance 值寫入對應的貨幣
            currency.value[wallet.wallet_type][wallet.currency] = parseFloat(wallet.balance)
            currentAuditcurrency.value[wallet.wallet_type][wallet.currency] = parseFloat(wallet.remaining_turnover)
          }
        )

        // kyc 相關
        formData.kycs = data.kycs
        formData.approval_status = data.approval_status

        //圖片相關
        formData.img = data.imgs.map((item: ImageItem) => ({
          ...item,
          img: `${VITE_APP_BASE_API}/${item.img}`
        }))

        if (formData.img.length < 5) {
          formData.img.push({
            id: -1,
            member_id: 0,
            img: "",
            created_at: "",
            created_by: 0
          })
        }
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })

  onMounted(() => {
    nextTick(() => {
      if (observedElement.value?.$el) {
        const element = observedElement.value.$el as HTMLElement

        resizeObserver = new ResizeObserver((entries) => {
          for (let entry of entries) {
            elementWidth.value = entry.contentRect.width
          }
        })

        resizeObserver.observe(element)
      } else {
        console.error("observedElement or $el is null")
      }
    })
  })

  onBeforeUnmount(() => {
    if (resizeObserver && observedElement.value?.$el) {
      const element = observedElement.value.$el as HTMLElement
      resizeObserver.unobserve(element)
      resizeObserver.disconnect()
    }
  })

  const handelBlockTags = (value: []) => {
    formData.label = value
    console.log(formData.label)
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
  const countryCode = ref(COUNTRY_PHONE_CODE.countryPhoneCodes)

  const balanceTableColumn = ref<QTableProps["columns"]>([
    {
      name: "wallet_type",
      label: t("table_header.wallet_type"),
      field: "wallet_type",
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
  const optColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "send_time",
      label: t("table_header.send_time"),
      field: "send_time",
      sortable: false,
      align: "center"
    },
    {
      name: "expiration_time",
      label: t("table_header.expiration_time"),
      field: "expiration_time",
      sortable: false,
      align: "center"
    },
    {
      name: "opt",
      label: "OPT",
      field: "opt",
      sortable: false,
      align: "center"
    }
  ])
  function onCancel() {
    router.push({ name: "MemberList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  //8~20字內，至少包含1個大寫字母，1個小寫字母和1個號碼
  const passwordReg = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[A-Za-z\d]{8,20}$/
  const onSubmit = async () => {
    isLoading.value = true

    if (formData.password && !passwordReg.test(formData.password)) {
      $q.notify({
        type: "negative",
        message: t("error_msg.enter_member_pw_forbidden_error"),
        position: "top",
        timeout: 1000
      })
      isLoading.value = false
      return
    }

    const id = route.params.id as string
    //只傳base64給後端
    const base64Imgs = formData.img.filter((entry) => entry.img.startsWith("data:image")).map((entry) => entry.img)
    //只刪除或更新的id
    const filteredDelArr = delImgId.filter((num) => num !== 0 && num !== -1)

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
      //待後端修復
      dob: formData.birthDay,
      gender: (formData.gender as unknown as { label: string; value: number }).value,
      phone: formData.phone,
      email: formData.email,
      contacts: {
        contact1: formData.communicationSoftware1 || "",
        contact2: formData.communicationSoftware2 || ""
      },
      label: formData.label,
      country: formData.country,
      imgs: base64Imgs,
      del_img_ids: filteredDelArr,
      kycs: formData.kycs,
      approval_status: formData.approval_status,
      self_exclusion_at: formData.self_exclusion_at
    }
    //如果生日是空的就不要傳給後端
    /* if (sendData.dob === "") {
      delete sendData.dob
    }*/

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
    var range = document.createRange()
    var selection = window.getSelection()
    var textToCopy = document.getElementById("referral_code")
    if (textToCopy) {
      range.selectNodeContents(textToCopy)
      selection?.removeAllRanges()
      selection?.addRange(range)
      try {
        var successful = document.execCommand("copy")
        console.log(successful)
        $q.notify({
          type: "positive",
          message: t("message.copy_completed"),
          position: "top",
          timeout: 300
        })
      } catch (err) {
        console.error(err)
      }
    }
  }
  const accountOption = ref([])
  const filterAccount = (val: string, update: Function, abort: Function) => {
    update(() => {
      const needle = val.toLowerCase()
      if (needle === "") {
        formData.ref_id = 0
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

  //移除取款密碼
  const removeWithdrawalPw = async () => {
    const res = await updateMemberRestWithdrawalPw(parseInt(route.params.id as string))

    if (res?.code === 0) {
      formData.has_withdrawal_pass = false
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }
  }

  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    view: {
      type: DialogType.VIEW,
      useActions: false
    }
  })

  const dialogData = reactive<{
    view: {
      permissionList: any[]
    }
  }>({
    view: { permissionList: [] }
  })

  const { dialog: viewDialog, openDialog: openViewDialog, loading: viewLoading } = useDialog()

  const openOptDialog = async () => {
    openViewDialog()
    /* const sendData = {
      id: id
    }
   const res = await getAdminAccountPermissionDetail(sendData)
    if (res.code === 0) {
      dialogData.view.permissionList = res.data.parent_permission
      openViewDialog()
    }*/
  }

  // KYC相關
  const kycSettings = ref<KycSetting[]>([])

  const parseKycSetting = async () => {
    const { search, tableData, status } = useSearch(getSettings)
    isLoading.value = true
    await search()
    isLoading.value = false

    if (status) {
      const result = tableData.value as GetSettings

      if ("kyc_setting" in result) {
        kycSettings.value = JSON.parse(result.kyc_setting)
      }
    }
  }

  const getKycItemCountByApproveStatus = (status: boolean) => {
    return formData.kycs.filter((item) => {
      const isMatchedSetting = kycSettings.value.findIndex((setting) => setting.id == item.correspondence)

      const isVerified = item.status == KYC_STATUS_CODE.Enums.VERIFIED

      if (isMatchedSetting == -1) return false
      return status ? isVerified : !isVerified
    }).length
  }

  // 自主停用狀態時間
  const formattedDate = computed<string>(() => {
    return formData.self_exclusion_at ? date.formatDate(formData.self_exclusion_at * 1000, "YYYY/MM/DD") : ""
  })

  const updateSelfExclusionAtToUnix = (newDate: string) => {
    const d = new Date(newDate)
    d.setHours(23, 59, 59, 0)

    formData.self_exclusion_at = Math.floor(new Date(d).getTime() / 1000)
  }

  const isSelfExcluded = () => {
    let maxDate = date.addToDate(Date.now(), { days: 0 })
    maxDate.setHours(23, 59, 59, 0)

    return formData.self_exclusion_at ? formData.self_exclusion_at >= Math.floor(maxDate.getTime() / 1000) : false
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
  .opt {
    position: absolute;
    top: 92%;
    left: 3%;
    font-size: 12px;
  }
  // fullscreen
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
  .action-btns {
    background: #fff;
    position: fixed;
    bottom: 1.875rem;
    z-index: 1;
  }
</style>
