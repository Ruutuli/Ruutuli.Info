import { existsSync } from 'node:fs'
import { theme } from './theme'
export function resolveImage(path?:string){
 return path?.startsWith('/assets/') && existsSync('public'+path) ? path : ''
}
export const assets = Object.fromEntries(Object.entries(theme).map(([key,path])=>[key,resolveImage(path)])) as typeof theme
