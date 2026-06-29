<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import BlankLayout from '@/layouts/BlankLayout.vue'

const route = useRoute()
const LayoutComponent = computed(() =>
  route.meta.layout === 'blank' ? BlankLayout : DefaultLayout,
)
</script>

<template>
  <component :is="LayoutComponent">
    <router-view />
  </component>
</template>
