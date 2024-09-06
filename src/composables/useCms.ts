import { ref, computed } from "vue"
import { useI18n } from "vue-i18n"
import { storeToRefs } from "pinia"
import { useQuasar, QTableProps } from "quasar"
import { useSearch } from "@/hook/useSearch"
import { useSiteStore } from "src/stores/siteStore"
import {
  CMS_TYPE,
  CMS_ARRANGEMENT,
  CMS_ENTRANCE_SORT,
  CMS_ENTRANCE_TYPE,
  CMS_DISPLAY_LOGIN,
  CMS_DISPLAY_DEVICE,
  CMS_OPENING_METHOD,
  LANGUAGE_TYPE,
  GAME_TYPE
} from "src/utils/constants"
import { getCmsList, getCmsDetail, updateCmsItemSort, updateCmsItemStatus } from "src/api/cms"
import type * as Request from "src/api/request.type"
import type * as Response from "src/api/response.type"

export type CmsState = {
  list: Response.CmsList
  detailItem: Response.CmsDetail
}

export function useCms() {
  const $q = useQuasar()
  const { t } = useI18n()
  const siteStore = useSiteStore()
  const { langList } = storeToRefs(siteStore)

  const optionsSort = {
    min: 0,
    minimumFractionDigits: "0",
    precision: "0",
    nullValue: ""
  }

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
      payload: {
        product_code: 0,
        game_type: GAME_TYPE.Enums.SLOT,
        game_code: ""
      },
      lang: titleLangObj.value,
      img: ""
    }
  })

  const isLoading = ref(false)
  const cmsList = ref<Response.CmsList>([])
  const cmsDetail = ref<Response.CmsDetail>({
    type: CMS_TYPE.Enums.HOME,
    title: "",
    setting: {
      lang: titleLangObj.value,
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
      type: CMS_TYPE.Enums.HOME,
      title: "",
      setting: {
        lang: titleLangObj.value,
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

  async function handleGetCmsList(type: CMS_TYPE.Enums) {
    // TODO: wait api
    // const { search, status, tableData } = useSearch(getCmsList)
    // isLoading.value = true
    // await search({ type })
    // isLoading.value = false

    // if (status.value) {
    //   cmsList.value = tableData.value
    // }

    cmsList.value = [
      {
        id: 1,
        sort: 1,
        updated_time: 1724829251,
        title: "tgb",
        enabled: true,
        icon_path: ""
      },
      {
        id: 2,
        sort: 2,
        updated_time: 1724854533,
        title: "qwe",
        enabled: true,
        icon_path: ""
      },
      {
        id: 3,
        sort: 3,
        updated_time: 1724912236,
        title: "yuj",
        enabled: true,
        icon_path: ""
      }
    ]
  }

  async function handleGetCmsDetail(id: number) {
    // TODO: wait api
    // const { search, status, tableData } = useSearch(getCmsDetail)
    // isLoading.value = true
    // await search(id)
    // isLoading.value = false

    // if (status.value) {
    //   cmsDetail.value = tableData.value
    // }
    cmsDetail.value = {
      type: 1,
      title: "cms-home-1",
      setting: {
        lang: {
          "zh-tw": "首頁-1",
          en: "home-1"
        },
        icon: "data:image/png;base64,",
        arrangement: 1,
        entrance_sort: 1,
        display_login: 2,
        display_device: 2,
        opening_method: 1,
        logo_sort: [1138, 1011, 1007]
      },
      entrance: [
        {
          type: 1,
          payload: {
            product_code: 123,
            game_type: 3,
            game_code: "asf"
          },
          lang: {
            "zh-tw": "密",
            en: "me"
          },
          img: "data:image/png;base64,"
        },
        {
          type: 1,
          payload: {
            game_type: GAME_TYPE.Enums.SLOT
          },
          lang: {
            "zh-tw": "哀哀1",
            en: "aa1"
          },
          img: "data:image/png;base64,"
        }
      ],
      page: [
        {
          lang: LANGUAGE_TYPE.Enums.TW,
          title: "標題111",
          content: "<p>充實的內容11<p>"
        },
        {
          lang: LANGUAGE_TYPE.Enums.EN,
          title: "tttt11",
          content: "<p>qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq11q<p>"
        }
      ]
    }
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

  return {
    /** sort input option */
    optionsSort,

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

    /** 取得cms列表 */
    handleGetCmsList,

    /** 取得cms內容 */
    handleGetCmsDetail,

    /** 調整cms排序 */
    handleCmsItemSort,

    /** 調整cms啟停用 */
    handleCmsItemStatus
  }
}
