<script setup>
import { RouterLink, useRoute } from 'vue-router';
import logo from '@/assets/img/weather-icon-logo.png'

const route = useRoute();

const isActiveLink = (routePath) => {
    return route.path === routePath;
}
</script>
<template>
    <div class="w-full bg-slate-900 h-screen p-6 flex flex-col border-r border-slate-800">
        <div class="text-white font-bold text-xl mb-8 tracking-wide">
            <RouterLink class="flex shrink-0 items-center mr-4" to="/">
                <img class="h-10 w-auto" v-bind:src="logo" alt="weatherlogo" />
                <span class="hidden md:block text-white text-xl font-bold ml-2">WEATHERAPP</span>
            </RouterLink>
        </div>
        <nav class="space-y-2 flex flex-col">
            <RouterLink to="/" :class="[
                isActiveLink('/')
                    ? 'bg-blue-950'
                    : 'hover:bg-gray-900 hover:text-white',
                'text-white', 'px-3', 'py-2', 'rounded-md']">
                Home
            </RouterLink>
            <RouterLink to="/about" :class="[ 
                isActiveLink('/about')
                    ? 'bg-blue-950'
                    : 'hover:bg-gray-900 hover:text-white',
                'text-white', 'px-3', 'py-2', 'rounded-md']">
                About
            </RouterLink>
        </nav>
    </div>
</template>