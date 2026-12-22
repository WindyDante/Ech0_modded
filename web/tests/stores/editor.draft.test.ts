// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useEditorStore } from '@/stores/editor'
import { ImageLayout } from '@/enums/enums'

vi.mock('@/service/api', () => ({
  fetchAddEcho: vi.fn(),
  fetchUpdateEcho: vi.fn(),
  fetchGetTags: vi.fn(),
  fetchGetEchoById: vi.fn(),
  fetchQueryEchos: vi.fn(),
}))

vi.mock('vue-i18n', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue-i18n')>()
  return {
    ...actual,
    useI18n: () => ({ t: (key: string) => key }),
  }
})

const DRAFT_KEY = 'editor_echo_draft_v1'

describe('editor local draft', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('saves a complete snapshot explicitly and reports the persisted timestamp', () => {
    const editorStore = useEditorStore()
    editorStore.echoToAdd.content = '把今天的光留在草稿里'
    editorStore.echoToAdd.private = true
    editorStore.echoToAdd.layout = ImageLayout.GRID
    editorStore.tagToAdd = ['日常', '光影']
    editorStore.setFilesToAdd([
      {
        id: 'file-warm',
        url: 'https://example.test/warm.jpg',
        storage_type: 'local',
        category: 'image',
        width: 900,
        height: 1200,
      },
    ])

    const savedAt = editorStore.saveDraft()

    expect(savedAt).toBeTypeOf('number')
    expect(editorStore.draftSavedAt).toBe(savedAt)
    expect(editorStore.hasDraftContent()).toBe(true)
    const stored = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? '{}')
    expect(stored.savedAt).toBe(savedAt)
    expect(stored.echoToAdd).toEqual({
      content: '把今天的光留在草稿里',
      private: true,
      layout: ImageLayout.GRID,
    })
    expect(stored.tagToAdd).toEqual(['日常', '光影'])
    expect(stored.filesToAdd).toHaveLength(1)
    expect(stored.filesToAdd[0]).toMatchObject({ id: 'file-warm', width: 900, height: 1200 })
  })

  it('treats an empty compose as no draft and clears the previous snapshot', () => {
    const editorStore = useEditorStore()
    editorStore.echoToAdd.content = 'temporary thought'
    expect(editorStore.saveDraft()).toBeTypeOf('number')
    expect(localStorage.getItem(DRAFT_KEY)).not.toBeNull()

    editorStore.echoToAdd.content = '   '
    expect(editorStore.saveDraft()).toBeNull()
    expect(editorStore.draftSavedAt).toBeNull()
    expect(editorStore.hasDraftContent()).toBe(false)
    expect(localStorage.getItem(DRAFT_KEY)).toBeNull()
  })

  it('clears the draft and its timestamp when composing is explicitly reset', () => {
    const editorStore = useEditorStore()
    editorStore.echoToAdd.content = 'discard me'
    expect(editorStore.saveDraft()).toBeTypeOf('number')

    editorStore.clearEditor()

    expect(editorStore.draftSavedAt).toBeNull()
    expect(editorStore.echoToAdd.content).toBe('')
    expect(localStorage.getItem(DRAFT_KEY)).toBeNull()
  })
})
