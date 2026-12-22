import api from './api'

export const getAuthors = () => {
  return api.get('/authors')
}
