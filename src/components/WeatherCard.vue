<script setup>
import { CalendarIcon, ClockIcon, CloudIcon } from 'lucide-vue-next';
import { computed } from 'vue';

const props = defineProps({
    weatherData: {
        type: Object,
        default: null
    },
    loading: {
        type: Boolean,
        default: false
    }
});

const weatherIcon = computed(() => {
    if (!props.weatherData) return '☁️';
    return props.weatherData.weather[0].main.toLowerCase();
});

const getWeatherEmoji = (condition) => {
    const emojiMap = {
        clear: '☀️',
        clouds: '☁️',
        rain: '🌧️',
        drizzle: '🌦️',
        thunderstorm: '⛈️',
        snow: '❄️',
        mist: '🌫️',
        smoke: '💨',
        haze: '🌫️',
        dust: '💨',
        fog: '🌫️',
        sand: '💨',
        ash: '💨',
        squall: '💨',
        tornado: '🌪️'
    };
    return emojiMap[condition] || '☁️';
};

const formatTime = () => {
    return new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
};

const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
    });
};
</script>

<template>
    <div class="bg-slate-800 rounded-2xl p-8 h-full flex items-center justify-center">
        <!-- loading state -->
        <div v-if="loading" class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
        </div>

        <!-- error/empty state -->
        <div v-else-if="!weatherData" class="text-center py-12 text-slate-400">
            <div class="text-6xl mb-4">🌤️</div>
            <p>Search for a city to see weather information</p>
        </div>

        <!-- Weather data display -->
        <div v-else class="flex flex-col xl:flex-row gap-16 items-center justify-center w-full max-w-6xl">
            <!-- Left -->
            <div class="flex-1 text-center">
                <div class="flex flex-col items-center gap-6 mb-6">
                    <div class="text-8xl">{{ getWeatherEmoji(weatherIcon) }}</div>
                    <div class="text-7xl font-bold text-white">{{ Math.round(weatherData.main.temp) }}°C</div>
                </div>
                <div class="text-3xl text-white mb-4">{{ weatherData.name }}, {{ weatherData.sys.country }}</div>
                <div class="flex items-center justify-center gap-3 text-slate-400 mb-6 text-lg">
                    <CloudIcon class="w-5 h-5"/>
                    <span>Real feel {{ Math.round(weatherData.main.feels_like) }}°C</span>
                </div>
                <div class="space-y-3 text-slate-400 text-base">
                    <div class="flex items-center justify-center gap-3 mb-6">
                        <CalendarIcon class="w-5 h-5"/>
                        <span>{{ formatDate() }}</span>
                    </div>
                    <div class="flex items-center justify-center gap-3">
                        <ClockIcon class="w-5 h-5"/>
                        <span>{{ formatTime() }}</span>
                    </div>
                </div>
            </div>

            <!-- Vertical Divider - Only show on larger screens -->
            <div class="hidden xl:block w-px h-48 bg-slate-700"></div>

            <!-- Right Section - Weather Details -->
            <div class="flex-1 w-full max-w-md items-start ">
                <div class="text-white font-semibold mb-8 text-xl text-center">Weather Details</div>
                <div class="space-y-6">
                    <div class="flex justify-between items-center py-2 border-b border-slate-700">
                        <span class="text-slate-400 text-lg">Condition</span>
                        <span class="text-white capitalize text-lg">{{ weatherData.weather[0].description }}</span>
                    </div>
                    <div class="flex justify-between items-center py-2 border-b border-slate-700">
                        <span class="text-slate-400 text-lg">Humidity</span>
                        <span class="text-white text-lg">{{ weatherData.main.humidity }}%</span>
                    </div>
                    <div class="flex justify-between items-center py-2 border-b border-slate-700">
                        <span class="text-slate-400 text-lg">Wind Speed</span>
                        <span class="text-white text-lg">{{ weatherData.wind.speed }} m/s</span>
                    </div>
                    <div class="flex justify-between items-center py-2 border-b border-slate-700">
                        <span class="text-slate-400 text-lg">Pressure</span>
                        <span class="text-white text-lg">{{ weatherData.main.pressure }} hPa</span>
                    </div>
                    <div class="flex justify-between items-center py-2">
                        <span class="text-slate-400 text-lg">Visibility</span>
                        <span class="text-white text-lg">{{ (weatherData.visibility / 1000).toFixed(1) }} km</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>