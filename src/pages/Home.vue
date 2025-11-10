<script setup>
import { ref, onMounted } from 'vue'
import Header from '@/components/Header.vue';
import SearchBar from '@/components/SearchBar.vue';
import WeatherCard from '@/components/WeatherCard.vue';
import WeeklyCard from '@/components/WeeklyCard.vue';
import { weatherApi } from '@/utils/api';

const weatherData = ref(null);
const loading = ref(false);
const error = ref('');
const currentLocation = ref('New York, 22°')

const fetchWeather = async (city) => {
    loading.value = true;
    error.value = '';

    try {
        const data = await weatherApi.getCurrentWeather(city);
        weatherData.value = data;
    } catch (err) {
        error.value = err.message;
        weatherData.value = null;
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    fetchWeather('New York');
});
</script>

<template>
    <div class="h-screen flex flex-col">
        <Header title="Weather Dashboard" :weather-data="weatherData"/>
        <main class="flex-1 bg-slate-900 p-6 overflow-y-auto">

            <!-- Search Bar -->
            <SearchBar @search="fetchWeather" />

            <!-- Error Message -->
            <div v-if="error" class="max-w-2xl mx-auto mb-6">
                <div class="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                    <p class="text-red-400 text-center">{{ error }}</p>
                </div>
            </div>

            <!-- Grid Layout -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <!-- Weather Card -->
                <div class="lg:col-span-2">
                    <WeatherCard :weather-data="weatherData" :loading="loading" />
                </div>

                <!-- Weekly Card -->
                <div class="lg:col-span-1">
                    <WeeklyCard :weather-data="weatherData" />
                </div>
            </div>
        </main>
    </div>
</template>