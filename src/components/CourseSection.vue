<template>
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <SkeletonCourseItem v-for="i in 2" :key="i"></SkeletonCourseItem>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <CourseItem 
            v-for="course in courses" 
            :key="course.id" 
            :title="course.title"
            :price="course.price" 
            :description="course.description"
            @click="registerCourse(course)">
        </CourseItem>
    </div>
</template>

<script setup>
import CourseItem from './CourseItem.vue'
import SkeletonCourseItem from './SkeletonCourseItem.vue'

import useBookings from '../composables/useBookings'
const {registerCourse} = useBookings()



import {ref, onMounted} from 'vue'

const courses = ref([])
const loading = ref(false)

const fetchCourses = async () => {
  loading.value = true
  try {
    const response = await fetch('http://localhost:3001/courses')
    if (!response.ok) {
      throw new Error('Failed to fetch courses')
    }
    courses.value = await response.json()
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchCourses()
})

</script>