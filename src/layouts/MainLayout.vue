<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="custom-flex page-header">
      <div
        class="q-mini-drawer-hide absolute q-px-lg"
        style="top: calc(0rem + 10px); left: calc(0rem - 5px); z-index: 1"
      >
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />
      </div>
      <q-toolbar class="q-px-lg">
        <q-toolbar-title class="text-bold">
          <BreadcrumbBar v-if="breadcrumbList !== undefined" :list="breadcrumbList" />
        </q-toolbar-title>

        <div class="q-gutter-md row items-center">
          <!-- user info -->
          <q-btn v-show="!$q.platform.is.mobile" :ripple="false" text square flat>
            <q-avatar>
              <img src="https://cdn.quasar.dev/img/boy-avatar.png" />
            </q-avatar>
            <div class="q-pl-sm column items-start">
              <span class="text-left text-bold text-black user-name">{{ username }}</span>
              <Clock />
            </div>
          </q-btn>

          <!-- notification(alert) -->
          <!--<q-btn :ripple="false" round flat color="grey" icon="notifications">
            <q-badge color="red" text-color="white" floating> 5 </q-badge>
            <q-menu class="dropdownWrapper">
              <q-list>
                <q-item v-close-popup clickable>
                  <q-item-section avatar>
                    <q-icon size="md" name="read_more" />
                  </q-item-section>
                  <q-item-section @click="">{{ "View All" }}</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>-->

          <!-- settings -->
          <q-btn :ripple="false" round flat color="grey" icon="settings">
            <q-menu class="dropdownWrapper">
              <q-list>
                <q-item v-close-popup clickable @click="changePasswordDialog?.openChangePasswordDialog">
                  <q-item-section avatar>
                    <q-icon size="sm" name="lock" />
                  </q-item-section>
                  <q-item-section>{{ $t("common.change_password") }}</q-item-section>
                </q-item>
                <q-separator />
                <q-item v-if="![ENV_MODE_ENUM.AMUSEVIP].includes(envInfo.agentCode)" v-close-popup clickable>
                  <q-item-section avatar>
                    <q-icon size="sm" name="settings" />
                  </q-item-section>
                  <q-item-section>{{ $t("common.bind_authenticator") }}</q-item-section>
                </q-item>
                <q-separator />
                <q-item v-close-popup clickable @click="goLogout()">
                  <q-item-section avatar>
                    <q-icon size="sm" name="logout" />
                  </q-item-section>
                  <q-item-section>{{ $t("btn.logout") }}</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>

          <!-- 時區-->
          <q-btn v-if="isAgentMode" :ripple="false" round flat color="grey" icon="schedule">
            <q-menu class="dropdownWrapper">
              <q-list>
                <q-item
                  v-close-popup
                  clickable
                  @click="timezoneStore.setTimeZone(REPORT_TIMEZONE_TYPE.Enums.UTC0)"
                  :class="{ 'text-grey': !timezoneStore.isUTC0Timezone }"
                  :active="timezoneStore.isUTC0Timezone"
                >
                  <q-item-section avatar>
                    <q-icon size="sm" name="history" />
                  </q-item-section>
                  <q-item-section>UTC+0</q-item-section>
                </q-item>
                <q-separator />

                <q-item
                  v-close-popup
                  clickable
                  @click="timezoneStore.setTimeZone(REPORT_TIMEZONE_TYPE.Enums.Client)"
                  :class="{ 'text-grey': !timezoneStore.isClientTimezone }"
                  :active="timezoneStore.isClientTimezone"
                >
                  <q-item-section avatar>
                    <q-icon size="sm" name="update" />
                  </q-item-section>
                  <q-item-section>UTC+{{ timezoneStore.utcOffset }}</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>

          <!-- language selector -->
          <q-select
            v-model="selectedLanguage"
            :options="resolvedLanguageOptions"
            borderless
            flat
            dense
            popup-content-class="custom-q-select"
            :options-html="true"
            bg-color="transparent"
            class="language-select"
            @update:model-value="updateLanguage"
          >
            <template #selected>
              <img :src="useGetImg(selectedLanguage)" class="flag" width="24" />
            </template>
            <template #option="scope">
              <div class="flag-item">
                <q-item v-bind="scope.itemProps">
                  <q-item-section avatar>
                    <img :src="useGetImg(scope.opt.imgFile)" :alt="scope.opt.label" class="flag" width="35" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-purple">{{ scope.opt.label }}</q-item-label>
                  </q-item-section>
                </q-item>
              </div>
            </template>
          </q-select>
        </div>
      </q-toolbar>

      <div class="absolute q-px-lg" style="bottom: 0; width: 100%" v-if="isLoading">
        <q-tabs
          v-model="tabModel"
          class="text-purple sub-menu"
          inline-label
          outside-arrows
          mobile-arrows
          :align="$q.platform.is.mobile ? 'center' : 'left'"
        >
          <q-route-tab
            v-for="child in childRoutes"
            :key="child.path"
            :name="child.path"
            :label="getChildRouteLabel(child)"
            class="q-pa-none q-mr-lg"
            :to="{ path: child.path }"
            :ripple="false"
          />
        </q-tabs>
      </div>
    </q-header>

    <!-- menu -->
    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="bg-main-light-color" :width="270">
      <q-item class="divLogo">
        <div class="logo-style logo-custom">
          <img :src="logoImg()" />
        </div>
      </q-item>
      <q-list class="menu-style menu-list">
        <template v-for="menuItem in menuItems" :key="menuItem.label">
          <q-item
            v-if="menuItem.menuShow"
            v-ripple
            dense
            :to="menuItem.to"
            clickable
            active-class="q-item-no-link-highlighting text-white"
            class="q-py-md text-main-deep-color text-bold main-radius"
            style="max-height: 3.5rem"
          >
            <q-item-section avatar>
              <img :src="useGetSvg(menuItem.icon)" />
              <!-- <q-icon icon="img:assets/svg/sidebar_home.svg" class="side-menu-icon" size="sm" /> -->
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ menuItem.label }}</q-item-label>
            </q-item-section>
          </q-item>
        </template>
      </q-list>
    </q-drawer>

    <q-page-container class="bg-main-grey-color custom-bg">
      <q-page>
        <router-view v-if="isLoading" />
      </q-page>
    </q-page-container>
  </q-layout>
  <ChangePassword ref="changePasswordDialog" />
