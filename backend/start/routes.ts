/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'
import AutoSwagger from 'adonis-autoswagger'
import swagger from '#config/swagger'

router.get('/', () => {
  return { hello: 'world' }
})

router
  .group(() => {
    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('profile', [controllers.Profile, 'show'])
        router.post('logout', [controllers.AccessTokens, 'destroy'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())

    // Route pour les 5 derniers livres
    router.get('books/latest', [controllers.Books, 'latest'])
    // Routes pour le CRUD /books
    router
      .resource('books', controllers.Books)
      .use(['store', 'update', 'destroy'], middleware.auth())
      .apiOnly()
    // Routes pour le CRUD /authors
    router
      .resource('authors', controllers.Authors)
      .use(['store', 'update', 'destroy'], middleware.auth())
      .apiOnly()
    // Routes pour le CRUD /genres
    router
      .resource('genres', controllers.Genres)
      .use(['store', 'update', 'destroy'], middleware.auth())
      .apiOnly()
    // Ratings de 1 livre: create & list
    router
      .resource('books.ratings', controllers.Ratings)
      .only(['index', 'store'])
      .use(['store'], middleware.auth())

    // 1 rating: show, update, delete
    router
      .resource('ratings', controllers.Ratings)
      .only(['show', 'update', 'destroy'])
      .use(['update', 'destroy'], middleware.auth())
  })
  .prefix('/api/v1')

// Route de test
router.get('test', async () => {
  return 'API is working!'
})

// Documentation OpenAPI en YAML
router.get('swagger', async () => {
  return AutoSwagger.default.docs(router.toJSON(), swagger)
})

// Interface Swagger UI
router.get('docs', async () => {
  return AutoSwagger.default.ui('/swagger', swagger)
})
