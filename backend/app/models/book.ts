import { BookSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Author from './author.ts'
import Genre from './genre.ts'
import User from './user.ts'
import Rating from './rating.ts'

export default class Book extends BookSchema {
  // send averageRating and ratingsCount (withAggregate/withCount) in the JSON, under "meta"
  serializeExtras = true
  // 1 Book belongs to 1 Author
  @belongsTo(() => Author)
  declare author: BelongsTo<typeof Author>
  // 1 Book belongs to 1 Genre
  @belongsTo(() => Genre)
  declare genre: BelongsTo<typeof Genre>
  // 1 Book belongs to 1 User
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
  // 1 Book has many Rating
  @hasMany(() => Rating)
  declare ratings: HasMany<typeof Rating>
}
