<template>
  <q-splitter v-model="splitterModel" horizontal separator-class="hidden">
    <template #after>
      <q-form>
        <q-card class="q-pa-md bg-transparent" flat>
          <q-card-section class="row q-gutter-xl q-pa-none">
            <div>
              <div>遊戲大廳開啟方式</div>
              <q-select
                v-model="form.open_lobby_mode"
                :options="openLobbyModeDropdownList"
                class="select-open-lobby"
                dense
                emit-value
                map-options
                square
              />
            </div>
            <div class="q-pl-xl">
              <div>啟用出款密碼</div>
              <div class="enable">
                <q-toggle
                  v-model="form.require_withdrawal_password"
                  :color="form.require_withdrawal_password ? 'positive' : 'negative'"
                  :false-value="WITHDRAWAL_PASSWORD.Enums.NoRequire"
                  :true-value="WITHDRAWAL_PASSWORD.Enums.Require"
                  stack-label
                  size="xl"
                  :label="form.require_withdrawal_password ? $t('common.enable') : $t('common.disable')"
                />
              </div>
            </div>
          </q-card-section>
          <div>{{ openLobbyModeDropdownList }}</div>
        </q-card>
      </q-form>
    </template>
  </q-splitter>
</template>

<script lang="ts" setup>
  import { ref, reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { WITHDRAWAL_PASSWORD, OPEN_LOBBY_MODE } from "src/utils/constants"
  import { useCommon } from "src/hook/useCommon"
  import type * as Request from "src/api/request.type"

  const { t } = useI18n()
  const { stringEnumToArray } = useCommon()
  // 活動類型
  const openLobbyModeDropdownList = computed(() =>
    stringEnumToArray(OPEN_LOBBY_MODE.Enums).map((e) => {
      return {
        label: t(OPEN_LOBBY_MODE.I18nKeys[e as OPEN_LOBBY_MODE.Enums]),
        value: e
      }
    })
  )
  const splitterModel = ref(100)
  const form = reactive<Request.PutSettings>({
    require_withdrawal_password: WITHDRAWAL_PASSWORD.Enums.NoRequire,
    customer_support_links: {
      live_chat: {
        url: "",
        enable: false
      },
      line: {
        url: "",
        enable: false
      },
      telegram: {
        url: "",
        enable: false
      }
    },
    open_lobby_mode: OPEN_LOBBY_MODE.Enums.NEW_TAB
  })
</script>

<style lang="scss" scoped>
  @import "../../../css/_variable.sass";
  .select-open-lobby {
    width: 18.75rem;
  }
  .enable {
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 30px;
  }
</style>
