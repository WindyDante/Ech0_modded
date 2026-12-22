// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

package repository

import (
	"testing"

	echoModel "github.com/lin-snow/ech0/internal/model/echo"
	fileModel "github.com/lin-snow/ech0/internal/model/file"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/gorm"
)

func seedGalleryFile(t *testing.T, db *gorm.DB, id, category, url string) {
	t.Helper()
	require.NoError(t, db.Create(&fileModel.File{
		ID:          id,
		Key:         "gallery/" + id,
		StorageType: "local",
		URL:         url,
		Name:        id,
		Category:    category,
		UserID:      "u1",
		Width:       1200,
		Height:      800,
	}).Error)
}

func TestGetGalleryImages_IncludesOnlyVisibleEchoImagesInOrder(t *testing.T) {
	repo, db := newEchoRepo(t)

	seedEcho(t, db, "public-new", "Newest public note", false, 300)
	seedEcho(t, db, "private-newest", "Private note", true, 400)
	seedEcho(t, db, "public-old", "Older public note", false, 200)
	seedEcho(t, db, "text-only", "No attachments here", false, 500)

	seedGalleryFile(t, db, "f-second", "image", "/api/files/second.jpg")
	seedGalleryFile(t, db, "f-first", "image", "/api/files/first.jpg")
	seedGalleryFile(t, db, "f-private", "image", "/api/files/private.jpg")
	seedGalleryFile(t, db, "f-old", "image", "/api/files/old.jpg")
	seedGalleryFile(t, db, "f-audio", "audio", "/api/files/sound.mp3")
	seedGalleryFile(t, db, "f-unused", "image", "/api/files/unused.jpg")

	require.NoError(t, db.Create(&echoModel.EchoFile{ID: "a-second", EchoID: "public-new", FileID: "f-second", SortOrder: 1}).Error)
	require.NoError(t, db.Create(&echoModel.EchoFile{ID: "a-first", EchoID: "public-new", FileID: "f-first", SortOrder: 0}).Error)
	require.NoError(t, db.Create(&echoModel.EchoFile{ID: "a-private", EchoID: "private-newest", FileID: "f-private", SortOrder: 0}).Error)
	require.NoError(t, db.Create(&echoModel.EchoFile{ID: "a-old", EchoID: "public-old", FileID: "f-old", SortOrder: 0}).Error)
	require.NoError(t, db.Create(&echoModel.EchoFile{ID: "a-audio", EchoID: "public-old", FileID: "f-audio", SortOrder: 1}).Error)

	t.Run("anonymous sees only public Echo images, newest Echo first and attachment order kept", func(t *testing.T) {
		images, err := repo.GetGalleryImages(echoModel.PrivateScope{})
		require.NoError(t, err)
		require.Len(t, images, 3)

		assert.Equal(t, []string{"a-first", "a-second", "a-old"}, []string{images[0].ID, images[1].ID, images[2].ID})
		assert.Equal(t, "public-new", images[0].EchoID)
		assert.Equal(t, "Newest public note", images[0].EchoContent)
		assert.Equal(t, int64(300), images[0].EchoCreatedAt)
		assert.Equal(t, 1200, images[0].Width)
		assert.Equal(t, 800, images[0].Height)
		assert.False(t, images[0].Private)
		assert.Equal(t, "/api/files/first.jpg", images[0].URL)
	})

	t.Run("signed-in members also see private Echo images", func(t *testing.T) {
		images, err := repo.GetGalleryImages(echoModel.PrivateScope{Authenticated: true})
		require.NoError(t, err)
		require.Len(t, images, 4)
		assert.Equal(t, "a-private", images[0].ID)
		assert.True(t, images[0].Private)
		assert.Equal(t, "Private note", images[0].EchoContent)
		assert.Equal(t, "a-first", images[1].ID)
	})

	t.Run("no images yields an empty non-nil list", func(t *testing.T) {
		emptyRepo, _ := newEchoRepo(t)
		images, err := emptyRepo.GetGalleryImages(echoModel.PrivateScope{})
		require.NoError(t, err)
		assert.NotNil(t, images)
		assert.Empty(t, images)
	})
}
