<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2025-2026 lin-snow -->
<template>
  <Teleport to="body">
    <Transition name="publish-backdrop">
      <div
        v-if="modelValue"
        class="publish-drawer__backdrop"
        aria-hidden="true"
        @click="requestClose"
      />
    </Transition>

    <Transition name="publish-panel">
      <aside
        v-if="modelValue"
        id="publish-drawer"
        ref="drawerRef"
        class="publish-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="publish-drawer-title"
      >
        <header class="publish-drawer__header">
          <div class="publish-drawer__heading">
            <span class="publish-drawer__mark" aria-hidden="true">
              <Edit class="h-5 w-5" />
            </span>
            <div class="publish-drawer__titles">
              <p class="publish-drawer__eyebrow">
                {{
                  isUpdateMode ? t('publishDrawer.editEyebrow') : t('publishDrawer.composeEyebrow')
                }}
              </p>
              <h2 id="publish-drawer-title" class="publish-drawer__title">
                {{ isUpdateMode ? t('publishDrawer.editTitle') : t('publishDrawer.title') }}
              </h2>
            </div>
          </div>
          <button
            ref="closeButton"
            type="button"
            class="publish-drawer__close"
            :aria-label="t('publishDrawer.close')"
            @click="requestClose"
          >
            <Close class="h-[1.05rem] w-[1.05rem]" color="currentColor" />
          </button>
        </header>

        <div class="publish-drawer__body x-scrollbar">
          <TheEditor />
        </div>

        <footer class="publish-drawer__footer">
          <div class="publish-drawer__draft-info" aria-live="polite">
            <span class="publish-drawer__draft-label">
              {{ isUpdateMode ? t('publishDrawer.editLabel') : t('publishDrawer.draftLabel') }}
            </span>
            <span class="publish-drawer__draft-status" :data-state="draftStatusState">
              {{ draftStatusText }}
            </span>
          </div>

          <button
            v-if="!isUpdateMode"
            type="button"
            class="publish-drawer__draft-btn"
            :class="{ 'publish-drawer__draft-btn--saved': manualSaved }"
            :disabled="!canSaveDraft"
            @click="handleSaveDraft"
          >
            <Saveupdate class="h-4 w-4" aria-hidden="true" />
            <span>{{
              manualSaved ? t('publishDrawer.draftSaved') : t('publishDrawer.saveDraft')
            }}</span>
          </button>
        </footer>
      </aside>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import Close from '@/components/icons/close.vue'
import Edit from '@/components/icons/edit.vue'
import Saveupdate from '@/components/icons/saveupdate.vue'
import TheEditor from './TheEditor.vue'
import { useEditorStore } from '@/stores'
import { formatDateTime } from '@/utils/other'
import { theToast } from '@/utils/toast'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: boolean): void
}>()

const { t } = useI18n()
const editorStore = useEditorStore()
const { isUpdateMode, draftSavedAt, publishCompletedAt } = storeToRefs(editorStore)

const drawerRef = ref<HTMLElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const manualSaved = ref(false)
let manualSavedTimer: ReturnType<typeof setTimeout> | null = null
let focusTimer: ReturnType<typeof setTimeout> | null = null

const hasDraftContent = () => editorStore.hasDraftContent()
const canSaveDraft = computed(() => !isUpdateMode.value && hasDraftContent())
const draftStatusState = computed(() => {
  if (isUpdateMode.value) return 'update'
  if (!hasDraftContent()) return 'empty'
  return draftSavedAt.value ? 'saved' : 'pending'
})
const draftStatusText = computed(() => {
  if (isUpdateMode.value) return t('publishDrawer.updateHint')
  if (!hasDraftContent()) return t('publishDrawer.draftEmpty')
  if (draftSavedAt.value) {
    return t('publishDrawer.draftSavedAt', { time: formatDateTime(draftSavedAt.value) })
  }
  return t('publishDrawer.draftPending')
})

const handleSaveDraft = () => {
  if (isUpdateMode.value) return
  const savedAt = editorStore.saveDraft()
  if (savedAt === null) {
    manualSaved.value = false
    theToast.info(t('publishDrawer.draftEmptyToast'))
    return
  }

  manualSaved.value = true
  theToast.success(t('publishDrawer.draftSavedToast'))
  if (manualSavedTimer) clearTimeout(manualSavedTimer)
  manualSavedTimer = setTimeout(() => {
    manualSaved.value = false
    manualSavedTimer = null
  }, 1800)
}

const requestClose = () => {
  if (!props.modelValue) return
  // Flush a pending debounce before the editor unmounts. The draft module
  // ignores update sessions, so editing an existing Echo cannot replace a draft.
  if (!isUpdateMode.value) editorStore.saveDraft()
  manualSaved.value = false
  emit('update:modelValue', false)
}

let scrollLocked = false
let previousBodyOverflow = ''
let previousRootOverflow = ''
let lastFocused: HTMLElement | null = null

