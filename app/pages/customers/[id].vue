<script setup lang="ts">
definePageMeta({ layout: 'app' })
const route = useRoute()
</script>

<template>
  <FoundationStub :title="`Customer Details (${route.params.id})`" layout-name="app" />
</template>
