<script setup>
import { computed } from 'vue';

const props = defineProps({
    weatherData: {
        type: Object,
        default: null
    }
})

const hourlyForecast = computed(() => {
    if (!props.weatherData) return [];

    return [
        { time: 'Now', temp: Math.round(props.weatherData.main.temp), condition: props.weatherData.weather[0].main },
        { time: '+3H', temp: Math.round(props.weatherData.main.temp) + 1, condition: 'Clouds' },
        { time: '+6H', temp: Math.round(props.weatherData.main.temp) - 1, condition: 'Clear' },
        { time: '+9H', temp: Math.round(props.weatherData.main.temp) - 2, condition: 'Clear' }
    ];
});

const weekForecast = computed(() => {
    if (!props.weatherData) return [];

    return [
        { day: 'Tomorrow', temp: Math.round(props.weatherData.main.temp) + 1, condition: 'Clear' },
        { day: 'Wed', temp: Math.round(props.weatherData.main.temp) + 2, condition: 'Clouds' },
        { day: 'Thu', temp: Math.round(props.weatherData.main.temp), condition: 'Rain' },
        { day: 'Fri', temp: Math.round(props.weatherData.main.temp) - 1, condition: 'Clouds' },
        { day: 'Sat', temp: Math.round(props.weatherData.main.temp) + 1, condition: 'Clear' }
    ];
});

const getWeatherEmoji = (condition) => {
    const emojiMap = {
        clear: '☀️',
        clouds: '☁️',
        rain: '🌧️',
        drizzle: '🌦️',
        thunderstorm: '⛈️',
        snow: '❄️'
    };
    return emojiMap[condition?.toLowerCase()] || '☁️';
};
</script>

<template>
    <div class="bg-slate-800 rounded-2xl p-6">
        <div class="flex items-center justify-between mb-6">
            <span class="text-white font-semibold">Forecast</span>
        </div>

        <!-- Today's Hourly -->
        <div class="mb-6" v-if="weatherData">
            <div class="text-white font-semibold mb-3">Today</div>
            <div class="grid grid-cols-4 gap-2">
                <div v-for="hour in hourlyForecast" :key="hour.time" class="bg-slate-700 rounded-xl p-3 text-center">
                    <div class="text-slate-400 text-xs mb-2">{{ hour.time }}</div>
                    <div class="text-3xl mb-2">{{ getWeatherEmoji(hour.condition) }}</div>
                    <div class="text-white font-semibold">{{ hour.temp }}° C</div>
                </div>
            </div>
        </div>

        <!-- Weekly Forecast -->
        <div class="space-y-3" v-if="weatherData">
            <div v-for="day in weekForecast" :key="day.day"
                class="flex items-center justify-between py-3 border-t border-slate-700 first:border-t-0">
                <div>
                    <div class="text-white font-medium">{{ day.day }}</div>
                </div>
                <div class="flex items-center gap-3">
                    <span class="text-2xl">{{ getWeatherEmoji(day.condition) }}</span>
                    <span class="text-white font-semibold text-lg">{{ day.temp }}° C</span>
                </div>
            </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-8 text-slate-400">
            <p>Weather forecast will appear here</p>
        </div>
    </div>
</template>