</template>

<script lang="ts">
  // import EssentialLink from 'components/EssentialLink.vue'
  // import Messages from './Messages.vue';
  import Clock from "@/components/clocks/Index.vue"
  import BreadcrumbBar from "components/BreadcrumbBar.vue"
  import { useI18n } from "vue-i18n"
  import { routes } from "../router/routes"
  // import { useUserInfoStore } from 'stores/userInfoStore';
  // import { useRouterStore } from 'stores/routerStore';
  import { RouteLocationRaw, useRoute, useRouter } from "vue-router"
  // import { storeToRefs } from 'pinia'; // 解構成ref
  import { useQuasar } from "quasar"
  import { useEnv, ENV_MODE_ENUM } from "src/hook/useEnv"
  import { useUserInfo } from "src/hook/useUserInfo"
  import { useImage } from "src/hook/useImage"
  import { RouteMeta } from "src/interface/common"
  import { useLanguageStore } from "src/stores/languageStore"
  import { computed, defineComponent, onMounted, ref, watch, provide } from "vue"
  import ChangePassword from "@/components/dialogs/ChangePassword.vue"
  import { useEnvInfoStore } from "src/stores/envStore"
  import { useSiteStore } from "@/stores/siteStore"
  import { useQueryStore } from "@/stores/queryStore"
  import { usePermissionStore } from "src/stores/permissionStore"
  import { REPORT_TIMEZONE_TYPE, PERMISSION } from "src/utils/constants"
  import { useTimeZoneStore } from "@/stores/timezoneStore"
  import { authWhiteIp } from "@/api/systemSettings"

  export default defineComponent({
    name: "MainLayout",

    components: {
      BreadcrumbBar,
      Clock,
      ChangePassword
      // EssentialLink,
      // Messages
    },

    setup() {
      const { logoImg } = useImage()
      // 教學
      // const { name, doubleCount } = store
      // 不起作用，因為破壞了響應, 裡面是reactive結構
      let router = useRouter()
      let route = useRoute()
      // In the parent component

      const username = sessionStorage.getItem("account")

      const leftDrawerOpen = ref(false)
      const $q = useQuasar()

      const { t, locale } = useI18n()
      const { envInfo } = useEnvInfoStore()
      const queryStore = useQueryStore()
      const siteStore = useSiteStore()
      const { userInfo, isAnibetAgent, isAMUSEVIP } = useUserInfo()
      const languageStore = useLanguageStore()
      const permissionStore = usePermissionStore()
      const timezoneStore = useTimeZoneStore()

      const selectedLanguage = ref(languageStore.currentLanguage)
      const { envData, isAgentMode } = useEnv()
      const resolvedLanguageOptions = computed(() => {
        const languageList = siteStore.boLangList
        return languageList
          .map((lang) => {
            const match = languageStore.languageOptions.find((availableLang) => availableLang.backendKey === lang.label)
            if (match) {
              let imageUrl = match.path
              return { ...match, imageUrl }
            }
            return null
          })
          .filter((item) => item !== null)
      })

      const updateLanguage = (newLanguage: any) => {
        selectedLanguage.value = newLanguage.imgFile
        languageStore.setLanguage(newLanguage.value)
      }
      const isLoading = ref(false)
      onMounted(async () => {
        Promise.all([permissionStore.fetchPermissionList(), siteStore.getSettings()])
          .catch((error) => {
            console.log(error)
          })
          .finally(() => {
            console.log("xxx")
            isLoading.value = true
          })

        const storedLangCode = localStorage.getItem("lang") || "en"
        const selectedLangObj = resolvedLanguageOptions.value.find((lang) => lang.value === storedLangCode)

        if (selectedLangObj) {
          selectedLanguage.value = selectedLangObj.imgFile

          locale.value = storedLangCode
        } else {
          const defaultLangObj = resolvedLanguageOptions.value.find((lang) => lang.value === "en")

          if (defaultLangObj) {
            selectedLanguage.value = defaultLangObj.imgFile
          }
        }
      })

      const menuItems = computed(() => {
        return routes[0].children?.map((route: any) => {
          const hasChildren = route.children && route.children.length > 0
          const breadcrumb = route.meta.breadcrumb[route.meta.breadcrumb.length - 1]
          const label = breadcrumb.i18nKey ? t(breadcrumb.i18nKey) : breadcrumb.name
          let appMode = envData().VITE_APP_MODE
          if (isAnibetAgent.value && appMode === ENV_MODE_ENUM.AGENT) {
            appMode = ENV_MODE_ENUM.ANIBET_AGENT
          }
          if (isAMUSEVIP.value && appMode === ENV_MODE_ENUM.AGENT) {
            appMode = ENV_MODE_ENUM.AMUSEVIP
          }
          let menuShows = route.meta.menuShow.includes(appMode)
          //權限管理-主選單,總控暫時不判斷
          if (route.meta.permission && menuShows && appMode !== ENV_MODE_ENUM.ADMIN) {
            const permission = route.meta.permission
            menuShows = permission.some((permissionId: number) => {
              if (permissionStore.permission.hasOwnProperty(permissionId)) {
                const permissions = permissionStore.permission[permissionId]

                return permissions.some((permission: { view: boolean }) => permission.view === true)
                //暫時等候端好
                //return true
              } else {
                //後端只有紀錄有勾選的 沒紀錄就當作false
                return false
                //暫時等候端好
                //return true
              }
            })
          }

          return {
            label: label,
            icon: route.meta.icon || "default_icon",
            to: route.path,
            menuShow: menuShows,
            children: hasChildren
              ? route.children.map((child: any) => {
                  const childBreadcrumb = child.meta.breadcrumb[child.meta.breadcrumb.length - 1]
                  const childLabel = childBreadcrumb.i18nKey ? t(childBreadcrumb.i18nKey) : childBreadcrumb.name
                  return {
                    label: childLabel,
                    to: child.path,
                    icon: child.meta.icon || "default_icon"
                  }
                })
              : []
          }
        })
      })

      const breadcrumbList = computed(() => {
        const parentRoute = routes[0].children?.find((r) => r.path === currentParentPath.value)

        let meta: RouteMeta | undefined = parentRoute?.meta

        if (!meta) {
          meta = route.meta as RouteMeta
        }

        console.log(meta)
        return meta.breadcrumb
          ? meta.breadcrumb.map((item) => ({
              name: item.i18nKey ? t(item.i18nKey) : item.name,
              link: item.path || ""
            }))
          : []
      })

      const currentParentPath = computed(() => {
        // Assuming your route paths are always in the format /parent/child
        const pathSegments = route.path.split("/")
        return "/" + pathSegments[1] // This will give you '/Product'
      })

      const childRoutes = computed(() => {
        const parentRoute = routes[0].children?.find((r) => r.path === currentParentPath.value)
        const filteredChildren = parentRoute?.children?.filter((child: any) => {
          if (child.meta?.menuShow) {
            let appMode = envData().VITE_APP_MODE
            if (isAnibetAgent.value && appMode === ENV_MODE_ENUM.AGENT) {
              appMode = ENV_MODE_ENUM.ANIBET_AGENT
            }
            if (isAMUSEVIP.value && appMode === ENV_MODE_ENUM.AGENT) {
              appMode = ENV_MODE_ENUM.AMUSEVIP
            }

            let menushow = child.meta.menuShow.includes(appMode)

            //權限功能,總控暫時不判斷
            if (child.meta.permission && menushow && appMode !== ENV_MODE_ENUM.ADMIN) {
              const permissionNames = child.meta.permission

              let foundViewPermission = false
              const permissionList = permissionStore.permission
              for (const group in permissionList) {
                if (permissionList.hasOwnProperty(group)) {
                  const permissions = permissionList[group]

                  // 檢查每一個權限名稱
                  for (const permissionName of permissionNames) {
                    for (const permission of permissions) {
                      if (permission.id === permissionName) {
                        if (permission.view) {
                          foundViewPermission = true
                          break // 找到並且是true，跳出循環
                        }
                      }
                    }
                    if (foundViewPermission) break // 如果已經找到 view 为 true 的權限
                  }
                  if (foundViewPermission) break // 如果已經找到 view 为 true 的權限
                }
              }

              menushow = foundViewPermission

              //現金版隱藏會員層級
              console.log("isCredit" + siteStore.isCredit)
              console.log(permissionNames[0] + ":" + PERMISSION.Enums.A_F_MEMBER_LEVEL)
              if (!siteStore.isCredit && permissionNames[0] === PERMISSION.Enums.A_F_MEMBER_LEVEL) {
                menushow = false
              }
              //暫時等候端好
              //menushow = true
            }
            return menushow
          }
          // 如果 menuShow 不存在，也返回 false
          return false
        })
        return filteredChildren || []
      })

      const getChildRouteLabel = (child: any) => {
        // Assuming the child.meta.breadcrumb is an array and the second element has the name or i18nKey
        const breadcrumb = child.meta.breadcrumb[0]
        return breadcrumb.i18nKey ? t(breadcrumb.i18nKey) : breadcrumb.name
      }

      const tabModel = ref("")

      onMounted(async () => {
        await authWhiteIp()
        tabModel.value = route.path
      })

      watch(
        () => route.path,
        (newPath) => {
          tabModel.value = newPath
        }
      )

      const goToRoute = (path: RouteLocationRaw) => {
        console.log(path)
        router.push(path)
      }

      // const userInfoStore = useUserInfoStore();
      // let { updatedUserInfo } = userInfoStore;
      // 登入後帶入的使用者基本資料, 先塞假資料
      // updatedUserInfo({
      //   username: '代理帳號',
      //   account: 'Blues',
      //   token: '',
      //   userId: 12,
      //   menuList: [],
      // });

      const goLogout = async () => {
        localStorage.removeItem("publicToken")
        queryStore.$reset()
        siteStore.$reset()
        userInfo.$reset()
        router.push({ name: "Login" })
      }

      const useGetImg = (url: string) => {
        const result = new URL(`/src/assets/images/common/${url}`, import.meta.url).href
        return result
      }
      const useGetSvg = (iconName: string) => {
        const result = new URL(`/src/assets/svg/sidebar_${iconName}.svg`, import.meta.url).href
        return result
      }

      const changePasswordDialog = ref<InstanceType<typeof ChangePassword>>()
      return {
        logoImg,
        $q,
        leftDrawerOpen,
        breadcrumbList,
        menuItems,
        childRoutes,
        tabModel,
        route,
        goLogout,
        goToRoute,
        toggleLeftDrawer() {
          leftDrawerOpen.value = !leftDrawerOpen.value
        },
        t,
        resolvedLanguageOptions,
        selectedLanguage,
        updateLanguage,
        getChildRouteLabel,
        username,
        useGetImg,
        useGetSvg,
        changePasswordDialog,
        ENV_MODE_ENUM,
        envInfo,
        timezoneStore,
        REPORT_TIMEZONE_TYPE,
        isAgentMode,
        isLoading
      }
    }
  })
