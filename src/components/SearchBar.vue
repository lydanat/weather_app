<script setup>
import { SearchIcon } from 'lucide-vue-next';
import { ref } from 'vue';

const searchQuery = ref("")
const emits = defineEmits(['search']);

const handleSearch = () => {
    if (searchQuery.value.trim()) {
        emits('search', searchQuery.value.trim());
    }
};

const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
        handleSearch();
    }
};

</script>
<template>
    <div class="relative w-full max-w-2xl mb-8">
        <input 
            v-model="searchQuery" 
            @keypress="handleKeyPress" 
            type="text" placeholder="Search location, city or state"
            class="w-full bg-slate-800 text-white rounded-full px-6 py-3 pr-12 outline-none border border-slate-700 focus:border-purple-500 transition-colors placeholder-slate-500" />
        <button 
            @click="handleSearch"
            type="submit"
            class="absolute right-2 top-1/2 -translate-y-1/2 bg-purple-600 hover:bg-purple-700 text-white rounded-full p-2 transition-colors">
            <SearchIcon class="w-5 h-5 " />
        </button>
    </div>
</template>