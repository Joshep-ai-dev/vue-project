<template>
    <div v-if="loading">
        <SkeletonBookingItem></SkeletonBookingItem>
        </div>
        <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <BookingItem 
        v-for="booking in bookings" 
        :key="booking.id" 
        :title="booking.title" 
        :status="booking.status"
        @report="reportCourse(booking.id)">
        </BookingItem>
    </div>
</template>

<script setup>
    import { onMounted } from 'vue'

    import BookingItem from './BookingItem.vue'
    import SkeletonBookingItem from './SkeletonBookingItem.vue'


    import useBookings from '../composables/useBookings'
    const { bookings, loading, fetchBookings, reportCourse } = useBookings()

    onMounted(() => {
        fetchBookings()
    })
</script>