<template>
  <div class="q-pa-md">
    <q-form class="q-mb-md queryForm">
      <div class="row q-col-gutter-md">
        <!-- 會員帳號 -->
        <div v-if="configs.useMemberAccount" :class="initialEveryColumnClass">
          <q-input
            v-model.trim="queryForm.member_account"
            type="text"
            class="queryInput"
            borderless
            clearable
            dense
            :label="$t('query_params.member_account')"
            standout="bg-white text-black"
            rounded
          />
        </div>

        <!-- 啟/停用 -->
        <div v-if="configs.useMemberStatus" :class="initialEveryColumnClass">
          <q-select
            v-model="queryForm.member_status"
            :options="dropdownData.memberStatusList"
            class="queryInput"
            borderless
            dense
            emit-value
            :label="$t('query_params.member_status')"
            map-options
            standout="bg-white text-black"
            rounded
          />
        </div>

        <!-- 凍結狀態 -->
        <div v-if="configs.useMemberFrozenStatus" :class="initialEveryColumnClass">
          <q-select
            v-model="queryForm.member_frozen_status"
            :options="dropdownData.frozenStatusList"
            class="queryInput"
            borderless
            dense
            emit-value
            :label="$t('query_params.member_frozen_status')"
            map-options
            standout="bg-white text-black"
            rounded
          />
        </div>

        <!-- 推薦人 -->
        <div v-if="configs.useRecommender" :class="initialEveryColumnClass">
          <q-input
            v-model.trim="queryForm.recommender"
            type="text"
            class="queryInput"
            borderless
            clearable
            dense
            :label="$t('query_params.recommender')"
            standout="bg-white text-black"
            rounded
          />
        </div>

        <!-- 會員層級 -->
        <div v-if="configs.useMemberLevel" :class="initialEveryColumnClass">
          <q-select
            v-model="queryForm.member_level"
            :options="dropdownData.memberLevelList"
            class="queryInput"
            borderless
            clearable
            dense
            emit-value
            :label="$t('query_params.member_level')"
            map-options
            standout="bg-white text-black"
            rounded
          />
        </div>

        <!-- 會員標籤 -->
        <div v-if="configs.useMemberTag" :class="initialEveryColumnClass">
          <q-select
            v-model="queryForm.member_tag"
            :options="dropdownData.memberTagList"
            class="queryInput"
            borderless
            clearable
            dense
            emit-value
            :label="$t('query_params.member_tag')"
            map-options
            standout="bg-white text-black"
            rounded
          />
        </div>

        <!-- Email -->
        <div v-if="configs.useEMail" :class="initialEveryColumnClass">
          <q-input
            v-model.trim="queryForm.email"
            type="email"
            class="queryInput"
            borderless
            clearable
            dense
            :label="$t('query_params.email')"
            standout="bg-white text-black"
            rounded
          />
        </div>

        <!-- 重設 -->
        <div v-if="configs.useReset" class="col-6 col-sm-3 col-md-3 col-lg-1">
          <q-btn @click="onReset()" color="grey" class="full-width full-height">{{ $t("btn.reset") }}</q-btn>
        </div>

        <!-- 查詢 -->
        <div class="col-6 col-sm-3 col-md-3 col-lg-1">
          <q-btn @click="onSubmit()" color="success" class="full-width full-height">{{ $t("btn.search") }}</q-btn>
        </div>
      </div>
    </q-form>

    <slot name="mainContent" />

    <Pagination v-if="configs.usePagination" v-bind="pagination" />
  </div>
</template>

