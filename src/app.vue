<script setup>
/**
 * Root component of the application.
 * @summary Serves as the primary container that mounts the global layout structure.
 * @author [Tu Nombre Completo]
 */
import Layout from "./shared/presentation/components/layout.vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>

<template>
  <layout/>
</template>