<template>
    <CardSection>
        <template #header>
            {{ title }}
        </template>

        {{ price.toFixed(2) }}

        <template #footer>
            <p>{{ description }}</p>
            <div class="flex justify-end">
                <RoundedButton @click="$emit('click')">Purchase</RoundedButton>
            </div>
        </template>
    </CardSection>
</template>

<script setup>
import CardSection from './CardSection.vue'
import RoundedButton from './RoundedButton.vue'
defineProps({
    title: String,
    price: Number,
    description: String
})

defineEmits(['click'])
</script>