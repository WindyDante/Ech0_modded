// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

package model

// GalleryImage is one image attachment of a published Echo, flattened with
// the small amount of parent Echo context the homepage lightbox needs.
// It is a request-scoped projection and has no table of its own.
type GalleryImage struct {
	ID            string `json:"id"`
	EchoID        string `json:"echo_id"`
	FileID        string `json:"file_id"`
	URL           string `json:"url"`
	ContentType   string `json:"content_type,omitempty"`
	Width         int    `json:"width,omitempty"`
	Height        int    `json:"height,omitempty"`
	SortOrder     int    `json:"sort_order"`
	EchoContent   string `json:"echo_content"`
	EchoUsername  string `json:"echo_username,omitempty"`
	EchoCreatedAt int64  `json:"echo_created_at"`
	Private       bool   `json:"private"`
}
