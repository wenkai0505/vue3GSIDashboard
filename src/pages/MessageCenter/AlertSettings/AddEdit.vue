<template>
  <div class="q-pl-md q-pt-md q-pr-md">
    <SubPage action-label-i18n-key="btn.add" />
  </div>

  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("menu.referral_commission_setup") }}</div>
        </q-card-section>
        <q-card-section class="q-pa-none">
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pa-none">
          <div class="row items-center q-pt-lg q-pl-md">
            <div class="q-mr-md text-bold">{{ $t("table_header.currency") }}</div>
            <div class="text-bold row items-center edit-input">
              <q-select
                v-model="formData.currency_id"
                :options="queryStore.currencyList"
                class="edit-select"
                outlined
                dense
                emit-value
                map-options
                standout="bg-white text-black"
                :option-label="(item) => (item && item.label ? $t(`${item.label}`) : item.value)"
              />
            </div>
          </div>
          <div class="row items-center q-pt-lg q-pl-md">
            <div class="q-mr-md text-bold">{{ $t("table_header.alert_interval") }}</div>
            <div class="text-bold row items-center edit-input">
              <q-select
                v-model="formData.alert_interval"
                :options="[
                  { label: t('edit_form.daily'), value: 0 },
                  { label: t('edit_form.realtime'), value: 1 }
                ]"
                class="edit-select"
                outlined
                dense
                map-options
                standout="bg-white text-black"
              />
              <template v-if="formData.alert_interval === 0">
                <q-select
                  v-model="formData.alert_interval_hour"
                  :options="hourOptions"
                  outlined
                  dense
                  map-options
                  standout="bg-white text-black "
                  class="q-ml-md"
                />
                <span class="q-ml-sm q-mr-sm">:</span>
                <q-select
                  v-model="formData.alert_interval_sec"
                  :options="minuteOptions"
                  outlined
                  dense
                  map-options
                  standout="bg-white text-black"
                />
              </template>
            </div>
          </div>
          <div class="row items-center q-pt-lg q-pl-md">
            <div class="q-mr-md text-bold">{{ $t("table_header.alert_lower_limit") }}</div>
            <div class="text-bold row items-center edit-input">
              <q-input
                type="number"
                v-model.trim="formData.alert_lower_limit"
                outlined
                dense
                class="edit-select"
                standout="bg-white text-black"
              />
            </div>
          </div>
          <div class="row items-center q-pt-lg q-pl-md">
            <div class="q-mr-md text-bold">{{ $t("table_header.alert_upper_limit") }}</div>
            <div class="text-bold row items-center edit-input">
              <q-input
                type="number"
                v-model.trim="formData.alert_upper_limit"
                outlined
                dense
                class="edit-select"
                standout="bg-white text-black"
              />
            </div>
          </div>
        </q-card-section>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref, onMounted } from "vue"
  import { useRouter } from "vue-router"
  import { useQueryStore } from "@/stores/queryStore"
  import SubPage from "layouts/SubPage/Index.vue"
  import { useI18n } from "vue-i18n"
  import { useRoute } from "vue-router"

  import type { GetReferralCommissionSettingList } from "@/api/request.type"
  const router = useRouter()
  const route = useRoute()
  const queryStore = useQueryStore()
  const { t } = useI18n()
  const id = computed(() => Number(route.params.id) || 0)

  const formData = ref({
    currency_id: 0,
    alert_interval: 0,
    alert_interval_hour: 0,
    alert_interval_sec: 0,
    alert_lower_limit: 0,
    alert_upper_limit: 0
  })
  const hourOptions = Array.from({ length: 25 }, (b, i) => {
    const label = i.toString().padStart(2, "0")
    return { label, value: i }
  })
  const minuteOptions = Array.from({ length: 60 }, (b, i) => ({
    label: i.toString().padStart(2, "0"),
    value: i
  }))
  onMounted(async () => {
    await queryStore.getCurrencyList()
    formData.value.currency_id = queryStore.currencyList[0].value
    if (id.value) {
      //await handleGetCmsDetail(cmsId.value)
    } else {
      //initCmsForm(CMS_TYPE.Enums.HOME)
    }
  })
</script>

<style lang="scss" scoped>
  .edit-input {
    width: 75%;
    .edit-select {
      width: 40%;
    }
  }
</style>
