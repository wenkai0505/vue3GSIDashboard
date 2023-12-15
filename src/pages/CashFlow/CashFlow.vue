<!-- eslint-disable vue/no-deprecated-v-bind-sync -->
<template>
  <div>
    <table-shared :isAddbutton="true" :loading="loading" :searchColumn="searchColumn" :tableData="tableData" :tableColumn="tableColumn" :page="currentPage" :pageSize="currentPageSize" :totalSize="totalSize" :isMultiselect="false" @update:page="currentPage = $event" @update:pageSize="currentPageSize = $event" @update:selected="handleSelectedRows" @open:dialog="openActionDialog">

      <template v-slot:body-cell-actions="props">
        <q-td :props="props">
          <div class="action-area">
            <q-btn flat round icon="edit" size="sm" @click="openActionDialog">
              <q-tooltip class="bg-blue">{{ t('menu.edit') }}</q-tooltip>
            </q-btn>
          </div>
        </q-td>
      </template>

    </table-shared>


    <q-dialog v-model="show">

    </q-dialog>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';
import TableShared from 'src/components/tables/TableShared.vue';
import useTable from 'src/hook/useTable';
import { generateMockData } from 'src/hook/mockData';
import { TableColumn, SearchColumn } from 'src/interface/common';
import { useI18n } from 'vue-i18n';


export default defineComponent({
  components: {
    TableShared,
  },
  setup() {

    const { t } = useI18n();
    const show = ref(false)
    const openActionDialog = () => {
      show.value = true
    }

    const handleSelectedRows = (selectedRows: any) => {
      console.log(selectedRows);
    }


    interface HoverStates {
      [key: string]: boolean;
    }

    // Then use the interface to define hoverStates
    const hoverStates = ref<HoverStates>({});

    // Inside the init function or where you fetch the table data
    const initHoverStates = (rows: any[]) => {
      hoverStates.value = rows.reduce((acc: { [x: string]: boolean; }, row: { id: string | number; }) => {
        acc[row.id] = false;
        return acc;
      }, {});
    };

    const tableColumn = computed((): TableColumn[] => [
      {
        name: 'id',
        label: 'NO.',
        field: 'id',
        sortable: false,
        align: 'center',
      },
      {
        name: 'name',
        label: t('menu.payer_name'),
        field: 'name',
        sortable: false,
        align: 'center',
      },
      {
        name: 'method',
        label: t('menu.fund_method'),
        field: 'method',
        sortable: false,
        align: 'center',
      },
      {
        name: 'currency',
        label: t('menu.currency'),
        field: 'currency',
        sortable: false,
        align: 'center',
      },
      {
        name: 'service',
        label: t('menu.services'),
        field: 'service',
        sortable: false,
        align: 'center',
      },
      {
        name: 'count',
        label: t('menu.activate_master_agent'),
        field: 'count',
        sortable: false,
        align: 'center',
      },
      {
        name: 'status',
        label: t('menu.active_disabled'),
        field: 'status',
        sortable: false,
        align: 'center',
      },
      {
        name: 'actions',
        label: t('menu.action'),
        field: 'actions',
        sortable: false,
        align: 'center',
        dataType: 'custom',
        width: '80px'
      },
    ]);

    // <q-input class="input" v-model="form.name" label="支付商名稱" dense outlined />
    //     <q-select class="input" v-model="form.type" label="金流類型" :options="['All', 'Free', 'Paid']" dense outlined />
    //     <q-select class="input" v-model="form.currency" label="支援幣別" :options="['All', 'Free', 'Paid']" dense
    //       outlined />
    //     <q-select class="input" v-model="form.service" label="服務" :options="['All', 'Free', 'Paid']" dense outlined />
    //     <q-input class="input" v-model="form.mainAgent" label="總代理" dense outlined />
    //     <q-input class="input" v-model="form.agent" label="代理" dense outlined />
    //     <q-select class="input" v-model="form.toggle" label="啟/停用" :options="['All', 'Free', 'Paid']" dense
    //       outlined />

    const searchColumn = computed((): SearchColumn[] => [
      {
        name: 'payer_name',
        label: t('menu.payer_name'),
        field: 'payer_name',
        align: 'center',
        inputType: 'text',
      },
      {
        name: 'fund_method',
        label: t('menu.fund_method'),
        field: 'fund_method',
        align: 'center',
        inputType: 'select',
        options: ['Slot', 'Bbin', 'Cq9']
      },
      {
        name: 'name',
        label: t('menu.currency'),
        field: 'keyword',
        align: 'center',
        inputType: 'text',
      },
      {
        name: 'contact',
        label: t('menu.services'),
        field: 'contact',
        align: 'center',
        inputType: 'text',
      },
      {
        name: 'contact',
        label: t('menu.master_agent'),
        field: 'contact',
        align: 'center',
        inputType: 'text',
      },
      {
        name: 'contact',
        label: t('menu.agent'),
        field: 'contact',
        align: 'center',
        inputType: 'text',
      },
      {
        name: 'contact',
        label: t('menu.active_disabled'),
        field: 'contact',
        align: 'center',
        inputType: 'text',
      }
    ]);


    // Create a function that fetches data
    const fetchDataFunction = (params: { offset: number; limit: number }) => {
      const data = generateMockData(100, tableColumn.value);
      return Promise.resolve({
        results: data.slice(params.offset, params.offset + params.limit),
        total: data.length
      });
    };



    const {
      loading,
      tableData,
      currentPage,
      currentPageSize,
      totalSize,
      fetchTableData
    } = useTable(fetchDataFunction);

    fetchTableData().then(() => {
      initHoverStates(tableData.value);
    });
    return {
      loading,
      tableData,
      tableColumn,
      currentPage,
      currentPageSize,
      totalSize,
      show,
      searchColumn,
      hoverStates,
      fetchTableData,
      openActionDialog,
      handleSelectedRows,
      initHoverStates,
      t,
    };
  },
});
</script>

<style>
.label {
  margin-right: 1vw;
}

.q-card.q-card--bordered.no-shadow {
  background: unset;
  border: unset;
}

.date-row {
  display: flex;
  align-items: center;
  justify-content: center;
}

.justify-end {
  justify-content: flex-end !important;
}

.btn {
  margin: 0px 4px !important;
}
</style>
