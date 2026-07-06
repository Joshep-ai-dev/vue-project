<template>
  <div class="p-4 space-y-8">
    <h1 class="text-4xl font-medium">Courses Hub</h1>
    <h2 class="text-2xl font-medium">All Courses</h2>
    <div v-if="loading">
      <SkeletonCourseItem v-for="n in 2" :key="n"></SkeletonCourseItem>
    </div>
    <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <CourseSection @register="registerCourse($event)"></CourseSection>
    </div>
  
    <h2 class="text-2xl font-medium">Your Courses</h2>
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
  </div>
</template>

<script setup>
import {ref, onMounted} from 'vue'

import BookingItem from './components/BookingItem.vue'
import SkeletonBookingItem from './components/SkeletonBookingItem.vue'
import CourseSection from './components/CourseSection.vue'

const bookings = ref([])
const loading = ref(false)


const registerCourse = async (course) => {
  console.log(course)
  if (bookings.value.some(b => b.id === course.id)) {
    alert('You have already registered for this course.')
    return
  }
  const newCourse = {
    id: course.id,
    title: course.title,
    price: course.price,
    description: course.description,
    status: 'pending'
  }
  await fetch('http://localhost:3001/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      ...newCourse,
      status: 'confirmed'
    })
  })
  bookings.value.push(newCourse)

  try {
    const response = await fetch('http://localhost:3001/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...newCourse,
        status: 'confirmed'
      })
    })
    if (response.ok) {
      const index = bookings.value.findIndex(b => b.id === course.id)
      bookings.value[index] = await response.json()
    }else {
      bookings.value = bookings.value.filter(b => b.id !== course.id)
    }
  } catch (error) {
    console.error(error)
    bookings.value = bookings.value.filter(b => b.id !== course.id)
  }
}

const fetchBookings = async () => {
  try {
    const response = await fetch('http://localhost:3001/bookings')
    if (!response.ok) {
      throw new Error('Failed to fetch bookings')
    }
    bookings.value = await response.json()
  } finally {
    loading.value = false
  }
}

const reportCourse = async (id) => {
  const index = bookings.value.findIndex(b => b.id === id)
  const toDeletedCourse = bookings.value[index]
  bookings.value.splice(index, 1)
  try {
    const response = await fetch(`http://localhost:3001/bookings/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) {
      throw Error("Could not delete")
    }
  } catch (error) {
    console.error(error)
    bookings.value.splice(index, 0, toDeletedCourse)
  }
}
onMounted(() => {
  fetchBookings()
})
</script>

<style scoped></style>