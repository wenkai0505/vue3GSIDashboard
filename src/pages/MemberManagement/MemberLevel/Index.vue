<template>
  <q-splitter v-model="splitterModel" :horizontal="isMobile" class="splitterWrapper" :class="{ isMobile: isMobile }">
    <template #before>
      <q-tabs
        v-model="tabs.selector"
        :vertical="!isMobile"
        class="q-py-md text-white bg-purple"
        indicator-color="transparent"
        active-color="deep-purple-3"
      >
        <q-route-tab
          v-for="(tab, key) in tabs.list"
          :key="key"
          :to="{ name: tab.routerName }"
          :label="$t(tab.i18nKey || 'common.unknow')"
          :name="tab.routerName"
          content-class=""
          :ripple="false"
        />
      </q-tabs>
    </template>

    <template #after>
      <router-view />
    </template>
  </q-splitter>
</template>

<script lang="ts" setup>
  import { useQuasar } from "quasar"
  import { computed, onMounted, reactive } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"

  const $q = useQuasar()
  const { t } = useI18n()

  const isMobile = $q.platform.is.mobile
  const splitterModel = computed(() => (isMobile ? 100 : 18))

  const tabs = reactive({
    list: [
      {
        routerName: "MemberLevelSetting",
        i18nKey: "menu.member_level_settings"
      },
      {
        routerName: "MemberLevelModify",
        i18nKey: "menu.member_level_modify"
      },
      {
        routerName: "MemberLevelHistory",
        i18nKey: "menu.member_level_history"
      },
      {
        routerName: "MemberLevelRewardDetail",
        i18nKey: "menu.send_rewards_list"
      }
    ],
    selector: ""
  })

  const route = useRoute()
  const router = useRouter()
  onMounted(() => {
    if (route.name === "MemberLevelSetting") {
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

<style lang="scss" scoped>
  .splitterWrapper {
    height: calc(100vh - 136px);

    &.isMobile {
      height: auto;
    }
  }
</style>
