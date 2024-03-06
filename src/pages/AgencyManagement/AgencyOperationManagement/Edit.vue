<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.agent_information") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <div class="text-h6 text-bold">{{ $t("common.agent_information") }}</div>
        </q-card-section>
        <q-card-section class="q-pt-xs">
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-input v-model="form.agent_code" outlined readonly stack-label :label="$t('table_header.agent_ID')" />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.display_name"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.agent_account')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.password"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.password')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.confirm_password"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.confirm_password')"
              />
            </div>
            <div class="col-4">
              <q-input
                v-model="form.title"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.agent_name')"
              />
            </div>
            <div class="col-4">
              <q-input
                v-model="form.contact"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('common.contact_person')"
              />
            </div>
            <div class="col-4">
              <q-input
                v-model="form.mobile"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('query_params.phone')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.email"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.email')"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.remark"
                outlined
                stack-label
                :loading="spinShow"
                :label="$t('table_header.remark')"
              />
            </div>

            <div class="col-4">
              <span>{{ $t("table_header.enable_or_disable") }}</span>
              <div class="enable">
                <q-toggle
                  v-model="form.enabled"
                  :color="form.enabled ? 'positive' : 'negative'"
                  :false-value="false"
                  :true-value="true"
                  stack-label
                  map-options
                  :loading="spinShow"
                  :label="form.enabled ? $t('common.enable') : $t('common.disable')"
                />
              </div>
            </div>
            <div class="col-4">
              <span style="display: block">{{ $t("table_header.status") }}</span>
              <q-btn-toggle
                v-model="form.is_ban"
                toggle-color="main-color"
                map-options
                :options="[
                  { label: t('common.un_frozen'), value: false },
                  { label: t('common.frozen'), value: true }
                ]"
              />
            </div>
            <div class="col-4">
              <span style="display: block">{{ $t("table_header.status") }}</span>
              <q-btn-toggle
                v-model="form.isbinding"
                toggle-color="main-color"
                map-options
                :options="[
                  { label: t('common.binding'), value: false },
                  { label: t('common.not_bound'), value: true }
                ]"
              />
            </div>
            <!--<div class="col-4 col-md-3 col-lg-auto">
              <q-toggle
                v-model="form.binding"
                :color="form.binding ? 'negative' : 'positive'"
                :false-value="0"
                :true-value="1"
                keep-color
                stack-label
                :loading="spinShow"
                :label="form.binding ? $t('common.binding') : $t('common.not_bound')"
              />
            </div>-->
          </div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <CurrencyTags />
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <q-card-section class="q-pb-xs">
          <SelectAllOptionGroup
            :parent-value="form.productTag"
            :group-options="productTag"
            :title="$t('table_header.product_setting')"
            @update:parentValue="handelproductTag"
          />
        </q-card-section>
        <q-card-actions class="q-py-md" align="center">
          <q-btn outline color="main-color" class="btnCancel q-mr-md" @click="onCancel">
            {{ $t("btn.cancel") }}
          </q-btn>
          <q-btn color="main-color" class="btnSubmit" :loading="isLoading" @click="onSubmit">{{
            $t("btn.check")
          }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"

  import { useSearch } from "@/hook/useSearch"

  import { GetAgencyManagementDetail } from "@/api/agencyManagement"

  import type { agencyManagementListItem } from "@/api/response.type"
  import CurrencyTags from "@/pages/Promotion/PromotionSetting/component/CurrencyTags.vue"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

  const form = reactive<agencyManagementListItem>({
    id: 0,
    agent_code: "",
    parent_id: 0,
    display_name: "",
    password: "",
    confirm_password: "",
    layer_id: 0,
    title: "",
    contact: "",
    mobile: "",
    email: "",
    remark: "",
    enabled: true,
    is_ban: true,
    is_running: true,
    isbinding: true,
    created_at: "",
    user_id: 0,
    currency_ids: [],
    productTag: []
  })

  function goBack() {
    router.back()
  }
  const productTag = computed(() => [
    { label: "WOW", value: 0 },
    { label: "PG", value: 1 },
    { label: "PP", value: 2 },
    { label: "JDB", value: 3 },
    { label: "TB", value: 4 },
    { label: "CQ9", value: 5 }
  ])

  const { search, spinShow, isSuccess, tableData } = useSearch(GetAgencyManagementDetail)

  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        /*if (!isSuccess.value) {
          goBack()
        }*/

        form.agent_code = tableData.value.agent_code
        form.parent_id = tableData.value.parent_id
        form.display_name = tableData.value.display_name
        form.password = tableData.value.password
        form.layer_id = tableData.value.layer_id
        form.title = tableData.value.title
        form.contact = tableData.value.contact
        form.mobile = tableData.value.mobile
        form.email = tableData.value.email
        form.remark = tableData.value.remark
        form.enabled = tableData.value.enabled
        form.is_running = tableData.value.is_running
        form.created_at = tableData.value.created_at
        form.user_id = tableData.value.user_id
        form.currency_ids = tableData.value.currency_ids
        form.is_ban = tableData.value.is_ban
        form.isbinding = tableData.value.isbinding
        form.productTag = tableData.value.productTag
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        //goBack()
      })
  })
  const handelproductTag = (value: []) => {
    form.productTag = value
  }

  function onCancel() {
    router.push({ name: "AgencyOperationManagementList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  function onSubmit() {
    isLoading.value = true
    $q.notify({
      type: "positive",
      message: t("message.edit_success"),
      position: "top",
      timeout: 300
    })

    setTimeout(() => {
      router.push({ name: "AgencyOperationManagementList" })
      isLoading.value = false
    }, 500)
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  .enable {
    width: 47%;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
  .q-btn-group {
    box-shadow: none;
    border: 1px solid #6e39cb;
  }
</style>
