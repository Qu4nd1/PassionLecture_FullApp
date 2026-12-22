import { editBook } from '#abilities/main'
import Book from '#models/book'
import { createBookValidator, updateBookValidator } from '#validators/book'
import type { HttpContext } from '@adonisjs/core/http'

export default class BooksController {
  /**
   * Display a list of resource
   */
  async index({ response, request }: HttpContext) {
    const filter = request.input('search')
    const query = Book.query()
      .preload('author')
      .preload('genre')
      .withAggregate('ratings', (q) => q.avg('rating').as('averageRating'))
      .withCount('ratings', (q) => q.as('ratingsCount'))
      .orderBy('title')
    if (filter) {
      query.where('title', 'LIKE', `%${filter}%`)
    }
    const books = await query
    return response.ok(books)
  }
  /**
   *
   */
  async latest({ response }: HttpContext) {
    const books = await Book.query()
      .preload('author')
      .preload('genre')
      .withAggregate('ratings', (q) => q.avg('rating').as('averageRating'))
      .withCount('ratings', (q) => q.as('ratingsCount'))
      .orderBy('createdAt', 'desc')
      .limit(5)
    return response.ok(books)
  }
  /**
   * Handle form submission for the create action
   */
  async store({ request, response, auth }: HttpContext) {
    const payload = await request.validateUsing(createBookValidator)
    const completePayload = { ...payload, userId: auth.user!.id }
    const book = await Book.create(completePayload)
    return response.created(book)
  }

  /**
   * Show individual record
   */
  async show({ params, response }: HttpContext) {
    const book = await Book.query()
      .preload('author')
      .preload('genre')
      .withAggregate('ratings', (q) => q.avg('rating').as('averageRating'))
      .withCount('ratings', (q) => q.as('ratingsCount'))
      .where('id', params.id)
      .firstOrFail()
    return response.ok(book)
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, bouncer, response }: HttpContext) {
    const book = await Book.findOrFail(params.id)
    await bouncer.authorize(editBook, book)
    const payload = await request.validateUsing(updateBookValidator)
    console.log(payload)
    book.merge(payload)
    await book.save()
    return response.ok(book)
  }

  /**
   * Delete record
   */
  async destroy({ params, bouncer, response }: HttpContext) {
    const book = await Book.findOrFail(params.id)
    await bouncer.authorize(editBook, book)
    await book.delete()
    return response.noContent()
  }
}
