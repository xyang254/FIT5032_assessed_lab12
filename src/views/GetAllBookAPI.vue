<template>
  <div v-if="apiResponse" class="api-response">
    <pre>{{ JSON.stringify(apiResponse, null, 2) }}</pre>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const apiResponse = ref(null)
const books = ref([])
const loading = ref(false)
const error = ref(null)

const getAllBooks = async () => {
  loading.value = true
  error.value = null

  try {
    const response = await fetch('src/assets/json/authors.json')

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const authors = await response.json()

    books.value = authors.flatMap(author =>
      author.famousWorks.map(book => ({
        title: book,
        author: author.name
      }))
    )

    apiResponse.value = {
      success: true,
      data: {
        totalBooks: books.value.length,
        books: books.value
      },
      timestamp: new Date().toISOString()
    }
  } catch (err) {
    error.value = `Error loading book data: ${err.message}`
    console.error('Error loading book data:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  getAllBooks()
})
</script>