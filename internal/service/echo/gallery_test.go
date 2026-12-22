// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025-2026 lin-snow

package service_test

import (
	"testing"

	echoModel "github.com/lin-snow/ech0/internal/model/echo"
	echoService "github.com/lin-snow/ech0/internal/service/echo"
	"github.com/lin-snow/ech0/internal/test/helpers"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestGetGalleryImages_UsesCallerVisibilityScope(t *testing.T) {
	images := []echoModel.GalleryImage{{ID: "attachment-1", EchoID: "echo-1", URL: "/api/files/a.jpg"}}

	tests := []struct {
		name     string
		asMember bool
		scope    echoModel.PrivateScope
	}{
		{name: "anonymous", asMember: false, scope: echoModel.PrivateScope{}},
		{name: "signed-in member", asMember: true, scope: echoModel.PrivateScope{Authenticated: true}},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			repo := newEchoRepoMock(t)
			repo.EXPECT().GetGalleryImages(tc.scope).Return(images, nil).Once()
			svc := echoService.NewEchoService(nil, nil, nil, repo, nilBus)

			ctx := helpers.CtxAsUser(userID)
			if !tc.asMember {
				ctx = helpers.CtxAnonymous()
			}
			got, err := svc.GetGalleryImages(ctx)
			require.NoError(t, err)
			assert.Equal(t, images, got)
		})
	}
}
