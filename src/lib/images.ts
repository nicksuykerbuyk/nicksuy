/**
 * Afbeeldingen van de oude site staan in src/assets/uploads/ met dezelfde map-
 * structuur als wp-content/uploads (jaar/maand/bestand). Zo kan je ze opzoeken
 * met het oude pad, bv. upload('2022/11/foto.png').
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/uploads/**/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', {
  eager: true,
});

export function upload(path: string): ImageMetadata {
  const key = '/src/assets/uploads/' + path.replace(/^.*\/wp-content\/uploads\//, '').replace(/^\//, '');
  const file = files[key];
  if (!file) throw new Error(`Afbeelding ontbreekt: ${key}`);
  return file.default;
}

/** Alt-tekst uit een bestandsnaam zoals WordPress die maakte ("Foo-bar-baz.png" → "Foo bar baz") */
export function altFromFile(path: string): string {
  const name = path.split('/').pop()!.replace(/\.\w+$/, '').replace(/-\d+x\d+$/, '');
  return name.replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
}
