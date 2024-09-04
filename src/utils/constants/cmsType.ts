export enum Enums {
  /** 首頁 */
  HOME = 1,

  /** NavigationBar */
  NAVIGATION_BAR = 2,

  /** Menu */
  MENU = 3,

  /** H5置底選單 */
  H5_BOTTOM_MENU = 4,

  /** 網站說明頁 */
  WEBSITE_INFORMATION = 5,

  /** Footer設置 */
  FOOTER_SETTINGS = 6
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.HOME]: "menu.home",
  [Enums.NAVIGATION_BAR]: "menu.navigationBar",
  [Enums.MENU]: "menu.menu",
  [Enums.H5_BOTTOM_MENU]: "menu.h5BottomMenu",
  [Enums.WEBSITE_INFORMATION]: "menu.webIntroduction",
  [Enums.FOOTER_SETTINGS]: "menu.footerSetting"
}

export const RouterName: Record<Enums, string> = {
  [Enums.HOME]: "CmsHome",
  [Enums.NAVIGATION_BAR]: "CmsNavigationBar",
  [Enums.MENU]: "CmsMenu",
  [Enums.H5_BOTTOM_MENU]: "CmsH5FooterMenu",
  [Enums.WEBSITE_INFORMATION]: "CmsWebIntroduction",
  [Enums.FOOTER_SETTINGS]: "CmsFooterSetting"
}
