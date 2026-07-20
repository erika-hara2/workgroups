<script setup lang="ts">
defineProps<{
  footers: {
    label: string;
    colspan?: number;
  }[];
}>();
</script>

<template>
  <tfoot>
    <tr>
      <td
        v-for="(footer, i) in footers"
        :key="i"
        :colspan="footer.colspan"
        class="px-4 py-3 border-t border-gray-200 font-bold"
      >
        {{ footer.label }}
      </td>
    </tr>
  </tfoot>
</template>
