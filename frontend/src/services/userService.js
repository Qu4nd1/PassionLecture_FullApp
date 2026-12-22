import { ref } from 'vue'
import api from './api'

// true si un token est enregistré (sert au Header pour afficher connexion / déconnexion)
export const isLoggedIn = ref(!!localStorage.getItem('token'))

function saveToken(response) {
  // serialize() d'Adonis emballe la réponse dans "data"
  localStorage.setItem('token', response.data.data.token)
  isLoggedIn.value = true
}

export const createAcc = async (user) => {
  const response = await api.post('/auth/signup', user)
  saveToken(response)
}

export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials)
  saveToken(response)
}

export const logout = async () => {
  try {
    await api.post('/account/logout')
  } finally {
    localStorage.removeItem('token')
    isLoggedIn.value = false
  }
}

export const getProfile = () => {
  return api.get('/account/profile')
}
