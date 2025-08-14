<template>
  <SubPage :action-label-i18n-key="'btn.add'" class="q-mt-xl" :custom-back-func="onBackTo" />
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.add_member_notice") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>
        <announcement></announcement>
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
  import type * as Request from "@/api/request.type"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { addMemberAnnouncement } from "@/api/announcement"
  import SubPage from "layouts/SubPage/Index.vue"
  import announcement from "./component/announcement.vue"
  import { storeToRefs } from "pinia"
  import { useMemberAnnouncement } from "@/stores/memberAnnouncement"

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()
  const memberAnnouncementStore = useMemberAnnouncement()
  const { memberAnnouncementItem: form } = storeToRefs(memberAnnouncementStore)
  function goBack() {
    router.back()
  }

  function onCancel() {
    router.back()
  }
  onMounted(async () => {
    await memberAnnouncementStore.initMemberAnnouncementItem()
  })
  const $q = useQuasar()
  const isLoading = ref(false)
  async function onSubmit() {
    console.log(form.value)

    if (form.value.start_time === "" || form.value.end_time === "") {
      errorMsg("error_msg.please_enter_date")
      return
    }
    if (!validateLanguages(form.value.details)) return

    if (form.value.member_mode === "true") {
      form.value.target_member_ids = [-1]
    } else {
      form.value.target_member_ids = form.value.show_member_ids
    }
    const { code, msg } = await addMemberAnnouncement(form.value)
    if (code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.add_success"),
        position: "top",
        timeout: 1000
      })
      onBackTo()
      return
    } else {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 1000
      })
    }
  }
  const validateLanguages = (array: { lang: string; title?: string }[]) => {
    const missingItem = array.find((item: { lang: string; title?: string }) => !item.title)
    if (missingItem) {
      $q.notify({
        type: "negative",
        message: `${t("common.please_enter_title")} (${missingItem.lang})`,
        position: "top",
        timeout: 1000
      })
      return false
    }
    return true
  }
  function errorMsg(msg: string) {
    $q.notify({
      type: "negative",
      message: t(msg),
      position: "top",
      timeout: 1000
    })
  }
  function onBackTo() {
    /*const { start, end } = route.query
    router.push({
      name: "MemberAnnouncementList",
      query: {
        start,
        end
      }
    })*/
    router.back()
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  .p_select {
    display: flex;
    span {
      align-items: center;
      display: flex;
      margin-right: 15px;
    }
    ::v-deep(.q-select) {
      width: 55%;
    }
  }

  .bg-transparent {
    box-shadow: none;
    background-color: transparent;
  }

  .flex-column {
    display: flex;
    flex-direction: column;
  }

  .imgUpload {
    margin: 0 auto;
    max-width: 450px;
  }
</style>
