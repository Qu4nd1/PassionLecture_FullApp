import { editRating } from '#abilities/main'
import Book from '#models/book'
import Rating from '#models/rating'
import { createRatingValidator, updateRatingValidator } from '#validators/rating'
import type { HttpContext } from '@adonisjs/core/http'

export default class RatingsController {
  /**
   * @index
   * @summary List the ratings of a book
   * @responseBody 200 - <RatingDetailResponse[]>
   * @responseBody 404 - <MessageResponse> - Book not found
   */
  async index({ params, response }: HttpContext) {
    const book = await Book.findOrFail(params.book_id)
    const ratings = await book
      .related('ratings')
      .query()
      .preload('user')
      .orderBy('createdAt', 'desc')
    return response.ok(ratings)
  }

  /**
   * @store
   * @summary Rate a book (once per user)
   * @requestBody <createRatingValidator>.append("rating":4.5,"comment":"Super")
   * @responseBody 201 - <RatingResponse>
   * @responseBody 404 - <MessageResponse> - Book not found
   * @responseBody 409 - <ErrorResponse> - Book already rated by this user
   * @responseBody 422 - <ErrorResponse> - Validation error
   */
  async store({ auth, response, params, request }: HttpContext) {
    const book = await Book.findOrFail(params.book_id)
    const payload = await request.validateUsing(createRatingValidator)
    const completePayload = { ...payload, rating: payload.rating.toString(), userId: auth.user!.id }
    const checkRating = await book
      .related('ratings')
      .query()
      .where('user_id', auth.user!.id)
      .first()
    if (checkRating) {
      return response.conflict({
        errors: [
          {
            message:
              'Cannot rate this book because user has already rated it once. Update or delete the other rating first.',
          },
        ],
      })
    }
    const rating = await book.related('ratings').create(completePayload)
    return response.created(rating)
  }

  /**
   * @show
   * @summary Get one rating
   * @responseBody 200 - <RatingResponse>
   * @responseBody 404 - <MessageResponse> - Rating not found
   */
  async show({ params, response }: HttpContext) {
    const rating = await Rating.findOrFail(params.id)
    return response.ok(rating)
  }

  /**
   * @update
   * @summary Update a rating (owner or admin)
   * @requestBody <updateRatingValidator>.append("rating":4.5,"comment":"Super")
   * @responseBody 200 - <RatingResponse>
   * @responseBody 404 - <MessageResponse> - Rating not found
   * @responseBody 422 - <ErrorResponse> - Validation error
   */
  async update({ params, bouncer, response, request }: HttpContext) {
    const ratingRecord = await Rating.findOrFail(params.id)
    await bouncer.authorize(editRating, ratingRecord)
    const payload = await request.validateUsing(updateRatingValidator)
    const { rating, ...other } = payload
    ratingRecord.merge(other)
    if (rating !== undefined) {
      ratingRecord.rating = rating.toString()
    }
    await ratingRecord.save()
    return response.ok(ratingRecord)
  }

  /**
   * @destroy
   * @summary Delete a rating (owner or admin)
   * @responseBody 204 - No content - Rating deleted
   * @responseBody 404 - <MessageResponse> - Rating not found
   */
  async destroy({ params, bouncer, response }: HttpContext) {
    const rating = await Rating.findOrFail(params.id)
    await bouncer.authorize(editRating, rating)
    await rating.delete()
    return response.noContent()
  }
}
