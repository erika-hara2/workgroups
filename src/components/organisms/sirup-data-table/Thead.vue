<script setup lang="ts">
defineProps<{
  headers: {
    columnKey: string;
    label: string;
    width?: string;
  }[];
}>();

defineSlots<{
  [key: string]: () => unknown;
}>();
</script>

<template>
  <thead>
    <tr>
      <th
        v-for="(header, index) in headers"
        :key="index"
        :class="[
          header.width,
          'px-4 py-3 text-left bg-gray-50 border-b border-gray-200 font-bold',
        ]"
      >
        <slot :name="`header_${header.columnKey}`">
          {{ header.label }}
        </slot>
      </th>
    </tr>
  </thead>
</template>
