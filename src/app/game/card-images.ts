import { CARDS_BASE_PATH, CARDS_MANIFEST_URL } from '../constants/game.constants';

export async function loadCardImagesFromPublic(): Promise<string[]> {
  const response = await fetch(CARDS_MANIFEST_URL);
  if (!response.ok) {
    throw new Error('Could not load card images from the public folder.');
  }

  const filenames = (await response.json()) as unknown;
  if (!Array.isArray(filenames) || filenames.some((name) => typeof name !== 'string')) {
    throw new Error('Card manifest format is invalid.');
  }

  return filenames.map((filename) => `${CARDS_BASE_PATH}${filename}`);
}
