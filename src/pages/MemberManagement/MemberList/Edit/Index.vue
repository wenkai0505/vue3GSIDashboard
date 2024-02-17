<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-card-section>
        <div class="text-h5 text-bold text-dark">{{ $t("common.edit_member_account") }}</div>

        <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
          <template #before>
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
          </template>

          <template #after>
            <router-view />
          </template>
        </q-splitter>
      </q-card-section>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, onMounted, reactive } from "vue"
  import { useRoute, useRouter } from "vue-router"

  const splitterModel = ref(100)

  const tabs = reactive({
    list: [
      {
        routerName: "EditMemberInfo",
        i18nKey: "menu.member_info"
      },
      {
        routerName: "EditMemberLevel",
        i18nKey: "menu.member_level"
      },
      {
        routerName: "EditWithdrawSetting",
        i18nKey: "menu.withdraw_setting"
      },
      {
        routerName: "EditTransactionReport",
        i18nKey: "menu.transaction_report"
      },
      {
        routerName: "CommisionReportList",
        i18nKey: "menu.commision_report"
      },
      {
        routerName: "EditBettingReport",
        i18nKey: "menu.betting_report"
      },
      {
        routerName: "EditPrivateMessage",
        i18nKey: "menu.private_message"
      },
      {
        routerName: "EditOperationReport",
        i18nKey: "menu.operation_report"
      },
      {
        routerName: "EditRemark",
        i18nKey: "menu.private_remark"
      }
    ],
    selector: ""
  })

  const route = useRoute()
  const router = useRouter()
  onMounted(() => {
    if (route.name === "MemberListEdit") {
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
