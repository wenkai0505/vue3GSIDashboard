<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #before>
      <div v-if="!route.meta.disableTabs" class="q-px-md">
        <q-tabs
          v-model="tabs.selector"
          class="q-pt-md text-grey bg-transparent tabsMenuWrapper"
          content-class="tabsMenu"
          indicator-color="transparent"
          active-color="white"
          active-bg-color="main-color"
          align="left"
        >
          <q-route-tab
            v-for="(tab, key) in tabs.list"
            :key="key"
            :to="{ name: tab.routerName }"
            :label="$t(tab.i18nKey || 'common.unknow')"
            :name="tab.routerName"
            content-class="q-py-xs tabLabel"
            class="tabItem q-mx-xs"
            :ripple="false"
          />
        </q-tabs>
      </div>
    </template>

    <template #after>
      <router-view :key="$route.fullPath" />
    </template>
  </q-splitter>
</template>

<script lang="ts" setup>
  import { ref, onMounted, reactive } from "vue"
  import { useRoute, useRouter } from "vue-router"

  const splitterModel = ref(100)
  const route = useRoute()
  const router = useRouter()

  const tabs = reactive({
    list: [
      {
        routerName: "PCHome",
        i18nKey: "menu.pc_home"
      },
      {
        routerName: "MobileHome",
        i18nKey: "menu.mobile_home"
      }
      // {
      //   routerName: "ProductLobby",
      //   i18nKey: "menu.product_lobby"
      // },
      // {
      //   routerName: "GameLobby",
      //   i18nKey: "menu.game_lobby"
      // }
    ],
    selector: ""
  })

  onMounted(() => {
    if (route.name === "PCHome") {
      router
        .push({
          name: tabs.list[0].routerName
        })
        .then(() => {
          tabs.selector = tabs.list[0].routerName
        })
    }
  })
</script>