const syncScrollLock = (locked: boolean) => {
  if (locked === scrollLocked) return
  scrollLocked = locked
  if (locked) {
    previousBodyOverflow = document.body.style.overflow
    previousRootOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = previousBodyOverflow
    document.documentElement.style.overflow = previousRootOverflow
  }
}

const focusComposer = () => {
  if (!props.modelValue) return
  const input = drawerRef.value?.querySelector<HTMLTextAreaElement>('.editor-input')
  ;(input ?? closeButton.value)?.focus({ preventScroll: true })
}

watch(
  () => props.modelValue,
  async (open) => {
    if (focusTimer) {
      clearTimeout(focusTimer)
      focusTimer = null
    }
    if (open) {
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
      syncScrollLock(true)
      await nextTick()
      // The Markdown editor is an async chunk on its first open; fall back to
      // the close button until its textarea is ready.
      focusTimer = setTimeout(focusComposer, 90)
    } else {
      syncScrollLock(false)
      manualSaved.value = false
      const target = lastFocused
      lastFocused = null
      if (target?.isConnected) void nextTick(() => target.focus({ preventScroll: true }))
    }
  },
  { immediate: true },
)

watch(publishCompletedAt, () => {
  if (!props.modelValue) return
  manualSaved.value = false
  emit('update:modelValue', false)
})

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

const handleKeydown = (event: KeyboardEvent) => {
  if (!props.modelValue) return
  const root = drawerRef.value
  if (!root) return

  // Full-screen Markdown and confirm dialogs own Escape while they are open.
  if (document.documentElement.classList.contains('md-editor-full-open')) return
  if (
    event.target instanceof Element &&
    event.target.closest('[role="dialog"]') !== root &&
    !root.contains(event.target)
  ) {
    return
  }

  if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    requestClose()
    return
  }

  if (event.key !== 'Tab') return
  const focusable = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) => element.getClientRects().length > 0 && !element.hasAttribute('inert'),
  )
  if (focusable.length === 0) return
  const first = focusable[0] as HTMLElement
  const last = focusable[focusable.length - 1] as HTMLElement
  const active = document.activeElement
  if (event.shiftKey && (active === first || !root.contains(active))) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && (active === last || !root.contains(active))) {
    event.preventDefault()
    first.focus()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown, true))

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown, true)
  if (manualSavedTimer) clearTimeout(manualSavedTimer)
  if (focusTimer) clearTimeout(focusTimer)
  syncScrollLock(false)
})
</script>

<style scoped>
.publish-drawer__backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgb(24 18 14 / 38%);
  backdrop-filter: blur(5px) saturate(0.92);
}

.publish-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  width: min(100vw, 34rem);
  height: 100dvh;
  overflow: hidden;
  isolation: isolate;
  color: var(--color-text-primary);
  background: var(--color-bg-canvas);
  border-left: 1px solid var(--color-border-subtle);
  box-shadow: -28px 0 70px -34px rgb(22 14 8 / 56%);
}

@media (width >= 640px) {
  .publish-drawer {
    border-radius: 1.4rem 0 0 1.4rem;
  }
}

.publish-drawer::before {
  position: absolute;
  top: -7rem;
  right: -6rem;
  z-index: -1;
  width: 23rem;
  height: 23rem;
  pointer-events: none;
  content: '';
  background: var(--color-accent-soft);
  border-radius: 50%;
  opacity: 0.72;
  filter: blur(72px);
}

.publish-drawer__header {
  position: relative;
  z-index: 2;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: calc(1.05rem + env(safe-area-inset-top)) 1.1rem 0.95rem 1.25rem;
  border-bottom: 1px solid color-mix(in srgb, var(--color-border-subtle) 76%, transparent);
}

.publish-drawer__heading {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  min-width: 0;
}

.publish-drawer__mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2.45rem;
  height: 2.45rem;
  color: var(--color-accent);
  background: var(--color-accent-soft);
  border: 1px solid color-mix(in srgb, var(--color-accent) 16%, transparent);
  border-radius: 0.85rem;
  box-shadow: var(--shadow-soft);
}

.publish-drawer__mark :deep(svg path) {
  fill: currentColor;
}

.publish-drawer__titles {
  min-width: 0;
}

.publish-drawer__eyebrow {
  margin: 0 0 0.16rem;
  overflow: hidden;
  font-size: 0.68rem;
  font-weight: 650;
  line-height: 1.3;
  letter-spacing: 0.13em;
  color: var(--color-accent);
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
}

.publish-drawer__title {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: 1.28rem;
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: 0.025em;
  color: var(--color-text-primary);
}

.publish-drawer__close {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2.3rem;
  height: 2.3rem;
  color: var(--color-text-secondary);
  cursor: pointer;
  background: color-mix(in srgb, var(--color-bg-surface) 78%, transparent);
  border: 1px solid var(--color-border-subtle);
  border-radius: 9999px;
  box-shadow: var(--shadow-soft);
  transition:
    color 0.18s ease,
    background-color 0.18s ease,
    transform 0.18s ease;
}

