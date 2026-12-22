import { editBook } from '#abilities/main'
import Book from '#models/book'
import { createBookValidator, updateBookValidator } from '#validators/book'
import type { HttpContext } from '@adonisjs/core/http'

export default class BooksController {
  /**
   * @index
   * @summary List all books (search by title)
   * @paramQuery search - Part of the title - @type(string)
   * @responseBody 200 - <BookDetailResponse[]>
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
   * @latest
   * @summary List the 5 latest books
   * @responseBody 200 - <BookDetailResponse[]>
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
   * @store
   * @summary Create a book
   * @requestBody <createBookValidator>.append("title":"Dune","numberOfPages":412,"summary":"Resume","editorName":"Pocket","releaseYear":1965,"genreId":1,"authorId":1,"coverImage":"/images/covers/dune.jpg","extract":"/extract/dune.pdf")
   * @responseBody 201 - <BookResponse>
   * @responseBody 422 - <ErrorResponse> - Validation error
   */
  async store({ request, response, auth }: HttpContext) {
    const payload = await request.validateUsing(createBookValidator)
    const completePayload = { ...payload, userId: auth.user!.id }
    const book = await Book.create(completePayload)
    return response.created(book)
  }

  /**
   * @show
   * @summary Get one book
   * @responseBody 200 - <BookDetailResponse>
   * @responseBody 404 - <MessageResponse> - Book not found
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
   * @update
   * @summary Update a book (owner or admin)
   * @requestBody <updateBookValidator>.append("title":"Dune","numberOfPages":412,"summary":"Resume","editorName":"Pocket","releaseYear":1965,"genreId":1,"authorId":1,"coverImage":"/images/covers/dune.jpg","extract":"/extract/dune.pdf")
   * @responseBody 200 - <BookResponse>
   * @responseBody 404 - <MessageResponse> - Book not found
   * @responseBody 422 - <ErrorResponse> - Validation error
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
   * @destroy
   * @summary Delete a book (owner or admin)
   * @responseBody 204 - No content - Book deleted
   * @responseBody 404 - <MessageResponse> - Book not found
   */
  async destroy({ params, bouncer, response }: HttpContext) {
    const book = await Book.findOrFail(params.id)
    await bouncer.authorize(editBook, book)
    await book.delete()
    return response.noContent()
  }
}
