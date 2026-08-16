<script setup lang="ts">
defineProps<{
  to: string
  tag: string
  data: string
  titulo: string
  resumo: string
}>()
</script>

<template>
  <NuxtLink :to="to" class="card">
    <p class="card__meta">
      <span class="card__tag">{{ tag }}</span>
      <span class="card__data">{{ data }}</span>
    </p>
    <h3 class="card__titulo">{{ titulo }}</h3>
    <p class="card__resumo">{{ resumo }}</p>
    <span class="card__ler">Ler artigo →</span>
  </NuxtLink>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 18px;
  border: 1px solid var(--apgb-line-light-4);
  border-radius: var(--apgb-radius-card);
  padding: 30px 28px 32px;
  background: var(--apgb-paper-2);
  color: var(--apgb-text);
  transition: border-color var(--apgb-dur), transform var(--apgb-dur);
}

.card:hover {
  border-color: var(--apgb-label);
  transform: translateY(-4px);
  color: var(--apgb-text);
}

.card__meta {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0;
}

.card__tag {
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--apgb-label);
  border: 1px solid var(--apgb-line-light-5);
  border-radius: var(--apgb-radius-pill);
  padding: 6px 12px;
}

.card__data {
  font-family: var(--apgb-font-mono);
  font-size: 10.5px;
  letter-spacing: 0.16em;
  color: var(--apgb-muted);
}

.card__titulo {
  font-size: 21px;
  font-weight: 300;
  line-height: 1.35;
  letter-spacing: -0.005em;
  margin: 0;
}

.card__resumo {
  font-size: 14px;
  font-weight: 300;
  line-height: 1.7;
  opacity: 0.62;
  margin: 0;
}

.card__ler {
  font-size: 10.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--apgb-label);
  margin-top: auto;
}
</style>
