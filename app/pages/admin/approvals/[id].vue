<script setup lang="ts">
definePageMeta({ layout: 'admin' })
const route = useRoute()
</script>

<template>
  <FoundationStub :title="`Approval Details (${route.params.id})`" layout-name="admin" />
</template>
