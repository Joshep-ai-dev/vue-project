<template>
    <div>
        <CardSection>
            <div class="flex justify-between items-center">
                <div>{{ title }}</div>
                <div><component :is="icon" :class="{'animation-spin':pending}"></component></div>
                <RoundedButton @click="$emit('report')" variant="danger">Report</RoundedButton>
            </div>
        </CardSection>
    </div>

</template>d

<script setup>
import { computed } from 'vue';

import CardSection from './CardSection.vue'
import RoundedButton from './RoundedButton.vue';

import { LoaderCircle, Check } from 'lucide-vue-next';

const props = defineProps({
    title: String,
    status: String
})

defineEmits(['report'])

const pending = computed(() => props.status === 'pending')
const icon = computed(()=>(pending.value ? LoaderCircle : Check))
</script>