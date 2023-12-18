
export const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      {
        path: '/Home',
        name: 'Home',
        component: () => import('pages/Dashboard.vue'),
        meta: { breadcrumb: [{ name: '首頁', i18nKey: 'menu.access_agent_site', link: '/Home' }], icon: 'home' },

      },
      // {
      //   path: '/Credit',
      //   component: () => import('pages/Credit.vue'),
      //   meta: {
      //     breadcrumb: [
      //       { name: '首頁', link: '/' },
      //       { name: '額度上分審核', link: '/Credit' },
      //     ],
      //   },
      // },
      // {
      //   path: '/Profile',
      //   component: () => import('pages/UserProfile.vue'),
      //   meta: {
      //     breadcrumb: [
      //       { name: '首頁', link: '/' },
      //       { name: '個人資料', link: '/Profile' },
      //     ],
      //   },
      // },
      {
        path: '/AccountManagement',
        redirect: '/AccountManagement/BackofficeAccount',
        meta: { breadcrumb: [{ name: '帳號管理', i18nKey: 'menu.access_agent_site', link: '/' },], icon: 'person' },
        children: [
          {
            path: '/AccountManagement/BackofficeAccount',
            component: () => import('pages/AccountManagement/BackofficeAccount/BackofficeAccount.vue'),
            meta: { breadcrumb: [{ name: '帳號管理', i18nKey: 'menu.access_agent_site', link: '/' }, { name: '後台帳號', i18nKey: 'menu.access_agent_site', link: '/AccountManagement/BackofficeAccount' }], icon: 'insert_chart' },
          },
          {
            path: '/AccountManagement/PermissionSetting',
            component: () => import('pages/AccountManagement/PermissionSetting/PermissionSetting.vue'),
            meta: { breadcrumb: [{ name: '帳號管理', i18nKey: 'menu.access_agent_site', link: '/' }, { name: '權限設定', i18nKey: 'menu.access_agent_site', link: '/AccountManagement/PermissionSetting' }], icon: 'article' },
          },
          {
            path: '/AccountManagement/UserActionLog',
            component: () => import('pages/AccountManagement/UserActionLog/UserActionLog.vue'),
            meta: { breadcrumb: [{ name: '帳號管理', i18nKey: 'menu.access_agent_site', link: '/' }, { name: '操作記錄', i18nKey: 'menu.access_agent_site', link: '/AccountManagement/UserActionLog' }], icon: 'article' },
          },
        ],
      },
      // {
      //   path: '/TicketManagement',
      //   redirect: '/TicketManagement/RealTimeData',
      //   meta: { breadcrumb: [{ name: '工單管理', link: '/' },], icon: 'receipt_long' },
      //   children: [
      //     {
      //       path: '/TicketManagement/RealTimeData',
      //       component: () => import('pages/TicketManagement/RealTimeData/Index.vue'),
      //       meta: { breadcrumb: [{ name: '工單管理', link: '/' }, { name: '即時數據', link: '/TicketManagement/RealTimeData' }], icon: 'insert_chart' },
      //     },
      //     {
      //       path: '/TicketManagement/TicketList',
      //       component: () => import('pages/TicketManagement/TicketList/TicketList.vue'),
      //       meta: { breadcrumb: [{ name: '工單管理', link: '/' }, { name: '工單列表', link: '/TicketManagement/TicketList' }], icon: 'article' },
      //     },
      //   ],
      // },
      {
        path: '/Product',
        redirect: '/Product/ProductSwitch',
        meta: { breadcrumb: [{ name: '產品', link: '/' },], icon: 'widgets' },
        children: [
          {
            path: '/Product/ProductSwitch',
            component: () => import('pages/Product/ProductSwitch.vue'),
            meta: { breadcrumb: [{ name: '產品', link: '/' }, { name: '產品開關', link: '/Product/ProductSwitch' }], icon: 'toggle_on' },
          },
          {
            path: '/Product/GameEntranceSettings',
            component: () => import('pages/Product/GameEntranceSettings.vue'),
            meta: { breadcrumb: [{ name: '產品', link: '/' }, { name: '遊戲入口設置', link: '/Product/GameEntranceSettings' }], icon: 'construction' },
          },
          {
            path: '/Product/ProductMaintenanceSettings',
            component: () => import('pages/Product/ProductMaintenanceSettings.vue'),
            meta: { breadcrumb: [{ name: '產品', link: '/' }, { name: '產品維護設置', link: '/Product/ProductMaintenanceSettings' }], icon: 'settings' },
          }
        ],
      },
      {
        path: '/GeneralAgencyManagement',
        component: () => import('pages/GeneralAgencyManagement/GeneralAgencyManagement.vue'),

        meta: {
          breadcrumb: [
            { name: '首頁', link: '/' },
            { name: '總代管理', link: '/GeneralAgencyManagement' },
          ], icon: 'supervised_user_circle'
        },
      },
      {
        path: '/AgencyOperationsManagement',
        component: () => import('pages/AgencyOperationsManagement/AgencyOperationsManagement.vue'),
        meta: {
          breadcrumb: [
            { name: '首頁', link: '/' },
            { name: '代理營運管理', link: '/AgencyOperationsManagement' },
          ], icon: 'manage_accounts'
        },
      },
      // {
      //   path: '/Tables',
      //   component: () => import('pages/Tables.vue'),
      //   meta: {
      //     breadcrumb: [
      //       { name: '首頁', link: '/' },
      //       { name: 'Table模板', link: '/Tables' },
      //     ],
      //   },
      // },
      // {
      //   path: '/Contact',
      //   component: () => import('pages/Contact.vue'),
      //   meta: {
      //     breadcrumb: [
      //       { name: '首頁', link: '/' },
      //       { name: '聯絡人', link: '/Contact' },
      //     ],
      //   },
      // },
      // {
      //   path: '/Checkout',
      //   component: () => import('pages/Checkout.vue'),
      //   meta: {
      //     breadcrumb: [
      //       { name: '首頁', link: '/' },
      //       { name: '購物車', link: '/Checkout' },
      //     ],
      //   },
      // },
      // {
      //   path: '/Charts',
      //   component: () => import('pages/Charts.vue'),
      //   meta: {
      //     breadcrumb: [
      //       { name: '首頁', link: '/' },
      //       { name: '圖表', link: '/Charts' },
      //     ],
      //   },
      // },
      // {
      //   path: '/Calendar',
      //   component: () => import('pages/Calendar.vue'),
      //   meta: {
      //     breadcrumb: [
      //       { name: '首頁', link: '/' },
      //       { name: '行事曆', link: '/Calendar' },
      //     ],
      //   },
      // },
      {
        path: '/CashFlow',
        component: () => import('pages/CashFlow/CashFlow.vue'),
        meta: {
          breadcrumb: [
            { name: '首頁', link: '/' },
            { name: '金流管理', link: '/CashFlow' },
          ], icon: 'payments',
        },
      },
      {
        path: '/Announcement',
        component: () => import('pages/Announcement/index.vue'),
        meta: {
          breadcrumb: [
            { name: '首頁', link: '/' },
            { name: '公告管理', link: '/Announcement' },
          ], icon: 'campaign',
        },
      },
      {
        path: '/Report',
        redirect: '/Report/CashReport',
        meta: { breadcrumb: [{ name: '報表', link: '/Report' },], icon: 'insert_chart' },
        children: [

          {
            path: '/Report/CashReport',
            component: () => import('pages/Reports/CashReport.vue'),
            meta: { breadcrumb: [{ name: '報表', link: '/Report' }, { name: '現金報表', link: '/Report/CashReport' }], icon: 'account_balance_wallet' },
          },
          {
            path: '/Report/DepositReport',
            component: () => import('pages/Reports/DepositReport.vue'),
            meta: { breadcrumb: [{ name: '報表', link: '/Report' }, { name: '存款紀錄查詢', link: '/Reports/DepositReport' }], icon: 'monetization_on' },
          },
          {
            path: '/Report/WithdrawalReport',
            component: () => import('pages/Reports/WithdrawalReport.vue'),
            meta: { breadcrumb: [{ name: '報表', link: '/Report' }, { name: '出款紀錄查詢', link: '/Report/WithdrawalReport' }], icon: 'credit_card' },
          },
          {
            path: '/Report/ProductBetReport',
            component: () => import('pages/Reports/ProductBetReport.vue'),
            meta: { breadcrumb: [{ name: '報表', link: '/Report' }, { name: '產品投注報表', link: '/Report/ProductBetReport' }], icon: 'inventory' },
          },
          {
            path: '/Report/MasterAgentBetReport',
            component: () => import('pages/Reports/MasterAgentBetReport.vue'),
            meta: { breadcrumb: [{ name: '報表', link: '/Report' }, { name: '總代投注報表', link: '/MasterAgentBetReport' }], icon: 'attach_money' },
          },
          {
            path: '/Report/BetReport',
            component: () => import('pages/Reports/BetReport.vue'),
            meta: { breadcrumb: [{ name: '報表', link: '/Report' }, { name: '投注紀錄查詢', link: '/Report/BetReport' }], icon: 'attach_money' },
          },
          {
            path: '/Report/UserReport',
            component: () => import('pages/Reports/UserReport.vue'),
            meta: { breadcrumb: [{ name: '報表', link: '/Report' }, { name: '用戶報表', link: '/Report/UserReport' }], icon: 'people' },
          },
        ],
      },
      {
        path: '/DocumentDownload',
        component: () => import('pages/DocumentDownload/index.vue'),
        meta: {
          breadcrumb: [
            { name: '首頁', link: '/' },
            { name: '文檔下載', link: '/DocumentDownload' },
          ], icon: 'description',
        },
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/Error404.vue'),
  },
  {
    path: '/Mail',
    component: () => import('layouts/Mail.vue'),
  },
  {
    path: '/Maintenance',
    component: () => import('pages/Maintenance.vue'),
  },
  {
    path: '/Login',
    name: 'Login',
    component: () => import('pages/Login.vue'),
  },
  {
    path: '/MemberCenter',
    name: 'MemberCenter',
    component: () => import('pages/MemberCenter/index.vue'),
  },
];

export default routes;
