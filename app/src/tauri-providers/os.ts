import process from './process'

export function tmpdir (): string { return process.env.TMP ?? process.env.TEMP ?? process.env.TMPDIR ?? '/tmp' }
export function homedir (): string { return process.env.USERPROFILE ?? process.env.HOME ?? '/' }
export function release (): string { return process.env.TABBY_OS_RELEASE ?? '' }
export function platform (): string { return process.platform }
export function arch (): string { return process.arch }
export default { tmpdir, homedir, release, platform, arch }
