<script setup>
import { computed } from 'vue'

const props = defineProps(['ratings'])

const average = computed(() => {
  if (props.ratings.length === 0) return null
  const total = props.ratings.reduce((sum, r) => sum + r.rating, 0)
  return (total / props.ratings.length).toFixed(1)
})
function formatDate(date) {
  return new Date(date).toLocaleString('fr-CH', { dateStyle: 'long', timeStyle: 'short' })
}
</script>
<template>
  <div class="comments-header">
    <h2>Commentaires ({{ ratings.length }})</h2>
    <span v-if="average">★ {{ average }} / 5</span>
  </div>
  <article class="comment-item" v-for="rating in ratings" :key="rating.id">
    <div class="comment-top">
      <div class="avatar">{{ (rating.user?.fullName || 'A').charAt(0).toUpperCase() }}</div>
      <strong>{{ rating.user?.fullName || 'Anonyme' }}</strong
      ><span class="date">{{ formatDate(rating.createdAt) }}</span>
    </div>
    <p>{{ rating.comment }}</p>
  </article>
</template>
<style scoped>
.comments-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--color-border);
}
.comments-header h2 {
  font-family: var(--font-display);
  font-weight: 400;
}
.comment-item {
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--color-border);
}
.comment-top {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.avatar {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--color-wash);
}
.date {
  color: var(--color-dust);
  font-size: 0.8125rem;
}
.comment-item p {
  color: var(--color-ink-light);
  line-height: 1.6;
}
</style>