<script lang="ts" setup>
  import {
    defineComponent,
    defineAsyncComponent,
    defineProps,
    PropType,
    ref,
    reactive,
    computed,
    onMounted,
    watch,
    watchEffect,
    nextTick
  } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { equals } from "ramda"
  import { useI18n } from "vue-i18n"
  import { useQueryStore } from "@/stores/queryStore"

  import Pagination, {
    IPaginationSettings,
    IPaginationResults,
    allowPerPageList
  } from "@/components/query/pagination.vue"
  import { SORT_BY, MEMBER_STATUS, FROZEN_STATUS } from "@/utils/constants"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

  export interface IQueryConfig {
    /** 每個篩選器的class，便於設定欲佔的尺寸 (預設為: "col-12 col-sm-3 col-md-3 col-lg-1") */
    everyColumnsClass?: string

    /** 首次進入頁面時是否自動查詢一次 */
    submitOnLoaded?: boolean

    /** 相同篩選條件是否允許重複送出 */
    allowSameSubmit?: boolean

    /** 是否啟用「重設」按鈕 */
    useReset?: boolean

    /** 是否啟用「頁碼」 */
    usePagination?: boolean

    /** 是否啟用「會員帳號」 */
    useMemberAccount?: boolean

    /** 是否啟用「狀態」 */
    useMemberStatus?: boolean

    /** 是否啟用「凍結狀態」 */
    useMemberFrozenStatus?: boolean

    /** 是否啟用「推薦人」 */
    useRecommender?: boolean

    /** 是否啟用「會員標籤」 */
    useMemberTag?: boolean

    /** 是否啟用「Email」 */
    useEMail?: boolean

    /** 是否啟用「會員層級」 */
    useMemberLevel?: boolean
  }

  export interface IQueryParams {
    sort: string
    sort_by: SORT_BY.Enums
    member_account?: string
    member_status?: MEMBER_STATUS.Enums
    member_frozen_status?: FROZEN_STATUS.Enums
    recommender?: string
    member_tag?: number
    email?: string
    member_level?: number
    start?: number
    end?: number
    types?: number[]
  }

  interface IDropdownItem<T> {
    label: string
    value: T
  }

  const props = defineProps({
    configs: {
      type: Object as PropType<IQueryConfig>,
      required: true,
      default: {}
    },
    /** 總筆數 */
    total: {
      type: [Number],
      required: false,
      default: 0
    }
  })

  const emit = defineEmits(["queryUpdate"])

  const queryForm = reactive<IQueryParams>({
    sort: "",
    sort_by: SORT_BY.Enums.ASC,
    member_account: undefined,
    member_status: undefined,
    member_frozen_status: undefined,
    recommender: undefined,
    member_tag: undefined,
    email: undefined,
    member_level: undefined,
    start: undefined,
    end: undefined
  })

  // 下拉選單資料
  let dropdownData = reactive({
    memberStatusList: [] as IDropdownItem<MEMBER_STATUS.Enums>[],
    frozenStatusList: [] as IDropdownItem<FROZEN_STATUS.Enums>[],
    memberTagList: [] as IDropdownItem<number>[],
    memberLevelList: [] as IDropdownItem<number>[]
  })

  // 分頁資料
  const pagination = reactive<IPaginationSettings>({
    page: 1,
    perPage: 10,
    total: 0,
    onPagination
  })

  watchEffect(() => {
    pagination.total = props.total
  })

  let cacheQuery = {}

  function onSubmit() {
    if (props.configs.usePagination) {
      // 重新搜尋時，預設頁碼回到第1頁
      pagination.page = 1
    }

    handleSubmit()
  }

  async function handleSubmit() {
    // 過濾掉 undefined、空字串、0、null，或是空陣列 的參數
    const filterQueryForm = Object.keys(queryForm).reduce((queryItem: any, key: any) => {
      const _queryItem = queryItem
      if (
        (!!queryForm[key as keyof typeof queryForm] &&
          queryForm[key as keyof typeof queryForm] !== undefined &&
          queryForm[key as keyof typeof queryForm] !== "" &&
          queryForm[key as keyof typeof queryForm] !== "0" &&
          queryForm[key as keyof typeof queryForm] !== 0 &&
          queryForm[key as keyof typeof queryForm] !== null &&
          !Array.isArray(queryForm[key as keyof typeof queryForm])) ||
        (Array.isArray(queryForm[key as keyof typeof queryForm]) &&
          (queryForm[key as keyof typeof queryForm] as number[]).length > 0)
      ) {
        _queryItem[key] = queryForm[key as keyof typeof queryForm]
      }
      return _queryItem
    }, {})

    // 若 allowSameSubmit 為 false 時，比較 cacheQuery 與 filterQueryForm，相同則不送出
    if (!props.configs.allowSameSubmit && equals(cacheQuery, filterQueryForm)) {
      return
    }

    cacheQuery = filterQueryForm
    const _pagination = props.configs.usePagination
      ? {
          page: pagination.page,
          perPage: pagination.perPage
        }
      : undefined

    const location = {
      query: Object.assign({}, null, {
        ...cacheQuery,
        ..._pagination
      })
    }

    router.push(location).then(async () => {
      emit("queryUpdate", {
        ...cacheQuery,
        ..._pagination
      })
    })
  }

  function onReset() {
    if (props.configs.useMemberAccount) {
      queryForm.member_account = undefined
    }

    if (props.configs.useMemberStatus) {
      queryForm.member_status = dropdownData.memberStatusList[0].value
    }

    if (props.configs.useMemberFrozenStatus) {
      queryForm.member_frozen_status = dropdownData.frozenStatusList[0].value
    }

    if (props.configs.useRecommender) {
      queryForm.recommender = undefined
    }

    if (props.configs.useMemberTag) {
      queryForm.member_tag = undefined
    }

    if (props.configs.useEMail) {
      queryForm.email = undefined
    }

    if (props.configs.useMemberLevel) {
      queryForm.member_level = undefined
    }
  }

  // 變更頁碼
  async function onPagination(result: IPaginationResults) {
    pagination.page = result.page
    pagination.perPage = result.perPage

    const location = {
      query: Object.assign({}, null, {
        ...cacheQuery,
        page: pagination.page,
        perPage: pagination.perPage
      })
    }

    router.push(location).then(async () => {
      emit("queryUpdate", {
        ...cacheQuery,
        page: pagination.page,
        perPage: pagination.perPage
      })
    })
  }

  const initialEveryColumnClass = ref("col-12 col-sm-3 col-md-3 col-lg-1")

  // 初始化元件
  onMounted(async () => {
    if (props.configs.everyColumnsClass) {
      initialEveryColumnClass.value = props.configs.everyColumnsClass
    }

    if (props.configs.usePagination && !!route.query.page && !!route.query.perPage) {
      const { page, perPage } = route.query
      if (typeof page === "string" && typeof perPage === "string") {
        pagination.page = parseInt(page)
        pagination.perPage = parseInt(perPage)
      }
      pagination.perPage =
        typeof perPage === "string" && allowPerPageList.includes(parseInt(perPage))
          ? parseInt(perPage)
          : allowPerPageList[0]
    }

    if (props.configs.useMemberAccount && !!route.query.member_account) {
      const { member_account } = route.query
      if (typeof member_account === "string") {
        queryForm.member_account = member_account
      }
    }

    if (props.configs.useMemberStatus) {
      for (const id in MEMBER_STATUS.I18nKeys) {
        dropdownData.memberStatusList.push({
          label: t((MEMBER_STATUS.I18nKeys as any)[id] || "common.unknow"),
          value: id as any
        })
      }

      queryForm.member_status = dropdownData.memberStatusList[0].value
      const { member_status } = route.query

      if (
        typeof member_status === "string" &&
        dropdownData.memberStatusList.find((item) => item.value === (member_status as any))
      ) {
        queryForm.member_status = member_status as any
      }
    }

    if (props.configs.useMemberFrozenStatus) {
      for (const id in FROZEN_STATUS.I18nKeys) {
        dropdownData.frozenStatusList.push({
          label: t((FROZEN_STATUS.I18nKeys as any)[id] || "common.unknow"),
          value: id as any
        })
      }

      queryForm.member_frozen_status = dropdownData.frozenStatusList[0].value
      const { member_frozen_status } = route.query

      if (
        typeof member_frozen_status === "string" &&
        dropdownData.frozenStatusList.find((item) => item.value === (member_frozen_status as any))
      ) {
        queryForm.member_frozen_status = member_frozen_status as any
      }
    }

    if (props.configs.useRecommender && !!route.query.recommender) {
      const { recommender } = route.query
      if (typeof recommender === "string") {
        queryForm.recommender = recommender
      }
    }

    if (props.configs.useMemberTag) {
      const { memberTag, getMemberTag } = useQueryStore()

      await getMemberTag()
      memberTag.list.forEach((tag) => {
        dropdownData.memberTagList.push({
          label: tag.toString(),
          value: tag
        })
      })

      const { member_tag } = route.query
      if (
        typeof member_tag === "string" &&
        dropdownData.memberTagList.find((item) => item.value === parseInt(member_tag))
      ) {
        queryForm.member_tag = parseInt(member_tag)
      }
    }

    if (props.configs.useEMail && !!route.query.email) {
      const { email } = route.query
      if (typeof email === "string") {
        queryForm.email = email
      }
    }

    if (props.configs.useMemberLevel) {
      const { memberLevel, getMemberLevel } = useQueryStore()

      await getMemberLevel()
      memberLevel.list.forEach((level) => {
        dropdownData.memberLevelList.push({
          label: level.toString(),
          value: level
        })
      })

      const { member_level } = route.query
      if (
        typeof member_level === "string" &&
        dropdownData.memberLevelList.find((item) => item.value === parseInt(member_level))
      ) {
        queryForm.member_level = parseInt(member_level)
      }
    }

    if (props.configs.submitOnLoaded) {
      nextTick(() => {
        handleSubmit()
      })
    }
  })
</script>
