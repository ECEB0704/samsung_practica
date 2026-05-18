<script setup>
/**
 * Main application layout component containing the application shell.
 * @summary Manages global layout structure including the top toolbar, system messaging wrappers, and navigational elements.
 * @author [Tu Nombre Completo]
 */
import LanguageSwitcher from './language-switcher.vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

// Logo provided via Clearbit API as specified in requirements
const logoUrl = 'https://logo.clearbit.com/merck.com';

const navItems = [
  { label: 'navigation.home', to: '/home' },
  { label: 'navigation.pipeline-analytics', to: '/pipeline/research-programs' }
];
</script>

<template>
  <header role="banner">
    <pv-toast />
    <pv-confirm-dialog />

    <pv-toolbar class="bg-primary border-none border-radius-none px-4 py-3">
      <template #start>
        <div class="flex align-items-center gap-2">
          <img
              :src="logoUrl"
              alt="Merck Logo"
              style="height: 40px; width: auto;"
              aria-label="Merck Corporate Logo"
          />
          <span class="font-bold text-xl text-white font-family">
            {{ t('toolbar.title') }}
          </span>
        </div>
      </template>

      <template #center>
        <nav class="flex gap-2" aria-label="Main Navigation">
          <pv-button
              v-for="item in navItems"
              :key="item.label"
              text
              as-child
              v-slot="slotProps"
          >
            <router-link
                :to="item.to"
                :class="slotProps['class']"
                class="text-white hover:text-white-alpha-80 text-base"
            >
              {{ t(item.label) }}
            </router-link>
          </pv-button>
        </nav>
      </template>

      <template #end>
        <language-switcher />
      </template>
    </pv-toolbar>
  </header>

  <main class="p-4" role="main" aria-label="Main Content">
    <router-view />
  </main>
</template>

<style scoped>
.border-radius-none {
  border-radius: 0 !important;
}
</style>