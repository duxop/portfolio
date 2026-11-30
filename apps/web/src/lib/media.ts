// The licensed footage lives outside git (ADR 0019, ADR 0025). In development the site serves it
// from public/media; in production it comes from the Vercel Blob store, under the same paths.
// scripts/upload-media.mjs puts it in the store.

/** The Blob store's base URL, from the upload script's output. */
const STORE = 'https://1yrzpweqi4wslgpx.public.blob.vercel-storage.com';

/** A footage file's URL, from its path under media/. */
export const media = (path: string) =>
  `${process.env.NODE_ENV === 'production' ? STORE : ''}/media/${path}`;
