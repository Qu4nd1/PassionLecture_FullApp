import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Ajoute le token (s'il existe) à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Transforme une erreur de l'API (401, 403, 404, 409, 422...) en message lisible
export function getErrorMessage(error) {
  const status = error.response?.status
  if (status === 401) return 'Vous devez être connecté.'
  if (status === 403) return "Vous n'avez pas le droit de faire cette action."
  const data = error.response?.data
  return data?.errors?.[0]?.message ?? data?.message ?? 'Une erreur est survenue.'
}
export default api
