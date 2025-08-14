<template>
  <SubPage :action-label-i18n-key="'btn.add'" class="q-mt-xl" :custom-back-func="onBackTo" />

  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <q-card-section>
          <div class="text-h5 text-bold text-dark">{{ $t("common.editorial_member_notice") }}</div>
        </q-card-section>
        <q-card-section>
          <q-separator />
        </q-card-section>

        <announcement v-if="!spinShow"></announcement>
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
  import { getMemberAnnouncementDetail, updateMemberAnnouncement } from "@/api/announcement"
  import SubPage from "layouts/SubPage/Index.vue"
  import announcement from "./component/announcement.vue"
  import { storeToRefs } from "pinia"
  import { useMemberAnnouncement } from "@/stores/memberAnnouncement"
  import { useSearch } from "@/hook/useSearch"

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
  const { search, spinShow, isSuccess, tableData } = useSearch(getMemberAnnouncementDetail)

  onMounted(async () => {
    await memberAnnouncementStore.initMemberAnnouncementItem()
    const id = route.params.id as string
    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        let data = tableData.value
        form.value.type = data.type
        form.value.start_time = data.start_time
        form.value.end_time = data.end_time
        if (data.target_member_ids[0] === -1) {
          form.value.member_mode = "true"
        } else {
          form.value.member_mode = "false"
          form.value.show_member_ids = data.target_member_ids
        }

        type DataItem = { lang: string; title: string; content: string }
        const data1Dict: { [key: string]: DataItem } = form.value.details.reduce(
          (acc, item: { lang: Request.MemberLevelLangTitle }) => {
            acc[item.lang] = item
            return acc
          },
          {}
        )
        Object.keys(data.detail).forEach((lang) => {
          if (data1Dict[lang]) {
            data1Dict[lang].title = data.detail[lang].title
            data1Dict[lang].content = data.detail[lang].content
          } else {
            // 如果不存在该语言，则添加新对象
            form.value.details.push({
              lang,
              title: data.detail[lang].title,
              content: data.detail[lang].content
            })
          }
        })
        console.log(form.value)
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })
  const $q = useQuasar()
  const isLoading = ref(false)
  async function onSubmit() {
    console.log(form.value)
    form.value.id = parseInt(route.params.id as string)
    if (form.value.start_time === "" || form.value.end_time === "") {
      errorMsg("error_msg.please_enter_date")
      return
    }
    if (form.value.member_mode === "true") {
      form.value.target_member_ids = [-1]
    } else {
      form.value.target_member_ids = form.value.show_member_ids
    }

    const { code, msg } = await updateMemberAnnouncement(form.value)
    if (code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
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

  function errorMsg(msg: string) {
    $q.notify({
      type: "negative",
      message: t(msg),
      position: "top",
      timeout: 1000
    })
  }
  function onBackTo() {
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
