<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-color custom-flex">
      <q-toolbar>


        <q-btn flat dense round @click="toggleLeftDrawer" icon="menu" aria-label="Menu" />
        <q-toolbar-title>
          <BreadcrumbBar v-if="breadcrumbList !== undefined" :list="breadcrumbList" />

        </q-toolbar-title>

        <div class="q-gutter-sm row items-center no-wrap ">
          <div>
            {{ formattedDateTime }}
          </div>
          <q-btn round dense flat color="white" icon="notifications">
            <q-badge color="red" text-color="white" floating> 5 </q-badge>
            <q-menu>
              <q-list style="min-width: 100px">
                <!-- <messages></messages> -->
                <q-card class="text-center no-shadow no-border">
                  <q-btn label="View All" style="max-width: 120px !important" flat dense class="text-indigo-8">
                  </q-btn>
                </q-card>
              </q-list>
            </q-menu>
          </q-btn>
          <q-btn square flat>
            <q-avatar size="26px">
              <img src="https://cdn.quasar.dev/img/boy-avatar.png" />
            </q-avatar>
            <div style="padding-left: 5px;">
              {{ username }}
            </div>
            <q-menu>
              <q-list dense style="min-width: 100px">
                <q-item clickable v-close-popup>
                  <q-item-section>會員設定</q-item-section>
                </q-item>
                <q-separator />
                <q-item clickable v-close-popup>
                  <q-item-section @click="goLogout()">登出</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </div>
        <q-select v-model="selectedLanguage" :options="resolvedLanguageOptions" dark borderless popup-content-class="custom-q-select" options-selected-class="text-deep-orange" :options-html="true" @update:model-value="updateLanguage" class="language-select">

          <template v-slot:option="scope">
            <div class="flag-item">
              <q-item v-bind="scope.itemProps">
                <q-item-section avatar>
                  <img :src="scope.opt.imageUrl" :alt="scope.opt.label" class="flag" width="35">
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-purple">{{ scope.opt.label }}</q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </template>
        </q-select>


      </q-toolbar>
      <q-tabs v-model="tabModel" class="tab-header">
        <q-tab v-for="child in childRoutes" :key="child.path" :label="getChildRouteLabel(child)" :class="{ 'active-tab': route.path === child.path }" @click="goToRoute(child.path)" />
      </q-tabs>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="bg-color-2 text-custom" :width="230">
      <q-item class="divLogo">
        <div class="logo-style logo-custom">
          <img src="../assets/logo.png" />
        </div>
      </q-item>
      <q-list class="menu-style custom">
        <template v-for="menuItem in menuItems" :key="menuItem.label">

          <q-item :to="menuItem.to" clickable v-ripple active-class="q-item-no-link-highlighting">
            <q-item-section avatar>
              <q-icon :name="menuItem.icon" class="side-menu-icon" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ menuItem.label }}</q-item-label>
            </q-item-section>
          </q-item>
        </template>
      </q-list>


    </q-drawer>

    <q-page-container class="bg-grey-2 custom-bg">
      <div class="general-container">
        <router-view />
      </div>

    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
