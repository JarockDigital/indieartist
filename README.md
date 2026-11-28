# Artist Promo Template (Brent Faiyaz Concept Demo)

Mobile-first single-page music artist smart-link & promo site built with HTML, CSS, and vanilla JS.

## Quick Client Swap

Open `app.js` and edit `ARTIST_CONFIG` at the top of the file:

- `sections`: toggle `showSocials` and `showTourDates` on or off per client
- `name`, `origin`, `releaseTag`, `releaseSubtitle`, `bio`, `footerCopy`
- `agencyCredit`: subtle footer attribution link (`Site by JAROCK DIGITAL`)
- `colorTheme`: updates CSS custom properties (`bg`, `surface`, `ink`, `muted`, `accent`, `accentInk`, `border`)
- `coverArt`: set `src` to a local image or URL (also powers the blurred hero backdrop; falls back to a procedural canvas cover when empty)
- `audioPreview`: set `src` to an MP3/WAV file plus `previewStartSeconds` and `previewLimitSeconds` to slice a stream-safe snippet for the interactive Wavesurfer waveform
- `tourDates` & `upcomingDrop`: expandable show rows with ticket links; when `showTourDates` is `false` or `tourDates` is empty, `upcomingDrop` renders automatically
- `links`: Spotify, Apple Music, optional `youtubeMusic`, `officialSite` (auto-hidden when blank), `bookingEmail`, and `socials` (`icon`: `instagram`, `tiktok`, `youtube`, `globe`)

## Local Preview

```bash
python3 -m http.server 8080
```
