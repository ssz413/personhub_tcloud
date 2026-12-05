<script setup lang="ts">
import type { Profile, ShowcaseCard } from '~/types/profile'
import { createCard, GRADIENTS } from '~/utils/content'

const props = defineProps<{ profile: Profile; kind: 'experience' | 'works' }>()
const { t } = useI18n()

const LIMIT = 3

const list = computed<ShowcaseCard[]>(() =>
  props.kind === 'experience' ? props.profile.experiences : props.profile.works
)
const label = computed(() =>
  props.kind === 'experience'
    ? t('editors.showcase.experienceLabel')
    : t('editors.showcase.worksLabel')
)
const expanded = ref<string>(list.value[0]?.id ?? '')

function toggle(id: string) {
  expanded.value = expanded.value === id ? '' : id
}

function add() {
  if (list.value.length >= LIMIT) return
  const card = createCard({
    title:
      props.kind === 'experience'
        ? t('editors.showcase.newExperience')
        : t('editors.showcase.newWorks'),
    gradient: GRADIENTS[list.value.length % GRADIENTS.length]
  })
  list.value.push(card)
  expanded.value = card.id
}

function remove(index: number) {
  list.value.splice(index, 1)
  if (!list.value.some((item) => item.id === expanded.value)) {
    expanded.value = list.value[0]?.id ?? ''
  }
}

function move(index: number, delta: number) {
  const target = index + delta
  if (target < 0 || target >= list.value.length) return
  const [item] = list.value.splice(index, 1)
  list.value.splice(target, 0, item)
}
</script>

<template>
  <div class="editor-panel">
    <div class="editor-heading">
      <h3>{{ label }}</h3>
      <span class="counter">{{ list.length }}/{{ LIMIT }}</span>
    </div>
    <p class="editor-tip">
      {{ t('editors.showcase.tip', { limit: LIMIT, label }) }}
    </p>

    <div v-for="(item, index) in list" :key="item.id" class="sub-block">
      <div class="sub-head">
        <button type="button" class="mini-btn" @click="toggle(item.id)">
          {{ expanded === item.id ? t('editors.showcase.collapse') : t('editors.showcase.edit') }}
        </button>
        <strong>{{ item.title || t('editors.showcase.unnamed') }}</strong>
        <button type="button" class="mini-btn" :disabled="index === 0" @click="move(index, -1)">↑</button>
        <button
          type="button"
          class="mini-btn"
          :disabled="index === list.length - 1"
          @click="move(index, 1)"
        >
          ↓
        </button>
        <button type="button" class="mini-btn danger" @click="remove(index)">{{ t('common.delete') }}</button>
      </div>

      <div v-if="expanded === item.id">
        <div class="field">
          <label>{{ t('editors.showcase.title') }}</label>
          <input v-model="item.title" class="input" :placeholder="t('editors.showcase.titlePlaceholder')" />
        </div>
        <div class="input-row">
          <div class="field">
            <label>{{ t('editors.showcase.subtitle') }}</label>
            <input v-model="item.subtitle" class="input" :placeholder="t('editors.showcase.subtitlePlaceholder')" />
          </div>
          <div class="field">
            <label>{{ t('editors.showcase.period') }}</label>
            <input v-model="item.period" class="input" :placeholder="t('editors.showcase.periodPlaceholder')" />
          </div>
        </div>
        <div class="field">
          <label>{{ t('editors.showcase.tag') }}</label>
          <input v-model="item.tag" class="input" :placeholder="t('editors.showcase.tagPlaceholder')" />
        </div>
        <div class="field">
          <label>{{ t('editors.showcase.description') }}</label>
          <textarea
            v-model="item.description"
            class="textarea"
            rows="2"
            :placeholder="t('editors.showcase.descriptionPlaceholder')"
          />
        </div>
        <div class="field">
          <label>{{ t('editors.showcase.detail') }}</label>
          <textarea
            v-model="item.detail"
            class="textarea"
            rows="4"
            :placeholder="t('editors.showcase.detailPlaceholder')"
          />
        </div>
        <div class="field">
          <label>{{ t('editors.showcase.link') }} <span class="field-hint">{{ t('common.optional') }}</span></label>
          <input v-model="item.link" class="input" :placeholder="t('editors.showcase.linkPlaceholder')" />
        </div>
        <StudioImageField
          v-model="item.cover"
          :label="t('editors.showcase.cover')"
          :hint="t('editors.showcase.coverHint')"
          aspect="wide"
        />
        <div class="field">
          <label>{{ t('editors.showcase.gradient') }}</label>
          <div class="swatches">
            <button
              v-for="gradient in GRADIENTS"
              :key="gradient"
              type="button"
              class="swatch"
              :class="{ 'is-active': item.gradient === gradient }"
              :style="{ background: gradient }"
              :aria-label="t('editors.showcase.gradientAria')"
              @click="item.gradient = gradient"
            />
          </div>
        </div>
      </div>
    </div>

    <button type="button" class="add-btn" :disabled="list.length >= LIMIT" @click="add">
      {{
        list.length >= LIMIT
          ? t('editors.showcase.limitReached', { limit: LIMIT })
          : t('editors.showcase.add', { label })
      }}
    </button>
  </div>
</template>
