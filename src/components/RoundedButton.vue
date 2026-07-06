<template>
    <div>
        <button :class="['rounded-full px-3 py-1', variants[variant]?? variants.default] "
    @click="$emit('click')">
            <slot></slot>
        </button>
    </div>
</template>

<script setup>
const variants = {
    default: 'border border-gray-200 hover:bg-gray-100',
    danger: 'border border-red-500 text-red-500 hover:bg-red-100',
}
defineProps({
    variant: {
        type: String,
        default: 'default',
    },
})
defineEmits(['click'])
</script>