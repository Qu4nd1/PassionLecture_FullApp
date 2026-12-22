import Genre from '#models/genre'
import { createGenreValidator, updateGenreValidator } from '#validators/genre'
import type { HttpContext } from '@adonisjs/core/http'

export default class GenresController {
  /**
   * @index
   * @summary List all genres
   * @responseBody 200 - <GenreResponse[]>
   */
  async index({ response }: HttpContext) {
    const genres = await Genre.query().orderBy('name')
    return response.ok(genres)
  }

  /**
   * @store
   * @summary Create a genre
   * @requestBody <createGenreValidator>.append("name":"Fantastique")
   * @responseBody 201 - <GenreResponse>
   * @responseBody 422 - <ErrorResponse> - Validation error
   */
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createGenreValidator)
    const genre = await Genre.create(payload)
    return response.created(genre)
  }

  /**
   * @show
   * @summary Get one genre
   * @responseBody 200 - <GenreResponse>
   * @responseBody 404 - <MessageResponse> - Genre not found
   */
  async show({ params, response }: HttpContext) {
    const genre = await Genre.findOrFail(params.id)
    return response.ok(genre)
  }

  /**
   * @update
   * @summary Update a genre
   * @requestBody <updateGenreValidator>.append("name":"Fantastique")
   * @responseBody 200 - <GenreResponse>
   * @responseBody 404 - <MessageResponse> - Genre not found
   * @responseBody 422 - <ErrorResponse> - Validation error
   */
  async update({ params, request, response }: HttpContext) {
    const genre = await Genre.findOrFail(params.id)
    const genreId = genre.id
    const payload = await request.validateUsing(updateGenreValidator, {
      meta: { genreId: genreId },
    })
    genre.merge(payload)
    await genre.save()
    return response.ok(genre)
  }

  /**
   * @destroy
   * @summary Delete a genre
   * @responseBody 204 - No content - Genre deleted
   * @responseBody 404 - <MessageResponse> - Genre not found
   * @responseBody 409 - <ErrorResponse> - Books are still linked to this genre
   */
  async destroy({ params, response }: HttpContext) {
    const genre = await Genre.findOrFail(params.id)
    const book = await genre.related('books').query().first()
    if (book) {
      return response.conflict({
        errors: [
          {
            message:
              'Cannot delete this genre because books are still linked to it. Delete or reassign these books first.',
          },
        ],
      })
    }
    await genre.delete()
    return response.noContent()
  }
}
