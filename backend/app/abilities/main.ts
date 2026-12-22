/*
|--------------------------------------------------------------------------
| Bouncer abilities
|--------------------------------------------------------------------------
|
| You may export multiple abilities from this file and pre-register them
| when creating the Bouncer instance.
|
| Pre-registered policies and abilities can be referenced as a string by their
| name. Also they are must if want to perform authorization inside Edge
| templates.
|
*/

import type Book from '#models/book'
import type Rating from '#models/rating'
import type User from '#models/user'
import { Bouncer } from '@adonisjs/bouncer'

/**
 * Delete the following ability to start from
 * scratch
 */
export const editUser = Bouncer.ability(() => {
  return true
})

/**
 * Edit a book only if the correct user or admin
 */
export const editBook = Bouncer.ability((user: User, book: Book) => {
  return user.id === book.userId || Boolean(user.isAdmin)
})

/**
 * Edit a rating only if the correct user or admin
 */
export const editRating = Bouncer.ability((user: User, rating: Rating) => {
  return user.id === rating.userId || Boolean(user.isAdmin)
})
