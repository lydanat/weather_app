<script setup>
import Sidebar from '@/components/Sidebar.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="flex h-screen">
    <div class="w-[18%]">
      <Sidebar />
    </div>
    <div class="w-[82%]">
      <RouterView />
    </div>
  </div>
</template>