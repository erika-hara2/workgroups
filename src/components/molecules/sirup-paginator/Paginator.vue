<script setup lang="ts">
import { computed } from "vue";

import Button from "../../../components/atoms/button/Button.vue";
import IconButton from "../../../components/atoms/icon-button/IconButton.vue";

import type { SirupPaginatorProps } from "../../../components/molecules/sirup-paginator/index";

const props = withDefaults(defineProps<SirupPaginatorProps>(), {
  isShowFirstLastButton: true,
  maxVisiblePage: 5,
  page: 1,
  rows: 50,
  totalRecords: 0,
});

const emits = defineEmits<{
  /**
   * ページが変更されたときに呼び出されるコールバック
   */
  page: [page: number];
}>();

const totalPages = computed(() => {
  return Math.ceil(props.totalRecords / props.rows);
});

const visiblePages = computed(() => {
  const start = Math.max(
    1,
    Math.min(props.page - 2, totalPages.value - props.maxVisiblePage + 1),
  );
  const end = Math.min(start + props.maxVisiblePage - 1, totalPages.value);

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
});

const firstItem = computed(() => (props.page - 1) * props.rows + 1);

const lastItem = computed(() =>
  Math.min(props.page * props.rows, props.totalRecords),
);

const onChangePage = (num: number) => {
  if (num >= 1 && num <= totalPages.value) {
    emits("page", num);
  }
};
</script>

<template>
  <div class="flex items-center justify-between px-4 py-2 bg-white">
    <div class="flex items-center gap-2">
      <p class="text-sm text-gray-700">{{ totalRecords }}{{ unitLabel }}件中</p>
      <p class="text-sm text-gray-700">{{ firstItem }}-{{ lastItem }}件</p>
    </div>

    <div v-if="totalRecords > rows" class="flex items-center gap-2">
      <IconButton
        v-if="isShowFirstLastButton && totalPages > 10"
        :size="'small'"
        :variant="'text'"
        :severity="'secondary'"
        :icon="'keyboard_double_arrow_left'"
        :disabled="page === 1"
        class="!bg-transparent"
        @click="onChangePage(1)"
      />

      <!-- 左矢印 -->
      <button
        v-if="isShowFirstLastButton"
        :disabled="page === 1"
        class="flex size-8 items-center justify-center !bg-transparent"
        @click="onChangePage(page - 1)"
      >
        <img src="@/assets/images/leftPage.svg" alt="前のページ" />
      </button>

      <template v-for="(num, _i) in visiblePages" :key="_i">
        <Button
          :size="'small'"
          :variant="num === page ? 'outline' : 'text'"
          :severity="'secondary'"
          :label="`${num}`"
          class="min-w-[34px] justify-center"
          @click="onChangePage(num)"
        />
      </template>

      <!-- 右矢印 -->
      <button
        v-if="isShowFirstLastButton"
        :disabled="page === totalPages"
        class="flex size-8 items-center justify-center !bg-transparent"
        @click="onChangePage(page + 1)"
      >
        <img src="@/assets/images/rightPage.svg" alt="次のページ" />
      </button>

      <IconButton
        v-if="isShowFirstLastButton && totalPages > 10"
        :size="'small'"
        :variant="'text'"
        :severity="'secondary'"
        :icon="'keyboard_double_arrow_right'"
        :disabled="page === totalPages"
        class="!bg-transparent"
        @click="onChangePage(totalPages)"
      />
    </div>
  </div>
</template>
