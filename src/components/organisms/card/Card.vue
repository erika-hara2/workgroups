<script setup lang="ts">
import {
  cardBodyVariants,
  cardFooterVariants,
  cardHeadingVariants,
} from "../../../components/organisms/card/card-variants.js";
import Divider from "../../../components/atoms/divider/Divider.vue";

import type { CardProps } from "../../../components/organisms/card/index";

withDefaults(defineProps<CardProps>(), {
  bodyPaddingNone: false,
  headerDivider: true,
  size: "normal",
});

const slots = defineSlots<{
  /**
   * ボディのスロット
   */
  default: () => unknown;
  /**
   * ヘッダーのタイトルラベル横のスロット
   * */
  title?: () => unknown;
  /**
   * ヘッダーの右端のスロット
   * */
  headerControl?: () => unknown;
  /**
   * フッター用のスロット
   * */
  footer?: () => unknown;
}>();
</script>

<template>
  <div class="rounded-lg border border-gray-200 bg-white shadow">
    <!-- header -->
    <template v-if="titleLabel || slots.title || slots.headerControl">
      <div :class="cardHeadingVariants({ size })">
        <div class="flex items-center gap-2xs">
          <div
            v-if="titleLabel"
            class="font-sans text-lg text-gray-900 font-bold"
          >
            {{ titleLabel }}
          </div>
          <slot name="title" />
        </div>
        <slot name="headerControl" />
      </div>
      <Divider v-if="headerDivider" emphasis="middle" />
    </template>
    <!-- body -->
    <div :class="cardBodyVariants({ size, bodyPaddingNone })">
      <slot />
    </div>
    <!-- footer -->
    <template v-if="slots.footer">
      <Divider emphasis="middle" />
      <div :class="cardFooterVariants({ size })">
        <slot name="footer" />
      </div>
    </template>
  </div>
</template>
