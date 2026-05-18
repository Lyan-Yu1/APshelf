export function toYoutubePlaylistEmbed(urlOrListId: string): string {
  const listMatch = urlOrListId.match(/[?&]list=([^&]+)/);
  const listId = listMatch ? listMatch[1] : urlOrListId;
  return `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(listId)}`;
}

export function isYoutubeEmbed(url?: string): boolean {
  return Boolean(url && url.includes("youtube.com/embed/videoseries"));
}
