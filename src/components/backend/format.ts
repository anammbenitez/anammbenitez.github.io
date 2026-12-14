/** Splits a shell command into its program and arguments, for syntax colouring. */
export function splitCommand(command: string): { program: string; args: string } {
  const space = command.indexOf(' ');
  return space === -1
    ? { program: command, args: '' }
    : { program: command.slice(0, space), args: command.slice(space + 1) };
}

/** "Other qualifications" -> "other-qualifications": a directory-like name derived from copy. */
export function toDirName(label: string): string {
  return label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** "With AI" -> "with_ai": a TOML-style table name derived from a skill group label. */
export function toTableName(label: string): string {
  return toDirName(label).replace(/-/g, '_');
}

/** "https://github.com/x" -> "github.com/x" */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, '');
}
