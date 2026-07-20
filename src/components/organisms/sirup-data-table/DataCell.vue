<script setup lang="ts">
import type { DataCellSlot } from "./index";

defineProps<{
  header: {
    columnKey: string;
    width?: string;
  };
  record: Record<string, unknown>;
}>();

defineSlots<DataCellSlot>();
</script>

<template>
  <td :class="[header.width, 'px-4 py-3 border-b border-gray-200']">
    <slot :name="header.columnKey" :data="record">
      {{ record[header.columnKey] }}
    </slot>
  </td>
</template>
