<template>
  <div class="entrance-link">
    <q-select
      v-model="modelValue"
      :options="entranceTypeList"
      dense
      options-dense
      outlined
      map-options
      emit-value
      class="cms-form-input"
      @update:modelValue="updateEntranceType(props.entrance)"
      :disable="props.cardDisabled"
    >
    </q-select>
  </div>
  <!-- 遊戲連結 -->
  <template v-if="entrance.type === CMS_ENTRANCE_TYPE.Enums.GAME_LINK">
    <!--集成-->
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.product_integration_id"
        :options="productIntegrationList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
      >
      </q-select>
    </div>
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.game_type"
        :options="productGameTypeList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
        @update:model-value="handleGameType"
        :disable="props.cardDisabled"
      >
      </q-select>
    </div>
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.product_code"
        :options="filterProductList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
        @update:model-value="handleProductCode"
        :disable="props.cardDisabled"
      >
        <template #before-options>
          <q-input
            v-model="productKeyword"
            dense
            outlined
            class="search-input q-mt-sm q-mx-sm"
            :placeholder="$t('common.search')"
          >
            <template v-slot:prepend> <q-icon name="search" /> </template
          ></q-input>
        </template>
        <template v-slot:no-option>
          <q-input
            v-model="productKeyword"
            dense
            outlined
            class="search-input q-mt-sm q-mx-sm"
            :placeholder="$t('common.search')"
            :disable="props.cardDisabled"
          >
            <template v-slot:prepend> <q-icon name="search" /> </template
          ></q-input>
          <q-item>
            <q-item-section class="text-grey"> {{ $t("common.no_result") }} </q-item-section>
          </q-item>
        </template>
      </q-select>
    </div>
    <div class="entrance-link" v-if="entrance.payload.game_type !== GAME_TYPE.Enums.VIRTUALSPORT">
      <q-select
        v-model="entrance.payload.game_code"
        :options="filterGameList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
        :disable="props.cardDisabled"
        @update:model-value="handleGameCode"
      >
        <template #before-options>
          <q-input
            v-model="gameKeyword"
            dense
            outlined
            class="search-input q-mt-sm q-mx-sm"
            :placeholder="$t('common.search')"
          >
            <template v-slot:prepend> <q-icon name="search" /> </template
          ></q-input>
        </template>
        <template v-slot:no-option>
          <q-input
            v-model="gameKeyword"
            dense
            outlined
            class="search-input q-mt-sm q-mx-sm"
            :placeholder="$t('common.search')"
          >
            <template v-slot:prepend> <q-icon name="search" /> </template
          ></q-input>
          <q-item>
            <q-item-section class="text-grey"> {{ $t("common.no_result") }} </q-item-section>
          </q-item>
        </template>
      </q-select>
    </div>
  </template>
  <!-- 分類大廳 -->
  <template v-if="entrance.type === CMS_ENTRANCE_TYPE.Enums.CATEGORY_LOBBY">
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.game_type"
        :options="gameTypeList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
        :disable="props.cardDisabled"
      >
      </q-select>
    </div>
  </template>
  <!-- 自訂連結 -->
  <template v-if="entrance.type === CMS_ENTRANCE_TYPE.Enums.CUSTOM_LINK">
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.opening_method"
        :options="openingMethodList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
        :disable="props.cardDisabled"
      >
      </q-select>
    </div>
    <div class="entrance-link">
      <q-input v-model="entrance.payload.link" dense outlined class="cms-form-input"> </q-input>
    </div>
  </template>
  <!-- 首頁區塊 -->
  <template v-if="entrance.type === CMS_ENTRANCE_TYPE.Enums.HOMEPAGE_SECTION">
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.link_id"
        :options="queryStore.cmsHomeList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
        @update:model-value="changeHomeList()"
        :disable="props.cardDisabled"
      >
      </q-select>
    </div>
  </template>
  <!-- 內部頁面 -->
  <template v-if="entrance.type === CMS_ENTRANCE_TYPE.Enums.INTERNAL_PAGE">
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.link_id"
        :options="internalList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
        @update:model-value="changeInternalList()"
        :disable="props.cardDisabled"
      >
      </q-select>
    </div>
  </template>
  <!-- 客服連結 -->
  <template v-if="entrance.type === CMS_ENTRANCE_TYPE.Enums.CUSTOMER_SERVICE_LINK">
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.link_id"
        :options="queryStore.customerServiceLinkList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
        @update:model-value="changeCustomerServiceLink"
        :disable="props.cardDisabled"
      >
      </q-select>
    </div>
  </template>
