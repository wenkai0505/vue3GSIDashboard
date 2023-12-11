<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-color custom-flex">
      <q-toolbar>


        <q-btn flat dense round @click="toggleLeftDrawer" icon="menu" aria-label="Menu" />
        <q-toolbar-title>
          <BreadcrumbBar :list="breadcrumbList"></BreadcrumbBar>

        </q-toolbar-title>

        <div class="q-gutter-sm row items-center no-wrap ">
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
          <q-btn round flat>
            <q-avatar size="26px">
              <img src="https://cdn.quasar.dev/img/boy-avatar.png" />
            </q-avatar>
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
      </q-toolbar>
      <q-tabs v-model="tabModel" class="tab-header" style="padding-left: 2.3em;">
        <q-tab v-for="child in childRoutes" :key="child.path" :label="child.meta.breadcrumb[1].name"
          :class="{ 'active-tab': route.path === child.path }" @click="goToRoute(child.path)" />
      </q-tabs>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="bg-color-2 text-custom" :width="230">
      <q-item class="divLogo">
        <div class="logo-style logo-custom">
          <img :src="logoImg" />
        </div>
      </q-item>
      <q-list class="menu-style custom">
        <template v-for="menuItem in menuItems" :key="menuItem.label">
          <!-- <q-expansion-item v-if="menuItem.children.length > 0" :label="menuItem.label" :icon="menuItem.icon">
            <q-list>
              <q-item v-for="childItem in menuItem.children" :key="childItem.label" :to="childItem.to" clickable v-ripple
                active-class="q-item-no-link-highlighting" class="p-20">

                <q-item-section avatar>
                  <q-icon :name="childItem.icon" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>{{ childItem.label }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-expansion-item> -->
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

<script>
// import EssentialLink from 'components/EssentialLink.vue'
// import Messages from './Messages.vue';

import { routes } from '../router/routes';
import BreadcrumbBar from 'components/BreadcrumbBar.vue';
// import { useUserInfoStore } from 'stores/userInfoStore';
// import { useRouterStore } from 'stores/routerStore';
import { useRouter, useRoute } from 'vue-router';
// import { storeToRefs } from 'pinia'; // 解構成ref
import { defineComponent, ref, computed, onMounted, watch } from 'vue';
import { useQuasar } from 'quasar';

export default defineComponent({
  name: 'MainLayout',

  components: {
    BreadcrumbBar,
    // EssentialLink,
    // Messages
  },

  setup() {
    const logoImg = new URL('../assets/logo.png', import.meta.url).href;
    // 教學
    // const { name, doubleCount } = store
    // 不起作用，因為破壞了響應, 裡面是reactive結構

    let router = useRouter();
    let route = useRoute();
    const breadcrumbList = computed(() => route.meta.breadcrumb);
    const leftDrawerOpen = ref(false);
    const $q = useQuasar();

    const menuItems = computed(() => {
      return routes[0].children.map(route => {
        const hasChildren = route.children && route.children.length > 0;
        return {
          label: route.meta.breadcrumb[route.meta.breadcrumb.length - 1].name,
          icon: route.meta.icon || 'default_icon', // Assign a default icon if needed
          to: route.path,
          children: hasChildren
            ? route.children.map(child => ({
              label: child.meta.breadcrumb[child.meta.breadcrumb.length - 1].name,
              to: child.path,
              icon: child.meta.icon || 'default_icon'
            }))
            : []
        };
      });
    });

    const currentParentPath = computed(() => {
      // Assuming your route paths are always in the format /parent/child
      const pathSegments = route.path.split('/');
      return '/' + pathSegments[1]; // This will give you '/Product'
    });

    const childRoutes = computed(() => {
      const parentRoute = routes[0].children.find(r => r.path === currentParentPath.value);
      return parentRoute?.children || [];
    });

    const tabModel = ref('');

    onMounted(() => {
      tabModel.value = route.path;
    });

    watch(() => route.path, (newPath) => {
      tabModel.value = newPath;
    });

    const goToRoute = (path) => {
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

  img {
    width: 10vw;
  }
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
}

.tab-header {
  width: 100% !important;

  >div {
    justify-content: flex-start !important;
    margin: 0 10px;
  }
}
</style>
