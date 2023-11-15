<template>
  <q-layout>
    <q-page-container>
      <q-page class="flex bg-image flex-center">
        <q-card
          v-bind:style="$q.screen.lt.sm ? { width: '80%' } : { width: '30%' }"
        >
          <q-card-section>
            <q-avatar size="103px" class="absolute-center shadow-10">
              <img src="https://cdn.quasar.dev/img/avatar.png" />
            </q-avatar>
          </q-card-section>
          <q-card-section>
            <div class="text-center q-pt-lg">
              <div class="col text-h6 ellipsis">Efinity 後台管理系統</div>
            </div>
          </q-card-section>
          <q-card-section>
            <q-form
              @submit.prevent.stop="onSubmit"
              @reset="onReset"
              class="q-gutter-md"
            >
              <q-input
                ref="usernameRef"
                filled
                v-model="loginData.username"
                label="帳號"
                lazy-rules
                :rules="[(val) => !!val || '不得為空']"
              />

              <q-input
                ref="passwordRef"
                type="password"
                filled
                v-model="loginData.password"
                label="密碼"
                lazy-rules
                :rules="[(val) => !!val || '不得為空']"
              />
              <q-toggle v-model="accept" label="機器人驗證" />
              <div>
                <q-btn
                  label="登入"
                  type="submit"
                  color="primary"
                  :disable="!accept"
                  :loading="loading"
                />
                <q-btn
                  label="取消"
                  type="reset"
                  color="primary"
                  flat
                  class="q-ml-sm"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script>
import { defineComponent, ref, reactive } from 'vue';
import { login } from '../api/login.ts';
import { useQuasar } from 'quasar';
// import { useUserInfoStore } from 'stores/userInfoStore';
// import { useRouterStore } from 'stores/routerStore';
import { useRouter } from 'vue-router';

export default defineComponent({
  name: 'login-page',
  setup() {
    const $q = useQuasar();
    let accept = ref(false);
    const usernameRef = ref(null);
    const passwordRef = ref(null);

    let router = useRouter();
    let loading = ref(false);
    let loginData = reactive({
      agent_code: 'admin',
      username: '',
      password: '',
    });
    const onSubmit = async () => {
      // const userInfoStore = useUserInfoStore()
      // let { userInfo } = storeToRefs(store)
      usernameRef.value.validate();
      passwordRef.value.validate();

      if (usernameRef.value.hasError || passwordRef.value.hasError) {
        return $q.notify({
          color: 'red-5',
          textColor: 'white',
          icon: 'warning',
          message: '驗證有誤',
        });
      }
      loading.value = true;
      await login(loginData)
        .then(async (res) => {
          if (res.code === 0) {
            const resData = res.data;
            sessionStorage.setItem('token', resData.token);
            loading.value = false;
            router.push({ name: 'Home' });
          } else {
            debugger;
            $q.notify({
              color: 'red-5',
              textColor: 'white',
              icon: 'warning',
              message: res.message,
            });
            loading.value = false;
          }
        })
        .catch((err) => {
          $q.notify({
            color: 'red-5',
            textColor: 'white',
            icon: 'warning',
            message: err.message,
          });
          loading.value = false;
        });
      // 登入後帶入的使用者基本資料, 先塞假資料
      // updatedUserInfo({
      //   username: '代理帳號',
      //   account: 'Blues',
      //   token: '',
      //   userId: 12,
      //   menuList: []
      // })
    };

    const onReset = () => {
      loginData.username = null;
      loginData.password = null;

      usernameRef.value.resetValidation();
      passwordRef.value.resetValidation();
    };

    return {
      accept,
      usernameRef,
      passwordRef,
      onSubmit,
      onReset,
      loading,
      loginData,
    };
  },
});
</script>

<style>
.bg-image {
  background-image: linear-gradient(135deg, #7028e4 0%, #e5b2ca 100%);
}
</style>
