// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

import { ref, watch, type Ref } from 'vue'
import { ImageLayout } from '@/enums/enums'
import { localStg } from '@/utils/storage'
import { theToast } from '@/utils/toast'
import { useBaseDialog } from '@/composables/useBaseDialog'
import type {
  EditorDraft,
  ExtensionToAdd,
  LocationToAdd,
  Translate,
  TweetToAdd,
  WebsiteToAdd,
} from './types'

const EDITOR_DRAFT_STORAGE_KEY = 'editor_echo_draft_v1'
const EDITOR_DRAFT_TTL_MS = 24 * 60 * 60 * 1000
const EDITOR_DRAFT_SAVE_DEBOUNCE_MS = 600

type DraftModuleDeps = {
  echoToAdd: Ref<App.Api.Ech0.EchoToAdd>
  filesToAdd: Ref<App.Api.Ech0.FileToAdd[]>
  websiteToAdd: Ref<WebsiteToAdd>
  videoURL: Ref<string>
  musicURL: Ref<string>
  githubRepo: Ref<string>
  extensionToAdd: Ref<ExtensionToAdd>
  locationToAdd: Ref<LocationToAdd>
  tweetToAdd: Ref<TweetToAdd>
  tagToAdd: Ref<string[]>
  isUpdateMode: Readonly<Ref<boolean>>
  resetAttachments: (files: App.Api.Ech0.FileToAdd[]) => void
  t: Translate
}

