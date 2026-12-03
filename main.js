const { electerm } = self

function closeBookmarkPicker (event) {
  const { panel } = event.detail
  if (panel?.type === 'addTabMenu') {
    electerm.closePanel(panel.id)
  }
}

electerm.addEventListener('bookmarkOpen', closeBookmarkPicker)
