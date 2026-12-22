import path from 'node:path'
import url from 'node:url'

export default {
  path: path.dirname(url.fileURLToPath(import.meta.url)) + '/../',
  title: 'Passion Lecture API',
  version: '1.0.0',
  description: 'Documentation de l’API Passion Lecture',
  tagIndex: 3, // /api/v1/books -> "books"
  productionEnv: 'production',
  info: {
    title: 'Passion Lecture API',
    version: '1.0.0',
    description: 'Documentation de l’API Passion Lecture',
  },
  snakeCase: false, // our JSON fields are in camelCase
  debug: false,
  ignore: ['/', '/test', '/swagger', '/docs'],
  preferredPutPatch: 'PUT',
  common: {
    parameters: {},
    headers: {},
  },
  defaultSecurityScheme: 'BearerAuth',
  persistAuthorization: true,
  showFullPath: false,
}
