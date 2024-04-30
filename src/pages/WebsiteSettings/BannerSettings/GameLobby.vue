<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #before v-if="loading">
      <div v-if="!route.meta.disableTabs" class="q-px-md">
        <q-tabs
          v-model="gameTypeTabs.selector"
          indicator-color="main"
          class="text-grey game-type-tabs"
          @click="changeGameType()"
        >
          <q-tab v-for="tab in gameTypeTabs.list" :key="tab.gameType" :name="tab.gameType" :label="tab.i18nKey" />
        </q-tabs>
        <q-tabs
          v-model="supplierTabs.selector"
          class="q-pt-md text-grey bg-transparent"
          content-class="tabsMenu"
          indicator-color="transparent"
          active-color="white"
          active-bg-color="main-color"
          align="left"
        >
          <q-route-tab
            v-for="(tab, key) in supplierTabs.list"
            :key="key"
            :to="{ name: routeName, params: { gameType: gameTypeTabs.selector, supplierType: tab.productName } }"
            :label="tab.productName || $t('common.unknow')"
            :name="tab.productName"
            content-class="q-py-xs tabLabel"
            class="tabItem q-mx-xs"
            :ripple="false"
          />
        </q-tabs>
      </div>
    </template>

    <template #after v-if="loading">
      <BannerTable :position="3" :gameCode="gameCode" :productCode="productCode" />
    </template>
  </q-splitter>
</template>

<script lang="ts" setup>
  import { ref, onMounted, reactive, watch } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import BannerTable from "./component/BannerTable.vue"
  import { useQueryStore } from "@/stores/queryStore"
  import * as CONSTANTS from "@/utils/constants"
  import { useI18n } from "vue-i18n"
  import { getProductDropdown } from "@/api/product"

  const store = useQueryStore()
  const { t } = useI18n()

  const splitterModel = ref(100)
  const gameTypes = ref("")
  const productTypes = ref("")
  const gameCode = ref(0)
  const productCode = ref(0)
  const loading = ref(false)
  const route = useRoute()
  const router = useRouter()

  const routeName = "GameLobby"
  const gameTypeTabs = reactive({
    list: [] as { gameType: string; i18nKey: string | number }[],
    selector: ""
  })
  const supplierTabs = reactive({
    list: [] as { supplierType: string; productName: string; productCode: number }[],
    selector: ""
  })
  const supplierData = reactive({
    list: [] as { supplierType: string; productName: string; productCode: number }[]
  })

  onMounted(async () => {
    await store.getGameTypeList()

    gameTypeTabs.list = store.gameTypeList.map((item) => ({
      gameType: item.label,
      i18nKey: t((CONSTANTS.GAME_TYPE.I18nKeys as any)[item.value] || "common.unknow")
    }))
    await store.getProductDropdownList()

    const { data } = await getProductDropdown({ only_actived: true })
    supplierData.list = data.map((item) => ({
      supplierType: item.game_type,
      productName: item.product_name,
      productCode: item.product_code
    }))

    const { gameType, supplierType } = route.params

    if (Array.isArray(gameType)) {
      gameTypes.value = gameType[0]
    } else {
      gameTypes.value = gameType
    }
    if (Array.isArray(supplierType)) {
      productTypes.value = supplierType[0]
    } else {
      productTypes.value = supplierType
    }
    //分類type跟取得目前選的產品Code
    if (gameTypes.value !== undefined && productTypes.value !== undefined) {
      supplierTabs.list = supplierData.list.filter((item) => item.supplierType === gameType)
      let pData = supplierData.list.filter(
        (item) => item.productName === productTypes.value && item.supplierType === gameType
      )
      productCode.value = pData[0].productCode

      const filteredItem = store.gameTypeList.filter((item) => item.label === gameTypes.value)[0]
      gameCode.value = filteredItem ? Number(filteredItem.value) : 0
    }
    /* console.log(supplierTabs.list)
    console.log(gameType + ":" + supplierType)*/

    if (route.name === routeName && !gameType && !supplierType) {
      supplierTabs.list = supplierData.list.filter((item) => item.supplierType === gameTypeTabs.list[0].gameType)
      router
        .push({
          name: routeName,
          params: { gameType: gameTypeTabs.list[0].gameType, supplierType: supplierTabs.list[0].productName }
        })
        .then(() => {
          gameTypeTabs.selector = gameTypeTabs.list[0].gameType
          supplierTabs.selector = supplierTabs.list[0].productName
        })
    } else {
      gameTypeTabs.selector = gameType as string
      supplierTabs.selector = supplierType as string
    }
    loading.value = true
  })

  const changeGameType = () => {
    supplierTabs.list = supplierData.list.filter((item) => item.supplierType === gameTypeTabs.selector)
    router.push({
      name: routeName,
      params: { gameType: gameTypeTabs.selector, supplierType: supplierTabs.list[0].productName }
    })
  }
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .tabsMenu {
    .tabItem {
      border-radius: 1.5rem;
      margin-right: 0.5rem;
    }
  }
  .game-type-tabs {
    ::v-deep(.q-tabs__content) {
      justify-content: flex-start;
      padding-left: 0.5rem;
      .q-tab {
        padding-left: 0;
        padding-right: 0;
        margin-right: 1rem;
      }
      .q-tab--active {
        color: $mainColor;
      }
    }
  }
</style>