.publish-drawer__close:hover {
  color: var(--color-text-primary);
  background: var(--color-bg-muted);
  transform: rotate(4deg);
}

.publish-drawer__close:focus-visible,
.publish-drawer__draft-btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.publish-drawer__body {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  padding: 1.05rem 1.1rem 5.25rem 1.25rem;
  overflow: hidden auto;
  overscroll-behavior: contain;
  scrollbar-color: var(--color-border-strong) transparent;
  scrollbar-width: thin;
}

.publish-drawer__footer {
  position: relative;
  z-index: 3;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 0.8rem 1.1rem calc(0.8rem + env(safe-area-inset-bottom)) 1.25rem;
  background: color-mix(in srgb, var(--color-bg-surface) 84%, transparent);
  border-top: 1px solid color-mix(in srgb, var(--color-border-subtle) 84%, transparent);
  box-shadow: 0 -12px 28px -26px rgb(28 16 8 / 34%);
  backdrop-filter: blur(18px) saturate(1.05);
}

.publish-drawer__draft-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.14rem;
  min-width: 0;
}

.publish-drawer__draft-label {
  font-size: 0.64rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 0.12em;
  color: var(--color-text-muted);
  text-transform: uppercase;
}

.publish-drawer__draft-status {
  display: flex;
  align-items: center;
  gap: 0.38rem;
  overflow: hidden;
  font-size: 0.76rem;
  font-weight: 500;
  line-height: 1.35;
  color: var(--color-text-secondary);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.publish-drawer__draft-status::before {
  flex: none;
  width: 0.38rem;
  height: 0.38rem;
  content: '';
  background: currentcolor;
  border-radius: 50%;
  opacity: 0.58;
}

.publish-drawer__draft-status[data-state='saved'] {
  color: var(--color-accent);
}

.publish-drawer__draft-status[data-state='pending']::before {
  animation: publish-draft-pulse 1.2s ease-in-out infinite;
}

.publish-drawer__draft-status[data-state='empty'] {
  color: var(--color-text-muted);
}

.publish-drawer__draft-btn {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 0.42rem;
  min-height: 2.4rem;
  padding: 0.45rem 0.9rem;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-text-primary);
  white-space: nowrap;
  cursor: pointer;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: 0.8rem;
  box-shadow: var(--shadow-soft);
  transition:
    color 0.18s ease,
    border-color 0.18s ease,
    background-color 0.18s ease,
    transform 0.18s ease,
    box-shadow 0.18s ease;
}

.publish-drawer__draft-btn :deep(svg path) {
  fill: currentColor;
}

.publish-drawer__draft-btn:hover:not(:disabled) {
  color: var(--color-accent);
  background: var(--color-bg-muted);
  border-color: color-mix(in srgb, var(--color-accent) 36%, var(--color-border-subtle));
  box-shadow: var(--shadow-sm);
  transform: translateY(-1px);
}

.publish-drawer__draft-btn:active:not(:disabled) {
  transform: translateY(0);
}

.publish-drawer__draft-btn:disabled {
  color: var(--color-text-muted);
  cursor: not-allowed;
  opacity: 0.56;
  box-shadow: none;
}

.publish-drawer__draft-btn--saved,
.publish-drawer__draft-btn--saved:hover:not(:disabled) {
  color: var(--color-accent);
  background: var(--color-accent-soft);
  border-color: color-mix(in srgb, var(--color-accent) 30%, transparent);
}

.publish-backdrop-enter-active,
.publish-backdrop-leave-active {
  transition: opacity 0.26s ease;
}

.publish-backdrop-enter-from,
.publish-backdrop-leave-to {
  opacity: 0;
}

.publish-panel-enter-active,
.publish-panel-leave-active {
  transition:
    transform 0.36s cubic-bezier(0.22, 0.8, 0.32, 1),
    opacity 0.25s ease;
}

.publish-panel-enter-from,
.publish-panel-leave-to {
  opacity: 0.55;
  transform: translateX(102%);
}

@keyframes publish-draft-pulse {
  0%,
  100% {
    opacity: 0.32;
  }

  50% {
    opacity: 0.9;
  }
}

@media (width <= 420px) {
  .publish-drawer__header {
    padding-inline: 1rem 0.85rem;
  }

  .publish-drawer__body {
    padding: 0.9rem 0.8rem 4.75rem;
  }

  .publish-drawer__footer {
    padding-inline: 1rem 0.85rem;
  }

  .publish-drawer__draft-status {
    font-size: 0.72rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .publish-drawer__draft-status[data-state='pending']::before {
    animation: none;
  }

  .publish-backdrop-enter-active,
  .publish-backdrop-leave-active,
  .publish-panel-enter-active,
  .publish-panel-leave-active,
  .publish-drawer__draft-btn,
  .publish-drawer__close {
    transition: none;
  }
}
</style>
