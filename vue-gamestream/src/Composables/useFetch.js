import { reactive, onMounted } from 'vue'

export function useFetch(apiUrl = '', onSuccess = () => {}) {
  const state = reactive({
    error: null,
    isLoading: false,
    data: [],
  })

  const fetchGames = async () => {
    try {
      const response = await fetch(apiUrl)

      const json = await response.json()
      state.data = json.results
      onSuccess(json.results)
    } catch (e) {
      console.error(e)
      state.error = true
    } finally {
      state.isLoading = false
      state.error = false
    }
  }

  onMounted(fetchGames)

  return { state }
}
