import api from './api'

export function getRatingsFromBook(bookId) {
  return api.get(`/books/${bookId}/ratings`)
}

export function addRating(bookId, rating) {
  return api.post(`/books/${bookId}/ratings`, rating)
}
