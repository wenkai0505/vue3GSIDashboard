/* eslint-disable */

import { type QTableProps } from "quasar"

// Forces TS to apply `@quasar/app-vite` augmentations of `quasar` package
// Removing this would break `quasar/wrappers` imports as those typings are declared
//  into `@quasar/app-vite`
// As a side effect, since `@quasar/app-vite` reference `quasar` to augment it,
//  this declaration also apply `quasar` own
//  augmentations (eg. adds `$q` into Vue component context)
/// <reference types="@quasar/app-vite" />

declare module "quasar" {
  interface CustomQTableProps extends QTableProps {
    columns: CustomColumn[] | undefined
  }

  interface CustomColumn {
    name: string
    label: string
    field: string
    required?: boolean
    align?: "left" | "right" | "center"
    sortable?: boolean
    sort?: (a: any, b: any, rowA: any, rowB: any) => number
    rawSort?: (a: any, b: any, rowA: any, rowB: any) => number
    sortOrder?: "ad" | "da"
    format?: (val: any, row: any) => any
    style?: string | ((row: any) => string)
    classes?: string | ((row: any) => string)
    headerStyle?: string
    headerClasses?: string

    /** 此欄位是否需要計算本頁小計 */
    useSubTotalColumn?: boolean

    /** 此欄位對應的小計欄位名 (若小計資料由API來時使用，各個小計欄位將不進行運算) */
    subTotalColumn?: string

    /** 此欄位對應的總計欄位名 */
    totalColumn?: string

    /** 數值前綴文字 (i18n key) */
    prependStringI18nKey?: string

    /** 數值後綴文字 (i18n key) */
    appendStringI18nKey?: string
  }
}
