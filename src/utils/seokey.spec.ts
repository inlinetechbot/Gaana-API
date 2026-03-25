import { describe, expect, it } from 'vitest'
import { extractSeokey } from './seokey.js'

describe('extractSeokey', () => {
  it('should extract seokey from full HTTPS URL', () => {
    expect(extractSeokey('https://gaana.com/song/tune-ka-mathabhar')).toBe('tune-ka-mathabhar')
  })

  it('should extract seokey from full HTTP URL', () => {
    expect(extractSeokey('http://gaana.com/album/thriller')).toBe('thriller')
  })

  it('should extract seokey from URL without protocol', () => {
    expect(extractSeokey('gaana.com/artist/arijit-singh')).toBe('arijit-singh')
  })

  it('should extract seokey from URL with www', () => {
    expect(extractSeokey('www.gaana.com/playlist/hits-2024')).toBe('hits-2024')
  })

  it('should return plain seokey as is', () => {
    expect(extractSeokey('tune-ka-mathabhar')).toBe('tune-ka-mathabhar')
  })

  it('should handle URLs with query parameters', () => {
    expect(extractSeokey('https://gaana.com/song/seokey?param=value')).toBe('seokey')
  })

  it('should handle URLs with fragments', () => {
    expect(extractSeokey('https://gaana.com/song/seokey#fragment')).toBe('seokey')
  })

  it('should handle plain seokeys with query parameters', () => {
    expect(extractSeokey('seokey?param=value')).toBe('seokey')
  })

  it('should return empty string for empty input', () => {
    expect(extractSeokey('')).toBe('')
  })

  it('should return empty string for whitespace input', () => {
    expect(extractSeokey('   ')).toBe('')
  })
})