</template>

<script setup lang="ts">
  import { PropType, defineProps, defineModel, ref, computed, onMounted, watch } from "vue"
  import { useCms } from "src/composables/useCms"
  import { useI18n } from "vue-i18n"
  import { useQueryStore, DropdownType } from "src/stores/queryStore"
  import { CMS_ENTRANCE_TYPE, CMS_INTERNALPAGE, CMS_TYPE } from "src/utils/constants"
  import { getProductDropdown } from "src/api/product"
  import { GAME_TYPE } from "@/utils/constants"
  import { useSiteStore } from "src/stores/siteStore"
  import {
    getEntranceTypeList,
    getIntegrationList,
    getAgentGameTypeList,
    getProductV2Dropdown,
    getCmsGameDropdown
  } from "@/api/productV2"

  import type * as Request from "src/api/request.type"
  import { useEnv } from "src/hook/useEnv"

  const {
    entranceTypeList,
    openingMethodList,
    handleEntranceType,
    gameTypeList,
    cateGoryList,
    productIntegrationList,
    handleEntranceTypeList,
    handleIntegrationList
  } = useCms()
  const queryStore = useQueryStore()
  const modelValue = defineModel<CMS_ENTRANCE_TYPE.Enums>()
  const siteStore = useSiteStore()

  const isOld = siteStore.product_v2_agent
  const agent_code = siteStore.agent_code.toLocaleLowerCase()
  const { envData } = useEnv()
  const { VITE_APP_DYNAMIC_RESOURCE_URL } = envData()

  const props = defineProps({
    entrance: {
      type: Object as PropType<Request.CmsEntranceItem>,
      required: false,
      default: () => {
        return {}
      }
    },
    type: {
      type: [Number],
      required: false,
      default: () => 0
    },
    cardDisabled: {
      type: Boolean,
      required: false,
      default: () => false
    }
  })
  const { t } = useI18n()
  const productKeyword = ref("")
  const productList = ref<DropdownType[]>([])
  const filterProductList = computed(() => {
    if (productKeyword.value) {
      const keyword = productKeyword.value.toLowerCase()
      return productList.value.filter((product) => product.label.toLowerCase().includes(keyword))
    }
    return productList.value
  })
  const gameKeyword = ref("")
  const gameList = ref<DropdownType[]>([])

  const filterGameList = computed(() => {
    if (gameKeyword.value) {
      const keyword = gameKeyword.value.toLowerCase()
      return gameList.value.filter((game) => game.label.toLowerCase().includes(keyword))
    }
    return gameList.value
  })

  const internalList = computed(() => {
    const shouldExcludePop = props.type === CMS_TYPE.Enums.FLOATING_ICON

    return queryStore.cmsInternalList
      .filter((option) => shouldExcludePop || option.value !== CMS_INTERNALPAGE.Enums.INTERNAL_POP)
      .map((option) => ({
        label: t(CMS_INTERNALPAGE.I18nKeys[option.value as CMS_INTERNALPAGE.Enums] || "common.unknow"),
        value: option.value
      }))
  })
  async function handleGameType() {
    props.entrance.payload.product_code = 0
    await getProductList()
    handleProductCode()
  }

  async function getProductList() {
    const game_type = props.entrance.payload.game_type
    const { data } = await getProductV2Dropdown()
    if (!data || !data.length) {
      productList.value.length = 0
      return
    }

    const fliterDate = data.filter((item) => item.game_type_id === game_type)

    productList.value = fliterDate.map((e) => {
      return {
        label: e.product_name,
        value: e.product_code
      }
    })

    if (!props.entrance.payload.product_code) {
      props.entrance.payload.product_code = fliterDate[0].product_code
    }
  }

  async function handleProductCode() {
    props.entrance.payload.game_code = ""
    if (props.entrance.payload.game_type !== GAME_TYPE.Enums.VIRTUALSPORT) {
      await getGameList()
    } else {
      props.entrance.payload.game_code = ""
    }
  }
  const cloneGameList = ref<any>([])
  async function getGameList() {
    const game_type = props.entrance.payload.game_type
    const product_code = props.entrance.payload.product_code
    const integration_id = props.entrance.payload.product_integration_id
    const { data } = await getCmsGameDropdown({ game_type, product_code, integration_id })

    if (!data.list || !data.list.length) {
      gameList.value.length = 0
      return
    }
    cloneGameList.value = data.list
    gameList.value = [
      {
        label: t("table_header.please_select"),
        value: ""
      },
      ...data.list.map((e) => ({
        label: e.name,
        value: e.code
      }))
    ]
  }
  async function handleGameCode() {
    const result = cloneGameList.value.find((item: { code: string }) => item.code === props.entrance.payload.game_code)

    const langMap = props.entrance.lang
    const customizeList = result.customize

    const customizeMap = Object.fromEntries(
      customizeList.map((item: { language_code: string; game_name: string }) => [item.language_code, item.game_name])
    )

    for (const lang in langMap) {
      const gameName = customizeMap[lang]
      langMap[lang] = gameName && gameName.trim() !== "" ? gameName : result.name
    }
    //抓圖片
    const langKey = Object.keys(props.entrance.lang)[0] //抓第一個語系
    const targetCustomize = result.customize.find(
      (item: { language_code: string; game_name: string }) => item.language_code === langKey
    )
    if (targetCustomize) {
      if (targetCustomize.custom_image) {
        props.entrance.img = getImageFullPath(targetCustomize.custom_image)
      }
    }
    console.log(targetCustomize)
  }

  const getImageFullPath = (img?: string) => {
    if (!img) return ""
    const isFullUrl = img.startsWith("http")
    const isBase64 = img.startsWith("data:image/")
    return isFullUrl || isBase64 ? img : `${VITE_APP_DYNAMIC_RESOURCE_URL}/${img}`
  }
  async function updateEntranceType(item: Request.CmsEntranceItem) {
    await handleEntranceType(item)
    initGameLinkPayload()
  }

  async function initGameLinkPayload() {
    if (props.entrance.type === CMS_ENTRANCE_TYPE.Enums.GAME_LINK) {
      console.log("initGameLinkPayload")
      await handleEntranceTypeList()
      await handleIntegrationList()
      await handleAgentGameTypeList()
      if (props.entrance.payload.product_code) {
        await getProductList()
        if (props.entrance.payload.game_code) {
          await getGameList()
        } else {
          handleProductCode()
        }
      } else {
        handleGameType()
      }
    }
  }
  async function changeHomeList() {
    const foundItem = queryStore.cmsHomeList.find((item) => item.value === props.entrance.payload.link_id)
    if (foundItem) {
      props.entrance.payload.did = foundItem.label
    }
  }
  async function changeInternalList() {
    const foundItem = queryStore.cmsInternalList.find((item) => item.value === props.entrance.payload.link_id)
    if (foundItem) {
      props.entrance.payload.did = foundItem.label
    }
  }
  async function changeCustomerServiceLink() {
    const foundItem = queryStore.customerServiceLinkList.find((item) => item.value === props.entrance.payload.link_id)
    if (foundItem) {
      props.entrance.payload.did = foundItem.label
    }
  }

  onMounted(async () => {
    initGameLinkPayload()
  })

  const productGameTypeList = ref<DropdownType[]>([])
  async function handleAgentGameTypeList() {
    const { data } = await getAgentGameTypeList(props.entrance.payload.product_integration_id)
    if (!data || !Object.keys(data).length) {
      return
    }
    productGameTypeList.value = data.map((e) => {
      const label = t(GAME_TYPE.I18nKeys[e.game_type as keyof typeof GAME_TYPE.I18nKeys] || "common.unknow")
      const value = e.game_type
      return {
        label,
        value
      }
    })
    props.entrance.payload.game_type = productGameTypeList.value[0].value as number
  }
  watch(
    () => props.entrance.payload.product_integration_id,
    (newVal: any) => {
      if (newVal) {
        handleAgentGameTypeList()
      }
    },
    { immediate: true }
  )
  watch(
    () => props.entrance.payload.product_code,
    (newVal: any) => {
      if (newVal) {
      }
    }
  )
</script>
<style scoped lang="scss">
  @import "../../../../css/_variable.sass";
  @import "../../../../css/cms.scss";
  @import "../../../../css/dragTable.scss";
</style>
