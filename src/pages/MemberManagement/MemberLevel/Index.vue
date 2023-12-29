<template>
  <q-splitter style="height: calc(100vh - 136px)">
    <template v-slot:before>
      <q-tabs
        v-model="tabs.selector"
        :vertical="!$q.platform.is.mobile"
        class="q-py-md text-white bg-purple"
        indicator-color="transparent"
        :style="{ width: `${$q.platform.is.mobile ? '100%' : '323px'}` }"
      >
        <q-tab
          v-for="tab in tabs.list"
          :name="tab.routerName"
          :label="$t(tab.i18nKey || 'common.unknow')"
          content-class=""
          :ripple="false"
        />
      </q-tabs>
    </template>

    <template v-slot:after>
      <q-tab-panels
        v-model="tabs.selector"
        animated
        swipeable
        vertical
        transition-prev="jump-up"
        transition-next="jump-up"
      >
        <q-tab-panel name="mails">
          <router-view />
        </q-tab-panel>
      </q-tab-panels>
    </template>
  </q-splitter>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted } from "vue"
  import { useQuasar } from "quasar"
  import { useRoute, useRouter } from "vue-router"
  import { useI18n } from "vue-i18n"

  const $q = useQuasar()
  const { t } = useI18n()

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
        routerName: "MemberLevelModifyReport",
        i18nKey: "menu.member_level_modify_report"
      },
      {
        routerName: "RewardsList",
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
