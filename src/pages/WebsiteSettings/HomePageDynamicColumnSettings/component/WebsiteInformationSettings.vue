<template>
  <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
    <q-card-section class="q-pb-none">
      <div class="text-h5 text-grey-8 text-bold row">
        {{ $t("table_header.website_information_settings") }}
        <q-space />
      </div>
    </q-card-section>
  </div>
  <div class="q-pa-md">
    <div class="row justify-end">
      <q-btn outline color="main-color" @click="onAction">
        {{ $t("btn.add") }}
        <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
      </q-btn>
    </div>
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
            {{ props.row.id }}
            <q-icon name="menu" style="font-size: 1.5em" @click="props.expand = !props.expand" />
          </q-td>
          <q-td key="title">
            <q-input
              v-model="props.row.original_title"
              outlined
              :label="$t('common.home_page_new_banner_title')"
              readonly
            />
          </q-td>
          <q-td key="time" class="main-date-field">
            <q-input
              :model-value="`${props.row.original_date.from} - ${props.row.original_date.to}`"
              outlined
              :label="$t('table_header.display_time')"
              readonly
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="props.row.original_date" range>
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
                :parentImage="props.row.bannerImg.EN"
                :defaultImage="websiteHomeBannerDefault('../assets/images/common/website-home-banner-default.png')"
                :aspectRatio="'270/70'"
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
                    <q-date v-model="props.row.date" range :no-unset="true">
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
            <div v-for="item in languageArray" :key="item" class="row no-wrap">
              <span class="uploader-language-code">{{ item }}</span>
              <div @click="setBannerImgPosition(props.row.id, item)">
                <PreviewImage
                  :parentImage="props.row.bannerImg[item]"
                  :defaultImage="websiteHomeBannerDefault('../assets/images/common/website-home-banner-default.png')"
                  :aspectRatio="'270/70'"
                  @update:modelValue="updateImgUrl"
                  :maxFileSize="512000"
                />
              </div>
              <div class="q-ml-sm column justify-center">
                <q-icon
                  name="restart_alt"
                  size="xs"
                  color="green"
                  class="cursor-pointer"
                  @click="removeBanner(props.row.id, item)"
                />
                <q-icon
                  name="delete_outline"
                  size="xs"
                  color="red"
                  class="q-mt-sm cursor-pointer"
                  @click="removeBanner(props.row.id, item)"
                />
              </div>
            </div>
          </q-td>
          <q-td key="actions">
            <q-btn color="green" class="q-mr-xs" @click="onSave">{{ $t("btn.save") }}</q-btn>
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
                    <q-date v-model="newBannerForm.date" range>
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
            <div v-for="item in languageArray" :key="item" class="row no-wrap">
              <span class="uploader-language-code">{{ item }}</span>
              <div @click="setNewBannerImgPosition(item)">
                <PreviewImage
                  :parentImage="newBannerForm.bannerImg[item]"
                  :defaultImage="websiteHomeBannerDefault('../assets/images/common/website-home-banner-default.png')"
                  :aspectRatio="'270/70'"
                  @update:modelValue="updateNewBannerImgUrl"
                  :maxFileSize="512000"
                />
              </div>
            </div>
          </q-td>
          <q-td key="actions" class="actions-field">
            <q-btn outline class="row bg-primary text-white" @click="onSave(), onCancel()">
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
  import { computed, ref, reactive, onMounted } from "vue"
  import { QTableProps } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRoute } from "vue-router"
  import { useQuasar } from "quasar"
  import { useImage } from "@/hook/useImage"
  import { useDialog } from "@/hook/useDialog"

  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const { t } = useI18n()

  const showNewBanner = ref(false)
  type TypeDate = {
    from: string
    to: string
  }
  type TypeBannerImg = {
    EN: string
    CN: string
    TW: string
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
    bannerImg: TypeBannerImg
  }
  const newBannerForm = ref<TypeBannerForm>({
    id: 0,
    title: "",
    original_title: "",
    date: { from: "", to: "" },
    original_date: { from: "", to: "" },
    launched: false,
    bannerImg: {
      EN: "",
      CN: "",
      TW: "",
      VN: "",
      IN: "",
      TH: ""
    }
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
    { name: "id", label: t("table_header.sequence"), field: "id", sortable: true, align: "left" },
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

  const tableData = ref([
    {
      id: 1,
      title: "Home Banner 1",
      original_title: "Home Banner 1",
      date: { from: "2024/01/01", to: "2024/02/29" },
      original_date: { from: "2024/01/01", to: "2024/02/29" },
      launched: true,
      bannerImg: {
        EN: "",
        CN: "",
        TW: "",
        VN: "",
        IN: "",
        TH: ""
      }
    },
    {
      id: 2,
      title: "Home Banner 2",
      original_title: "Home Banner 2",
      date: { from: "2024/02/01", to: "2024/02/29" },
      original_date: { from: "2024/02/01", to: "2024/02/29" },
      launched: true,
      bannerImg: {
        EN: "",
        CN: "",
        TW: "",
        VN: "",
        IN: "",
        TH: ""
      }
    },
    {
      id: 3,
      title: "Home Banner 3",
      original_title: "Home Banner 3",
      date: { from: "2024/03/01", to: "2024/03/31" },
      original_date: { from: "2024/03/01", to: "2024/03/31" },
      launched: false,
      bannerImg: {
        EN: "",
        CN: "",
        TW: "",
        VN: "",
        IN: "",
        TH: ""
      }
    }
  ])

  const languageArray: TypeBannerImgKeys[] = ["EN", "CN", "TW", "VN", "IN", "TH"]
  const bannerUploadId = ref(0)
  const bannerUploadLnaguage = ref<TypeBannerImgKeys>("EN")
  const newBannerUploadLnaguage = ref<TypeBannerImgKeys>("EN")
  // 上傳圖片
  const setBannerImgPosition = (id: number, language: TypeBannerImgKeys) => {
    bannerUploadId.value = id
    bannerUploadLnaguage.value = language
  }
  const updateImgUrl = (value: string) => {
    const filterTableData = tableData.value.filter((e) => e.id === bannerUploadId.value)
    if (filterTableData.length > 0) {
      filterTableData[0].bannerImg[bannerUploadLnaguage.value] = value
    }
  }
  const removeBanner = (id: number, language: TypeBannerImgKeys) => {
    const filterTableData = tableData.value.filter((e) => e.id === id)
    if (filterTableData.length > 0) {
      filterTableData[0].bannerImg[language] = ""
    }
  }

  const setNewBannerImgPosition = (language: TypeBannerImgKeys) => {
    newBannerUploadLnaguage.value = language
  }
  const updateNewBannerImgUrl = (value: string) => {
    newBannerForm.value.bannerImg[newBannerUploadLnaguage.value] = value
  }
  const $q = useQuasar()
  const onSave = () => {
    console.log(newBannerForm.value)
    newBannerForm.value.original_title = newBannerForm.value.title
    newBannerForm.value.original_date = newBannerForm.value.date
    const newId = Math.max(...tableData.value.map((e) => e.id)) + 1
    newBannerForm.value.id = newId
    tableData.value.push({ ...newBannerForm.value })
    $q.notify({
      type: "positive",
      message: t("message.success"),
      position: "top",
      timeout: 300
    })
  }

  const onAction = () => {
    showNewBanner.value = true
  }

  const onCancel = () => {
    newBannerForm.value = {
      id: 0,
      title: "",
      original_title: "",
      date: { from: "", to: "" },
      original_date: { from: "", to: "" },
      launched: false,
      bannerImg: {
        EN: "",
        CN: "",
        TW: "",
        VN: "",
        IN: "",
        TH: ""
      }
    }
    showNewBanner.value = false
  }

  const {
    dialog: deleteDialog,
    openDialog: openDeleteDialog,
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
    // call api
    tableData.value = tableData.value.filter((e) => e.id !== dialogDataId.value)
    $q.notify({
      type: "positive",
      message: t("message.delete_success"),
      position: "top",
      timeout: 300
    })
    closeDeleteLoading()
  }

  onMounted(() => {
    console.log("call api")
  })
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
    width: 20px;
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
