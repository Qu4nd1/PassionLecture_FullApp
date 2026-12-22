import Author from '#models/author'
import { createAuthorValidator, updateAuthorValidator } from '#validators/author'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthorsController {
  /**
   * @index
   * @summary List all authors
   * @responseBody 200 - <AuthorResponse[]>
   */
  async index({ response }: HttpContext) {
    const authors = await Author.query().orderBy('lastname').orderBy('firstname')
    return response.ok(authors)
  }

  /**
   * @store
   * @summary Create an author
   * @requestBody <createAuthorValidator>.append("firstname":"Frank","lastname":"Herbert")
   * @responseBody 201 - <AuthorResponse>
   * @responseBody 422 - <ErrorResponse> - Validation error
   */
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createAuthorValidator)
    const author = await Author.create(payload)
    return response.created(author)
  }

  /**
   * @show
   * @summary Get one author
   * @responseBody 200 - <AuthorResponse>
   * @responseBody 404 - <MessageResponse> - Author not found
   */
  async show({ params, response }: HttpContext) {
    const author = await Author.findOrFail(params.id)
    return response.ok(author)
  }

  /**
   * @update
   * @summary Update an author
   * @requestBody <updateAuthorValidator>.append("firstname":"Frank","lastname":"Herbert")
   * @responseBody 200 - <AuthorResponse>
   * @responseBody 404 - <MessageResponse> - Author not found
   * @responseBody 422 - <ErrorResponse> - Validation error
   */
  async update({ params, request, response }: HttpContext) {
    const author = await Author.findOrFail(params.id)
    const payload = await request.validateUsing(updateAuthorValidator)
    author.merge(payload)
    await author.save()
    return response.ok(author)
  }

  /**
   * @destroy
   * @summary Delete an author
   * @responseBody 204 - No content - Author deleted
   * @responseBody 404 - <MessageResponse> - Author not found
   * @responseBody 409 - <ErrorResponse> - Books are still linked to this author
   */
  async destroy({ params, response }: HttpContext) {
    const author = await Author.findOrFail(params.id)
    const book = await author.related('books').query().first()
    if (book) {
      return response.conflict({
        errors: [
          {
            message:
              'Cannot delete this author because books are still linked to it. Delete or reassign these books first.',
          },
        ],
      })
    }
    await author.delete()
    return response.noContent()
  }
}