export function useDraftModule(deps: DraftModuleDeps) {
  const {
    echoToAdd,
    filesToAdd,
    websiteToAdd,
    videoURL,
    musicURL,
    githubRepo,
    extensionToAdd,
    locationToAdd,
    tweetToAdd,
    tagToAdd,
    isUpdateMode,
    resetAttachments,
    t,
  } = deps

  const { openConfirm } = useBaseDialog()

  const isRestoringDraft = ref<boolean>(false)
  const hasBoundDraftFlushListeners = ref<boolean>(false)
  const draftSavedAt = ref<number | null>(null)
  let draftTimer: ReturnType<typeof setTimeout> | null = null

  const clearLocalDraft = () => {
    localStg.removeItem(EDITOR_DRAFT_STORAGE_KEY)
    draftSavedAt.value = null
  }

  const hasDraftContent = () => {
    const hasText = !!echoToAdd.value.content?.trim()
    const hasTag = Array.isArray(tagToAdd.value) && tagToAdd.value.length > 0
    const hasFiles = filesToAdd.value.length > 0
    const hasWebsiteInput = !!websiteToAdd.value.title.trim() || !!websiteToAdd.value.site.trim()
    const hasExtInput =
      !!extensionToAdd.value.extension?.trim() ||
      !!extensionToAdd.value.extension_type ||
      !!videoURL.value.trim() ||
      !!musicURL.value.trim() ||
      !!githubRepo.value.trim()
    const hasLocationInput =
      locationToAdd.value.latitude !== null ||
      locationToAdd.value.longitude !== null ||
      !!locationToAdd.value.placeholder.trim()
    const hasTweetInput = !!tweetToAdd.value.url?.trim()

    return (
      hasText ||
      hasTag ||
      hasFiles ||
      hasWebsiteInput ||
      hasExtInput ||
      hasLocationInput ||
      hasTweetInput
    )
  }

  /**
   * Writes the current compose session to local storage immediately.
   * Returns the persisted timestamp, or null when there is nothing to keep
   * (empty compose, restoring, or an update session that must not overwrite a draft).
   */
  const saveDraftNow = (): number | null => {
    if (isRestoringDraft.value || isUpdateMode.value) return null
    if (!hasDraftContent()) {
      clearLocalDraft()
      return null
    }

    const savedAt = Date.now()
    const draft: EditorDraft = {
      savedAt,
      echoToAdd: {
        content: echoToAdd.value.content || '',
        private: !!echoToAdd.value.private,
        layout: echoToAdd.value.layout || ImageLayout.WATERFALL,
      },
      filesToAdd: filesToAdd.value.map((file) => ({
        id: file.id,
        url: file.url || '',
        storage_type: file.storage_type,
        category: file.category,
        content_type: file.content_type,
        key: file.key,
        size: file.size,
        width: file.width,
        height: file.height,
      })),
      websiteToAdd: {
        title: websiteToAdd.value.title || '',
        site: websiteToAdd.value.site || '',
      },
      videoURL: videoURL.value || '',
      musicURL: musicURL.value || '',
      githubRepo: githubRepo.value || '',
      extensionToAdd: {
        extension: extensionToAdd.value.extension || '',
        extension_type: extensionToAdd.value.extension_type || '',
      },
      locationToAdd: {
        latitude: locationToAdd.value.latitude,
        longitude: locationToAdd.value.longitude,
        placeholder: locationToAdd.value.placeholder || '',
      },
      tweetToAdd: {
        url: tweetToAdd.value.url || '',
        username: tweetToAdd.value.username || '',
        statusId: tweetToAdd.value.statusId || '',
      },
      tagToAdd: Array.isArray(tagToAdd.value) ? [...tagToAdd.value] : [],
    }
    localStg.setItem(EDITOR_DRAFT_STORAGE_KEY, draft)
    draftSavedAt.value = savedAt
    return savedAt
  }

  const scheduleSaveDraft = () => {
    if (draftTimer) clearTimeout(draftTimer)
    draftTimer = setTimeout(() => {
      saveDraftNow()
    }, EDITOR_DRAFT_SAVE_DEBOUNCE_MS)
  }

  const flushDraftOnPageLeave = () => {
    saveDraftNow()
  }

  const restoreDraftIfNeeded = () => {
    const draft = localStg.getItem<EditorDraft>(EDITOR_DRAFT_STORAGE_KEY)
    if (!draft) return
    if (typeof draft.savedAt !== 'number' || Date.now() - draft.savedAt > EDITOR_DRAFT_TTL_MS) {
      clearLocalDraft()
      return
    }

    openConfirm({
      title: t('editor.restoreDraftTitle'),
      description: t('editor.restoreDraftDesc'),
      onConfirm: () => {
        isRestoringDraft.value = true
        try {
          echoToAdd.value = {
            content: draft.echoToAdd?.content || '',
            private: !!draft.echoToAdd?.private,
            layout: draft.echoToAdd?.layout || ImageLayout.WATERFALL,
          }
          resetAttachments(draft.filesToAdd || [])
          websiteToAdd.value = {
            title: draft.websiteToAdd?.title || '',
            site: draft.websiteToAdd?.site || '',
          }
          videoURL.value = draft.videoURL || ''
          musicURL.value = draft.musicURL || ''
          githubRepo.value = draft.githubRepo || ''
          extensionToAdd.value = {
            extension: draft.extensionToAdd?.extension || '',
            extension_type: draft.extensionToAdd?.extension_type || '',
          }
          locationToAdd.value = {
            latitude:
              typeof draft.locationToAdd?.latitude === 'number'
                ? draft.locationToAdd.latitude
                : null,
            longitude:
              typeof draft.locationToAdd?.longitude === 'number'
                ? draft.locationToAdd.longitude
                : null,
            placeholder: draft.locationToAdd?.placeholder || '',
          }
          tweetToAdd.value = {
            url: draft.tweetToAdd?.url || '',
            username: draft.tweetToAdd?.username || '',
            statusId: draft.tweetToAdd?.statusId || '',
          }
          tagToAdd.value = Array.isArray(draft.tagToAdd) ? [...draft.tagToAdd] : []
          draftSavedAt.value = draft.savedAt
          theToast.info(t('editor.restoreDraftRecovered'))
        } finally {
          isRestoringDraft.value = false
        }
      },
      onCancel: () => {
        clearLocalDraft()
      },
    })
  }

  const initDraftWatchers = () => {
    watch(
      [
        echoToAdd,
        filesToAdd,
        websiteToAdd,
        videoURL,
        musicURL,
        githubRepo,
        extensionToAdd,
        locationToAdd,
        tweetToAdd,
        tagToAdd,
        isUpdateMode,
      ],
      () => {
        scheduleSaveDraft()
      },
      { deep: true },
    )
  }

  const initDraftLifecycle = () => {
    restoreDraftIfNeeded()
    if (!hasBoundDraftFlushListeners.value) {
      window.addEventListener('pagehide', flushDraftOnPageLeave)
      window.addEventListener('beforeunload', flushDraftOnPageLeave)
      hasBoundDraftFlushListeners.value = true
    }
  }

  return {
    isRestoringDraft,
    draftSavedAt,
    clearLocalDraft,
    hasDraftContent,
    saveDraftNow,
    scheduleSaveDraft,
    flushDraftOnPageLeave,
    restoreDraftIfNeeded,
    initDraftWatchers,
    initDraftLifecycle,
  }
}
