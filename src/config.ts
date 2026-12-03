/** Public content only. Never put secrets in this client-side file. */
export const config = {
  name: 'Marie-Louise',
  mode: 'preview' as 'preview' | 'live',
  contactEmail: '',
  openingDate: '',
  // The original film is bundled with the site and loaded only when requested.
  film: `${import.meta.env.BASE_URL}media/marie-louise.mp4`,
  originalFilm: 'https://marie-louise-film.gregbt2024.chatgpt.site/',
};
