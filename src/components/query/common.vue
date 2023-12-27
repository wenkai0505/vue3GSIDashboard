<template>
  <div class="q-pa-md">
    <q-form class="q-mb-md queryForm">
      <div class="row q-gutter-md">
        <div class="col-12 col-sm-3 col-md-1">
          <q-input
            v-model="queryForm.member_account"
            type="text"
            dense
            borderless
            rounded
            clearable
            standout="bg-white text-black"
            :label="$t('query_params.member_account')"
            class="queryInput"
          />
        </div>
        <div v-if="configs.useReset" class="col-6 col-sm-3 col-md-1">
          <q-btn @click="onReset()" color="success" class="full-width full-height">{{ $t("btnreset") }}</q-btn>
        </div>
        <div class="col-6 col-sm-3 col-md-1">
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

  import Pagination, {
    IPaginationSettings,
    IPaginationResults,
    allowPerPageList
  } from "@/components/query/pagination.vue"
  import { SORTBY_ENUM } from "@/utils/enums"

  const route = useRoute()
  const router = useRouter()

  export interface IQueryConfig {
    /** 首次進入頁面時是否自動查詢一次 */
    submitOnLoaded?: boolean

    /** 相同篩選條件是否允許重複送出 */
    allowSameSubmit?: boolean

    /** 是否啟用「重設」按鈕 */
    useReset?: boolean

    /** 是否啟用「會員帳號」 */
    useMemberAccount?: boolean

    /** 是否啟用「頁碼」 */
    usePagination?: boolean
  }

  export interface IQueryParams {
    sort: string
    sort_by: SORTBY_ENUM
    member_account?: string
    start?: number
    end?: number
    types?: number[]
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
    sort_by: SORTBY_ENUM.ASC,
    member_account: undefined,
    start: undefined,
    end: undefined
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
    if (props.configs.usePagination) {
      // 重新搜尋時，預設頁碼回到第1頁
      pagination.page = 1
    }

    if (props.configs.useMemberAccount) {
      queryForm.member_account = undefined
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

  // 初始化元件
  onMounted(async () => {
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

    if (props.configs.submitOnLoaded) {
      nextTick(() => {
        handleSubmit()
      })
    }
  })
</script>
