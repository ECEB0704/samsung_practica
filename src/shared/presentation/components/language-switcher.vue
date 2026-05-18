<script setup>
/**
 * Component for switching application locale.
 * @summary Provides language selection options using PrimeVue buttons.
 * @author [Tu Nombre Completo]
 */
import { useI18n } from 'vue-i18n';

const { locale, availableLocales } = useI18n();
</script>

<template>
  <pv-select-button
      v-model="locale"
      :options="availableLocales"
      aria-label="Language Selector"
  >
    <template #option="slotProps">
      <span>{{ slotProps.option.toUpperCase() }}</span>
    </template>
  </pv-select-button>
</template>

<style scoped>
</style>