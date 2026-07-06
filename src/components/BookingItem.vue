<template>
    <div>
        <CardSection>
            <div class="flex justify-between items-center">
                <div>{{ title }}</div>
                <div>{{ status }}</div>
                <RoundedButton @click="$emit('report')" variant="danger">Report</RoundedButton>
            </div>
        </CardSection>
    </div>

</template>

<script setup>
import CardSection from './CardSection.vue'
import RoundedButton from './RoundedButton.vue';

defineProps({
    title: String,
    status: String
})

defineEmits(['report'])
</script>