<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #before>
      <div v-if="!route.meta.disableTabs" class="q-px-md">
        <q-tabs v-model="gameTypeTabs.selector" indicator-color="main" class="text-grey game-type-tabs">
          <q-tab
            v-for="tab in gameTypeTabs.list"
            :key="tab.gamtType"
            :name="tab.gamtType"
            :label="$t(`common.${tab.i18nKey}` || 'common.unknow')"
          />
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
            :to="{ name: routeName, params: { gameType: gameTypeTabs.selector, supplierType: tab.supplierType } }"
            :label="tab.i18nKey || $t('common.unknow')"
            :name="tab.supplierType"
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
  import { ref, onMounted, reactive } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import BannerTable from "./component/BannerTable.vue"

  const splitterModel = ref(100)
  const gameCode = ref("")
  const productCode = ref("")
  const loading = ref(false)
  const route = useRoute()
  const router = useRouter()

  const routeName = "GameLobby"
  const gameTypeTabs = reactive({
    list: [
      {
        gamtType: "slot",
        i18nKey: "slot"
      },
      {
        gamtType: "casino",
        i18nKey: "casino"
      },
      {
        gamtType: "poker",
        i18nKey: "poker"
      },
      {
        gamtType: "fishing",
        i18nKey: "fishing"
      },
      {
        gamtType: "esport",
        i18nKey: "esport"
      },
      {
        gamtType: "sport_book",
        i18nKey: "sport_book"
      },
      {
        gamtType: "cock_fight",
        i18nKey: "cock_fight"
      },
      {
        gamtType: "lottery",
        i18nKey: "lottery"
      }
    ],
    selector: ""
  })
  const supplierTabs = reactive({
    list: [
      {
        supplierType: "wow",
        i18nKey: "WOW Gaming"
      },
      {
        supplierType: "pg",
        i18nKey: "PG"
      },
      {
        supplierType: "poker",
        i18nKey: "Poker"
      },
      {
        supplierType: "bbin",
        i18nKey: "BBIN"
      },
      {
        supplierType: "pp",
        i18nKey: "PP"
      },
      {
        supplierType: "ag",
        i18nKey: "AG"
      },
      {
        supplierType: "pt",
        i18nKey: "PT"
      },
      {
        supplierType: "mg",
        i18nKey: "MG"
      },
      {
        supplierType: "cq9",
        i18nKey: "CQ9"
      },
      {
        supplierType: "ne",
        i18nKey: "NE"
      }
    ],
    selector: ""
  })

  onMounted(() => {
    const { gameType, supplierType } = route.params
    console.log("route.name", route.name)
    console.log("gameType", gameType)
    console.log("supplierType", supplierType)

    if (Array.isArray(gameType)) {
      gameCode.value = gameType[0]
    } else {
      gameCode.value = gameType
    }
    if (Array.isArray(supplierType)) {
      productCode.value = supplierType[0]
    } else {
      productCode.value = supplierType
    }
    if (route.name === routeName && !gameType && !supplierType) {
      router
        .push({
          name: routeName,
          params: { gameType: gameTypeTabs.list[0].gamtType, supplierType: supplierTabs.list[0].supplierType }
        })
        .then(() => {
          gameTypeTabs.selector = gameTypeTabs.list[0].gamtType
          supplierTabs.selector = supplierTabs.list[0].supplierType
        })
    } else {
      gameTypeTabs.selector = gameType as string
      supplierTabs.selector = supplierType as string
    }
    loading.value = true
  })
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
