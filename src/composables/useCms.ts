import { ref, computed } from "vue"
import { useI18n } from "vue-i18n"
import { useRouter } from "vue-router"
import { storeToRefs } from "pinia"
import { useQuasar, QTableProps } from "quasar"
import { clone } from "ramda"
import { useSearch } from "@/hook/useSearch"
import { useCommon } from "src/hook/useCommon"
import { useSiteStore } from "src/stores/siteStore"
import {
  CMS_TYPE,
  CMS_ARRANGEMENT,
  CMS_ENTRANCE_SORT,
  CMS_ENTRANCE_TYPE,
  CMS_DISPLAY_LOGIN,
  CMS_DISPLAY_DEVICE,
  CMS_OPENING_METHOD,
  LANGUAGE_TYPE
} from "src/utils/constants"
import { getCmsList, getCmsDetail, updateCmsItemSort, updateCmsItemStatus, addCmsItem, editCmsItem } from "src/api/cms"
import type * as Request from "src/api/request.type"
import type * as Response from "src/api/response.type"

export type CmsState = {
  list: Response.CmsList
  detailItem: Response.CmsDetail
}

export function useCms() {
  const $q = useQuasar()
  const { t } = useI18n()
  const router = useRouter()
  const siteStore = useSiteStore()
  const { langList } = storeToRefs(siteStore)
  const { numberEnumToArray } = useCommon()

  const optionsSort = {
    min: 0,
    minimumFractionDigits: "0",
    precision: "0",
    nullValue: ""
  }

  // 排列方式
  const arrangementList = computed(() =>
    numberEnumToArray(CMS_ARRANGEMENT.Enums).map((e) => {
      const value = e as CMS_ARRANGEMENT.Enums
      return {
        label: t(CMS_ARRANGEMENT.I18nKeys[value]),
        value
      }
    })
  )

  // 入口排序
  const entranceSortList = computed(() =>
    numberEnumToArray(CMS_ENTRANCE_SORT.Enums).map((e) => {
      const value = e as CMS_ENTRANCE_SORT.Enums
      return {
        label: t(CMS_ENTRANCE_SORT.I18nKeys[value]),
        value
      }
    })
  )

  // 入口連結類型
  const entranceTypeList = computed(() =>
    numberEnumToArray(CMS_ENTRANCE_TYPE.Enums).map((e) => {
      const value = e as CMS_ENTRANCE_TYPE.Enums
      return {
        label: t(CMS_ENTRANCE_TYPE.I18nKeys[value]),
        value
      }
    })
  )

  // 入口連結類型
  const openingMethodList = computed(() =>
    numberEnumToArray(CMS_OPENING_METHOD.Enums).map((e) => {
      const value = e as CMS_OPENING_METHOD.Enums
      return {
        label: t(CMS_OPENING_METHOD.I18nKeys[value]),
        value
      }
    })
  )

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "sort",
      label: t("table_header.order"),
      field: "sort",
      sortable: false,
      align: "center"
    },
    {
      name: "title",
      label: t("table_header.title"),
      field: "title",
      sortable: false,
      align: "center"
    },
    {
      name: "displayLogin",
      label: t("table_header.before_after_login"),
      field: "displayLogin",
      sortable: false,
      align: "center"
    },
    {
      name: "icon",
      label: "icon",
      field: "icon",
      sortable: false,
      align: "center"
    },
    {
      name: "enabled",
      label: t("table_header.enable_or_disable"),
      field: "enabled",
      sortable: false,
      align: "center"
    },
    {
      name: "actions",
      label: t("table_header.function"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  const titleLangObj = computed(() => {
    const langObj: Response.CmsLangTitle = {}
    langList.value.forEach((e) => {
      langObj[e.label] = ""
    })
    return langObj
  })

  const emptyCmsEntrance = computed<Response.CmsEntranceItem>(() => {
    return {
      type: CMS_ENTRANCE_TYPE.Enums.GAME_LINK,
      lang: clone(titleLangObj.value),
      payload: {},
      img: ""
    }
  })

  const isLoading = ref(false)
  const cmsList = ref<Response.CmsList>([])
  const cmsDetail = ref<Response.CmsDetail>({
    type: CMS_TYPE.Enums.HOME,
    title: "",
    setting: {
      lang: clone(titleLangObj.value),
      icon: "",
      arrangement: CMS_ARRANGEMENT.Enums.SINGLE_COLUMN,
      entrance_sort: CMS_ENTRANCE_SORT.Enums.CUSTOM,
      display_login: CMS_DISPLAY_LOGIN.Enums.NO_RESTRICTIONS,
      display_device: CMS_DISPLAY_DEVICE.Enums.NO_RESTRICTIONS,
      opening_method: CMS_OPENING_METHOD.Enums.NEW_TAB,
      logo_sort: []
    },
    entrance: [],
    page: langList.value.map((e) => {
      return {
        lang: e.label,
        title: "",
        content: ""
      }
    })
  })

  function initCmsDetail(type: CMS_TYPE.Enums) {
    cmsDetail.value = {
      type: type,
      title: "",
      setting: {
        lang: clone(titleLangObj.value),
        icon: "",
        arrangement: CMS_ARRANGEMENT.Enums.SINGLE_COLUMN,
        entrance_sort: CMS_ENTRANCE_SORT.Enums.CUSTOM,
        display_login: CMS_DISPLAY_LOGIN.Enums.NO_RESTRICTIONS,
        display_device: CMS_DISPLAY_DEVICE.Enums.NO_RESTRICTIONS,
        opening_method: CMS_OPENING_METHOD.Enums.NEW_TAB,
        logo_sort: []
      },
      entrance: [],
      page: langList.value.map((e) => {
        return {
          lang: e.label,
          title: "",
          content: ""
        }
      })
    }
  }

  function addCmsDetailEntrance() {
    const deepCloneEntrance = clone(emptyCmsEntrance.value)
    cmsDetail.value.entrance.push(deepCloneEntrance)
  }

  async function handleGetCmsList(type: CMS_TYPE.Enums) {
    const { search, status, tableData } = useSearch(getCmsList)
    isLoading.value = true
    await search({ type })
    isLoading.value = false

    if (status.value) {
      cmsList.value = tableData.value
    }
  }

  async function handleGetCmsDetail(id: number) {
    const { search, status, tableData } = useSearch(getCmsDetail)
    isLoading.value = true
    await search(id)
    isLoading.value = false

    if (status.value) {
      cmsDetail.value = tableData.value
      cmsDetail.value.id = id
    }
    checkLangList()
  }

  function checkLangList() {
    // 如果後續有新開語系，要補上欄位供編輯
    const pageLangList = cmsDetail.value.page.map((e) => e.lang)
    console.log("pageLangList", pageLangList)
    Object.keys(titleLangObj.value).forEach((e) => {
      const lang = e as LANGUAGE_TYPE.Enums
      if (!cmsDetail.value.setting.lang[lang]) {
        cmsDetail.value.setting.lang[lang] = ""
      }
      cmsDetail.value.entrance.forEach((entrance) => {
        if (!entrance.lang[lang]) {
          entrance.lang[lang] = ""
        }
      })
      if (!pageLangList.includes(lang)) {
        cmsDetail.value.page.push({
          lang,
          title: "",
          content: ""
        })
      }
    })
  }

  async function handleCmsItemSort(params: Request.UpdateCmsItemSort) {
    const { search, status } = useSearch(updateCmsItemSort)
    isLoading.value = true
    await search(params)
    isLoading.value = false
    if (status.value) {
      await handleGetCmsList(params.type)
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }

  async function handleCmsItemStatus(params: Request.UpdateCmsItemStatus) {
    const { search, status } = useSearch(updateCmsItemStatus)
    isLoading.value = true
    await search(params)
    isLoading.value = false
    if (status.value) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }

  async function handleAddCmsItem() {
    const { search, status } = useSearch(addCmsItem)
    isLoading.value = true
    await search(cmsDetail.value)
    isLoading.value = false
    if (status.value) {
      $q.notify({
        type: "positive",
        message: t("message.add_success"),
        position: "top",
        timeout: 300
      })
      router.back()
    }
  }

  async function handleEditCmsItem() {
    const { search, status } = useSearch(editCmsItem)
    isLoading.value = true
    await search(cmsDetail.value)
    isLoading.value = false
    if (status.value) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
    }
  }

  function handleEntranceType(item: Response.CmsEntranceItem) {
    switch (item.type) {
      case CMS_ENTRANCE_TYPE.Enums.CUSTOM_LINK:
        item.payload = {
          link: "",
          opening_method: 0
        }
        break

      default:
        break
    }
  }

  return {
    /** sort input option */
    optionsSort,

    // 排列方式
    arrangementList,

    // 入口排列
    entranceSortList,

    // 入口連結
    entranceTypeList,

    // 開啟連結方式
    openingMethodList,

    /** NavigationBar, Menu, H5置底選單共用表格欄位*/
    tableColumn,

    /** 語系title object */
    titleLangObj,

    /** 空白cms entrance */
    emptyCmsEntrance,

    /** cms 列表 */
    cmsList,

    /** cms 內容 */
    cmsDetail,

    /** 初始化cme detail */
    initCmsDetail,

    /** 新增自訂入口 */
    addCmsDetailEntrance,

    /** 取得cms列表 */
    handleGetCmsList,

    /** 取得cms內容 */
    handleGetCmsDetail,

    /** 調整cms排序 */
    handleCmsItemSort,

    /** 調整cms啟停用 */
    handleCmsItemStatus,

    /** 新增cms */
    handleAddCmsItem,

    /** 修改 */
    handleEditCmsItem,

    /** 自訂入口類型 */
    handleEntranceType
  }
}
