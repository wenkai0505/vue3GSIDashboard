import { defineStore } from 'pinia';
import { reactive } from 'vue';

// 往後所有state型別定義都固定以此方式命名(stateType)
interface stateType {
  [key: string]: any;
  username: string;
  account: string;
  token: string;
  userId: number;
}

export const useUserInfoStore = defineStore('userInfo', () => {
  const userInfo: stateType = reactive({
    username: '管理員',
    account: 'admin',
    token: '',
    userId: 0,
    menuList: [],
  });

  const updatedUserInfo = (data: [], attr: any = '') => {
    if (attr === '') {
      for (const key in data) {
        userInfo[key] = data[key];
      }
    } else userInfo[attr] = data[attr];
  };

  return { userInfo, updatedUserInfo };
});
