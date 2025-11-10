<script setup>
import { BellIcon, MapPinIcon, MoonIcon } from 'lucide-vue-next';
import { ref, watch } from 'vue'
import { defineProps } from 'vue';
import pf from '@/assets/img/pf.webp'

const activeTab = ref('Daily')
const currentLocation = ref('New York, 22°')

const props = defineProps({
    weatherData: {
        type: Object,
        default: null
    },
    title:{
        type: String,
        required: true,
    }
})

watch(() => props.weatherData, (newData) => {
    if (newData) {
        currentLocation.value = `${newData.name}, ${Math.round(newData.main.temp)}°`;
    }
});
</script>
<template>
    <div class=" bg-slate-900">

        <div class="flex items-center justify-between p-6 border-b border-slate-800">

            <div class="flex items-center gap-2 text-white">
                <span class="font-medium">{{ title }}</span>
                <!-- Show location only if weather data exists -->
                <span v-if="weatherData" class="text-slate-400 ml-2">
                    • {{ currentLocation }}
                </span>
            </div>

            <div class="flex items-center gap-4">
                <div class="flex bg-slate-800 rounded-lg p-1">
                    <button v-for="tab in ['Daily', 'Weekly', 'Monthly']" :key="tab" @click="activeTab = tab" :class="[
                        'px-4 py-2 rounded-md text-sm transition-colors',
                        activeTab === tab ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white']">
                        {{ tab }}
                    </button>
                </div>

                <button
                    class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
                    <span>Dark</span>
                    <MoonIcon class="w-5 h-5 text-white" />
                </button>

                <button class="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-lg transition-colors">
                    <BellIcon class="w-5 h-5 text-white" />
                </button>

                <div class="w-10 h-10 bg-slate-700 rounded-full object-cover">
                    <img v-bind:src="pf" alt="" class="rounded-full">
                </div>

            </div>
        </div>
    </div>
</template>