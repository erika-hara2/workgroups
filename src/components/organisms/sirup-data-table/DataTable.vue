<script setup lang="ts">
import DataCell from "./DataCell.vue";
import Thead from "./Thead.vue";
import Tfoot from "./Tfoot.vue";

import type { DataTableProps } from "./index";

withDefaults(defineProps<DataTableProps>(), {
  isBodyPaddingNone: false,
  size: "normal",
});
</script>

<template>
  <div class="relative border-b border-t border-b-gray-300 border-t-gray-300">
    <!-- header -->
    <table class="relative border-separate border-spacing-0 w-full h-auto">
      <Thead :size="size" :headers="headers">
        <template v-for="(_, slotName) in $slots" :key="slotName" #[slotName]>
          <slot :name="slotName" />
        </template>
      </Thead>
    </table>

    <!-- body -->
    <table
      class="border-separate border-spacing-0 w-full h-full"
      :class="isTableLayoutFixed ? 'table-fixed' : ''"
    >
      <tbody>
        <tr v-for="(record, idx) in data" :key="idx" class="bg-white">
          <template v-for="(header, index) in headers" :key="index">
            <DataCell
              :size="size"
              :is-body-padding-none="isBodyPaddingNone"
              :headers="headers"
              :header="header"
              :record="record"
              :record-index="idx"
            >
              <template #[header.columnKey]="slotProps">
                <slot :name="header.columnKey" v-bind="slotProps" />
              </template>
            </DataCell>
          </template>
        </tr>
      </tbody>

      <!-- footer -->
      <Tfoot :size="size" :footers="footers" :footer-class="footerClass" />
    </table>
  </div>
</template>