// import EssentialLink from 'components/EssentialLink.vue'
// import Messages from './Messages.vue';
import { useI18n } from 'vue-i18n';
import { routes } from '../router/routes';
import BreadcrumbBar from 'components/BreadcrumbBar.vue';
// import { useUserInfoStore } from 'stores/userInfoStore';
// import { useRouterStore } from 'stores/routerStore';
import { useRouter, useRoute, RouteLocationRaw } from 'vue-router';
// import { storeToRefs } from 'pinia'; // 解構成ref
import { defineComponent, ref, computed, onMounted, watch, onUnmounted } from 'vue';
import { useQuasar } from 'quasar';
import { useLanguageStore } from 'src/stores/languageStore';
import { RouteMeta } from 'src/interface/common';
export default defineComponent({
  name: 'MainLayout',

  components: {
    BreadcrumbBar,
    // EssentialLink,
    // Messages
  },

  setup() {
    // const logoImg = new URL('../assets/logo.png', import.meta.url).href;
    const logoImg = '../assets/logo.png';
    // 教學
    // const { name, doubleCount } = store
    // 不起作用，因為破壞了響應, 裡面是reactive結構
    let router = useRouter();
    let route = useRoute();
    // In the parent component

    const username = sessionStorage.getItem('username');

    // Date Time and Timezone
    const formattedDateTime = ref('');
    function updateDateTime() {
      const now = new Date();
      const dateOptions: Intl.DateTimeFormatOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      };
      const timeOptions: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
      };
      const datePart = new Intl.DateTimeFormat('en-US', dateOptions).format(now);
      const timePart = new Intl.DateTimeFormat('en-US', timeOptions).format(now);
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      formattedDateTime.value = `${datePart} ${timePart} [${timeZone}]`;
    }

    const leftDrawerOpen = ref(false);
    const $q = useQuasar();

    const { t, locale } = useI18n();

    const languageStore = useLanguageStore();
    const selectedLanguage = ref(languageStore.currentLanguage);

    const resolvedLanguageOptions = computed(() => {
      return languageStore.languageOptions.map(option => {
        let imageUrl = new URL(option.path, import.meta.url).href;
        return {
          ...option,
          imageUrl
        };
      });
    });


    const updateLanguage = (newLanguage: any) => {
      selectedLanguage.value = `<img src="${newLanguage.imageUrl}" class="flag" :alt="${newLanguage.label}" width="35">`;
      languageStore.setLanguage(newLanguage.value);
    };

    let intervalId: number;

    onMounted(() => {

      const storedLangCode = localStorage.getItem('lang') || 'en-US';
      const selectedLangObj = resolvedLanguageOptions.value.find((lang) => lang.value === storedLangCode);

      if (selectedLangObj) {
        selectedLanguage.value = `<img src="${selectedLangObj.imageUrl}" class="flag" alt="${selectedLangObj.label}" width="35">`;

        locale.value = storedLangCode;
      } else {
        const defaultLangObj = resolvedLanguageOptions.value.find((lang) => lang.value === 'en-US');

        if (defaultLangObj) {
          selectedLanguage.value = `<img src="${defaultLangObj.imageUrl}" class="flag" alt="${defaultLangObj.label}" width="35">`;
        }
      }

      updateDateTime();
      intervalId = window.setInterval(updateDateTime, 1000);
    });

    onUnmounted(() => {
      clearInterval(intervalId); // Clear the interval when the component is unmounted
    });


    const menuItems = computed(() => {
      return routes[0].children?.map((route: any) => {
        const hasChildren = route.children && route.children.length > 0;
        const breadcrumb = route.meta.breadcrumb[route.meta.breadcrumb.length - 1];
        const label = breadcrumb.i18nKey ? t(breadcrumb.i18nKey) : breadcrumb.name;

        return {
          label: label,
          icon: route.meta.icon || 'default_icon',
          to: route.path,
          children: hasChildren
            ? route.children.map((child: any) => {
              const childBreadcrumb = child.meta.breadcrumb[child.meta.breadcrumb.length - 1];
              const childLabel = childBreadcrumb.i18nKey ? t(childBreadcrumb.i18nKey) : childBreadcrumb.name;
              return {
                label: childLabel,
                to: child.path,
                icon: child.meta.icon || 'default_icon'
              };
            })
            : []
        };
      });
    });

    const breadcrumbList = computed(() => {
      const meta = route.meta as RouteMeta;

      return meta.breadcrumb ? meta.breadcrumb.map(item => ({
        name: item.i18nKey ? t(item.i18nKey) : item.name,
        link: item.path || ''
      })) : [];
    });

    const currentParentPath = computed(() => {
      // Assuming your route paths are always in the format /parent/child
      const pathSegments = route.path.split('/');
      return '/' + pathSegments[1]; // This will give you '/Product'
    });

    const childRoutes = computed(() => {
      const parentRoute = routes[0].children?.find(r => r.path === currentParentPath.value);
      return parentRoute?.children || [];
    });

    const getChildRouteLabel = (child: any) => {
      // Assuming the child.meta.breadcrumb is an array and the second element has the name or i18nKey
      const breadcrumb = child.meta.breadcrumb[0];
      return breadcrumb.i18nKey ? t(breadcrumb.i18nKey) : breadcrumb.name;
    };

    const tabModel = ref('');

    onMounted(() => {
      tabModel.value = route.path;
    });

    watch(() => route.path, (newPath) => {
      tabModel.value = newPath;
    });

    const goToRoute = (path: RouteLocationRaw) => {
      router.push(path);
    };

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
      localStorage.removeItem('publicToken');
      router.push({ name: 'Login' });
    };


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
        leftDrawerOpen.value = !leftDrawerOpen.value;
      },
      t,
      resolvedLanguageOptions,
      selectedLanguage,
      updateLanguage,
      getChildRouteLabel,
      username,
      formattedDateTime,
    };
  },
});
</script>

<style lang="scss">
@import '../css/_variable.sass';
@import '../css/custom.scss';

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

.bg-color {
  background: #0d0df8;
}

.custom-flex {
  flex-direction: column;
  align-items: flex-start;
}

.bg-color-2 {
  background: #fff;
  // background: linear-gradient(185deg, #153966 15%, #206a50 70%);
}

.logo-style {
  display: flex;
  justify-content: center;
}

.active-tab {
  border-bottom: 4px solid white;
  opacity: 1;

  >div>div {
    font-weight: bold;
    color: white !important;
  }
}

.q-tabs__content--align-justify .q-tab {
  margin: 0 10px;
}

.q-tab__label {
  height: 20px !important;
  color: #e5e5e5;
  font-size: 12px;
}

.tab-header {
  position: absolute;
  bottom: 0;
  left: 2.3em;
  width: 100% !important;

  >div {
    justify-content: flex-start !important;
    margin: 0 10px;
  }
}

.language-select>div {
  box-shadow: none;
  margin: 1em;

  >div {
    background: transparent !important;
  }
}

.flag {
  margin-top: 3px;
  margin-right: -10px;
}

/* Customize the dropdown menu */
.custom-q-select {
  background: #EDEFFF !important;
  color: #553B85 !important
}

.flag-item:hover {
  background-color: #dde1fa !important;
}

.q-drawer__content {
  overflow: unset !important;
}
</style>
