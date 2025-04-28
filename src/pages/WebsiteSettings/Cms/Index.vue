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
            :key="tab.routerName"
            :name="tab.routerName"
            :label="$t(tab.i18nKey || 'common.unknow')"
            content-class="q-py-xs tabLabel"
            class="tabItem q-mx-xs"
            :class="{ active: isActive(tab.routerName) }"
            :to="{ name: tab.routerName }"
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
  import { ref, reactive, watch } from "vue"
  import { useRoute } from "vue-router"
  import { useCommon } from "src/hook/useCommon"
  import { CMS_TYPE } from "src/utils/constants"
  import { useSiteStore } from "src/stores/siteStore"

  const siteStore = useSiteStore()

  const splitterModel = ref(100)
  const route = useRoute()
  const { numberEnumToArray } = useCommon()

  const allowedAgents = ["fp1a", "dobt"]
  const agent_code = siteStore.agent_code.toLocaleLowerCase()

  const allTabs = numberEnumToArray(CMS_TYPE.Enums)
    .filter((e) => allowedAgents.includes(agent_code) || e !== CMS_TYPE.Enums.GCASHHOME)
    .map((e) => ({
      routerName: CMS_TYPE.RouterName[e as CMS_TYPE.Enums],
      i18nKey: CMS_TYPE.I18nKeys[e as CMS_TYPE.Enums]
    }))

  if (allowedAgents.includes(agent_code)) {
    const gcashTab = allTabs.find((e) => e.routerName === CMS_TYPE.RouterName[CMS_TYPE.Enums.GCASHHOME])
    if (gcashTab) {
      const filteredTabs = allTabs.filter((e) => e.routerName !== CMS_TYPE.RouterName[CMS_TYPE.Enums.GCASHHOME])
      filteredTabs.splice(1, 0, gcashTab) // 插入到第二個位置
      allTabs.length = 0
      allTabs.push(...filteredTabs)
    }
  }

  const tabs = reactive({
    list: allTabs,
    selector: ""
  })
  const isActive = (tabRouterName: string) => {
    const routeName = route.name as string
    return routeName.includes(tabRouterName)
  }
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .active {
    color: white;
    opacity: 1;
    background-color: $mainColor;
  }
</style>
