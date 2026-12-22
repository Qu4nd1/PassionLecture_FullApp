<script setup>
import { getGenres } from '@/services/GenreService'
import { getAuthors } from '@/services/AuthorService'
import { addBook } from '@/services/BookService'
import { getErrorMessage } from '@/services/api'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const book = ref({
  title: '',
  authorId: null,
  editorName: '',
  releaseYear: '',
  numberOfPages: '',
  coverImage: '',
  genreId: null,
  summary: '',
})

const genres = ref([])
const authors = ref([])
const error = ref('')

onMounted(async () => {
  const response = await getGenres()
  genres.value = response.data
  const responseAuthors = await getAuthors()
  authors.value = responseAuthors.data
})

async function handleSubmit() {
  error.value = ''
  try {
    await addBook(book.value)
    router.push({ name: 'myBooks' })
  } catch (e) {
    error.value = getErrorMessage(e)
  }
}
</script>
<template>
  <main class="page">
    <a class="back" href="mes-livres.html">← Retour</a>
    <h1 class="page-title">Ajouter un livre</h1>
    <div class="comment-form">
      <form @submit.prevent="handleSubmit">
        <div>
          <label class="field-label">Titre *</label>
          <input v-model="book.title" type="text" class="field-input" required />
        </div>
        <div>
          <label class="field-label">Auteur *</label
          ><select v-model="book.authorId" class="field-select" required>
            <option v-for="author in authors" :key="author.id" :value="author.id">
              {{ author.firstname }} {{ author.lastname }}
            </option>
          </select>
        </div>
        <div>
          <label class="field-label">Éditeur</label
          ><input v-model="book.editorName" type="text" class="field-input" required />
        </div>
        <div>
          <label class="field-label">Année de parution</label
          ><input
            v-model="book.releaseYear"
            type="text"
            class="field-input"
            required
            placeholder="ex. 1942"
          />
        </div>
        <div>
          <label class="field-label">Nombre de pages</label
          ><input v-model="book.numberOfPages" type="number" min="1" class="field-input" required />
        </div>
        <div>
          <label class="field-label">URL de la couverture</label
          ><input
            v-model="book.coverImage"
            class="field-input"
            placeholder="/images/... ou https://..."
          />
        </div>
        <div>
          <label class="field-label">Genre</label
          ><select v-model="book.genreId" class="field-select" required>
            <option v-for="genre in genres" :key="genre.id" :value="genre.id">
              {{ genre.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="field-label">Description</label>
          <textarea
            v-model="book.summary"
            type="text"
            class="field-textarea"
            rows="4"
            required
          ></textarea>
        </div>
        <p v-if="error" style="color: #b3261e">{{ error }}</p>
        <div class="actions">
          <button class="btn-rust" type="submit">Ajouter</button
          ><RouterLink to="/" class="btn-ghost">Annuler</RouterLink>
        </div>
      </form>
    </div>
  </main>
</template>
<style>
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,300;1,9..144,400&family=Source+Sans+3:wght@300;400;500;600&display=swap');

:root {
  --color-cream: #f5f0e8;
  --color-parchment: #ede6d6;
  --color-ink: #1a1714;
  --color-ink-light: #3d3732;
  --color-rust: #b5452a;
  --color-rust-hover: #9e3c24;
  --color-dust: #8c7b6b;
  --color-mist: #c8bfb0;
  --color-surface: #faf7f2;
  --color-border: #d4c9b8;
  --color-wash: #e8e0d0;
  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Source Sans 3', system-ui, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
}
body {
  margin: 0;
  background: var(--color-cream);
  color: var(--color-ink);
  font-family: var(--font-body);
}
a {
  color: inherit;
}
button,
input,
textarea,
select {
  font: inherit;
}

/* Navigation commune */
.nav-root {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--color-cream);
  border-bottom: 1px solid var(--color-border);
}
.nav-inner {
  max-width: 64rem;
  margin: 0 auto;
  padding: 0 1.5rem;
  min-height: 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.nav-logo {
  font-family: var(--font-display);
  font-size: 1.25rem;
  text-decoration: none;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}
.nav-link {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-ink-light);
  text-decoration: none;
  border-bottom: 1.5px solid transparent;
  padding-bottom: 2px;
}
.nav-link.active {
  color: var(--color-rust);
  border-bottom-color: var(--color-rust);
}
.nav-auth-btn {
  font-size: 0.8125rem;
  font-weight: 500;
  padding: 0.375rem 1rem;
  border-radius: 0.25rem;
  border: 1.5px solid var(--color-ink);
  background: transparent;
  text-decoration: none;
}

/* Mise en page et éléments réutilisés */
.page {
  max-width: 64rem;
  margin: 0 auto;
  padding: 3.5rem 1.5rem;
}
.page-title {
  font-family: var(--font-display);
  font-weight: 300;
  font-size: 2.5rem;
  margin: 0;
}
.actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}
.back {
  color: var(--color-rust);
  text-decoration: none;
  display: inline-block;
  margin-bottom: 2rem;
}

.btn-primary,
.btn-rust,
.btn-outline,
.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
}
.btn-primary {
  background: var(--color-ink);
  color: var(--color-cream);
  border: none;
}
.btn-rust {
  background: var(--color-rust);
  color: var(--color-surface);
  border: none;
}
.btn-outline {
  background: transparent;
  color: var(--color-ink);
  border: 1.5px solid var(--color-ink);
}
.btn-ghost {
  background: var(--color-wash);
  color: var(--color-ink-light);
  border: none;
}
.genre-pill {
  font-size: 0.75rem;
  color: var(--color-rust);
  background: #b5452a11;
  padding: 0.15rem 0.45rem;
  border-radius: 999px;
}

.cover {
  aspect-ratio: 5/7;
  overflow: hidden;
  background: var(--color-wash);
}
.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.author,
.rating {
  color: var(--color-dust);
}

/* Champs de formulaire communs */
.field-input,
.field-textarea,
.field-select {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border-radius: 0.25rem;
  border: 1px solid var(--color-mist);
  background: var(--color-cream);
  color: var(--color-ink);
}
.field-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-ink-light);
  margin-bottom: 0.25rem;
}

/* Pied de page commun */
.site-footer {
  border-top: 1px solid var(--color-border);
  margin-top: 4rem;
}
.site-footer-inner {
  max-width: 64rem;
  margin: 0 auto;
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: var(--color-dust);
  font-size: 0.8125rem;
}
.site-footer p {
  margin: 0;
}

@media (max-width: 700px) {
  .nav-inner {
    align-items: flex-start;
    padding-top: 1rem;
    padding-bottom: 1rem;
    flex-direction: column;
  }
  .nav-links {
    gap: 0.75rem;
  }
}

@media (max-width: 640px) {
  .page {
    padding: 2rem 1rem;
  }
  .site-footer-inner {
    flex-direction: column;
  }
}
</style>
<style scoped>
.comment-form {
  margin-top: 2rem;
  padding: 1.5rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.4rem;
}
.comment-form form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