</script>

<style lang="scss">
  @import "../css/_variable.sass";
  @import "../css/custom.scss";

  .q-list {
    background-color: #eaebf8;
  }

  .q-toolbar__title {
    width: 50vw;
  }

  /* FONT AWESOME GENERIC BEAT */
  .fa-beat {
    animation: fa-beat 5s ease infinite;
  }

  @keyframes fa-beat {
    0% {
      transform: scale(1);
    }

    5% {
      transform: scale(1.25);
    }

    20% {
      transform: scale(1);
    }

    30% {
      transform: scale(1);
    }

    35% {
      transform: scale(1.25);
    }

    50% {
      transform: scale(1);
    }

    55% {
      transform: scale(1.25);
    }

    70% {
      transform: scale(1);
    }
  }

  .text-purple {
    color: #553b85 !important;
  }

  .custom-flex {
    flex-direction: column;
    align-items: flex-start;
  }

  .logo-style {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    > img {
      width: 13.6875rem;
      height: 4.4375rem;
    }
  }

  .active-tab {
    border-bottom: 4px solid white;
    opacity: 1;

    > div > div {
      font-weight: bold;
      color: white !important;
    }
  }

  .tab-header {
    position: absolute;
    bottom: 0;
    width: 100% !important;

    > div {
      justify-content: flex-start !important;
      margin: 0 10px;
    }
  }

  .dropdownWrapper {
    background: #edefff;
    color: #553b85;

    .q-list {
    }
  }

  .language-select > div {
    box-shadow: none;
  }

  /* Customize the dropdown menu */
  .custom-q-select {
    background: #edefff !important;
    color: #553b85 !important;
  }

  .flag-item:hover {
    background-color: #dde1fa !important;
  }

  .page-header {
    background: $headerMainColor;
    color: $mainColor;
    font-size: 1rem;

    .user-name {
      font-size: 1rem;
      line-height: 1.375rem;
    }

    .sub-menu {
      .q-tabs__content {
        overflow-x: scroll;
      }
      .q-tab__label {
        font-weight: light;
        font-size: 1.125rem;
      }
    }
  }
</style>
