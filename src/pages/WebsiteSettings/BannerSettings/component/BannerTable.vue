<template>
  <div class="q-pa-md">
    <div class="row">
      <q-btn outline color="main-color" @click="onAction">
        {{ $t("btn.add_banner") }}
        <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
      </q-btn>
      <div class="btn-placement-indication">
        <q-btn outline color="main-color q-ml-sm">
          {{ $t("btn.placement_indication") }}
        </q-btn>
        <img :src="bannerImg" alt="" class="mock-img" />
      </div>
    </div>
    <q-markup-table square>
      <thead class="bg-success">
        <tr>
          <th v-for="item in tableColumn">{{ item.label }}</th>
        </tr>
      </thead>
      <VueDraggableNext class="drag-container" :list="tableData" tag="tbody" @end="onDragEnd">
        <tr v-for="item in tableData">
          <td key="id">
            {{ item.sorts }}
            <q-icon name="menu" style="font-size: 1.5em" @click="item.expand = !item.expand" />
          </td>
          <td key="title">
            <q-input v-model="item.title" outlined :label="$t('common.home_page_new_banner_title')" readonly />
          </td>
          <td key="time" class="main-date-field">
            <q-input
              :model-value="`${item.date.from} - ${item.date.to}`"
              outlined
              :label="$t('table_header.display_time')"
              readonly
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="item.date" range>
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
            <span v-if="item.launched" class="reminder-text">{{ $t("common.launched") }}</span>
          </td>
          <td key="image_preview" class="image-preview_expanded_row">
            <div class="row no-wrap">
              <span class="uploader-language-code">EN</span>
              <PreviewImage
                :parent-image="item.imgPath.en"
                :default-image="websiteHomeBannerDefault('../assets/images/common/website-home-banner-default.png')"
                :aspect-ratio="'270/70'"
                disabled
              />
            </div>
          </td>
          <td key="actions">
            <q-btn color="red" :label="$t('common.delete')" @click="onDelete(item.id)" />
          </td>
        </tr>

        <tr v-for="item in tableData" v-show="item.expand">
          <td key="id" />
          <td key="title">
            <q-input v-model="item.title" outlined :label="$t('common.home_page_new_banner_title')" />
          </td>
          <td key="time">
            <q-input
              :model-value="`${item.date.from} - ${item.date.to}`"
              outlined
              :label="$t('table_header.display_time')"
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="item.date" range mask="YYYY-MM-DD">
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </td>
          <td key="image_preview" class="image-preview_expanded_row">
            <div v-for="(imgitem, key) in item.imgPath" :key="imgitem" class="row no-wrap">
              <span class="uploader-language-code">{{ key }}</span>
              <div>
                <PreviewImage
                  :parent-image="imgitem"
                  :default-image="websiteHomeBannerDefault('../assets/images/common/website-home-banner-default.png')"
                  :aspect-ratio="'270/70'"
                  @update:modelValue="updateListImgUrl($event, item.id, key)"
                  :max-file-size="512000"
                  imageToBase64
                />
              </div>
              <div class="q-ml-sm column justify-center">
                <q-icon
                  name="restart_alt"
                  size="xs"
                  color="green"
                  class="cursor-pointer"
                  @click="reLoadImg(item.id, key)"
                />
                <q-icon
                  name="delete_outline"
                  size="xs"
                  color="red"
                  class="q-mt-sm cursor-pointer"
                  @click="removeBanner(item.id, key)"
                />
              </div>
            </div>
          </td>
          <td key="actions">
            <q-btn color="green" class="q-mr-xs" @click="onUpdate(item.id)">{{ $t("btn.save") }}</q-btn>
          </td>
        </tr>
      </VueDraggableNext>
    </q-markup-table>

    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :columns="tableColumn"
      :rows="tableData"
      row-key="id"
      class="q-mt-md"
    >
      <template #body="props">
        <q-tr>
          <q-td key="id" :props="props">
            {{ props.row.sorts }}
            <q-icon name="menu" style="font-size: 1.5em" @click="props.expand = !props.expand" />
          </q-td>
          <q-td key="title">
            <q-input v-model="props.row.title" outlined :label="$t('common.home_page_new_banner_title')" readonly />
          </q-td>
          <q-td key="time" class="main-date-field">
            <q-input
              :model-value="`${props.row.date.from} - ${props.row.date.to}`"
              outlined
              :label="$t('table_header.display_time')"
              readonly
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="props.row.date" range>
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
            <span v-if="props.row.launched" class="reminder-text">{{ $t("common.launched") }}</span>
          </q-td>
          <q-td key="image_preview" class="image-preview_expanded_row">
            <div class="row no-wrap">
              <span class="uploader-language-code">EN</span>
              <PreviewImage
                :parent-image="props.row.imgPath.en"
                :default-image="websiteHomeBannerDefault('../assets/images/common/website-home-banner-default.png')"
                :aspect-ratio="'270/70'"
                disabled
              />
            </div>
          </q-td>
          <q-td key="actions">
            <q-btn color="red" :label="$t('common.delete')" @click="onDelete(props.row.id)" />
          </q-td>
        </q-tr>

        <q-tr v-show="props.expand" :props="props">
          <q-td key="id" />
          <q-td key="title">
            <q-input v-model="props.row.title" outlined :label="$t('common.home_page_new_banner_title')" />
          </q-td>
          <q-td key="time">
            <q-input
              :model-value="`${props.row.date.from} - ${props.row.date.to}`"
              outlined
              :label="$t('table_header.display_time')"
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="props.row.date" range mask="YYYY-MM-DD">
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </q-td>
          <q-td key="image_preview" class="image-preview_expanded_row">
            <div v-for="(item, key) in props.row.imgPath" :key="item" class="row no-wrap">
              <span class="uploader-language-code">{{ key }}</span>
              <div>
                <PreviewImage
                  :parent-image="item"
                  :default-image="websiteHomeBannerDefault('../assets/images/common/website-home-banner-default.png')"
                  :aspect-ratio="'270/70'"
                  @update:modelValue="updateListImgUrl($event, props.row.id, key)"
                  :max-file-size="512000"
                  imageToBase64
                />
              </div>
              <div class="q-ml-sm column justify-center">
                <q-icon
                  name="restart_alt"
                  size="xs"
                  color="green"
                  class="cursor-pointer"
                  @click="reLoadImg(props.row.id, key)"
                />
                <q-icon
                  name="delete_outline"
                  size="xs"
                  color="red"
                  class="q-mt-sm cursor-pointer"
                  @click="removeBanner(props.row.id, key)"
                />
              </div>
            </div>
          </q-td>
          <q-td key="actions">
            <q-btn color="green" class="q-mr-xs" @click="onUpdate(props.row.id)">{{ $t("btn.save") }}</q-btn>
          </q-td>
        </q-tr>
      </template>

      <template #top-row>
        <q-tr v-show="showNewBanner">
          <q-td key="id"> </q-td>
          <q-td key="title">
            <q-input v-model="newBannerForm.title" outlined :label="$t('common.home_page_new_banner_title')" />
          </q-td>
          <q-td key="time" class="main-date-field">
            <q-input
              :model-value="`${newBannerForm.date.from} - ${newBannerForm.date.to}`"
              outlined
              :label="$t('table_header.display_time')"
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="newBannerForm.date" range mask="YYYY-MM-DD">
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </q-td>
          <q-td key="image_preview" class="image-preview_expanded_row">
            <div v-for="item in newBannerForm.images" :key="item.lang" class="row no-wrap">
              <span class="uploader-language-code">{{ item.lang }}</span>
              <div>
                <PreviewImage
                  :parent-image="item.image"
                  :default-image="websiteHomeBannerDefault('../assets/images/common/website-home-banner-default.png')"
                  :aspect-ratio="'270/70'"
                  @update:modelValue="updateImgUrl($event, item)"
                  imageToBase64
                  :max-file-size="512000"
                />
              </div>
            </div>
          </q-td>
          <q-td key="actions" class="actions-field">
            <q-btn outline class="row bg-primary text-white" @click="onSave()">
              {{ $t("btn.add") }}
            </q-btn>
            <q-btn outline color="main-color" class="row" @click="onCancel">
              {{ $t("btn.cancel") }}
            </q-btn>
          </q-td>
        </q-tr>
      </template>

      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
  </div>
  <!-- 刪除彈窗 -->
  <dialog-comp v-model="deleteDialog" :configs="dialogConfigs.delete" :loading="deleteLoading">
    <template #mainContent>
      <div>{{ $t("common.sure_to_delete_banner") }}</div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { computed, ref, reactive, onMounted, nextTick } from "vue"
  import { QTableProps } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRoute } from "vue-router"
  import { useQuasar } from "quasar"
  import { useImage } from "@/hook/useImage"
  import { useDialog } from "@/hook/useDialog"
  import { VueDraggableNext } from "vue-draggable-next"
  import { useCommon } from "@/hook/useCommon"

  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { LANGUAGE_TYPE } from "@/utils/constants"
  import {
    addBannerSetting,
    getBannerSettingList,
    deleteBannerSettingList,
    updateBannerSetting
  } from "@/api/webSiteSetting"
  import { format } from "date-fns"
  import relativeToAbsoluteResource from "@/utils/relativeToAbsoluteResource"

  const { t } = useI18n()

  async function onDragEnd() {
    await nextTick()
    console.log(tableData.value)
  }

  onMounted(() => {
    getBannerList()
  })
  const disabledDrag = ref(false)

  const showNewBanner = ref(false)
  type TypeDate = {
    from: string | undefined
    to: string | undefined
  }
  type TypeBannerImg = {
    en: string
    th: string
    ID: string
    VN: string
    IN: string
    TH: string
  }
  type TypeBannerImgKeys = keyof TypeBannerImg
  type TypeBannerForm = {
    id: number
    title: string
    original_title: string
    date: TypeDate
    original_date: TypeDate
    launched: boolean
    images: {}
  }

  type TypeNewBannerForm = {
    title: string
    date: TypeDate
    images: Array<{
      lang: string
      image: string
    }>
  }
  const { genTimeFormat } = useCommon()

  const nowDate = genTimeFormat(new Date(), "yyyy-MM-dd")
  const newBannerForm = ref<TypeNewBannerForm>({
    title: "",
    date: { from: nowDate, to: nowDate },
    images: [
      {
        lang: LANGUAGE_TYPE.Enums.EN,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.TH,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.ID,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.VI,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.CN,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.TW,
        image: ""
      }
    ]
  })

  const route = useRoute()
  const { websiteHomeBannerDefault, bannerHomeDesktop, bannerHomeMobile, bannerProductLobby, bannerGameLobby } =
    useImage()
  const bannerImg = computed(() => {
    let imgUrl = ""
    switch (route.name) {
      case "PCHome":
        imgUrl = bannerHomeDesktop()
        break
      case "MobileHome":
        imgUrl = bannerHomeMobile()
        break
      case "ProductLobby":
        imgUrl = bannerProductLobby()
        break
      case "GameLobby":
        imgUrl = bannerGameLobby()
        break
      default:
        imgUrl = bannerHomeDesktop()
        break
    }
    return imgUrl
  })
  const tableColumn = computed<QTableProps["columns"]>(() => [
    { name: "id", label: t("table_header.sequence"), field: "id", sortable: false, align: "left" },
    { name: "title", label: t("table_header.title"), field: "title", sortable: false, align: "center" },
    {
      name: "time",
      label: t("table_header.display_time"),
      field: "time",
      sortable: false,
      align: "center",
      dataType: "date"
    },
    {
      name: "image_preview",
      label: t("table_header.picture_preview"),
      field: "image_preview",
      sortable: false,
      align: "center",
      dataType: "date"
    },
    {
      name: "actions",
      label: t("table_header.actions"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  type BannerSetting = {
    id: number
    sorts: number
    title: string
    start_date: string
    end_date: string
    enabled: boolean
    position: number
    game_type: number
    product_code: number
    image_json: Record<string, string>
    imgPath: Record<string, string>
    created_at: string
    created_by: number
    updated_at: string
    updated_by: number
    date: TypeDate
  }

  type BannerSettingList = BannerSetting[]
  const tableData = ref<BannerSettingList>([])

  const updateImgUrl = (value: string, item: { lang: string; image: string }) => {
    item.image = value
  }

  const removeBanner = (id: number, language: number) => {
    const row = tableData.value.find((row) => row.id === id)
    if (row) {
      row.imgPath[language] = ""
    }
  }

  const reLoadImg = (id: number, language: number) => {}

  const updateListImgUrl = (value: string, id: number, language: number) => {
    const row = tableData.value.find((row) => row.id === id)
    if (row) {
      row.imgPath[language] = value
    }
  }

  const $q = useQuasar()

  const getBannerList = async () => {
    const sendData = {
      position: 1
    }
    const { code, msg, data } = await getBannerSettingList(sendData)
    if (code !== 0) {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 1000
      })
      return
    } else {
      tableData.value.length = 0
      if (data && Array.isArray(data) && data.length > 0) {
        const imgPath = Object.keys(data[0].image_json).reduce((acc: Record<string, string>, key) => {
          const relativePath = data[0].image_json[key]
          const absolutePath = relativeToAbsoluteResource(relativePath)
          acc[key] = absolutePath["href"]
          return acc
        }, {})

        tableData.value = data.map((item) => ({
          ...item,
          imgPath,
          date: {
            from: format(new Date(item.start_date), "yyyy-MM-dd"),
            to: format(new Date(item.end_date), "yyyy-MM-dd")
          },
          expand: false
        }))
        console.log(tableData.value)
      }
    }
  }

  const errorMsg = (err: string) => {
    $q.notify({
      color: "green",
      message: t(err),
      position: "top",
      timeout: 1000
    })
  }
  const onSave = async () => {
    if (newBannerForm.value.title === "") {
      errorMsg("common.please_enter_title")
      return
    } else if (newBannerForm.value.date.from === "" || newBannerForm.value.date.to === "") {
      errorMsg("error_msg.please_enter_date")
      return
    }

    for (const imageObj of newBannerForm.value.images) {
      if (imageObj.image === "") {
        errorMsg("error_msg.pictures_not_uploaded")
        // console.error(`Image for language '${imageObj.lang}' is empty.`)
        return
      }
    }
    const images = (newBannerForm.value.images as Array<{ lang: string; image: string }>).reduce(
      (acc, { lang, image }) => {
        acc[lang] = image
        return acc
      },
      {} as Record<string, string>
    )

    //const images = newBannerForm.value.images.map(({ lang, image }) => ({ lang, image }))
    const sendData = {
      title: newBannerForm.value.title,
      start_date: newBannerForm.value.date.from,
      end_date: newBannerForm.value.date.to,
      position: 1,
      images
    }
    const { code, msg } = await addBannerSetting(sendData)
    if (code !== 0) {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 1000
      })
      return
    } else {
      $q.notify({
        color: "green",
        message: t("message.add_success"),
        position: "top",
        timeout: 1000
      })
      getBannerList()
      onCancel()
    }

    console.log(sendData)
  }

  const onAction = () => {
    showNewBanner.value = true
  }

  const onCancel = () => {
    resetNewBanner()
    showNewBanner.value = false
  }

  const resetNewBanner = () => {
    newBannerForm.value.title = ""
    newBannerForm.value.date = { from: nowDate, to: nowDate }
    newBannerForm.value.images = [
      {
        lang: LANGUAGE_TYPE.Enums.EN,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.TH,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.ID,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.VI,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.CN,
        image: ""
      },
      {
        lang: LANGUAGE_TYPE.Enums.TW,
        image: ""
      }
    ]
  }
  const onUpdate = async (id: number) => {
    const row = tableData.value.find((row) => row.id === id)
    if (row) {
      if (row.title === "") {
        errorMsg("common.please_enter_title")
        return
      } else if (row.date.from === "" || row.date.to === "") {
        errorMsg("error_msg.please_enter_date")
        return
      }
      for (const [key, value] of Object.entries(row.imgPath)) {
        if (value === "") {
          errorMsg("error_msg.pictures_not_uploaded")
          return
        }
      }
      const sendData = {
        id: id,
        title: row.title,
        start_date: row.date.from,
        end_date: row.date.to,
        position: 1,
        images: row.imgPath
      }
      console.log(sendData)

      const { code, msg } = await updateBannerSetting(sendData)
      if (code !== 0) {
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
        return
      } else {
        $q.notify({
          color: "green",
          message: t("message.add_success"),
          position: "top",
          timeout: 1000
        })
        getBannerList()
      }
    }
  }
  const {
    dialog: deleteDialog,
    openDialog: openDeleteDialog,
    closeDialog: closDeleteDialog,
    loading: deleteLoading,
    openLoading: openDeleteLoading,
    closeLoading: closeDeleteLoading
  } = useDialog()
  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    delete: {
      dialogLabelI18nKey: "common.delete",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleDelete
    }
  })
  const dialogDataId = ref(0)
  function onDelete(id: number) {
    dialogDataId.value = id
    openDeleteDialog()
  }
  async function handleDelete() {
    openDeleteLoading()
    const { code, msg } = await deleteBannerSettingList(dialogDataId.value)
    if (code === 0) {
      $q.notify({
        type: "positive",
        message: t("message.delete_success"),
        position: "top",
        timeout: 300
      })
      getBannerList()
    } else {
      $q.notify({
        type: "negative",
        message: msg,
        position: "top",
        timeout: 300
      })
    }
    closeDeleteLoading()
    closDeleteDialog()
  }
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";

  ::v-deep(.uploader-language-code) {
    margin: auto 10px;
  }

  ::v-deep(.image-preview_expanded_row > :not(:first-child)) {
    margin-top: 10px;
  }

  ::v-deep(.q-uploader__list) {
    min-height: 30px;
  }

  ::v-deep(.actions-field > :not(first-child)) {
    margin-top: 10px;
  }

  ::v-deep(.image-preview_expanded_row > .row > .uploader-language-code) {
    width: 45px;
  }

  ::v-deep(.reminder-text) {
    float: left;
    color: red;
    margin-top: 2px;
  }

  ::v-deep(.q-tr) {
    background-color: transparent !important;
  }

  .vel-modal {
    ::v-deep(.vel-img-wrapper) {
      cursor: grab !important;
      &:active {
        cursor: grabbing !important;
      }
    }
    ::v-deep(.vel-toolbar) {
      background-color: transparent;
      .toolbar-btn {
        background-color: transparent;
        .vel-icon {
          width: 40px;
          height: 40px;
        }
      }
      .toolbar-btn__resize {
        display: none;
      }
    }
    ::v-deep(.btn__close) {
      width: 33px;
      height: 33px;
      background-color: rgba($color: #fff, $alpha: 0.2);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 1;
      .vel-icon {
        width: 18px;
        height: 18px;
      }
    }
  }
  ::v-deep(.preview-image) {
    max-width: 270px;
  }
  .btn-placement-indication {
    position: relative;
    .mock-img {
      position: absolute;
      left: 110%;
      top: 0;
      z-index: 1;
      display: none;
    }
    &:hover {
      .mock-img {
        display: block;
      }
    }
  }
</style>
