<template>
  <!-- 検索エリア -->
  <CommonSearchControls
    :is-detail-search="false"
    :is-search="true"
    @search="$emit('search')"
    @clear-search-items="$emit('clear')"
  >
    <div class="w-80">
      <FormControl :size="'full'" label="名前">
        <InputText
          :model-value="searchKeyword"
          placeholder="名前を入力して下さい"
          @update:model-value="$emit('update:search-keyword', $event)"
        ></InputText>
      </FormControl>
    </div>
  </CommonSearchControls>

  <!-- テーブル -->
  <SirupDataTable
    :size="'normal'"
    :is-body-padding-none="false"
    :is-table-layout-fixed="true"
    :is-valid-checkbox="false"
    :headers="headers"
    :data="workGroupList"
  >
    <template #id="{ data }">
      {{ data.id }}
    </template>

    <template #name="{ data }">
      {{ data.name }}
    </template>
  </SirupDataTable>

  <!-- ページネーション -->
  <SirupPaginator
    :total-records="totalRecords"
    :rows="2"
    :is-show-first-last-button="true"
    :page="page"
    @page="$emit('update:page', $event)"
  />
</template>

<script setup lang="ts">
import type { WorkGroup } from "@/domain/workGroups";

import CommonSearchControls from "@/components/parts/common/SearchControls.vue";
import SirupDataTable from "@/components/organisms/sirup-data-table/DataTable.vue";

import FormControl from "@/components/molecules/form-control/FormControl.vue";
import InputText from "@/components/atoms/input-text/InputText.vue";

import SirupPaginator from "@/components/molecules/sirup-paginator/Paginator.vue";

defineOptions({
  name: "WorkGroupsPresentation",
});

const headers = [
  {
    columnKey: "id",
    label: "ID",
    width: "w-32",
  },
  {
    columnKey: "department",
    label: "所属",
    width: "w-72",
  },
  {
    columnKey: "name",
    label: "名前",
    width: "w-72",
  },
];

defineProps<{
  workGroupList: WorkGroup[];
  totalRecords: number;
  page: number;
}>();

defineEmits<{
  search: [];
  clear: [];
  "update:page": [value: number];
}>();
</script>
