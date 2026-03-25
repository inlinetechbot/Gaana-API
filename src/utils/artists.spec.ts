import { describe, expect, it } from 'vitest'
import { findArtistNames, findArtistSeoKeys, findArtistIds } from './artists.js'

describe('Artist utilities', () => {
  describe('findArtistNames', () => {
    it('should join multiple artist names with commas', () => {
      const artists = [{ name: 'Arijit Singh' }, { name: 'Shreya Ghoshal' }]
      expect(findArtistNames(artists)).toBe('Arijit Singh, Shreya Ghoshal')
    })

    it('should return a single artist name', () => {
      const artists = [{ name: 'Badshah' }]
      expect(findArtistNames(artists)).toBe('Badshah')
    })

    it('should return an empty string for empty array', () => {
      expect(findArtistNames([])).toBe('')
    })
  })

  describe('findArtistSeoKeys', () => {
    it('should join multiple artist seokeys with commas', () => {
      const artists = [{ seokey: 'arijit-singh' }, { seokey: 'shreya-ghoshal' }]
      expect(findArtistSeoKeys(artists)).toBe('arijit-singh, shreya-ghoshal')
    })

    it('should return a single artist seokey', () => {
      const artists = [{ seokey: 'badshah' }]
      expect(findArtistSeoKeys(artists)).toBe('badshah')
    })

    it('should return an empty string for empty array', () => {
      expect(findArtistSeoKeys([])).toBe('')
    })
  })

  describe('findArtistIds', () => {
    it('should join multiple artist IDs with commas', () => {
      const artists = [{ artist_id: '123' }, { artist_id: '456' }]
      expect(findArtistIds(artists)).toBe('123, 456')
    })

    it('should return a single artist ID', () => {
      const artists = [{ artist_id: '789' }]
      expect(findArtistIds(artists)).toBe('789')
    })

    it('should return an empty string for empty array', () => {
      expect(findArtistIds([])).toBe('')
    })
  })
})
