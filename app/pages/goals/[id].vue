<script setup lang="ts">
definePageMeta({ layout: 'app' })
const route = useRoute()
</script>

<template>
  <FoundationStub :title="`Goal Details (${route.params.id})`" layout-name="app" />
</template>
