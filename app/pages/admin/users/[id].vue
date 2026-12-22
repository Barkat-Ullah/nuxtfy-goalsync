<script setup lang="ts">
definePageMeta({ layout: 'admin' })
const route = useRoute()
</script>

<template>
  <FoundationStub :title="`Admin · User (${route.params.id})`" layout-name="admin" />
</template>
