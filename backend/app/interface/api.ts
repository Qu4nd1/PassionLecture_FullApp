import type { DateTime } from 'luxon'

/**
 * Shapes of the JSON responses, only used by the Swagger documentation
 */
export interface AuthorResponse {
  id: number
  firstname: string
  lastname: string
  createdAt: DateTime
  updatedAt: DateTime
}

export interface GenreResponse {
  id: number
  name: string
  createdAt: DateTime
  updatedAt: DateTime
}

export interface BookMeta {
  averageRating: string
  ratingsCount: number
}

export interface BookResponse {
  id: number
  title: string
  numberOfPages: number
  summary: string
  editorName: string
  releaseYear: number
  coverImage: string
  extract: string
  genreId: number
  authorId: number
  userId: number
  createdAt: DateTime
  updatedAt: DateTime
}

export interface BookDetailResponse {
  id: number
  title: string
  numberOfPages: number
  summary: string
  editorName: string
  releaseYear: number
  coverImage: string
  extract: string
  genreId: number
  authorId: number
  userId: number
  createdAt: DateTime
  updatedAt: DateTime
  author: AuthorResponse
  genre: GenreResponse
  meta: BookMeta
}

export interface RatingResponse {
  id: number
  rating: number
  comment: string
  userId: number
  bookId: number
  createdAt: DateTime
  updatedAt: DateTime
}

export interface RatingUser {
  id: number
  fullName: string
  email: string
  isAdmin: number
  createdAt: DateTime
  updatedAt: DateTime
}

export interface RatingDetailResponse {
  id: number
  rating: number
  comment: string
  userId: number
  bookId: number
  createdAt: DateTime
  updatedAt: DateTime
  user: RatingUser
}

export interface UserInfo {
  id: number
  fullName: string
  email: string
  createdAt: DateTime
  updatedAt: DateTime
  initials: string
}

export interface ProfileResponse {
  data: UserInfo
}

export interface AuthData {
  user: UserInfo
  token: string
}

export interface AuthResponse {
  data: AuthData
}

export interface MessageResponse {
  message: string
}

export interface ErrorResponse {
  errors: MessageResponse[]
}
