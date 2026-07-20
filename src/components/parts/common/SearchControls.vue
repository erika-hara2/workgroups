<template>
  <div class="px-4 py-3">
    <div class="flex items-end justify-between flex-wrap gap-4">
      <div class="flex items-end gap-x-4">
        <slot />
        <Button
          v-if="isDetailSearch && !isDetailButtonLeft"
          :label="strings.advanced_search"
          :size="'normal'"
          :severity="'secondary'"
          :variant="'outline'"
          :right-icon="'chevron_right'"
          :badge-label="badgeLabel"
          :disabled="isDetailSearchDisabled"
          @click="$emit('toggle-search-detail-dialog', true)"
        />
      </div>

      <template v-if="isDetailButtonLeft">
        <div class="grid grid-cols-3 items-center gap-x-4 w-full">
          <div class="flex items-center gap-x-4 col-span-1">
            <template v-if="isDetailSearch && isDetailButtonLeft">
              <Button
                :label="strings.advanced_search"
                :size="'normal'"
                :severity="'secondary'"
                :variant="'outline'"
                :right-icon="'chevron_right'"
                :badge-label="badgeLabel"
                :disabled="isDetailSearchDisabled"
                @click="$emit('toggle-search-detail-dialog', true)"
              />
            </template>
          </div>

          <div class="flex items-center gap-x-4 col-span-2 ml-auto">
            <template v-if="isSearch">
              <Button
                v-if="hasReset"
                :label="strings.reset"
                :size="'normal'"
                :severity="'secondary'"
                :variant="'outline'"
                @click="$emit('clear-search-items')"
              />

              <Button
                :label="strings.search"
                :size="'normal'"
                :severity="'secondary'"
                :variant="'solid'"
                :disabled="isFulfilled"
                @click="$emit('search')"
              />
            </template>

            <template v-else>
              <slot name="execution" />
            </template>
          </div>
        </div>
      </template>

      <template v-else>
        <div class="flex items-center ml-auto gap-x-4">
          <template v-if="isSearch">
            <Button
              v-if="hasReset"
              :label="strings.reset"
              :size="'normal'"
              :severity="'secondary'"
              :variant="'outline'"
              :left-icon="'reset'"
              @click="$emit('clear-search-items')"
            />
            <Button
              :label="strings.search"
              :size="'normal'"
              :severity="'secondary'"
              :variant="'outline'"
              :left-icon="'search'"
              :disabled="isFulfilled"
              @click="$emit('search')"
            />
          </template>

          <template v-else>
            <slot name="execution" />
          </template>
        </div>
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import { defineComponent } from "vue";

import Button from "@/components/atoms/button/Button.vue";

export default defineComponent({
  name: "CommonSearchControls",

  components: {
    Button,
  },

  props: {
    isDetailSearch: {
      required: true,
      type: Boolean as PropType<boolean>,
    },
    isFulfilled: {
      required: false,
      type: Boolean as PropType<boolean>,
      default: false,
    },
    isDetailSearchDisabled: {
      required: false,
      type: Boolean as PropType<boolean>,
      default: false,
    },
    hasReset: {
      type: Boolean as PropType<boolean>,
      required: false,
      default: true,
    },
    isSearch: {
      type: Boolean as PropType<boolean>,
      required: true,
    },
    badgeLabel: {
      type: String as PropType<string>,
      default: undefined,
    },
    isDetailButtonLeft: {
      type: Boolean as PropType<boolean>,
      default: false,
    },
  },

  emits: ["toggle-search-detail-dialog", "clear-search-items", "search"],

  setup() {
    const strings = {
      advanced_search: "詳細検索",
      reset: "リセット",
      search: "検索",
    };

    return {
      strings,
    };
  },
});
</script>
