/** Une clases, sin las vacías. */
export const cx = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ');
