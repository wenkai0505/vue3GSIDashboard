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
      lang: titleLangObj.value,
      img: "",
      img_base64: "",
      link: "",
      opening_method: CMS_OPENING_METHOD.Enums.NEW_TAB,
      updated_time: 0,
      game: {
        product_code: 0,
        game_type: GAME_TYPE.Enums.SLOT,
        product_name: "",
        game_code: "",
        game_name: ""
      }
    }
  })

  const isLoading = ref(false)
  const cmsList = ref<Response.CmsList>([])
  const cmsDetail = ref<Response.CmsDetail>()

  function initCmsDetail() {
    cmsDetail.value = {
      Setting: {
        lang: titleLangObj.value,
        icon: "",
        icon_base64: "",
        arrangement: CMS_ARRANGEMENT.Enums.SINGLE_COLUMN,
        entrance_sort: CMS_ENTRANCE_SORT.Enums.CUSTOM,
        display_login: CMS_DISPLAY_LOGIN.Enums.NO_RESTRICTIONS,
        display_device: CMS_DISPLAY_DEVICE.Enums.NO_RESTRICTIONS,
        opening_method: CMS_OPENING_METHOD.Enums.NEW_TAB,
        updated_time: 0
      },
      Entrance: [],
      Page: langList.value.map((e) => {
        return {
          lang: e.label,
          title: "",
          content: "",
          logo_sort: []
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
      Setting: {
        lang: {
          en: "qazwsx",
          "zh-tw": "踢機逼123"
        },
        icon: "uploads/cms/icons/1/4.png",
        icon_base64: "data:image/png;base64,",
        arrangement: 0,
        entrance_sort: 1,
        display_login: 0,
        display_device: 0,
        opening_method: 0,
        updated_time: 1725251650
      },
      Entrance: [
        {
          lang: {
            en: "me",
            "zh-tw": "密"
          },
          img: "uploads/cms_setting_entrance/imgs/4/1.png",
          img_base64: "data:image/png;base64,",
          link: "/aasss",
          opening_method: 0,
          updated_time: 1725251650,
          game: {
            product_code: 123,
            game_type: 3,
            product_name: "pppp",
            game_code: "asf",
            game_name: "qqqq"
          }
        },
        {
          lang: {
            en: "aa1",
            "zh-tw": "哀哀1"
          },
          img: "uploads/cms_setting_entrance/imgs/4/2.png",
          img_base64: "data:image/png;base64,",
          link: "/ddd/ddd",
          opening_method: 1,
          updated_time: 1725251650,
          game: {
            product_code: 2221,
            game_type: 2,
            product_name: "kkkkk",
            game_code: "asfjj",
            game_name: "qqqqjj"
          }
        }
      ],
      Page: [
        {
          lang: LANGUAGE_TYPE.Enums.EN,
          title: "",
          content: "<p>qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq11q<p>",
          logo_sort: [5, 9, 2]
        },
        {
          lang: LANGUAGE_TYPE.Enums.TW,
          title: "",
          content: "<p>充實的內容11<p>",
          logo_sort: [9, 5, 1]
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
