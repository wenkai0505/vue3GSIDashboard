<template>
  <SubPage :action-label-i18n-key="message" class="q-mt-md" :custom-back-func="onBackTo" />

  <div class="q-pa-md">
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-12 q-pb-lg">
        <p class="text-subtitle2">{{ $t("table_header.kol_analysis") }}({{ analysis_info.kol.account }})</p>
        <q-markup-table square separator="none" class="q-mt-md">
          <thead>
            <tr>
              <th>{{ $t("table_header.account") }}</th>
              <th>{{ $t("table_header.followers_count") }}</th>
              <th>{{ $t("table_header.posts_count") }}</th>
              <th>{{ $t("table_header.reach") }}</th>
              <th>{{ $t("table_header.impressions") }}</th>
              <th>{{ $t("table_header.engagement_rate") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ analysis_info.kol.account }}</td>
              <td>{{ moneyFormat(analysis_info.kol.following) }}</td>
              <td>{{ moneyFormat(analysis_info.kol.posts) }}</td>
              <td>{{ moneyFormat(analysis_info.reach_count) }}</td>
              <td>{{ moneyFormat(analysis_info.impression) }}</td>
              <td>{{ analysis_info.engagement_rate }}%</td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
      <div class="col-12 col-md-12 q-pb-lg">
        <p class="text-subtitle2">
          {{ $t("table_header.post_performance_analysis") }}({{ analysis_info.kol.account }})
        </p>
        <q-markup-table square separator="none" class="q-mt-md">
          <thead>
            <tr>
              <th>{{ $t("table_header.date") }}</th>
              <th>{{ $t("table_header.post_likes") }}</th>
              <th>{{ $t("table_header.number_of_comments") }}</th>
              <th>{{ $t("table_header.reach") }}</th>
              <th>{{ $t("table_header.operate") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, keys) in posts" :key="keys">
              <td>{{ parseDate(item.date) }}</td>
              <td>{{ item.like_count }}</td>
              <td>{{ item.comment_count }}</td>
              <td>{{ item.reach_count }}</td>
              <td>
                <q-btn flat fab-mini color="blue cursor-pointer" @click="onView(item.post_id)">
                  {{ $t("btn.view_post") }} </q-btn
                ><q-btn flat fab-mini color="red cursor-pointer" @click="onDelete(item.post_id)">
                  {{ $t("btn.delete_post") }}
                </q-btn>
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
      <div class="col-12 col-md-12 q-pb-lg">
        <p class="text-subtitle2">
          {{ $t("table_header.post_performance_analysis") }}({{ analysis_info.kol.account }})
        </p>
        <q-markup-table square separator="none" class="q-mt-md">
          <thead>
            <tr>
              <th>{{ $t("table_header.follower_account") }}</th>
              <th>{{ $t("table_header.account_name") }}</th>
              <th>{{ $t("table_header.ai_replies") }}</th>
              <th>{{ $t("table_header.follower_messages") }}</th>
              <th>{{ $t("table_header.operate") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, keys) in chats" :key="keys">
              <td>{{ item.follower_account }}</td>
              <td>{{ item.follower_nick_name }}</td>
              <td>{{ item.ai_response_count }}</td>
              <td>{{ item.follower_request_count }}</td>
              <td>
                <q-btn flat fab-mini color="blue cursor-pointer" @click="onChat(item)">
                  {{ $t("btn.message_details") }}
                </q-btn>
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </div>
    </div>
  </div>
  <dialog-comp v-model="viewDialog" :configs="dialogConfigs.view" :loading="viewLoading" max-width="62rem">
    <template #label>
      <div>{{ $t("btn.message_details") }}</div>
    </template>
    <template #mainContent>
      <q-page class="row q-pa-md" style="min-height: 740px; max-height: 778px">
        <div class="col-8 q-pr-md">
          <q-scroll-area :thumb-style="thumbStyle" class="q-pa-sm bg-grey-2" style="height: 750px; border-radius: 8px">
            <div class="q-mb-md">
              <q-chat-message
                v-for="message in chatMessages"
                :key="message.sent_at"
                :text="[message.content]"
                :sent="message.sender_type === 'user'"
                :received="message.sender_type === 'chatbot'"
                :avatar="message.sender_type === 'chatbot' ? memberAvatar : undefined"
                :class="'user-bubble'"
              />
            </div>
          </q-scroll-area>
        </div>

        <div class="col-4" style="border-left: 1px solid #ccc; padding-left: 16px">
          <!--<div
            class="text-caption q-mb-sm items-center"
            style="font-size: 14px; color: gray; display: flex; justify-content: center"
          >
            2025-05-05 12:45
          </div>-->
          <q-card
            class="q-pa-md items-center text-center"
            style="width: 100%; background-color: rgba(240, 250, 255, 1)"
          >
            <q-avatar size="64px" class="q-mx-auto q-mb-sm" rounded>
              <img src="~assets/images/common/member.png" />
            </q-avatar>
            <div class="text-subtitle2">{{ dialogData.view.follower_account }}</div>
          </q-card>
        </div>
      </q-page>
    </template>
  </dialog-comp>
  <!-- 刪除彈窗 -->
  <dialog-comp v-model="removeDialog" :configs="dialogConfigs.remove" :loading="removeLoading">
    <template #mainContent>
      <div>{{ $t("table_header.delete_account_content") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import type * as Response from "@/api/response.type"
  import { onMounted, ref, reactive, computed, watchEffect } from "vue"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRouter, useRoute } from "vue-router"
  import SubPage from "layouts/SubPage/Index.vue"
  import { useMemberLevelStore } from "@/stores/memberLevel"
  import { useLanguageStore } from "@/stores/languageStore"
  import { useQueryStore } from "@/stores/queryStore"
  import { useCommon } from "@/hook/useCommon"
  import { useImage } from "@/hook/useImage"
  import { getKolDetail, getKolMessage } from "@/api/ai"
  import { useDialog } from "src/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { usePermission } from "@/hook/usePermission"
  import { useSiteStore } from "@/stores/siteStore"
  import { useCurrencyStore } from "src/stores/currencyStore"
  import memberAvatar from "@/assets/images/common/member.png"
  const { t } = useI18n()
  const { moneyFormat, parseDate } = useCommon()
  const router = useRouter()
  const route = useRoute()

  const $q = useQuasar()

  const { permission } = usePermission()
  const { memberImg } = useImage()

  const isLoading = ref(false)
  const thumbStyle = {
    right: "0px",
    borderRadius: "5px",
    backgroundColor: "#6332C4",
    width: "5px",
    opacity: 1
  }
  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    view: {
      type: DialogType.VIEW,
      useActions: false
    },
    remove: {
      dialogLabelI18nKey: "btn.tip",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleRemove
    }
  })

  const dialogData = reactive<{
    remove: {
      id?: number | string
    }
    view: {
      chatData: any[]
      follower_account: string
    }
  }>({
    remove: { id: 0 },
    view: { chatData: [], follower_account: "" }
  })

  const analysis_info = ref<Response.AiKolAnalysisInfo["analysis_info"]>({
    kol: {
      account: "",
      followers: 0,
      following: 0,
      posts: 0
    },
    reach_count: 0,
    impression: 0,
    engagement_rate: 0
  })
  const posts = ref<Response.AiKolAnalysisInfo["posts"]>([])
  const chats = ref<Response.AiKolAnalysisInfo["chats"]>([])
  const chatMessages = ref<Response.AiKolAnalysisInfo["messages"]>([])

  const message = computed(() => {
    return analysis_info.value.kol.account
  })

  onMounted(async () => {
    const id = route.params.id as string
    await Promise.all([getKolDetail(id)])
      .then(([kolAccountRes]) => {
        analysis_info.value = kolAccountRes.data.analysis_info
        posts.value = kolAccountRes.data.posts
        chats.value = kolAccountRes.data.chats
        console.log(kolAccountRes.data)
      })
      .catch((error) => {
        console.log(error)
      })
      .finally(() => {
        isLoading.value = true
      })
  })

  function onBackTo() {
    router.push({
      name: "AiKolOverview"
    })
  }

  function onView(id: number | string) {}
  const {
    dialog: removeDialog,
    openDialog: openRemoveDialog,
    loading: removeLoading,
    openLoading: openRemoveLoading,
    closeLoading: closeRemoveLoading,
    closeDialog: closeRemove
  } = useDialog()

  function onDelete(id: number | string) {
    dialogData.remove.id = id
    openRemoveDialog(id)
  }
  async function handleRemove() {
    /*openRemoveLoading()

    const res = await deleteAdminAccount(dialogData.remove)
    if (res.code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.delete_success"),
        position: "top",
        timeout: 300
      })
      onSubmit(catchQueryForm)
      closeRemoveLoading()
      closeRemove()
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 1000
      })
    }*/
  }
  const { dialog: viewDialog, openDialog: openViewDialog, loading: viewLoading } = useDialog()

  async function onChat(item: { chat_id: number; follower_account: string }) {
    const res = await getKolMessage(item.chat_id)
    if (res.code === 0) {
      chatMessages.value = res.data.messages
      dialogData.view.follower_account = item.follower_account
      openViewDialog()
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 1000
      })
    }
  }
</script>

<style scoped>
  @import "@/css/ai.scss";
</style>
