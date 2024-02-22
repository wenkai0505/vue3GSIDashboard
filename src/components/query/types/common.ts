import * as CONSTANTS from "@/utils/constants"

export type IQueryConfig = {
  everyColumnsClass?: string;
  submitOnLoaded?: boolean;
  allowSameSubmit?: boolean;
  useReset?: boolean;
  usePagination?: boolean;
  useDatePicker?: boolean;
  customDateTimeLabelI18nKey?: string;
  [key: string]: boolean | string | undefined; // 添加索引签名
};

export type IQueryParams = {
  sort: string;
  sort_by: any; // 修改为any类型
  ip?: string;
  product_name?: string;
  product_type?: string;
  dateType: any[]; // 修改为any类型数组
  member_account?: string;
  general_agent_account?: string;
  status?: any; // 修改为any类型
  deposit_status?: any; // 修改为any类型
  withdraw_status?: any; // 修改为any类型
  account_flow_type?: any; // 修改为any类型
  member_frozen_status?: any; // 修改为any类型
  recommender?: string;
  member_tag?: number;
  member_tag_type?: number;
  email?: string;
  member_level?: number;
  deposit_number?: string;
  withdraw_number?: string;
  start?: number;
  end?: number;
  types?: number[];
  currency?: string;
  quotaType?: any; // 修改为any类型
  orderNumber?: string;
  quotaModifyReason?: any; // 修改为any类型
  name?: string;
  phone?: string;
  permission_level?: number;
  page_log_list?: any; // 修改为any类型
  keyword?: string;
  stop_or_enable?: number;
  account_status?: string;
  master_agent_name?: string;
  general_agent?: string;
  agent_account?: string;
  frontend_status?: number;
  agent_status?: number;
  product?: string;
  gameName?: string;
  eventName?: string;
  eventType?: any; // 修改为any类型
  distributionStatus?: any; // 修改为any类型
  monitoring_type?: string;
  reward_type?: number;
  transaction_number?: string;
  site_operation?: number;
  agent_name?: string;
  payer_name?: string;
  fund_method?: number;
  service?: number;
  agents?: number;
  commissionName?: string;
  payment_type?: number;
  save_status?: number;
  first_deposit?: number;
  tier_when_depositing?: number;
  payer?: number;
  operator?: number;
  withdrawal_number?: string;
  tier_when_withdrawal?: number;
  account?: string;
  bet_number?: string;
  commission_group?: number;

  [key: string]: string | number | any | undefined; // 添加字符串索引签名并使用any类型
};
