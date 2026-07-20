<template>
  <MainContentsTemplate :page-title="'勤務グループ一覧'">
    <WorkGroupsPresentation
      v-model:page="page"
      :work-group-list="displayedWorkGroups"
      :total-records="totalRecords"
      :is-loading="isLoading"
      v-model:search-keyword="searchKeyword"
      @search="onSearch"
      @clear="onClear"
    />
  </MainContentsTemplate>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import { useWorkGroupsStore } from "@/store/workGroups";
import WorkGroupsPresentation from "@/pages/presentations/WorkGroups.vue";
import type { WorkGroup } from "@/domain/workGroups";
import MainContentsTemplate from "@/components/templates/common/MainContentsTemplate.vue";

const store = useWorkGroupsStore();
const { workGroups, isLoading } = storeToRefs(store);

const searchKeyword = ref("");
const displayedWorkGroups = ref<WorkGroup[]>([]);
const page = ref<number>(1);
const totalRecords = ref<number>(0);

watch(
  workGroups,
  (newValue) => {
    displayedWorkGroups.value = [...newValue];
    totalRecords.value = newValue.length;
  },
  { immediate: true },
);

onMounted(() => {
  void store.fetchWorkGroups();
});

const onSearch = () => {
  const keyword = searchKeyword.value.trim().toLowerCase();

  if (!keyword) {
    displayedWorkGroups.value = [...workGroups.value];
    totalRecords.value = displayedWorkGroups.value.length;
    page.value = 1;
    return;
  }

  displayedWorkGroups.value = workGroups.value.filter((wg) => {
    const target = `${wg.department} ${wg.name}`.toLowerCase();
    return target.includes(keyword);
  });
  totalRecords.value = displayedWorkGroups.value.length;
  page.value = 1;
};

const onClear = () => {
  searchKeyword.value = "";
  displayedWorkGroups.value = [...workGroups.value];
  totalRecords.value = displayedWorkGroups.value.length;
  page.value = 1;
};
</script>
