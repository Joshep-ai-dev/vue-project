import {ref} from 'vue'

const loading = ref(false)
const bookings = ref([])

const fetchBookings = async () => {
  loading.value = true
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

export default function useBookings() {
  return {
    bookings,
    loading,
    fetchBookings,
    registerCourse,
    reportCourse
  }
}