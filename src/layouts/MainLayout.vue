<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-color">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          @click="toggleLeftDrawer"
          icon="menu"
          aria-label="Menu"
        />
        <q-toolbar-title>
          <BreadcrumbBar :list="breadcrumbList"></BreadcrumbBar>
        </q-toolbar-title>
        <div class="q-gutter-sm row items-center no-wrap">
          <q-btn round dense flat color="white" icon="notifications">
            <q-badge color="red" text-color="white" floating> 5 </q-badge>
            <q-menu>
              <q-list style="min-width: 100px">
                <!-- <messages></messages> -->
                <q-card class="text-center no-shadow no-border">
                  <q-btn
                    label="View All"
                    style="max-width: 120px !important"
                    flat
                    dense
                    class="text-indigo-8"
                  >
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
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      class="bg-color-2 text-purple"
    >
      <q-item>
        <div class="logo-style">
          <img :src="logoImg" />
        </div>
      </q-item>
      <q-list class="menu-style">
        <!-- <q-expansion-item icon="pages" label="預設頁面">
          <q-list class="q-pl-lg">
            <q-item to="/Credit" active-class="q-item-no-link-highlighting">
              <q-item-section avatar>
                <q-icon name="person" />
              </q-item-section>
              <q-item-section>
                <q-item-label>額度統計報表</q-item-label>
              </q-item-section>
            </q-item>
            <q-item to="/Profile" active-class="q-item-no-link-highlighting">
              <q-item-section avatar>
                <q-icon name="person" />
              </q-item-section>
              <q-item-section>
                <q-item-label>修改個人資料</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              to="/Maintenance"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="settings" />
              </q-item-section>
              <q-item-section>
                <q-item-label>系統維護頁</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item> -->
        <!-- <q-item to="/Charts" active-class="q-item-no-link-highlighting">
          <q-item-section avatar>
            <q-icon name="insert_chart" />
          </q-item-section>
          <q-item-section>
            <q-item-label>圖表</q-item-label>
          </q-item-section>
        </q-item>
        <q-item to="/Tables" active-class="q-item-no-link-highlighting">
          <q-item-section avatar>
            <q-icon name="table_chart" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Tables模板</q-item-label>
          </q-item-section>
        </q-item>
        <q-item to="/Contact" active-class="q-item-no-link-highlighting">
          <q-item-section avatar>
            <q-icon name="person" />
          </q-item-section>
          <q-item-section>
            <q-item-label>聯絡人</q-item-label>
          </q-item-section>
        </q-item>
        <q-item to="/Checkout" active-class="q-item-no-link-highlighting">
          <q-item-section avatar>
            <q-icon name="check_circle_outline" />
          </q-item-section>
          <q-item-section>
            <q-item-label>購物車</q-item-label>
          </q-item-section>
        </q-item>
        <q-item to="/Calendar" active-class="q-item-no-link-highlighting">
          <q-item-section avatar>
            <q-icon name="date_range" />
          </q-item-section>
          <q-item-section>
            <q-item-label>行事曆</q-item-label>
          </q-item-section>
        </q-item> -->

        <q-expansion-item icon="groups" label="管理者帳號管理">
          <q-list class="q-pl-lg">
            <q-item
              to="/AccountManagement"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="person" />
              </q-item-section>
              <q-item-section>
                <q-item-label>管理者帳號管理</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              to="/PermissionSetting"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="admin_panel_settings" />
              </q-item-section>
              <q-item-section>
                <q-item-label>權限設定</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              to="/OperationrRecord"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="manage_accounts" />
              </q-item-section>
              <q-item-section>
                <q-item-label>操作紀錄</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item>

        <q-expansion-item icon="account_balance" label="金流管理">
          <q-list class="q-pl-lg">
            <q-item to="/CashFlow" active-class="q-item-no-link-highlighting">
              <q-item-section avatar>
                <q-icon name="money" />
              </q-item-section>
              <q-item-section>
                <q-item-label>金流管理</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item>

        <q-expansion-item icon="announcement" label="公告管理">
          <q-list class="q-pl-lg">
            <q-item
              to="/Announcement"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="newspaper" />
              </q-item-section>
              <q-item-section>
                <q-item-label>公告管理</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item>
        <q-expansion-item icon="folder" label="文檔下載">
          <q-list class="q-pl-lg">
            <q-item
              to="/DocumentDownload"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="download" />
              </q-item-section>
              <q-item-section>
                <q-item-label>文檔下載</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item>
        <q-expansion-item icon="poll" label="統計報表">
          <q-list class="q-pl-lg">
            <q-item
              to="/MoneyReport"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="article" />
              </q-item-section>
              <q-item-section>
                <q-item-label>現金報表</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              to="/CustomReport"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="article" />
              </q-item-section>
              <q-item-section>
                <q-item-label>用戶報表</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              to="/DepositRecord"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="article" />
              </q-item-section>
              <q-item-section>
                <q-item-label>存款紀錄查詢</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              to="/WithdrawRecord"
              active-class="q-item-no-link-highlighting"
            >
              <q-item-section avatar>
                <q-icon name="article" />
              </q-item-section>
              <q-item-section>
                <q-item-label>出款紀錄查詢</q-item-label>
              </q-item-section>
            </q-item>
            <q-item to="/BetRecord" active-class="q-item-no-link-highlighting">
              <q-item-section avatar>
                <q-icon name="article" />
              </q-item-section>
              <q-item-section>
                <q-item-label>投注記錄查詢</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item>
      </q-list>
    </q-drawer>

    <q-page-container class="bg-grey-2">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script>
// import EssentialLink from 'components/EssentialLink.vue'
// import Messages from './Messages.vue';
import BreadcrumbBar from 'components/BreadcrumbBar.vue';
import { useUserInfoStore } from 'stores/userInfoStore';
import { useRouterStore } from 'stores/routerStore';
import { useRouter, useRoute } from 'vue-router';
import { storeToRefs } from 'pinia'; // 解構成ref
import { defineComponent, ref, computed } from 'vue';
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
      goLogout,
      toggleLeftDrawer() {
        leftDrawerOpen.value = !leftDrawerOpen.value;
      },
    };
  },
});
</script>

<style lang="scss">
@import '../css/_variable.sass';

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

.menu-style {
  box-shadow: 10px 11px 17px -13px rgba(0, 0, 0, 0.73);
  -webkit-box-shadow: 10px 11px 17px -13px rgba(0, 0, 0, 0.73);
  -moz-box-shadow: 10px 11px 17px -13px rgba(0, 0, 0, 0.73);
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
</style>
