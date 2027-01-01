# Cedar changelog archive — all recorded builds

Compiled December 7, 2026. Historical entries preserve release scope and availability notes; build 24 availability is recorded separately for each platform. Universal iOS is listed for both iPhone and iPad. Unused platform/build combinations are not invented. Skipped build numbers are not separate releases.

## September 23, 2026 roundup

[Cross-platform roundup](https://cedartv.github.io/cedar-tv-updates/releases/roundup-2026-09-23.html) covers Apple build 43, internal build 42 and Android parity work in progress.

## iPhone

### 1.0.0 · build 93 · 2026-12-13

December 13, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Minimal Live TV guide — Choose Minimal in Guide Style to hide times and countdowns in each row. The timeline stays visible. Standard remains the default.
- App Font — Keep your system font, switch to Inter or Source Sans 3, or choose Manrope for headings only.
- Browse from Search — Explore genres and decades without typing, or search for a sports team even if you don’t follow it.
- Sports Bar — Scores, plays and player stats now sit directly on the game background, with fewer boxes between sections.

#### Live TV and sports

- Late events — Search and Sports Bar still find guide listings that run past midnight. Ended events offer Watch Back when available.
- Guide labels — Long channel names have more room in Minimal. The timeline no longer shows partial time labels.

#### Home and libraries

- Cedar Originals — Choose from 18 new profile pictures in Woodland Friends, Scenic Trails and Movie Night. Your existing photo stays selected.
- Branch artwork — Genre and decade cards use labelled backdrops. Service, network and studio cards use smaller logo files with matching backgrounds.
- Silo profiles — If a linked viewer is missing, Cedar asks you to reconnect instead of switching to someone else’s library.
- Cloud storage — OneDrive is no longer supported. You can still connect a Dropbox folder.

#### Playback and Listen

- Saved music — Listen shows saved content first while your music sources load the remaining shelves.
- Replace Address — Update a music source’s address without losing the links to your saved songs.

#### Settings and accounts

- Wyzie subtitles — Use a personal API key without entering a backend URL.
- Public profiles — Discord linking and public Cedar Profiles have been retired. To delete an old profile or post, contact support.

#### Fixes

- Test cricket — See a Test on each playing day and find broadcasts for that day.
- Jellyfin landscape artwork — Wide cards prefer your chosen artwork language and fall back to a wide image instead of cropping a portrait.
- Listen cover art — Now Playing can reuse the current song’s artwork while a sharper version loads.
- Subtitle matches — Addic7ed searches use a series ID when available to avoid mixing up shows with similar titles.
- MDBList — Long lists now include items from later pages.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-93/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 90 · 2026-12-07

December 7, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Redesigned release notes reader — Settings › About and Software Update now present changelogs with clearer metadata, formatted sections and shareable QR codes.
- Tobacco Tie EPG mapping — Tobacco Ties that provide an EPG now link their live channels directly to guide programmes.
- Faster launch and navigation — smoother Home and detail scrolling, faster tab switching, and shared stream probing across playback, Multiview, downloads and previews.
- Shelf style previews — Settings previews now render through Home cards so wide artwork, ratings and titles match what you see on Home.

#### Live TV and playback

- Replay without reloading — replaying or seeking after a video ends now seeks directly instead of reloading the player.
- Shared stream probe cache — playback, Multiview, downloads and previews share one probe cache to avoid duplicate network checks.

#### Home and discovery

- Top-aligned portrait heroes — hero artwork on iPhone aligns to the top so portrait subjects are not cropped.
- Fewer repeated refreshes — coalesced artwork and metadata lookups, batched library enrichment saves, and skipped redundant tracking-list pulls.

#### Fixes

- iPhone hero artwork no longer crops the top of portrait subjects.

### 1.0.0 · build 89 · 2026-12-05

December 5, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Cedar Profiles — connect Discord from My Profile to get a public profile, share Branches, follow people, save copies of their lists, try their look, opt in to stats and achievements, and see a feed of what they share.
- People search — start a search with “@” to find people on Cedar.
- Music charts and playlists — play Top Songs and Top Albums from Music Home, and open Apple Music playlists instantly while songs are matched in the background.
- Richer notifications — a redesigned Notifications page with a status card and Send Test, grouped episode alerts with artwork and logos, and Watch Now, Snooze 10 Minutes and Retry buttons.
- Built-in trailers — many more movies and shows now have trailer previews.

#### Listen

- Hold menus everywhere — press and hold, or right-click on Mac, any Listen tile, song or album for its actions.
- Album pages — Apple-style shelves with popular songs.
- Music videos and spoken word — play music videos from music sources, and podcast and audiobook sources appear in Audiobooks.
- Downloads from music sources — save songs from your music sources for offline listening.

#### Home and discovery

- Where to Watch opens the app — selecting a streaming service opens its app straight to the title.
- My Profile — profile, Discord and public profile settings now live on one simpler page.

#### Fixes

- Siri music requests no longer fail with “Cedar isn’t responding”.
- Songs that play from a backup source keep their title, artist and cover art.
- Dolby Atmos and other M4A songs from music sources play reliably.
- Detail pages no longer stay blurred after switching profiles, and open with fewer repeated downloads.
- CarPlay recents are ordered by when you last played them.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-89/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-89)

### 1.0.0 · build 88 · 2026-12-02

December 2, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Listen hub for Music, Audiobooks and Radio — browse Music, Audiobooks and Radio from one Listen home with a shared mini player that follows whichever audio played last.
- Music libraries and Ask Cedar — stream from Subsonic/Navidrome, Jellyfin, Emby or Plex with synced lyrics, EQ, ReplayGain, gapless playback, LAN Jam, Last.fm scrobbling and Ask Cedar.
- Audiobooks — listen from Audiobookshelf, Jellyfin, Emby or Plex with chapter discovery, per-book speed, sleep timer fade, smart rewind, bookmarks and progress sync.
- Books and Read-Along — read EPUB, PDF and CBZ files with highlights, sticky notes and Markdown export, or pair an EPUB with its audiobook for Follow Narration.
- Cloud drives and network shares — connect Google Drive, Dropbox, OneDrive, Box, FTP, NFS and NNTP sources alongside SMB and WebDAV.

#### Listen and Books

- Syllable-timed karaoke lyrics — follow word-by-word synced lyrics in Music and Radio Now Playing from OpenSubsonic, Jellyfin and AMLL.
- Ask Siri to Play — start radio stations, music albums, playlists, audiobooks or Live TV channels hands-free with Siri on iPhone and CarPlay.
- Offline audiobook downloads — download audiobooks for offline listening and remove local copies from the audiobook detail page.
- Reading journal and stats — review saved highlights and notes in one journal, track reading stats and sync ebook progress with Audiobookshelf.

#### Home, discovery and appearance

- My Taste Builder — quickly rate titles in a guided taste deck to tune For You recommendations and build Taste Branches.
- Viewing Activity Timeline — browse a day-by-day history of what you watched in Viewing Stats, filtered by All, Movies or Episodes.
- Dark Filmstrip app icon — choose the new Dark Filmstrip alternate icon in Appearance settings.

#### Playback, subtitles and engine

- Default Subtitles mode — choose Off, Only for Foreign Audio or Always On from one setting in Audio & Subtitles and the player menu.
- OpenSubtitles file-hash matching — match online subtitles by media file hash for tighter sync with your exact release.
- Offline subtitle downloads — save external subtitles alongside downloaded movies and episodes for offline playback.
- Fill Picture Area and Binaural Object Audio — AetherEngine 7.78.0 adds automatic letterbox and pillarbox detection, binaural object audio shaping, chroma siting accuracy and FFmpeg 9.0.3.

#### Sharing and support

- Share Setup for Discord — preview a visual card of your Home layout and Branches and export a share-safe bundle for Discord.
- Send Logs to Cedar Staff — upload redacted diagnostics privately from Privacy & Diagnostics and receive a Discord reference code.

#### Fixes

- Sparse subtitles stay anchored accurately after seeking.
- HLS streams with timeline gaps or stale live edges recover more reliably.
- Native subtitle selection state stays in sync when switching tracks.
- Audio & Subtitles settings reflect the unified Default Subtitles mode cleanly across pages.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-88/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-88)

### 1.0.0 · build 87 · 2026-11-25

November 25, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Quick Actions filtering — choose a genre and then a decade inside a Quick Actions tile before it launches, for Random actions or every action.
- Playlist Cleaner — hide Live TV categories you never use and tidy channel names with the new Cleaner in Live TV & DVR settings.
- More list links — paste Trakt, Letterboxd, boxd.it, TMDB collection, IMDb chart or public MDBList links to add them as Branches.
- Radio Now Playing — a redesigned full-screen player with large artwork and synced lyrics; swipe up on the mini player to open it.
- Live TV in CarPlay — open Live TV channels in CarPlay, with video while parked on iOS 26.4 or later.

#### Home and Branches

- Movies and TV Shows pages — each page follows your Home layout until you customise it, so new profiles start with a familiar look.
- Branch designs — Logo and Marquee designs gain overlays, and Marquee no longer rotates on its own. VHS and Spine Numbers are retired.
- Edge-to-edge Branch hero — the hero at the top of a Branch page now runs edge to edge.
- Simpler wide layouts — the Cinematic, Detailed and Compact wide Home layouts are retired in favour of the remaining layouts.
- Clearer link errors — a link Cedar can’t use as a Branch now explains what went wrong and which links work.
- Random picks never come up empty — Random Movie and Random Show fall back to popular TMDB titles when your libraries have nothing to offer.
- Restore to Continue Watching — bring back titles you removed from Continue Watching.

#### Social and artwork

- Poster Stories — share a poster card as a Story on your Social page.
- Save Artwork — save or share any image from a title’s artwork editor.

#### Live TV, sports and calendar

- Live TV audio when locked — Live TV audio keeps playing with the screen locked and reconnects after a dropped stream.
- Calendar events — Apple Calendar events open the title in Cedar, show the network as the location and flag premieres and finales.

#### Playback and sources

- Merge Duplicate Files — identical files offered by several sources merge into one choice; on by default and can be turned off in Source Preferences.
- Player engine — AetherEngine 7.75.0 adds GPU inverse telecine, dav1d 1.5.5 and embedded fonts for MKV ASS subtitles.

#### Fixes

- Random Episode no longer picks Live TV channels.
- Tobacco Tie cached flags and runtime labels are read correctly.
- Viewing Stats shows posters correctly again.
- The Poster Calendar no longer leaves gaps.
- Dolby Vision Profile 5 MP4 files and HLS streams show scrub previews.
- Drag-to-reorder no longer crashes on iOS 27 and macOS 27.
- The hero no longer overlaps the content below it on iPhone Duo.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-87/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-87)

### 1.0.0 · build 86 · 2026-11-23

November 23, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Movies and TV Shows pages — give Movies and TV Shows their own hero, Branches, layout and IPTV categories, configured per profile in Settings › Home & Branches.
- TMDB, Letterboxd and MDBList charts — paste any public TMDB or Letterboxd list link to add it as a Branch without an account, or choose from twelve built-in MDBList charts.
- Sports Bar arrangement — reorder sports, pin favourite leagues to the top and hide leagues you never watch, saved with your profile on every device. Requested by dr.aaboulhosn on Discord.
- Live channels from Tobacco Ties — import 24/7 channels from Tobacco Ties straight into Live TV alongside your playlists, with live, upcoming and replay status badges.
- Apple Calendar sync — sync upcoming episodes and movie releases into a dedicated Apple Calendar, with your choice of look-ahead window.

#### Home and Branches

- Separate Tab Bar and Sidebar — the Tab Bar and Mac Toolbar now keep their own pages and order apart from the Cedar Sidebar, with the More tab optional.
- My Teams 7-day schedule — My Teams Home Branches now show your teams’ upcoming games for the next seven days alongside live games and today’s results.

#### Discovery, ratings and stats

- Redesigned person pages — actor and creator pages feature a hero backdrop, multi-role summaries, photo galleries and cleaner filmography grouping.
- AniList ratings — anime titles can display AniList ratings alongside your other rating sources. Requested by RyZ3n on Discord.
- Viewing Stats from watch history — Viewing Stats caches past plays from connected Trakt, Simkl and MDBList accounts for fuller history and insights. Requested by RyZ3n on Discord.
- Bilingual and Arabic title matching — bilingual provider titles and Arabic numerals match TMDB entries more reliably without losing diacritics or subtitles.

#### Live TV and sports

- Missing guide labels — replace empty No Event Scheduled guide slots with colour-coded blocks titled Channel Name, Live Broadcast or Local Programming.
- M3U playlist accuracy — repeated channels across groups keep separate entries, display names come from the playlist title, and Xtream live, movie and series paths are respected.

#### Playback, subtitles and servers

- Addic7ed TV subtitles — search TV episode subtitles from Addic7ed with no API key required, toggled under Online Subtitles.
- Next-episode source matching — auto-playing the next episode stays close to the resolution, HDR, release group and audio language you were already watching, and reads structured AIOStreams metadata.
- Post-play recommendations — after a film or series ends, Watchlist and catalog recommendations rotate per title instead of repeating the same four cards.
- Player engine and FFmpeg 9.0.2 — Apple devices update AetherEngine to 7.72.0 with hardware bwdif deinterlacing, inverse telecine and MPEG-TS Dolby Vision; Android TV updates its audio decoder to FFmpeg 9.0.2.

#### Profiles and parental controls

- Regional parental ratings — Kids rating limits compare titles against your region’s own certification system rather than relying only on US ratings.
- Discord community welcome — a one-time Home prompt after installing or updating invites adult profiles to join the Cedar Discord community.

#### Fixes

- Creating a Home Branch no longer carries over state from previously opened premade options.
- Short-lived dropped live streams back off cleanly instead of triggering rapid reconnect loops.
- Live playlists joined at the start pace playback at normal speed and resume in place when reopened.
- SMB share files report permission errors clearly instead of failing silently or retrying endlessly.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-86/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-86)

### 1.0.0 · build 85 · 2026-11-20

November 20, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Subtitle translation — translate subtitles into the language you choose, set for each profile. Show Original Too keeps the original line above the translation.
- Six new languages — Cedar is now in Italian, Japanese, Polish, Russian, Turkish and Spanish for Spain, alongside Latin American Spanish.
- Release labels — posters can show Release Date, Return Date, Airing, Renewed, Series Cancelled or Binge Ready at a glance.
- Right Now Branch — add a Home Branch with live games, favourite channels on now and reminders starting soon.
- App icons — every app icon is free for everyone, and all eight, Film Strip included, are on Apple TV and Android TV.

#### Home and Branches

- Server collections — add a Jellyfin or Emby collections view as a Branch Group, with one Branch per collection.
- Spotlight search — a quick search panel over any page. It’s the default on Mac, and Command-K opens it.
- Sidebar and tab bar — choose the Tab Bar or Toolbar, the More tab and which parts of the sidebar appear.
- Branch names — Branch names Cedar writes for you follow the app language.
- Search results — search combines discovery results with your provider’s own matches, so fewer titles go missing.

#### Posters and appearance

- Rank Bookmark — ranked titles can show their rank as a bookmark tucked into the poster’s corner.
- Based on labels — posters can say when a title is based on a novel, comic, manga, game, play or short story.
- Poster colour — a reworked colour band, new Color Only and Tinted Minimal styles, and ratings in the genre line.
- Artwork for your region — Cedar prefers artwork for your chosen country, and adds Spanish (Mexico) artwork.
- Appearance & General — settings are regrouped into Theme, Focus, App Icon & Extras and General cards.
- Film Strip — Film Strip Dark is retired, and anyone using it moves to Film Strip, art by armadillo.

#### Playback and subtitles

- AI Subtitles for streams — AI Subtitles now transcribe streams and MKV files as they play. On Mac they need macOS 26.
- Align with Embedded — corrects subtitles that slowly drift out of time, not just a fixed delay.
- Subtitles follow the profile — subtitle timing fixes, the sync offset and Translate belong to each profile.
- Use This Look on All Devices — one subtitle look for the profile on all your Apple devices.
- Playback Buffer — choose how far ahead Cedar reads a film or episode: 5 minutes, 15 minutes or as much as fits.
- Anime Upscaling — a line-art upscaler for anime and animation up to 1080p, remembered for each title.
- Server Order — rank your media servers so Cedar tries your preferred server first.
- IMDb episode ratings — episodes can show IMDb ratings, with your own OMDb key, in Advanced Metadata.
- Trakt reviews — title pages can show Trakt community reviews, without connecting Trakt.
- Next episodes — Cedar learns more reliably when you like the next episode to start.
- Player engine — DASH streams and HDR start sooner, Dolby Vision Profile 20 plays, audio-only MKA files have sound and PGS subtitles redraw after a seek.

#### Live TV and sports

- Cricket — follow international cricket, the IPL, the Big Bash League and the Sheffield Shield, with scorecards.
- Pick a Channel — link a game, team or league to the right channel, or mark one Not This Channel.
- List layout — show the Sports Bar as a compact list of games, league by league.
- Club names — games match channels even when your provider uses a club’s local-language name.
- Multiview with anything — add films, episodes and Custom Channels to Multiview, not just live channels.

#### Radio

- Lyric sync — lyrics highlight only when Cedar knows the song’s place. Select a line to sync them.
- CarPlay profiles — choose who’s listening in the car and browse Live TV audio by category.

#### Fixes

- Home edits, downloads and PIN checks say when something goes wrong instead of failing quietly.
- Downloaded files keep the right file extension.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-85/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-85)

### 1.0.0 · build 84 · 2026-11-15

November 15, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Film Strip icons — two new app icons with art by armadillo from Cedar Discord, in light and dark. Choose them in Settings › App Icon.
- Branch Group folders — pick a group’s folders, add more later, start from tiles, filter every folder at once, and copy Branches to other folders.
- Stats for Nerds — redesigned with chips, five columns and three live graphs for the stream you’re watching.

#### Home and Branches

- Continue Watching hero — Continue Watching can fill the Home hero, so what you’re in the middle of is the first thing you see.
- Folder Branch editor — a folder Branch opens straight away, with Choose Content and poster previews.
- Remove Empty Folders — tidy a Branch Group in one step by removing folders with nothing in them.
- Navigation editor — the editor for Cedar’s pages has been redesigned.

#### Live TV and sports

- Reorder custom channels — put your custom channels in the order you want.
- Show in Categories — list a Custom Lineup alongside the Live categories.
- Multiview from Tobacco Ties — add a Tobacco Tie live stream to Multiview.
- Fixtures order — league fixtures follow the league’s order, with the home side first for soccer and similar sports.
- Fight posters — feature the current bout, and title fights get a gold Title Fight label.
- Fight results — Hide While Live keeps bouts that are already decided on the card.

#### Playback and sources

- Subtitles above the controls — subtitles move up while the player controls are showing, so the controls never cover them.
- Emby Connect — sign in to Emby with your Emby Connect account.
- Live reconnects — a live stream that plays cleanly for a minute gets its full reconnect allowance back.
- Arabic search — search and title matching treat Arabic spelling variants as the same, such as أحمد and احمد.
- Downloads — downloads show their speed and the time left.
- Dolby Vision Profile 7 — Dolby Vision Profile 7 files with a full enhancement layer show their colour more accurately.

#### Fixes

- Home no longer stays on Loading Home… with a large Xtream playlist and Only Show Titles I Can Play.
- Media server search covers the whole library, and a large import no longer holds up detail pages.
- Large Plex imports retry and resume where they stopped.
- Silo plays Dolby Vision Profile 7 originals, and seeking in remuxed files lands in the right place.
- Simkl numbers anime episodes correctly, and Trakt renews its sign-in before it expires.
- Dexter: Resurrection opens the right show, and titles match by their original title too.
- TMDB air dates no longer show a day early or late.
- The search field keeps its text after Back, and tapping Search again focuses it.
- A grey oval no longer appears in the middle of the player.
- Trailers no longer crash on Mac, and opening in Infuse no longer crashes on iPhone.
- Branch captions no longer leave a gap when a title has no year.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-84/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-84)

### 1.0.0 · build 83 · 2026-11-11

November 11, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Source Cards — one page for card layout, fields and tags, with a preview of your last source search. New fields show video codec, bitrate, Dub · Sub and subtitles.
- Server Collections — Jellyfin and Emby collections, including lists your server’s plugins sync, become Branches in the server’s order. Open a server’s page and choose Branches.
- Source picker filters — set Picker Top Bar to Filters for chips that narrow one picker without changing your saved rules.

#### Home and Branches

- Clean sports cards — a sixth Sports Branch layout: a frosted card with the live clock, scores, records and the league.
- Live Sports cards — scores sit along the bottom of the card, and live cards show the game clock.

#### Playback and sources

- IPTV playlists — switch a playlist off and on, and turn every content type off.
- Tobacco Tie settings — switches for each capability, Replace Address, a Test button and Last Refreshed. On iPhone, iPad and Mac, Configure opens inside Cedar.
- Server availability — badges fill in while a large server is still being read, with a progress notice.
- Tag packs — read codecs, audio channels and streaming services more accurately.

#### Fixes

- SMB playback no longer stalls partway through large files.
- AV1 files whose container reports the wrong bit depth now play.
- Xtream playlists that send TMDB IDs as tmdb_id show Playlist Availability badges after their next refresh.
- Game cards show AET and PEN for football, and OT and SO for other sports.
- Swiping to delete a Branch in Home & Branches no longer closes Settings.

#### Known issues

- Titles from SMB shares don’t open in Infuse or other external players yet. Play them in Cedar.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-83/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-83)

### 1.0.0 · build 82 · 2026-11-09

November 9, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Right Now — a Live page that opens with live games, favorite channels on air and your reminders. On Apple TV, choose it under Live TV View.
- Share to Discord — show what you’re watching as your Discord status, and share your ratings to #ratings on Cedar’s Discord. Experimental.
- SMB network shares — connect SMB shares as well as WebDAV, together under Network Shares.
- Sports game pages — add head-to-head records, mini standings, recent form and officials, with better lineups and player photos.

#### Live TV, sports and DVR

- On Now — Favorites no longer repeat in On Now, and genres move to Browse by Genre.
- Remove from Continue Watching — remove a live channel from Continue Watching.
- Multiview full screen — play Multiview full screen.
- Stalker portals — sign in the way MAG boxes do, with clearer errors when a portal refuses.
- Recording status — channel and programme pages show what’s recording, with Stop Recording, Cancel Recording and Watch from Start.
- Scheduled Recordings — the Scheduled Recordings shelf shows recordings as cards.
- Home DVR — the Home DVR you pick is saved with the profile.
- Preferred Channels — choose the sports networks Cedar should try first, found by scanning your guide.
- Team pages — open with the live or next game.
- Soccer clubs — a club’s games from every competition appear together.
- League Overview — a league page opens on an Overview of games, standings and news.
- Lineups — lineups are clearer, with rugby and baseball layouts.
- Sports channels — guide matching for sports channels is more accurate.
- Sports cards — follow your overlay style. Feature becomes Showcase Landscape, and Feature XL is new.

#### Playback and sources

- Only When Needed — subtitles turn on when the audio isn’t in one of your subtitle languages.
- Trailer Language — choose the language trailers play in.
- Season posters — choose where season posters come from, and swipe through them.
- Stats for Nerds — a verdict row says whether playback is smooth, waiting on the source or dropping frames.
- Continue Watching — shows with new episodes move back up.

#### Home, profiles and settings

- Social Home — a Home Layout with story rings for trailers, For You, services, networks and studios. Experimental.
- Discord sign-in — syncs across your devices, and your Discord avatar can be your profile picture.
- Reorder Profiles — put profiles in the order you want.
- Profile settings — seek, gesture and player control settings follow the profile. Download limits stay with each device.
- Always Use Posters — show landscape Branches and folders as posters when you open them.
- Age Rating — Cedar Posters can show the age rating.
- Poster Style — the editor is redesigned, with Poster Depth and a frosted Glass finish. The genre line is one size across a Branch.
- Settings — pages are reorganised, with shorter footers.
- Calendar — includes shows you’re watching, and unstarted titles say Start Watching.

#### Fixes

- Streams play again after Cedar returns from the background with the VPN on, without toggling the VPN.
- Removed playlists no longer leave a guide behind that fails to refresh. Leftover guides can be removed in Live TV Playlists settings.
- Game pages no longer stutter as they open, and the Preferred Channels scan no longer freezes.
- Minimizing and expanding the player no longer flashes.
- Availability marks show on Cedar Posters again.
- Titles out on release day no longer appear twice in Upcoming and Continue Watching.
- A deleted AI For You Branch no longer comes back.
- A removed live channel no longer stays in Continue Watching.
- Taps on the title menu always register, and focused posters no longer overlap their neighbours.
- The content rating notice no longer jumps as it goes away.

#### Known issues

- Titles from SMB shares don’t open in Infuse or other external players yet. Play them in Cedar.
- The player’s episode list doesn’t use season sections yet. Use the title page to jump between seasons.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-82/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-82)

### 1.0.0 · build 81 · 2026-11-04

November 4, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Cedar Tracking — Settings › Connected Services › Cedar is now a full tracking hub with My Taste, imports from media servers and watch-history files, Cedar lists, Watching Now across your devices and Dropped Shows. Experimental.
- Viewing Stats — insights, achievements and goals for what you watch, plus a Year in Review. Experimental.
- Multiview layouts — choose Grid, Featured or Panel, and Arrange the channels. Experimental.
- Picture in Picture for Live TV — keep a channel playing in a floating window while you use the rest of Cedar.

#### Live TV, sports and DVR

- Listen Only — listen to a Live TV channel without video, and play Live TV from CarPlay. Experimental.
- Hide sports scores — choose Show, Hide While Live or Hide All. Requested by JaxxonDellabate on Discord.
- Sports Branches — use the shared Branch editor. Showcase is sized like Feature, and the Sports Bar Poster Style is set per profile. Requested by JaxxonDellabate on Discord.
- Sports channels — guide matching for sports channels is more accurate.
- Stop Recording — end a Cedar Server recording early and keep what was recorded. Needs Cedar Server 1.1.0. Requested by RaidZilla on Discord.

#### Home and posters

- Top 10 numbering — number the titles in any Branch.
- Poster details — posters can show N New episode counts, Time to Finish, Finale and Premiere labels, chart movement and spoiler-safe stills.
- Poster menu — the long-press menu is simpler, and includes Remove from Continue Watching. Requested by youripeters on Discord.
- Continue Watching — fills in more reliably.
- Shuffle — syncs per profile, and Apple TV gets a Sort menu. Requested by JamminJerome on Discord.
- Match Logo colour — the Play button can take its colour from the title's logo. It's off by default.
- Hero — trailers play only when a Tobacco Tie can play them, and swiping between titles is smoother.
- Detail actions — actions are stacked on iPhone, and Play shows the time left.

#### Playback and subtitles

- Search Subtitles — search from the player in any language, see every result, and pick another season or episode when the match is wrong. Experimental. Requested by mulderbog on Discord.
- Subtitle translation — translate subtitles into your language. Experimental.
- Subtitles — more languages are found, including German, sidecar files are picked up, and more providers are searched. Requested by youripeters on Discord.
- External players — Jellyfin, Emby and Plex streams open in Infuse and other external players. Experimental. Requested by Citharae on Discord.
- Kids screen time — set a daily viewing limit and a bedtime for Kids profiles. Experimental.
- Lock icon — the player's lock icon stays hidden until you tap the screen. Requested by Para.192 on Discord.
- Playback engine — updated, with better MKV handling and catch-up retries.

#### Sources and connections

- Stalker portals — enter a serial number and device ID for Stalker portals. Requested by LazzyEviil on Discord.
- IPTV playlist icons — playlists show their own icon, and titles show Playlist Availability badges.
- Silo menus — choose quality and audio track for Silo titles.
- Soundtrack — a rebuilt Soundtrack section with Listen On links. Requested by Citharae on Discord.
- Bridge servers — bridge-server streams use a single connection.

#### Fixes

- Up Next no longer jumps to the next episode about 30 seconds in when an episode has wrong credits timing. Requested by Citharae on Discord.
- Continue Watching no longer disappears after Mark as Unwatched with Simkl. Requested by mazzi526 on Discord.
- Home Branches no longer stop at 20 titles. Requested by garvkapur on Discord.
- Folders no longer show as Wide. Requested by F on Discord.
- Jellyfin bridge-server streams no longer freeze 15 to 20 minutes in. Requested by Rochoinoface on Discord.
- DVR padding controls can be reached, and the record badge no longer lights on two channels with the same name. Requested by RaidZilla on Discord.
- Tvheadend DVB-T2 streams no longer drop.
- Silo signs in without a proxy, and Silo Library posters appear.
- Switching audio tracks no longer flashes 0:00, and Dolby Vision no longer flashes twice when changing channel or episode.
- A paused channel no longer stays paused on the next channel.
- Taps on the Home title menu always register, ratings of 0.0 are hidden, and long overlay text is no longer cut off.

#### Known issues

- The player's episode list doesn't use season sections yet. Use the title page to jump between seasons.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-81/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-81)

### 1.0.0 · build 80 · 2026-10-31

October 31, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Cedar Server — pair Cedar with the free Cedar Server container on a NAS, mini PC or Raspberry Pi. Cedar sends it your Live TV sources and guides, and recordings run with every app closed.
- Recordings — a new Recordings page with Recording Now, Recent and a Shows grid, plus a Recordings Branch in Library. Watch Live joins a recording in progress just behind live.
- Watch Together — on a FaceTime call, play a title for everyone and keep it in sync. Pick the name others see in Settings › Playback.
- Trailer previews — add a trailer Tobacco Tie such as Trailerio and trailers play muted behind the Home hero, with a mute button.
- Apple control layout — choose Apple in Settings › Playback › Player Controls › Control Layout for large glass buttons, a volume control, and Info, Episodes and Continue Watching pills.

#### Home and Search

- People in Search — Search shows actors and directors in their own rail. It’s hidden on Kids profiles.
- Search results — up to 40 results with exact title matches first, so regional versions of a show are no longer cut off.
- Branch Group art — Portrait and Square Branch Groups show service and studio artwork with the logo, and portraits for people, instead of cropped lettering.
- Long seasons — seasons with more than 150 episodes split into 100-episode ranges you can jump between.
- Reset Progress — cards with a partial progress bar offer Reset Progress. Your watch history stays.

#### Playback and sources

- Source Settings — requirements now apply in Automatic mode too, resolutions and release types are single menus, and the Sorting Preset offers Custom.
- Start Streams Early — replaces the old preload option and also warms the stream saved by Reuse Last Link.
- Seeking — the timeline jumps to where you seeked and shows a spinner straight away, and repeated skips add up.

#### Live TV and DVR

- Recordable Sources — choose which Live TV sources Cedar Server can record from.
- Refresh Progress — Settings › Notifications can hide the source and guide refresh pop-up on this device. Failed refreshes still show.

#### Connections and tracking

- Silo playback — Silo servers play their copies, with progress and watched state kept in sync both ways.
- Requests — Seerr gains Quick Connect and a Requested state that avoids duplicate requests. Silo servers can take requests too.
- Tobacco Tie switches — each installed Tobacco Tie has an on/off switch in Settings, so you can keep it without using it.
- Catalog links — AIOMetadata and other catalog links load whole catalogs, import anime lists and answer Search.
- MDBList — the Upcoming calendar fills again, and episodes released today show Out Today.

#### Fixes

- Seerr sign-in works again.
- A phone call no longer leaves the movie frozen when you return.
- 4K60 and HDR live channels no longer stall, and live HEVC uses hardware decoding.
- Branches inside folders no longer reload when you scroll back to them.
- Streaming folder Branches with nothing to show are hidden instead of saying No Titles.
- Subtitle libraries include FreeType, FriBidi and HarfBuzz security fixes.

#### Known issues

- Picture adjustments don’t apply to 4K60 or HDR live channels, so those channels keep playing smoothly.
- The player’s episode list still shows long seasons in full. Use the title page to jump by range.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-80/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-80)

### 1.0.0 · build 79 · 2026-10-29

October 29, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Movies and TV Shows pages — IPTV movies and series get their own pages, with Branches on top and category boxes with counts below. Rename, hide, rearrange or add any box to Home.
- Streaming service folders — single-service folders gain Top 10, New on, Coming Soon, Originals and Hidden Gems Branches. Existing groups offer to add them once.
- VPN — built-in WireGuard VPN with sign-in for popular providers or your own config. Movies and shows use it while live channels stay direct, with per-source choices.
- Sports pages — games and teams open like posters, and the player’s sports button shows a row of game cards with your teams first.
- Airplane Mode — with no network, Cedar shows your downloads in a full-screen Ready to Watch view.

#### Home and Branches

- Shuffle — a Shuffle sort for any Branch, including Top 10 and charts, with Shuffle Again. Requested by JamminJerome on Discord.
- Live TV Branches — add IPTV categories, favourite or recent channels, custom channels and custom lineups to Home as Branches. Requested by flyboy787 on Discord.
- Follow people — follow actors and directors from their page or a cast portrait, and build Branches from their work.
- Enhanced Posters — Band Color matches a fog band to the artwork, plus Score Color, new labels such as In Cinemas, and starter styles.
- Titles — Edit Branch has one Titles picker: Two Lines, One Line or Hide.

#### Playback

- Arrange Controls — put each player control in the top bar, bottom bar or Options menu, or hide it. In Settings › Playback › Player Controls.
- Picture (Experimental) — brightness, contrast, saturation and gamma, with presets such as Cinema, Vivid and Anime, from the player’s Options. SDR video only. Requested by lionel on Discord.
- Surround Sound — convert DTS and TrueHD audio to Dolby Digital Plus or lossless PCM for your receiver. In Settings › Audio & Subtitles.
- Reuse Last Link — replays the last working stream for a title without searching again. In Source Settings › Memory.
- Subtitle preview — plays a real clip, matches the player’s sizes and applies changes straight away.

#### Network and downloads

- Use VPN — the Blocked by This Network card can retry that source through the VPN.
- Fit to Size — downloads pick the best copy under your size limit.

#### Sports

- Every sport — tennis draws, golf leaderboards, F1 weekends, cricket scorecards and team lineups.
- Where to Watch — broadcast networks for your region, and Choose Source searches their other names.
- Spoiler-free teams — hide one team’s scores and plays everywhere from its page.
- Watch from Kickoff — catch-up for a finished game starts at kickoff.
- Sports Bar — opens on Following and hides leagues with no games.

#### Profiles and tracking

- New device restore — Who’s Watching shows profiles arriving from iCloud, and restored profiles skip setup.
- Drop Show — on Next Up cards for every tracking service, with a Dropped Shows list.

#### Fixes

- Playback no longer refreshes Home and the title page behind the player.
- A playback error keeps the controls and offers Choose Another Source.
- Long source lists no longer make the player stutter.
- Xtream movie and series lists import in seconds instead of minutes.
- IPTV episodes no longer leave a second Continue Watching card that won’t open.
- AIOStreams bridge servers find sources again, and identical Tobacco Tie streams show once.
- “No Tobacco Ties Installed” no longer shows after switching profiles.
- Series missing from TMDB, or with extra provider episodes, list all their episodes.
- Creating a Cedar Household no longer crashes.
- Full Screen no longer closes a game started from Home.

#### Known issues

- Silo can be added under Media Servers, but its copies can’t play yet.
- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-79)

### 1.0.0 · build 75 · 2026-10-26

October 26, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Blocked by This Network — when a network swaps a live stream for a web page, the player says so and quotes what the page said.
- When Resuming — choose Ask, Always Resume or Always Start Over for titles you have partly watched. Requested by pH_low on Discord.
- Vertical player — watch in portrait with collapsible lists and a Live panel built from the guide.
- Theme Style — new looks for the whole app, chosen from Settings and free for everyone.

#### Live TV

- Country flags and sport icons — channel and category names can show flags and sport icons, with settings to turn them off.
- One-connection accounts — Cedar waits briefly for the provider to free the connection before trying another stream format.

#### Playback

- Subtitle placement — every lower position now sits at its own height, Left and Right stay on screen, and there is a Light weight, a Fine edge, a Light preset and a vertical offset.
- Next Episode continuity — the next episode stays close to the copy you were watching, including its release group, resolution and the language you heard.

#### Home and library

- Parallax hero — a Home hero style where the artwork trails your swipe.
- Server marks — with several servers of one kind, posters show a short mark for the server that has the title.
- Trakt charts — public Trakt charts can be added as Branches.
- Jellyfin libraries — large libraries load titles first and faster, and the Media Servers list is redesigned.
- PublicMetaDB Continue Watching — PublicMetaDB can supply Continue Watching and Next Up.

#### Sports

- UFC fight cards — fight nights show their full card, with fighter pages.
- Team and league search — find any team or league from one search in the Sports Bar.
- Sports sources — choose a game's stream from any Tobacco Tie live catalog.

#### Fixes

- The guide's times now stay matched to the programmes when you scroll sideways.
- MDBList as a tracking service now imports episodes, not only movies.
- The sports source list no longer spins forever after you back out of a stream.
- New devices in an iCloud household sync faster, and WeTrakr sync uses less of its daily limit.

#### Known issues

- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-75)

### 1.0.0 · build 70 · 2026-10-23

October 23, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Play on TV — send a movie or episode to your Apple TV from its menu, through iCloud. Cedar Remote and the Devices page are gone.
- Branch row designs — Marquee, VHS, Logo and Spine Numbers give any Branch row a new look.
- Sleep Timer — stop a video or Radio after a set time, or at the end of the episode or programme.
- Catalog bridge servers — servers that serve streaming catalogs over the Jellyfin API are recognised and browsed live, with rows that load as you scroll.

#### Home and Branches

- Next Episodes — choose whether next episodes appear in Continue Watching, on their own Next Up row, or not at all.
- Episode Heat Map — an optional series section that shows every episode at a glance, shaded by what you have watched or by rating.
- Channel logo cards — channels without artwork show their logo on a glass card.
- Wide View All — landscape groups and wide rows open into wide grids.
- Poster menu — a redesigned press-and-hold menu, with Play Options and Next Up grouped together.

#### Playback

- Cedar badges — a built-in badge pack shows resolution, HDR and audio in the player, with nothing to install.
- Jellyfin scrub previews — thumbnails while scrubbing, on Jellyfin servers that create trickplay images.

#### Sources and libraries

- WebDAV under Media Servers — WebDAV shares now sit with your media servers, and their passwords sync to your devices through iCloud.
- Source Settings — the separate Sources page is gone. Only Show Titles I Can Play is in Source Settings, and Home offers Add Playlist and Media Servers.
- Lighter Xtream syncs — series episodes load when you open a series, not during every sync.
- Connected Lists — paste a list link, search every connected service at once, and preview posters before adding.
- Source problems explained — when a source fails, Cedar says what probably went wrong and what to try.

#### Live TV, sports and DVR

- On Now — everything airing right now, by genre, from the Guide.
- Game Alerts — a notification before your teams play, set from the Sports Bar.
- Expiry Reminders — a reminder before an IPTV subscription runs out.

#### Profiles and system

- Who’s Watching — Cedar waits until you pick a profile before connecting its accounts and sources.
- Search Settings — find any setting by name.
- Siri, Spotlight and Handoff — Cedar titles work with Siri, appear in Spotlight and hand off between devices.

#### Fixes

- Home no longer crashes at launch on iOS 18.
- Signing in to Jellyfin on one profile no longer signs the other profiles out.
- Jellyfin-compatible servers that ignore change dates no longer re-read the whole library on every sync.
- Profiles can be deleted while household credentials are still downloading.
- Library Recently Watched keeps its titles after you mark something unwatched.

#### Known issues

- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-70)

### 1.0.0 · build 69 · 2026-10-21

October 21, 2026 · Released to External TestFlight for iPhone.

#### Home and Branches

- Branch Groups go deeper: hub rows inside folders, sagas and cinematic universes with their own logos, Cross With… to combine two folders, and new presets for Directors, Actors, World Cinema & TV, Formats and Awards & Festivals. Decades now reach back to the 1920s.
- Branches inside Branch Groups get the same Describe and full filters as standalone Branches, including keywords, people and several genres at once. Requested by neayhey on Discord.
- Describe a whole Branch Group, such as “a Halloween group for the whole family”, and Cedar builds its folders and Branches. Apple Intelligence on iPhone, iPad and Mac.
- Seasonal Groups: ready-made Halloween, Christmas & Holidays, Valentine’s Day and Summer Branch Groups.
- Each Branch Group now uses one card shape for all its folders.
- Branch Group folders open with a full-screen hero, category label and logo.
- Sort, Hide Watched and Filters are combined into one menu on Branch pages.
- The Home hero can follow a saved Branch or one of its folders.
- Trakt smart lists appear in My Lists and can be added to Home.
- Media servers can add a Home row for each library.
- Hide Watched only hides series you have finished, not every series you started.
- When discovery is limited to playable titles, Trending, Genre and Service rows keep filling instead of showing one title, and Home explains the setting once. Reported by HungDaddy on Discord.

#### Posters and appearance

- Cedar Overlays Style: Default, Glass or Native, where badges sit flush with the poster as edge tabs and corner flags.
- Cedar Posters labels now vary per title, with new labels such as True Story, Hidden Gem, ’80s Classic and “X Saga”, and award labels like “2× Oscar Winner”.
- XRDB posters, with eight styles and no key needed.
- Watched Posters: dim watched artwork or show it in black and white.
- Pure Black for OLED screens in Settings › Appearance.
- A simpler Cedar Posters editor, with saved styles in the style strip.

#### Playback

- Updated player engine with a rebuilt FFmpeg. Adds RealMedia (.rm/.rmvb), 3GP, Theora (.ogv), VobSub subtitles and DVD LPCM audio.
- More reliable live channels and catch-up on slow or busy IPTV servers.
- The player shows the selected badge pack for a stream’s resolution, HDR and audio.

#### Libraries, sources and tracking

- Large Plex libraries sync faster, and very large Plex, Jellyfin and Emby libraries no longer fail partway through.
- Each media server has a Tracking choice, so the server or Cedar records your plays without counting them twice.
- Tobacco Ties without streams are offered as Branches instead of joining Cedar Library.
- Tobacco Ties can use self-hosted http addresses, with a warning before install.

#### .cedar files and profiles

- Profile .cedar files: export a profile with the parts you choose, including sealed media servers and watch history, and import it on any device.
- Imported files keep your hero when they have none, and can set the profile photo and a source badge pack.
- Cedar now imports only .cedar files. Use the converters on the Cedar website for files from other apps.

#### Live TV and sports

- Program details show XMLTV artwork, cast and crew, ratings, premiere and last-chance flags, and audio and subtitle details.
- Follow leagues outside ESPN, starting with the Albanian Superliga. Requested by Para.192 on Discord.

#### Radio

- Artist stations from your listening history, played through Apple Music. Requested by mazzi526 on Discord.
- Radio rows on Home show favourite, recent and library stations with the current song.
- Each profile has its own Radio stations, and Kids profiles have their own approved list.
- Synced lyrics line up with what you hear.
- CarPlay: add the playing song to Apple Music.

#### Navigation, widgets and settings

- Swipe from the left edge to open a sidebar with the pages you choose.
- Redesigned widgets: Tonight with six modes, Radio with controls, My Teams and Recordings, plus Live Activities.
- Complete German, Spanish, French, Brazilian Portuguese and Arabic translations.
- Cedar Link has been retired. Nearby profile copy, Cedar Remote and channel share links still work.

#### Fixes

- With Parental Controls on, the profile menu no longer opens Customize Navigation or profile settings without the PIN.
- A household Trakt connection that was replaced on another device no longer leaves tracking stuck; Cedar asks you to connect it again.
- Library’s Recently Watched row no longer disappears after Mark as Unwatched.

#### Known issues

- Media-server Live TV has no catch-up; Plex Live TV isn’t supported yet.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-69)

### 1.0.0 · build 68 · 2026-10-13

October 13, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Customize Live shelves, with programme pages showing where a show airs.
- Radio in CarPlay.
- Network shares re-index only changed folders.
- Radio: stations by country and genre, synced lyrics and Shazam. Add it in Settings › Navigation.
- What Should I Watch in Search returns ranked picks you can save as a Home row.
- Jellyfin and Emby Live TV join Live TV, with lineups, multiview and Cedar DVR.
- Share and import .cedar setup files with passphrase-locked passwords, plus Strand, Xperience, Fusion and Nuvio imports.
- Detail pages: press and hold a section to reorder or hide it. New sections include Tagline, Themes and Box Office.
- Mark Segments sends intro, recap and credits times to IntroDB and SkipDB.
- Top 10 Charts, public MDBList lists and Sports Bar scores on Home.
- Faster Cedar Posters, with new styles, presets and per-title styles.
- Watched movies show Watch Again instead of Play. Requested by godzilladad on Discord.
- Guide: open past or upcoming programme details, or press and hold for more actions. Requested by mazzi526 on Discord.
- Custom Range release years, such as 1996–2003, for branches and custom channels. Requested by mazzi526 on Discord.
- Tobacco Ties: one login for several Cedar Library URLs. Requested by MrT on Discord.
- Faster HEVC live channel starts, and no more live audio stutter with Live rewind off.

## Fixes

- Decade filters show their real years behind UTC.
- Ambient channels stay out of Continue Watching.
- Poster labels no longer collide with badges.
- Closing a media-server channel releases its tuner.

#### Known issues

- Media-server Live TV has no catch-up; Plex Live TV isn't supported yet.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-68)

### 1.0.0 · build 65 · 2026-10-09

October 9, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Downloads can auto-fetch next episodes, save to several locations including external storage, and organize files for Plex, Jellyfin and Emby.
- Customize the profile menu in Settings › Navigation.
- My Taste Home: an optional Home filled with For You, Because You Watched and genre picks from what you watch, with “Why am I seeing this?” and Not Interested.
- Viewing Stats show your viewing time, genres and trends, synced across the profile’s devices.
- Hide genres you never want to see from Home, Search and Explore.
- Cedar works as its own tracking service, adds AniList and MyAnimeList, and shares tracking accounts with the profile’s household devices.
- Custom appearance adds soft light or dark background colours.
- Custom channel presets rebuild classic lineups like Saturday morning cartoons, retro networks and soap operas.
- Audio Boost lifts quiet dialogue without distorting loud scenes.
- Describe understands TV categories like soap operas and reality TV, networks, countries and topics, and tells you what it applied.
- Stream Tags in the source picker, with installable tag packs, source-type priority and an IMAX-first option.
- Live TV catch-up shows your provider’s full archive and plays reliably.
- The calendar shows the past week alongside the weeks ahead.
- Fixed brief player stutters during long playback.

#### Known issues

- Audio Boost is unavailable when AAC, Dolby Digital, Dolby Digital Plus or Atmos audio passes through unchanged.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-65)

### 1.0.0 · build 64 · 2026-10-05

October 5, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Cedar asks once per profile before downloading from a media server or Cedar Library; change it in Downloads settings.
- Cedar Library now lives under Media Servers and holds all your Tobacco Ties.
- The Next Up shelf shows your next episodes; Continue Watching keeps only unfinished playback.
- Described Home branches understand star ratings, vote counts, year ranges and excluded languages, and highest-rated lists skip titles with very few votes.
- Expanded branches offer consistent All, Movies, TV Shows and, where available, Live TV tabs.
- The Home hero button says what it opens, such as Go to Series or Go to Channel.
- Choosing a source starts playback right away, and leaving the player returns to the details page.
- Simkl Mark Watched covers every episode of a show, and the Parental Controls PIN locks briefly after repeated wrong entries.
- Fixed poster badges overlapping the progress bar and spurious watched-state errors.

#### Known issues

- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-64)

### 1.0.0 · build 62 · 2026-10-03

October 3, 2026 · Released to External TestFlight for iPhone.

#### Highlights

- Sign in to Seerr with a linked Jellyfin, Emby or Plex account. Sessions renew automatically, and API-key sign-in remains available.
- Find anime subtitles in ZIP archives by episode filename and numbered range folders. Conflicting or ambiguous matches are skipped.
- Soundtrack results show a song once with the count of distinct episodes where it was identified, while saved discoveries are preserved.
- Episode matching handles split add-on catalogues and alternate season numbering while preserving successful lookups and provider filters.
- Add channels to a Live TV lineup from channel menus, create a lineup inline, and reorder lineups or channels.

#### Known issues

- Live TV lineup actions require a configured guide or source; episode matching depends on provider catalogue and guide metadata.
- Subtitle archives with conflicting or ambiguous episode names are intentionally not auto-matched.
- Seerr account sign-in requires a reachable Seerr server and an account from a supported connected service.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-62)

### 1.0.0 · build 61 · 2026-10-03

October 3, 2026 · Released to External TestFlight.

#### Highlights

- Emby, Jellyfin and Plex setup now separates connection testing from saving and library loading, with a cancellable connection check, a 20-second deadline and clearer failure messages.
- Home restores cached account content more reliably and reduces repeated work when preparing Continue Watching, Next Up and Favorites. Detail pages can show their controls while optional artwork finishes loading.
- Ratings and reviews have a consistent layout, rating distribution when available, and native rating and review controls.
- Choose Cotton Candy, Paper Worlds, Vintage Cinema or Pixel Arcade artwork for Branch Groups and Browse Genres.
- Episode cards can identify a matching live broadcast and offer its channel above on-demand sources when the connected guide supplies clear episode information.
- Expanded episode menus include season download selection and confirmed watched/unwatched episode ranges. WebDAV library indexing and metadata handling have also been refined.
- Weekly timed recording rules are available in Home DVR. Playback and subtitle updates improve text shaping, line breaking and audio/stream handling.

#### Platform changes

- Improved Home and detail loading, with fewer unnecessary account refreshes.
- Touch-friendly rating controls and native episode/download review sheets.

#### Known issues

- Some newer controls and help text still fall back to English.
- Home DVR, Play on TV, Sports Bar, Cedar Posters/Poster Studio, AI Search and newer account integrations remain experimental or in progress.
- Remote server connections still require a reachable server address. Router forwarding, NAT loopback and server/network configuration are not changed by this update.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 60 · 2026-10-02

October 2, 2026 · Released to External TestFlight.

#### Highlights

- Channel details use a softer white selection highlight, richer expanded programme information, and consistent artwork frames. Portrait posters stay fully visible against a blurred backdrop; credits, ratings, duration and episode details appear when supplied by the guide.
- Branch folders carry their logo and brand colours into the folder and its full-list pages, with clearer bundled logos and support for custom artwork.
- Playback and subtitle updates improve authored ASS styling, multilingual text, seeking, audio-track switching, and DVB/teletext subtitles.
- Live TV lineups can be created from a channel or programme and reordered alongside their channels. Settings and catalogue browsing include additional search and filtering refinements.
- Connected accounts gain Seerr sign-in options and additional anime tracking destinations. Subtitle archive matching and soundtrack discovery handle more naming variations and repeated results.

#### Platform changes

- More compact playback controls and hold-to-2× playback return to your selected speed when released.
- Home and detail pages retain their artwork atmosphere while scrolling. Expanded synopses open in a separate reader.
- Play on TV handoff, PiP/AirPlay subtitle handling, and Watching Now progress updates have been refined.

#### Experimental and still in progress

- Anime account connections and newer Seerr sign-in methods are still being qualified against live accounts; provider coverage and account requirements vary. WeTrakr registration remains pending.
- Cedar Posters/Poster Studio, AI Search, Home DVR, Play on TV, Sports Bar and newer playback extras remain experimental or in progress.

#### Known issues

- Some newer controls and help text still fall back to English.
- DVR rule changes can leave previously scheduled recordings in place. Check and remove unwanted individual schedules.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 53 · 2026-09-29

Build 53 · September 29, 2026 · Released to External TestFlight.

#### Highlights

- Source selection: share a total result limit across providers or set a separate limit for each source. Maximum playback quality is respected, and episode lookup has additional fallbacks for empty responses and alternate season numbering.
- Home and details: improved artwork loading and detail presentation, actor and studio discovery, and an optional Scheduled Recordings shelf with programme times and recording status.
- Connected libraries: Sign In Again renews Plex, Emby or Jellyfin credentials while preserving the saved server and library settings.
- Live TV: separate priorities for programme guides and channel logos, optional provider-guide backfill, programme search, and improved HLS recognition and playback recovery.
- Tobacco Tie metadata: improved provider ordering and fallback for title information, artwork and episodes.

#### Platform changes

- Poster cards expand into details and return to the selected card, with a reduced-motion fallback. Detail loading keeps available hero artwork behind a darker frosted surface.
- Play on TV sends a movie or exact episode to a compatible paired Apple TV or Android TV on the same network. The TV uses its own sources; both devices need compatible Cedar versions.
- Download size and resolution limits, storage controls and browsing refinements; updates to offline playback, watch-progress synchronization and AirPlay handoff.

#### Experimental and still in progress

- Cedar Posters and Poster Studio are experimental and still in progress. Opt in under Settings → Posters & Cards → Enhanced Posters → Cedar (Experimental) → On This Device. Edit portrait and landscape designs, ratings, labels, badges, title-specific styles and progress overlays with a live preview. Studio is off by default; turn it off to restore the previous native appearance.
- AI Search is experimental: describe a movie or show using your own Gemini API key. Requests use your Google quota or billing plan, and results may need refinement.
- TOP Posters, SubDL, SubSource, a configured Wyzie backend and PublicMetaDB activity/skip-marker integrations are optional and still being refined. Availability depends on your connections, provider coverage and plan.
- Home DVR, Play on TV, Sports Bar, My Channels, Quick Actions and post-play/skip/content-warning options remain in progress. Provider coverage and behavior vary by title, device and network.

#### Known issues

- DVR: pausing or deleting a recurring rule may leave already scheduled recordings in place. Check and remove unwanted individual schedules as well. If a DVR save fails, check the schedule again before relying on it.
- Artwork may occasionally remain blank after quickly leaving and returning to a card. Reopen the view to retry.
- Some newer controls and help text still fall back to English. Additional translation and device testing remain in progress.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 49 · 2026-09-25

Build 49 · September 25, 2026 · Released to External TestFlight.

#### Improvements

- Marking a title as watched removes its matching Continue Watching entry and old resume progress more reliably, including after a refresh or restart. Other episodes and later rewatches keep their progress.
- Cast, trailers, reviews and collection contents load as their sections come into view. Loaded sections stay available when returning from a person page.
- Live setup offers clear actions to add a Live TV source or create a custom channel, while keeping existing custom channels and saved Live collections accessible.
- Secondary controls over artwork and video use clear glass on supported systems, with a more opaque treatment when Reduce Transparency is enabled.
- The Live guide keeps its time axis above the channel list so the first channel rows remain visible.
- Download cards show queued, paused, active and failed transfers alongside completed downloads, with progress percentages when available. Open an unfinished card to manage its transfer.
- Completion and failure messages identify the downloaded title or episode. Movie download buttons also show progress.
- Portrait download cards use posters instead of episode stills or backdrops, while landscape episode cards retain episode artwork.
- Deleting downloads asks for confirmation, and download feedback stays within the active profile.
- Share and Choose Artwork are grouped in the detail page’s native More menu.
- Rating-service settings use more compact spacing, and the Live page background extends behind the tab bar.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)


### 1.0.0 · build 47 · 2026-09-24

Build 47 · September 24, 2026 · Released to External TestFlight.

#### Improvements

- Choose Artwork Language independently of metadata text for posters, landscape title art and logos. Missing artwork falls back to English, then language-neutral images where available.
- Library collection labels follow the selected interface language more consistently.
- Live TV channel pages bring programme information, upcoming schedules, favourites, alternate sources, reminders, recording and supported catch-up together. Watch Live always opens the current broadcast.
- Continue Watching retains progress when switching watchlist providers and handles temporary tracking connection failures more reliably.
- Mark as Unwatched clears old resume progress for the selected movie, episode, season or show without clearing unrelated progress.
- Cards show active rewatch progress without a conflicting completion checkmark or Caught Up label.
- Hero ratings retain existing provider scores during partial metadata refreshes and can reuse recently cached scores when a refresh fails. Ratings can update after the rest of the details appear.
- Home and Detail rating controls include nearby MDBList setup, simpler visibility controls and provider filters. Enabling ratings refreshes visible metadata without restarting Cedar.
- Browse channel schedules in Agenda or Timeline, change days, zoom the timeline and return to Now.

Programme actions depend on guide data and source capabilities. Artwork and ratings depend on provider coverage.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 44 · 2026-09-24

Build 44 · September 24, 2026 · Released to External TestFlight.

#### Servers and tracking

- Plex, Jellyfin and Emby now synchronize resume positions and watched state, including manual watched changes and offline playback. Failed updates are saved for retry, and newer local progress is protected from older server data.
- Choose Original, 1080p, 720p or 480p playback quality and change quality during playback. Supported server conversions include audio and subtitle choices; availability depends on your server and account permissions.
- Jellyfin/Emby connections can browse servers that require separate catalogs, find matching titles on demand and offer distinct playable versions. Version selection retains your chosen file and filters explicit title-year or episode mismatches.
- Test a source with a bounded streaming speed check. Server library shelves and version handling are more consistent.
- Trakt and MDBList use activity changes to avoid redundant library refreshes. MDBList removal tracking and recovery handle older saved cursors, and Up Next continues beyond its former 100-show limit.
- Simkl adds OAuth V2 QR/device sign-in for new connections, premium custom-list browsing and statistics on request. Existing saved legacy connections keep their credentials, and unmatched anime can retain native Simkl/MAL identifiers.
- Trakt adds recommended and favorite list sources, hidden/dropped shows with restore controls, and movie, streaming-release and premiere calendar entries. MDBList adds official, recommended and external lists, popular catalogs and direct provider links where your account supports them.

#### Live TV and personal channels

- Choose a local live-rewind window up to 60 minutes and a storage allowance. Available rewind depends on the stream, free storage, and device power/thermal conditions.
- DVR recurring rules are evaluated by the Home service without keeping the guide open. Recording conflicts use the configured concurrent-recording capacity.
- Search channel results now include the currently airing program, guide timing and provider label, with a clear fallback when no event is scheduled.
- My Channels uses whole-title setup, editable automatic builder rules and simpler Channel Options. Channels open the normal player directly, with Retry and Open Guide available if a source fails.
- Custom-channel schedules reuse cached series metadata and load upcoming episodes incrementally instead of expanding an entire series up front.

#### Playback and navigation

- The in-player guide has its own top-row button. Playback Options adds an optional Stats for Nerds overlay with the playback, network and device measurements available from the current player.
- Initial rating/content advisories use clearer category rows and corner shading, wait for controls to fade, and preserve readable accessibility presentation. Playback statistics wait until the advisory clears.
- Switching profiles preserves saved navigation layouts and opening destinations, including Sports Bar, instead of replacing them with defaults.
- Refined Quick Actions tiles and Library collection-picker icons, with accessible transparency and motion fallbacks.

#### Offline downloads

- Download quality can use an existing smaller server copy or request a supported conversion. Converted videos are saved as complete offline files, with storage checks, preferred track selection, retry and cleanup.
- Keep Cedar open while a server conversion downloads. Paused conversions restart from the beginning; ordinary direct-file downloads keep their existing background behavior.

#### iPhone improvements

- Home can restore its completed first hero presentation from a matching cache, show readable title fallback when artwork is delayed, and avoid swapping a displayed logo during refresh.

#### Availability and limits

Server conversion, premium lists and direct provider links depend on the connected service and account. Native Simkl/MAL IDs preserve unmatched anime; they do not supply a playable metadata match. My Channels, Sports Bar and the newer experimental playback features may still need adjustment. Commercial skipping uses imported markers; automatic commercial detection is not included. Manual Skip Commercial is available for recordings with markers imported on the Mac DVR host.

[All release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 43 · 2026-09-23

Released to External TestFlight.

- Sports Bar in Library: follow leagues and teams, browse past and upcoming games around Today, and open scores, available statistics, standings and rosters. Game selection looks for matching programmes in your connected guides.
- Quick Actions branches: add Random Episode, Random Movie, Random Show, Recently Added and Recently Watched tiles, with optional Continue Watching, Watchlist and Favorites. Random Movie and Random Show open details; Random Episode uses your usual source selection.
- My Channels: build a personal channel from movies and series, choose All Episodes, Next Unwatched or Latest Episodes, preview the schedule and adjust estimated runtimes. New channels keep story order by default.
- My Channels guides and playback share the same persistent schedule. Join the current programme, play from the beginning, or return to the live channel; refreshes preserve the programme already on air.
- Sports Bar, My Channels, Quick Actions, and the new post-play, skip-timing and content-warning options are experimental. Coverage and behavior may vary by source, title and device; some things may still need adjusting.

### 1.0.0 · build 42 · 2026-09-17

Released to Internal TestFlight only. Downloaded-playback resume, cancellation and built-in local-file playback improvements.

### 1.0.0 · build 41 · 2026-09-17

Released to External TestFlight.

- Home hero information now reveals together, with artwork and essential metadata loading ahead of optional extras.
- Home startup respects disabled ratings and trailer options, avoiding those extra requests.
- Improved Home hero logo lookup, including original-language artwork when the initial metadata has no title image.
- Updated cached hero metadata so previously missing logos can be resolved again.
- Removed custom volume and brightness swipe controls and their settings. Hardware volume buttons use the native iOS volume indicator; double-tap seeking and temporary 2× playback remain.

### 1.0.0 · build 40 · 2026-09-17

Released to External TestFlight.

- Streaming-service folders now browse independently of your country, including HBO Max, Hulu and Peacock. Where to Watch remains region-specific.
- Corrected regional provider matching for Prime Video and Disney+, and expanded the generic Paramount+ catalogue to include its direct subscription plans.
- Artwork titles wait for the enriched image before falling back to text, avoiding plain-text-to-logo swaps.
- Added an optional Enhanced Landscape Artwork setting under Better Posters, with available metadata and remaining-episode labels. It is off by default.
- Restored the in-player volume indicator when adjusting volume with the hardware buttons.
- Improved Picture in Picture handoff to preserve playing or paused intent and prevent unintended pauses when entering PiP.

### 1.0.0 · build 39 · 2026-09-16 · testflight

Build 39 · 2026-09-16 · Released to External TestFlight.

#### Changes since build 38

- Series completion distinguishes Caught Up on ongoing shows from completed checkmarks on ended shows; partially watched series no longer appear complete.
- Global completion styles also apply to detail episode selectors and the in-player episode browser.
- Playback hides app navigation controls consistently across entry points.
- Copy Profile identifies duplicate source IDs, credential references, settings keys, branches or shelves instead of a misleading encryption error.
- Channel-swipe transitions close when the next channel starts loading; guide selections do not trigger the swipe animation.
- Improved recovery when live streams deliver no initial data and reduced unnecessary startup waiting for qualifying HEVC streams.

Copy Profile diagnostics identify the failing check; they do not automatically repair duplicate profile data.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)


### 1.0.0 · build 38 · 2026-09-16

Build 38 · 2026-09-16 · Released to External TestFlight on iPhone.

#### Changes since external build 34

- Added global Cedar Overlays in Settings → Posters & Cards: customize Next, new-episode, playback-progress, series-progress and completion indicators with optional Liquid Glass capsules.
- Added grouped overlay controls and an Inception preview with portrait artwork and Home-style landscape artwork.
- Made poster captions, alignment, artwork, watched markers and branch presentation more consistent across Home, Library and collection screens.
- Improved Favorites for movies, series and Live TV, with centered channel logos and more complete collection browsing.
- Connected lists now show one card per series instead of repeating individual episodes.
- Feature-style artwork waits for the selected image instead of briefly showing another backdrop.
- Remembered-source labels now identify the selected release instead of marking every source from the same provider; source-picker filters are easier to read.
- Improved initial Search content loading and restored bundled rating icons on Critic cards.
- Feature branches fit one full-width card, and group-folder poster rows respect the three-poster layout.
- Fixed navigation reorder persistence and detail artwork with Reduce Transparency enabled.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 37 · 2026-09-16

Build 37 · 2026-09-16 · Released to Internal TestFlight on iPhone. Available to invited internal testers only.

#### Changes

- Added Cedar Overlays with Default, Liquid Glass and Off styles, viewing progress and completion controls.
- Added grouped overlay settings and Inception portrait/landscape previews.
- Unified branch presentation and watched markers across Home, Library and collection destinations.
- Improved episode watched-state lookup, mixed Favorites and batched collection loading.

### 1.0.0 · build 36 · 2026-09-16

Build 36 · 2026-09-16 · Released to Internal TestFlight on iPhone. Available to invited internal testers only.

#### Changes

- Unified Home poster rendering in Library and branch grids.
- Improved card sizing, artwork effects and centered channel logos.
- Fixed bundled Critic rating-icon lookup.

### 1.0.0 · build 35 · 2026-09-16

Build 35 · 2026-09-16 · Released to Internal TestFlight on iPhone. Available to invited internal testers only.

#### Changes

- Aligned poster captions and reserved title space consistently.
- Fixed navigation reorder persistence and detail hero appearance with Reduce Transparency.
- Added movie, series and Live TV Favorites, with channel-logo fitting.
- Normalized connected-list episodes into series cards and improved Feature artwork loading.
- Improved remembered-release source badges, source-picker readability and initial Search content loading.


### 1.0.0 · build 34 · 2026-09-15

Build 34 · 2026-09-15 · Released to External TestFlight on iPhone.

#### Changes since external build 31

- Fixed Trakt and MDBList list previews and saved Home branches failing to load.
- Removed the duplicate back arrow when browsing Connected Lists.
- Made All Platforms folder-browsing choices apply throughout a Branch Group while retaining explicit platform overrides.
- Improved spacing for Connected List account, title and help text in branch editing.
- Made Folder Preview match Home artwork, tile shapes and title visibility, including bundled studio and custom covers.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2).

### 1.0.0 · build 33 · 2026-09-15

Build 33 · 2026-09-15 · Released to Internal TestFlight on iPhone and iPad. Available to invited internal testers only.

#### Improvements

- All Platforms folder browsing settings now apply throughout a Branch Group while preserving individual overrides.
- Improved Connected List title, account and help spacing.
- Folder previews match Home artwork, tile shapes and title visibility, including bundled and custom artwork.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/)

Internal testers can install from their existing TestFlight invitation.

### 1.0.0 · build 31 · 2026-09-15

Build 31 · 2026-09-15 · Released to External TestFlight on iPhone.

#### Changes since external build 28

- Add Home branches from Trakt and MDBList personal, liked and public lists, with URL lookup and a preview before adding.
- Add provider-specific watchlists from Trakt, MDBList and SIMKL, plus supported collections and enabled Plex, Jellyfin and Emby libraries.
- Keep list sources independent of the selected tracking service, preserve provider order by default, and show retryable errors when a list cannot refresh.
- Improve shared household tracking renewal and recovery across devices, and make Trakt sign-in more resilient when returning from the browser.
- Improve profile-scoped media-server login restoration and separation between profiles.
- Correct playback seek recovery handling and prefer main dialogue over descriptive/commentary tracks when automatically selecting audio.
- Update playback and artwork dependencies.

#### Household tracking upgrade

Update household devices before replacing a shared tracking connection. Reconnect once on one updated device, then use Share Connected Account for the fresh connection. Older builds cannot read the new shared connection format.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2).


### 1.0.0 · build 32 · 2026-09-15

Released to Internal TestFlight on iPhone and iPad; invited internal testers only.

- Fixed Trakt and MDBList list previews and saved Home branches failing to load.
- Removed the duplicate back arrow in Connected Lists.


### 1.0.0 · build 29 · 2026-09-14

Available to internal TestFlight testers only on iPhone, iPad, Mac and Apple TV. External testers remain on build 28.

#### Changes

- Updated AetherEngine to 6.86.0, retaining Cedar's custom playback, subtitle and PiP integration.
- Updated FFmpegBuild to 3.3.0, with framework debug symbols for better playback crash diagnostics. FFmpeg remains 8.1.2.
- Updated Kingfisher to 8.12.0 for image lifecycle and download-priority fixes.

#### Testing

Apple Debug and Release builds passed, along with automated playback bridge, artwork and focused engine regression tests. Please test seeking/resume, live pause and return to live, subtitle delay, audio switching, supported HDR/Dolby Vision/Atmos equipment, PiP where available, and poster loading while scrolling. Physical-device coverage remains the purpose of this internal build.


### 1.0.0 · build 28 · 2026-09-14

Build 28 · September 14, 2026 · External TestFlight rollout.

Available to Cedar External testers.

#### Changes

Reconciles changes since external build 24.

- Platform-specific Home branches with shared All Platforms editing, independent ordering/visibility, and new branches added at the bottom.
- Poster styles, global title visibility and depth controls, Critic rating-source selection, service icons, and depth on company/branch-group artwork.
- Simpler Library section setup, media-server connections and consistent settings navigation actions.
- Native iPhone Settings sheet with child navigation, Close/swipe dismissal and protected Save/Cancel editors; iPad retains its wider platform layout.
- Artwork-first Home Screen widgets with native spacing, fitted posters/episode thumbnails, adaptive captions and profile-aware cached content.
- Exact widget links open content directly instead of Search; Continue Watching links retain episode coordinates. Media sharing includes poster/title previews and a readable message.
- Native navigation titles and per-platform navigation previews.

Please test startup/profile switching, per-platform branch changes, poster settings, Library/media-server browsing and playback. On iPhone/iPad, also test widget sizing, larger text, tap/open/force-quit retention, direct episode links and Settings dismissal.


[Join Cedar TestFlight](https://testflight.apple.com/join/4A7sZ4q2). Availability is subject to Apple processing and beta review. Android releases are unchanged.


### 1.0.0 · build 27 · 2026-09-14

Build 27 · September 14, 2026 · Internal TestFlight, iPhone/iPad only.

Verified available to the Internal build group. This historical build was not distributed externally.

#### Widget layout and navigation

- Adopted native widget margins and artwork-first layouts with properly fitted posters and episode thumbnails.
- Added adaptive captions/actions and larger-text layouts across widget sizes.
- Replaced forced page-title positioning with native navigation titles.
- Removed the dedicated Hero option from the Apple TV branch editor on iPhone/iPad.

Settings sheets, direct widget navigation and improved sharing arrived in build 28, not build 27.


### 1.0.0 · build 26 · 2026-09-14 · Internal TestFlight

Build 26 · September 14, 2026 · Internal TestFlight, iPhone/iPad only.

Available to existing Internal build testers. This is not an external TestFlight or App Store release. External Apple testers remain on build 24; this publication does not change Apple TV, Mac, or Android availability.

#### Home and poster controls

- Edit Home branches by platform, with shared All Platforms editing and separate order, visibility, and appearance choices. New branches are added at the bottom of the selected platform lists.
- Refined poster title visibility, depth previews, company and branch-group artwork, Critic rating-source selection, and service icons.
- Expanded poster style and title-position controls while preserving full poster proportions.

#### Widgets, navigation, and Library

- Added Home Screen widgets with Cedar branding, cached movie/episode artwork, content links, progress, and watchlist Shuffle.
- Retain widget content across opening and closing Cedar while respecting profile privacy.
- Added platform navigation previews and simplified Library/media-server setup, with more consistent Back, Cancel, and Save actions and updated page-title presentation.

#### Internal testing focus

Please check platform branch changes, poster titles and ratings, crowded navigation bars, and media-server setup. Widget sizing, artwork, tap/open/close behaviour, Shuffle, and profile privacy still need physical-device testing. Include your device, OS, profile/platform, and reproduction steps in reports.


### 1.0.0 · build 25 · 2026-09-13 · Internal TestFlight

Build 25 · 2026-09-13 · Internal TestFlight build.

#### Poster Style Lab

Compare Classic, Cinema, Critic, Ledger and Gallery using real movie and series metadata from TMDB. Preview Inception and Breaking Bad with their returned titles, years, ratings and artwork.

Try title placement above, below or over the artwork, with left, centred or right alignment. Toggle ratings, years, depth and missing artwork. Metadata loading failures include a retry option.

Open Settings → Detail Page Display → Poster Card Style → Poster Style Lab. Changes stay in the preview and reset when you leave.

This build is for internal testers only. External testers remain on build 24. Visual and on-device verification of the lab is pending.

### 1.0.0 · build 24 · 2026-09-13 · testflight


Build 24 · September 13, 2026 · Available to external TestFlight testers.

#### Settings

- Combined detail-page and episode display options.
- Moved Content Titles to Home Screen & Branches.
- Joined tracking, watchlist and favorite preferences with Connected Services.
- Standardized metadata/artwork service credential pages, with status and included/public access clearly shown.
- Put metadata language, source preference, enrichment and poster options directly on Metadata & Artwork. Advanced field routing and rating icons remain separate.

#### Browsing and playback

- Includes guided Plex sign-in, source-based Library branches and poster calendar browsing from the internal builds since the previous external release.
- Improved source resolution and audio-language labels, including styled provider text and filename evidence. Source Details shows the complete language list and availability information.
- System audio preference follows system languages; explicit source-default selection remains available. Regional language codes are matched consistently.
- Improved source-loading progress and buffered VOD timeline feedback.
- Cached hero metadata can bypass unnecessary credential reads. Initial hero presentation no longer waits for optional episode/account enrichment.

#### iPhone and iPad

- Includes detail-page spacing, compact action layout, episode artwork/layout and haptic refinements.
- On-device transcription uses the selected audio track and language where the feature is available, with cancellation and separate track caches.

#### Please test

Check settings search and saved preferences after updating, source language/quality labels, audio selection, Home and Library browsing, Plex, calendar navigation, playback, subtitles and live guide tuning. Existing data should remain available. Network-dependent metadata and missing provider artwork are not guaranteed to resolve instantly.

### 1.0.0 · build 23 · 2026-09-13 · testflight


Build 23 · 2026-09-13 · Internal TestFlight build.

#### Settings organization and credential consistency

Combined episode options with Detail Page Display. Moved Content Titles to Home Screen & Branches. Joined tracking and list preferences with Connected Services. Metadata & Artwork exposes preferences directly, with only advanced editors nested. Metadata and artwork credential pages share a consistent status, credential, documentation and removal layout. Existing preference values and scopes are preserved.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 22 · 2026-09-13 · testflight


Build 22 · 2026-09-13 · Internal TestFlight build.

#### Home loading and artwork refinement

Improved Home launch, artwork loading, metadata enrichment and poster progress updates. Cached content remains usable while refreshed content is prepared.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 21 · 2026-09-12 · testflight


Build 21 · 2026-09-12 · Internal TestFlight build.

#### Mac startup and shared regression update

Internal regression coverage included profile selection, Home, credentials, playback, and the poster calendar. The Mac credential batching change does not alter iOS or tvOS reconciliation.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 20 · 2026-09-12 · testflight


Build 20 · 2026-09-12 · Internal TestFlight build.

#### Poster calendar and live guide refinements

Added poster-based calendar browsing with release counts, day selection, month navigation and Today. Selecting a channel in the player guide changes playback without the directional slide animation.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 18 · 2026-09-12 · testflight


Build 18 · 2026-09-12 · Internal TestFlight build.

#### Home browsing and poster focus

Internal regression coverage included Home, Library, branch grids, navigation, sign-in and playback. Existing libraries and settings are retained.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 17 · 2026-09-12 · testflight


Build 17 · 2026-09-12 · Internal TestFlight build.

#### Source-based Library branches

Library presents horizontal source branches with title previews, server/service identity and access to the full catalog. Customize controls source order, hidden sources and source-card choices separately from Home branches.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 16 · 2026-09-12 · testflight


Build 16 · 2026-09-12 · Internal TestFlight build.

#### Guided Plex sign-in and Library customization

Added guided Plex sign-in and server selection, with manual setup retained. Plex server-directory lookup handles HTTPS IP certificate mismatches. Refined Library destination rows, empty shelves, file sources and customization previews.

Library customization opens in a dedicated sheet; Cancel discards edits and Done saves them.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 15 · 2026-09-12 · testflight


Build 15 · 2026-09-12 · Internal TestFlight build.

#### Internal regression snapshot

Internal validation covered startup, source setup, Home and Library, the live guide, subtitles, playback controls, and saved profiles/settings. The archived notes do not identify a separate feature delta for this build.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 14 · 2026-09-10 · testflight


Build 14 · September 10, 2026 · Available to external testers on TestFlight.

#### Subtitles and playback

- Fixed add-on subtitles that appeared selected without rendering. Off, changing tracks, seeking and retrying failed downloads now keep selection and captions consistent.
- Preferred languages and release-match evidence are ranked before the result limit. Compact subtitle choices use language and a number when needed, with Forced/SDH details; file and episode names stay out of the selector.
- Added finer subtitle timing up to three minutes earlier or later, remembered locally for each profile, video and subtitle. Sync by Line supports a heard-line capture or paused position. Align with Embedded can suggest an undoable fixed offset when enough matching dialogue is available.
- Added a full-height TV Guide over continuing playback, with playlist/category selection, pinned Recently Watched and Favorites, and a one-hour timeline. Choosing another channel retunes the existing player.
- Live Sources now looks for matching station alternatives, including quality and backup variants, and labels the channel and playlist.
- Skip Intro and Next Episode use native Liquid Glass on supported Apple systems, rest lower in the player, and move above visible transport controls.

#### Details and ratings

- Fixed collection navigation retaining another movie's clearart title. Artwork results now belong to the selected movie and load request.
- Movie collections display earliest release first, using the full release date. The label says Release order; in-story chronology is not supplied.
- Simplified the rating prompt to a small How was it? panel with ten stars and Cancel / Rate actions.

#### Profiles and setup

- Add and manage profiles from Who's Watching, including installations with one profile. A new profile chooses its name/avatar and starts independent setup that can resume after restart.
- Refreshed the welcome screen with bundled poster artwork and a clearer setup action. WebDAV and Plex/Emby/Jellyfin setup open their dedicated connection screens, and Home preview artwork stays bounded.
- Fixed a household invitation callback crash, improved first-share migration ordering, batched credential cleanup during profile deletion, and retained profile refreshes arriving during an existing refresh.

#### iPhone and iPad

- Fixed previous/next live-channel edge swipes competing with other player gestures. Short pulls cancel, and control lock blocks channel changes while keeping Unlock accessible.
- Double taps now show a curved translucent edge panel with the configured seek interval.
- Brightness and device volume use compact vertical Liquid Glass level bars, with solid fallbacks for Reduce Transparency. Feedback clears after release or interrupted gestures; the volume display follows acknowledged device output.
- Improved source-panel contrast over video, including the Playing row.
- Reduced the Watching Now banner's usual height from 92 to 64 points while allowing it to grow for episode text and accessibility sizes.

#### Please test

Test add-on subtitle selection, Off, alternate releases and timing after a seek; browse collections rapidly; open the guide, change playlists and tune a favorite; create a profile and resume its setup; and try the compact rating prompt.

Subtitle releases from different cuts can still require another release; fixed-offset alignment cannot repair inserted or removed scenes. Existing CloudKit throttling/backlog recovery and translation gaps are not certified as resolved. Physical-device volume/PiP interruption and broader hardware/accessibility qualification remain release checks.

### 1.0.0 · build 13 · 2026-09-09 · testflight


Build 13 · September 9, 2026 · Available to external testers in TestFlight.

#### Changes

NEW: Add a TV Guide Home branch with Recently Played, Favorites or a saved custom lineup. Choose its title, visible row count and time window; See All keeps the same channel source. Empty guides show setup guidance.

ARTWORK: Studio and streaming-service cards are bundled, with centered logos and brand-colored backgrounds. Compact and large-screen artwork are packaged separately.

LAYOUT: Branch Group poster spacing now matches Home. Live TV Continue Watching no longer casts dark shadows into the gaps between posters.

IPHONE/IPAD: Library, Downloads, Local Files, WebDAV and Media Servers now use compact centered navigation titles.

#### Testing

PLEASE TEST: Add/edit each guide source, change rows and hours, verify lineup order and empty states, open See All, select a current program and test reminders/catch-up where supported. Check bundled cards, poster spacing and navigation.

Known limitations: Prior CloudKit backlog recovery, translation gaps and broader hardware/accessibility qualification remain open. Provider playback and all-device visual checks are not comprehensively certified.

### 1.0.0 · build 12 · 2026-09-09 · testflight


Build 12 · September 9, 2026 · TestFlight beta

#### Changes since build 11

- Household & Sync brings Apple household sharing, invitations, status and device controls together. Household discovery refreshes as iCloud imports arrive and shows initial download progress.
- Replaying unchanged household profiles no longer creates new journal mutations. Copying a profile to Android is a one-time transfer and does not establish ongoing relay sync; existing links remain available under Advanced Transfers & Links.
- Connected libraries share in-flight refreshes, briefly reuse successful snapshots and refresh individual servers explicitly. Library badges and ordering reuse a prepared index.
- Home bounds concurrent discovery work and updates affected add-on shelves without restarting unrelated shelves.
- Metadata and service caches do less maintenance on each hit, have bounded disposable entries and coalesce purgeable writes.
- Network responses are assembled in chunks; oversized downloads stop during transfer. Immediate playlist import reuses its validated download and batches category registration.
- Catalog ordering and expired-guide cleanup use additional database indexes. Existing catalog contents and query behavior are retained.
- Bitmap subtitles reuse unchanged layers, and diagnostics reuse their redaction patterns. Original hero and clear-art quality is preserved.

#### iPhone details

- Home keeps its visible snapshot when returning during an interrupted load. Swipe-driven atmospheric backgrounds have additional continuity and viewport fixes; final physical-device confirmation remains open.
- Search uses the page background through the navigation header.
- Download progress updates avoid repeated full-list reloads. System Now Playing artwork uses the shared image pipeline.

#### What to test

Check slow/reversed hero swipes in both hero layouts, Search in light/dark appearance, leaving/returning to Home while loading, downloads and lock-screen artwork. Also test profile switching, offline/error recovery, media-server refreshes and one-time Android copies.

#### Known limitations

Existing CloudKit export backlogs/private-shared zone problems are not automatically repaired. Production-cloud convergence, sustained physical-device media/output compatibility and large-library performance still need validation. Some Apple translations and wider TV/iPad UI test coverage remain incomplete. The mobile hero follow-up fixes require fresh physical visual confirmation. No overall FPS, battery or startup percentage improvement is claimed.

Available to the existing Cedar External TestFlight group. This beta is not an App Store release.

### 1.0.0 · build 11 · 2026-09-09 · release-candidate


Fewer unnecessary iCloud writes, improved Next Up loading, and clearer sync diagnostics. Organized download destinations preserve existing files.

#### Improvements
- Organized media-library folders can be the sole download destination, with movie/season naming and subtitle sidecars. Existing downloads and exports are preserved.
- Reduced unnecessary iCloud writes and Home reloads when saved profile values have not changed.
- Released obsolete database read snapshots to reduce checkpoint contention.
- Overlapped Next Up metadata lookups and reduced unnecessary episode enrichment.
- Improved artwork network-failure handling and repair diagnostics.

#### Please test
- Select a profile, leave Home idle, then background and reopen Cedar. Check Home stability and sync status.
- Verify Next Up episode selection and artwork.
- Select an organized download destination, download a movie/episode with subtitles, relaunch, and reconnect an external folder. Confirm files are preserved and the chosen destination remains correct.
- Check playback, source selection and settings on iPhone/iPad, Apple TV and Mac.

#### Known issue

iCloud sync: iCloud exports can still be throttled and repeatedly retried by the system. These changes reduce new writes but do not claim to fix the existing CloudKit backlog or retry behavior. Please include device/OS and time of occurrence in feedback; do not send credentials or private media URLs.

### 1.0.0 · build 10 · 2026-09-08 · testflight


Automatic media-library copies, direct App Store review access, and an organized changelog.

#### Improvements

- Optional automatic copies of completed downloads into movie and season folders, with available metadata IDs and subtitles. Pending copies survive drive disconnection and are protected from cleanup.
- Rate Cedar opens the App Store review page directly.
- Changelog highlights the installed build and collapses other versions. Apple TV retains QR links and remote-friendly expansion controls.
- Home DVR scheduling preserves explicit and XMLTV season/episode numbering. The recording Mac exports identified movies and episodes into media-server folders; unidentified broadcasts remain under Recordings.

#### Please test

- Verify source setup, playback, settings navigation and household remote control.
- Test library folders after relaunch and drive reconnection, export retries, and movie/episode matching in your media server. Refresh guide data to capture episode numbering formats. Existing exports are not renamed or overwritten.

#### Known limitations

- Commercial detection and watch-while-recording are not included.
- Signed folder-access and real-server scanning need device testing. Previously documented Mac household CloudKit-zone and legacy-Keychain migration limitations remain.

### 1.0.0 · build 9 · 2026-09-08 · testflight


A stationary, edge-to-edge onboarding poster wall with a stronger diagonal angle.

#### What changed

- Onboarding posters are stationary, fill the window edges, and use a 12-degree angle.

#### Testing notes

- Existing Mac household libraries with records split across private/shared CloudKit zones are not automatically repaired.
- Signed-app migration of restricted legacy Mac credentials still needs real-device validation.
- Phone-remote artwork and seeking still need verification during real TV playback.

This is a TestFlight build, not an App Store release.

### 1.0.0 · build 8 · 2026-09-08 · testflight


A redesigned Cedar Remote with larger controls, TV naming, a playback timeline, and reliable discovery.

#### What changed

- New artwork-led remote layout, circular playback controls, contextual actions, and TV room naming.
- Authenticated discovery filters dead entries and merges duplicate TV identities.
- Seekable timeline with compatible TVs; older TVs retain a read-only timeline.
- Hardware, installed-player, and touch-control preferences stay on each device. Languages and episode behavior remain shared.
- Clearer iCloud sync errors and progress, plus corrected household migration ordering.

#### Testing notes

- Check artwork loading and seeking during real playback; authenticated phone-to-TV connectivity was verified while idle.
- Some existing Mac household libraries with records split across private/shared CloudKit zones still cannot export. This build does not automatically repair those libraries.

This is a TestFlight build, not an App Store release.

### 1.0.0 · build 7 · 2026-09-08 · testflight


Build 7 · 2026-09-08

#### What changed

- Added direct artwork-gallery links that staged an avatar or badge pack in Cedar for explicit confirmation after startup or onboarding.

#### Release status

Available through TestFlight for eligible testers; this is not an App Store release. Status checked September 9, 2026.

### 1.0.0 · build 5 · 2026-09-08 · release-candidate


Build 5 · 2026-09-08

#### What changed

- Blended hero backgrounds smoothly between titles and expanded Settings search with corrected destinations.
- Redesigned the Cedar Supporter page for iPhone and iPad.
- Added Save to Media Library for completed downloads, with organized names, available subtitle copies and protection for existing files. Export copied the original file without transcoding.

#### Release status

Processed successfully. External TestFlight availability is not confirmed for this build; it is retained as a historical release candidate. Status checked September 9, 2026.

### 1.0.0 · build 4 · 2026-09-08 · testflight


Build 4 · 2026-09-08

#### What changed

- Fixed watched episodes in Search → Recently Viewed opening an invalid detail target. Episode cards opened their parent series while retaining history identity and episode progress.

#### Release status

Available through TestFlight for eligible testers; this is not an App Store release. Status checked September 9, 2026.

### 1.0.0 · build 3 · 2026-09-08 · release-candidate


Build 3 · 2026-09-08

#### What changed

- Updated the interface and source terminology to Tobacco Ties while retaining compatible import formats.
- Detail trailers used recognized YouTube links; retired trailer-provider settings were removed.
- Updated detail, playback, guide, pairing and Home presentation.
- Some revised strings still fell back to English. Physical-device playback, pairing, sync and accessibility acceptance remained open.

#### Release status

Processed successfully. External TestFlight availability is not confirmed for this build; it is retained as a historical release candidate. Status checked September 9, 2026.

### 1.0.0 · build 1 · 2026-09-07 · release-candidate


#### Highlights

- Organize and play media from sources you own or are authorized to use.
- Customize Home branches and shelves around favorites, recent titles, live channels, and provider collections.
- Add M3U, Xtream-compatible, and XMLTV sources with clear handling for unencrypted endpoints.
- Resume playback, choose audio and subtitle tracks, use Picture in Picture, and download supported media.

#### Private by design

- Keep credentials in Keychain and library data local by default.
- Optionally sync profiles through private iCloud data, Cedar Household, or end-to-end encrypted Cedar Link.
- Use Cedar without advertising, cross-app tracking, or a required Cedar account.

#### Release status

This is the version 1.0.0 build 1 release candidate. It is not yet an App Store release.

## iPad

### 1.0.0 · build 93 · 2026-12-13

December 13, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Minimal Live TV guide — Choose Minimal in Guide Style to hide times and countdowns in each row. The timeline stays visible. Standard remains the default.
- App Font — Keep your system font, switch to Inter or Source Sans 3, or choose Manrope for headings only.
- Browse from Search — Explore genres and decades without typing, or search for a sports team even if you don’t follow it.
- Sports Bar — Scores, plays and player stats now sit directly on the game background, with fewer boxes between sections.

#### Live TV and sports

- Late events — Search and Sports Bar still find guide listings that run past midnight. Ended events offer Watch Back when available.

#### Home and libraries

- Cedar Originals — Choose from 18 new profile pictures in Woodland Friends, Scenic Trails and Movie Night. Your existing photo stays selected.
- Branch artwork — Genre and decade cards use labelled backdrops. Service, network and studio cards use smaller logo files with matching backgrounds.
- Silo profiles — If a linked viewer is missing, Cedar asks you to reconnect instead of switching to someone else’s library.
- Cloud storage — OneDrive is no longer supported. You can still connect a Dropbox folder.

#### Playback and Listen

- Saved music — Listen shows saved content first while your music sources load the remaining shelves.
- Replace Address — Update a music source’s address without losing the links to your saved songs.

#### Settings and accounts

- Wyzie subtitles — Use a personal API key without entering a backend URL.
- Public profiles — Discord linking and public Cedar Profiles have been retired. To delete an old profile or post, contact support.

#### Fixes

- Test cricket — See a Test on each playing day and find broadcasts for that day.
- Jellyfin landscape artwork — Wide cards prefer your chosen artwork language and fall back to a wide image instead of cropping a portrait.
- Listen cover art — Now Playing can reuse the current song’s artwork while a sharper version loads.
- Subtitle matches — Addic7ed searches use a series ID when available to avoid mixing up shows with similar titles.
- MDBList — Long lists now include items from later pages.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-93/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 90 · 2026-12-07

December 7, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Redesigned release notes reader — Settings › About and Software Update now present changelogs with clearer metadata, formatted sections and shareable QR codes.
- Tobacco Tie EPG mapping — Tobacco Ties that provide an EPG now link their live channels directly to guide programmes.
- Faster launch and navigation — smoother Home and detail scrolling, faster tab switching, and shared stream probing across playback, Multiview, downloads and previews.
- Shelf style previews — Settings previews now render through Home cards so wide artwork, ratings and titles match what you see on Home.

#### Live TV and playback

- Replay without reloading — replaying or seeking after a video ends now seeks directly instead of reloading the player.
- Shared stream probe cache — playback, Multiview, downloads and previews share one probe cache to avoid duplicate network checks.

#### Home and discovery

- Fewer repeated refreshes — coalesced artwork and metadata lookups, batched library enrichment saves, and skipped redundant tracking-list pulls.

### 1.0.0 · build 89 · 2026-12-05

December 5, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Cedar Profiles — connect Discord from My Profile to get a public profile, share Branches, follow people, save copies of their lists, try their look, opt in to stats and achievements, and see a feed of what they share.
- People search — start a search with “@” to find people on Cedar.
- Music charts and playlists — play Top Songs and Top Albums from Music Home, and open Apple Music playlists instantly while songs are matched in the background.
- Richer notifications — a redesigned Notifications page with a status card and Send Test, grouped episode alerts with artwork and logos, and Watch Now, Snooze 10 Minutes and Retry buttons.
- Built-in trailers — many more movies and shows now have trailer previews.

#### Listen

- Hold menus everywhere — press and hold, or right-click on Mac, any Listen tile, song or album for its actions.
- Album pages — Apple-style shelves with popular songs.
- Music videos and spoken word — play music videos from music sources, and podcast and audiobook sources appear in Audiobooks.
- Downloads from music sources — save songs from your music sources for offline listening.

#### Home and discovery

- Where to Watch opens the app — selecting a streaming service opens its app straight to the title.
- My Profile — profile, Discord and public profile settings now live on one simpler page.

#### Fixes

- Songs that play from a backup source keep their title, artist and cover art.
- Dolby Atmos and other M4A songs from music sources play reliably.
- Detail pages no longer stay blurred after switching profiles, and open with fewer repeated downloads.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-89/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-89)

### 1.0.0 · build 88 · 2026-12-02

December 2, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Listen hub for Music, Audiobooks and Radio — browse Music, Audiobooks and Radio from one Listen home with a shared mini player that follows whichever audio played last.
- Music libraries and Ask Cedar — stream from Subsonic/Navidrome, Jellyfin, Emby or Plex with synced lyrics, EQ, ReplayGain, gapless playback, LAN Jam, Last.fm scrobbling and Ask Cedar.
- Audiobooks — listen from Audiobookshelf, Jellyfin, Emby or Plex with chapter discovery, per-book speed, sleep timer fade, smart rewind, bookmarks and progress sync.
- Books and Read-Along — read EPUB, PDF and CBZ files with highlights, sticky notes and Markdown export, or pair an EPUB with its audiobook for Follow Narration.
- Cloud drives and network shares — connect Google Drive, Dropbox, OneDrive, Box, FTP, NFS and NNTP sources alongside SMB and WebDAV.

#### Listen and Books

- Syllable-timed karaoke lyrics — follow word-by-word synced lyrics in Music and Radio Now Playing from OpenSubsonic, Jellyfin and AMLL.
- Offline audiobook downloads — download audiobooks for offline listening and remove local copies from the audiobook detail page.
- Reading journal and stats — review saved highlights and notes in one journal, track reading stats and sync ebook progress with Audiobookshelf.

#### Home, discovery and appearance

- My Taste Builder — quickly rate titles in a guided taste deck to tune For You recommendations and build Taste Branches.
- Viewing Activity Timeline — browse a day-by-day history of what you watched in Viewing Stats, filtered by All, Movies or Episodes.
- Dark Filmstrip app icon — choose the new Dark Filmstrip alternate icon in Appearance settings.

#### Playback, subtitles and engine

- Default Subtitles mode — choose Off, Only for Foreign Audio or Always On from one setting in Audio & Subtitles and the player menu.
- OpenSubtitles file-hash matching — match online subtitles by media file hash for tighter sync with your exact release.
- Offline subtitle downloads — save external subtitles alongside downloaded movies and episodes for offline playback.
- Fill Picture Area and Binaural Object Audio — AetherEngine 7.78.0 adds automatic letterbox and pillarbox detection, binaural object audio shaping, chroma siting accuracy and FFmpeg 9.0.3.

#### Sharing and support

- Share Setup for Discord — preview a visual card of your Home layout and Branches and export a share-safe bundle for Discord.
- Send Logs to Cedar Staff — upload redacted diagnostics privately from Privacy & Diagnostics and receive a Discord reference code.

#### Fixes

- Sparse subtitles stay anchored accurately after seeking.
- HLS streams with timeline gaps or stale live edges recover more reliably.
- Native subtitle selection state stays in sync when switching tracks.
- Audio & Subtitles settings reflect the unified Default Subtitles mode cleanly across pages.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-88/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-88)

### 1.0.0 · build 87 · 2026-11-25

November 25, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Quick Actions filtering — choose a genre and then a decade inside a Quick Actions tile before it launches, for Random actions or every action.
- Playlist Cleaner — hide Live TV categories you never use and tidy channel names with the new Cleaner in Live TV & DVR settings.
- More list links — paste Trakt, Letterboxd, boxd.it, TMDB collection, IMDb chart or public MDBList links to add them as Branches.
- Radio Now Playing — a redesigned full-screen player with large artwork and synced lyrics; swipe up on the mini player to open it.

#### Home and Branches

- Movies and TV Shows pages — each page follows your Home layout until you customise it, so new profiles start with a familiar look.
- Branch designs — Logo and Marquee designs gain overlays, and Marquee no longer rotates on its own. VHS and Spine Numbers are retired.
- Edge-to-edge Branch hero — the hero at the top of a Branch page now runs edge to edge.
- Simpler wide layouts — the Cinematic, Detailed and Compact wide Home layouts are retired in favour of the remaining layouts.
- Clearer link errors — a link Cedar can’t use as a Branch now explains what went wrong and which links work.
- Random picks never come up empty — Random Movie and Random Show fall back to popular TMDB titles when your libraries have nothing to offer.
- Restore to Continue Watching — bring back titles you removed from Continue Watching.

#### Social and artwork

- Poster Stories — share a poster card as a Story on your Social page.
- Save Artwork — save or share any image from a title’s artwork editor.

#### Live TV, sports and calendar

- Live TV audio when locked — Live TV audio keeps playing with the screen locked and reconnects after a dropped stream.
- Calendar events — Apple Calendar events open the title in Cedar, show the network as the location and flag premieres and finales.

#### Playback and sources

- Merge Duplicate Files — identical files offered by several sources merge into one choice; on by default and can be turned off in Source Preferences.
- Player engine — AetherEngine 7.75.0 adds GPU inverse telecine, dav1d 1.5.5 and embedded fonts for MKV ASS subtitles.

#### Fixes

- Random Episode no longer picks Live TV channels.
- Tobacco Tie cached flags and runtime labels are read correctly.
- Viewing Stats shows posters correctly again.
- The Poster Calendar no longer leaves gaps.
- Dolby Vision Profile 5 MP4 files and HLS streams show scrub previews.
- Drag-to-reorder no longer crashes on iOS 27 and macOS 27.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-87/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-87)

### 1.0.0 · build 86 · 2026-11-23

November 23, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Movies and TV Shows pages — give Movies and TV Shows their own hero, Branches, layout and IPTV categories, configured per profile in Settings › Home & Branches.
- TMDB, Letterboxd and MDBList charts — paste any public TMDB or Letterboxd list link to add it as a Branch without an account, or choose from twelve built-in MDBList charts.
- Sports Bar arrangement — reorder sports, pin favourite leagues to the top and hide leagues you never watch, saved with your profile on every device. Requested by dr.aaboulhosn on Discord.
- Live channels from Tobacco Ties — import 24/7 channels from Tobacco Ties straight into Live TV alongside your playlists, with live, upcoming and replay status badges.
- Apple Calendar sync — sync upcoming episodes and movie releases into a dedicated Apple Calendar, with your choice of look-ahead window.

#### Home and Branches

- Separate Tab Bar and Sidebar — the Tab Bar and Mac Toolbar now keep their own pages and order apart from the Cedar Sidebar, with the More tab optional.
- My Teams 7-day schedule — My Teams Home Branches now show your teams’ upcoming games for the next seven days alongside live games and today’s results.

#### Discovery, ratings and stats

- Redesigned person pages — actor and creator pages feature a hero backdrop, multi-role summaries, photo galleries and cleaner filmography grouping.
- AniList ratings — anime titles can display AniList ratings alongside your other rating sources. Requested by RyZ3n on Discord.
- Viewing Stats from watch history — Viewing Stats caches past plays from connected Trakt, Simkl and MDBList accounts for fuller history and insights. Requested by RyZ3n on Discord.
- Bilingual and Arabic title matching — bilingual provider titles and Arabic numerals match TMDB entries more reliably without losing diacritics or subtitles.

#### Live TV and sports

- Missing guide labels — replace empty No Event Scheduled guide slots with colour-coded blocks titled Channel Name, Live Broadcast or Local Programming.
- M3U playlist accuracy — repeated channels across groups keep separate entries, display names come from the playlist title, and Xtream live, movie and series paths are respected.

#### Playback, subtitles and servers

- Addic7ed TV subtitles — search TV episode subtitles from Addic7ed with no API key required, toggled under Online Subtitles.
- Next-episode source matching — auto-playing the next episode stays close to the resolution, HDR, release group and audio language you were already watching, and reads structured AIOStreams metadata.
- Post-play recommendations — after a film or series ends, Watchlist and catalog recommendations rotate per title instead of repeating the same four cards.
- Player engine and FFmpeg 9.0.2 — Apple devices update AetherEngine to 7.72.0 with hardware bwdif deinterlacing, inverse telecine and MPEG-TS Dolby Vision; Android TV updates its audio decoder to FFmpeg 9.0.2.

#### Profiles and parental controls

- Regional parental ratings — Kids rating limits compare titles against your region’s own certification system rather than relying only on US ratings.
- Discord community welcome — a one-time Home prompt after installing or updating invites adult profiles to join the Cedar Discord community.

#### Fixes

- Creating a Home Branch no longer carries over state from previously opened premade options.
- Short-lived dropped live streams back off cleanly instead of triggering rapid reconnect loops.
- Live playlists joined at the start pace playback at normal speed and resume in place when reopened.
- SMB share files report permission errors clearly instead of failing silently or retrying endlessly.
- Text at the bottom of the Live TV player is no longer clipped on iPad.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-86/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-86)

### 1.0.0 · build 85 · 2026-11-20

November 20, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Subtitle translation — translate subtitles into the language you choose, set for each profile. Show Original Too keeps the original line above the translation.
- Six new languages — Cedar is now in Italian, Japanese, Polish, Russian, Turkish and Spanish for Spain, alongside Latin American Spanish.
- Release labels — posters can show Release Date, Return Date, Airing, Renewed, Series Cancelled or Binge Ready at a glance.
- Right Now Branch — add a Home Branch with live games, favourite channels on now and reminders starting soon.
- App icons — every app icon is free for everyone, and all eight, Film Strip included, are on Apple TV and Android TV.

#### Home and Branches

- Server collections — add a Jellyfin or Emby collections view as a Branch Group, with one Branch per collection.
- Spotlight search — a quick search panel over any page. It’s the default on Mac, and Command-K opens it.
- Sidebar and tab bar — choose the Tab Bar or Toolbar, the More tab and which parts of the sidebar appear.
- Branch names — Branch names Cedar writes for you follow the app language.
- Search results — search combines discovery results with your provider’s own matches, so fewer titles go missing.

#### Posters and appearance

- Rank Bookmark — ranked titles can show their rank as a bookmark tucked into the poster’s corner.
- Based on labels — posters can say when a title is based on a novel, comic, manga, game, play or short story.
- Poster colour — a reworked colour band, new Color Only and Tinted Minimal styles, and ratings in the genre line.
- Artwork for your region — Cedar prefers artwork for your chosen country, and adds Spanish (Mexico) artwork.
- Appearance & General — settings are regrouped into Theme, Focus, App Icon & Extras and General cards.
- Film Strip — Film Strip Dark is retired, and anyone using it moves to Film Strip, art by armadillo.

#### Playback and subtitles

- AI Subtitles for streams — AI Subtitles now transcribe streams and MKV files as they play. On Mac they need macOS 26.
- Align with Embedded — corrects subtitles that slowly drift out of time, not just a fixed delay.
- Subtitles follow the profile — subtitle timing fixes, the sync offset and Translate belong to each profile.
- Use This Look on All Devices — one subtitle look for the profile on all your Apple devices.
- Playback Buffer — choose how far ahead Cedar reads a film or episode: 5 minutes, 15 minutes or as much as fits.
- Anime Upscaling — a line-art upscaler for anime and animation up to 1080p, remembered for each title.
- Server Order — rank your media servers so Cedar tries your preferred server first.
- IMDb episode ratings — episodes can show IMDb ratings, with your own OMDb key, in Advanced Metadata.
- Trakt reviews — title pages can show Trakt community reviews, without connecting Trakt.
- Next episodes — Cedar learns more reliably when you like the next episode to start.
- Player engine — DASH streams and HDR start sooner, Dolby Vision Profile 20 plays, audio-only MKA files have sound and PGS subtitles redraw after a seek.

#### Live TV and sports

- Cricket — follow international cricket, the IPL, the Big Bash League and the Sheffield Shield, with scorecards.
- Pick a Channel — link a game, team or league to the right channel, or mark one Not This Channel.
- List layout — show the Sports Bar as a compact list of games, league by league.
- Club names — games match channels even when your provider uses a club’s local-language name.
- Multiview with anything — add films, episodes and Custom Channels to Multiview, not just live channels.

#### Radio

- Lyric sync — lyrics highlight only when Cedar knows the song’s place. Select a line to sync them.

#### Fixes

- Home edits, downloads and PIN checks say when something goes wrong instead of failing quietly.
- Downloaded files keep the right file extension.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-85/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-85)

### 1.0.0 · build 84 · 2026-11-15

November 15, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Film Strip icons — two new app icons with art by armadillo from Cedar Discord, in light and dark. Choose them in Settings › App Icon.
- Branch Group folders — pick a group’s folders, add more later, start from tiles, filter every folder at once, and copy Branches to other folders.
- Stats for Nerds — redesigned with chips, five columns and three live graphs for the stream you’re watching.

#### Home and Branches

- Continue Watching hero — Continue Watching can fill the Home hero, so what you’re in the middle of is the first thing you see.
- Folder Branch editor — a folder Branch opens straight away, with Choose Content and poster previews.
- Remove Empty Folders — tidy a Branch Group in one step by removing folders with nothing in them.
- Navigation editor — the editor for Cedar’s pages has been redesigned.

#### Live TV and sports

- Reorder custom channels — put your custom channels in the order you want.
- Show in Categories — list a Custom Lineup alongside the Live categories.
- Multiview from Tobacco Ties — add a Tobacco Tie live stream to Multiview.
- Fixtures order — league fixtures follow the league’s order, with the home side first for soccer and similar sports.
- Fight posters — feature the current bout, and title fights get a gold Title Fight label.
- Fight results — Hide While Live keeps bouts that are already decided on the card.
- Sports on iPad — a wide game page that uses the whole iPad screen.

#### Playback and sources

- Subtitles above the controls — subtitles move up while the player controls are showing, so the controls never cover them.
- Emby Connect — sign in to Emby with your Emby Connect account.
- Live reconnects — a live stream that plays cleanly for a minute gets its full reconnect allowance back.
- Arabic search — search and title matching treat Arabic spelling variants as the same, such as أحمد and احمد.
- Downloads — downloads show their speed and the time left.
- Dolby Vision Profile 7 — Dolby Vision Profile 7 files with a full enhancement layer show their colour more accurately.

#### Fixes

- Home no longer stays on Loading Home… with a large Xtream playlist and Only Show Titles I Can Play.
- Media server search covers the whole library, and a large import no longer holds up detail pages.
- Large Plex imports retry and resume where they stopped.
- Silo plays Dolby Vision Profile 7 originals, and seeking in remuxed files lands in the right place.
- Simkl numbers anime episodes correctly, and Trakt renews its sign-in before it expires.
- Dexter: Resurrection opens the right show, and titles match by their original title too.
- TMDB air dates no longer show a day early or late.
- A grey oval no longer appears in the middle of the player.
- Branch captions no longer leave a gap when a title has no year.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-84/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-84)

### 1.0.0 · build 83 · 2026-11-11

November 11, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Source Cards — one page for card layout, fields and tags, with a preview of your last source search. New fields show video codec, bitrate, Dub · Sub and subtitles.
- Server Collections — Jellyfin and Emby collections, including lists your server’s plugins sync, become Branches in the server’s order. Open a server’s page and choose Branches.
- Source picker filters — set Picker Top Bar to Filters for chips that narrow one picker without changing your saved rules.

#### Home and Branches

- Clean sports cards — a sixth Sports Branch layout: a frosted card with the live clock, scores, records and the league.
- Live Sports cards — scores sit along the bottom of the card, and live cards show the game clock.

#### Playback and sources

- IPTV playlists — switch a playlist off and on, and turn every content type off.
- Tobacco Tie settings — switches for each capability, Replace Address, a Test button and Last Refreshed. On iPhone, iPad and Mac, Configure opens inside Cedar.
- Server availability — badges fill in while a large server is still being read, with a progress notice.
- Tag packs — read codecs, audio channels and streaming services more accurately.

#### Fixes

- SMB playback no longer stalls partway through large files.
- AV1 files whose container reports the wrong bit depth now play.
- Xtream playlists that send TMDB IDs as tmdb_id show Playlist Availability badges after their next refresh.
- Game cards show AET and PEN for football, and OT and SO for other sports.
- Swiping to delete a Branch in Home & Branches no longer closes Settings.

#### Known issues

- Titles from SMB shares don’t open in Infuse or other external players yet. Play them in Cedar.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-83/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-83)

### 1.0.0 · build 82 · 2026-11-09

November 9, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Share to Discord — show what you’re watching as your Discord status, and share your ratings to #ratings on Cedar’s Discord. Experimental.
- SMB network shares — connect SMB shares as well as WebDAV, together under Network Shares.
- Sports game pages — add head-to-head records, mini standings, recent form and officials, with better lineups and player photos.

#### Live TV, sports and DVR

- On Now — Favorites no longer repeat in On Now, and genres move to Browse by Genre.
- Remove from Continue Watching — remove a live channel from Continue Watching.
- Multiview full screen — play Multiview full screen.
- Stalker portals — sign in the way MAG boxes do, with clearer errors when a portal refuses.
- Recording status — channel and programme pages show what’s recording, with Stop Recording, Cancel Recording and Watch from Start.
- Scheduled Recordings — the Scheduled Recordings shelf shows recordings as cards.
- Home DVR — the Home DVR you pick is saved with the profile.
- Preferred Channels — choose the sports networks Cedar should try first, found by scanning your guide.
- Team pages — open with the live or next game.
- Soccer clubs — a club’s games from every competition appear together.
- League Overview — a league page opens on an Overview of games, standings and news.
- Lineups — lineups are clearer, with rugby and baseball layouts.
- Sports channels — guide matching for sports channels is more accurate.
- Sports cards — follow your overlay style. Feature becomes Showcase Landscape, and Feature XL is new.

#### Playback and sources

- Only When Needed — subtitles turn on when the audio isn’t in one of your subtitle languages.
- Trailer Language — choose the language trailers play in.
- Season posters — choose where season posters come from, and swipe through them.
- Stats for Nerds — a verdict row says whether playback is smooth, waiting on the source or dropping frames.
- Continue Watching — shows with new episodes move back up.

#### Home, profiles and settings

- Social Home — a Home Layout with story rings for trailers, For You, services, networks and studios. Experimental.
- Discord sign-in — syncs across your devices, and your Discord avatar can be your profile picture.
- Reorder Profiles — put profiles in the order you want.
- Profile settings — seek, gesture and player control settings follow the profile. Download limits stay with each device.
- Always Use Posters — show landscape Branches and folders as posters when you open them.
- Age Rating — Cedar Posters can show the age rating.
- Poster Style — the editor is redesigned, with Poster Depth and a frosted Glass finish. The genre line is one size across a Branch.
- Settings — pages are reorganised, with shorter footers.
- Calendar — includes shows you’re watching, and unstarted titles say Start Watching.

#### Fixes

- Streams play again after Cedar returns from the background with the VPN on, without toggling the VPN.
- Removed playlists no longer leave a guide behind that fails to refresh. Leftover guides can be removed in Live TV Playlists settings.
- Game pages no longer stutter as they open, and the Preferred Channels scan no longer freezes.
- Minimizing and expanding the player no longer flashes.
- Availability marks show on Cedar Posters again.
- Titles out on release day no longer appear twice in Upcoming and Continue Watching.
- A deleted AI For You Branch no longer comes back.
- A removed live channel no longer stays in Continue Watching.
- Taps on the title menu always register, and focused posters no longer overlap their neighbours.
- The content rating notice no longer jumps as it goes away.

#### Known issues

- Titles from SMB shares don’t open in Infuse or other external players yet. Play them in Cedar.
- The player’s episode list doesn’t use season sections yet. Use the title page to jump between seasons.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-82/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-82)

### 1.0.0 · build 81 · 2026-11-04

November 4, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Cedar Tracking — Settings › Connected Services › Cedar is now a full tracking hub with My Taste, imports from media servers and watch-history files, Cedar lists, Watching Now across your devices and Dropped Shows. Experimental.
- Viewing Stats — insights, achievements and goals for what you watch, plus a Year in Review. Experimental.
- Multiview layouts — choose Grid, Featured or Panel, and Arrange the channels. Experimental.
- Picture in Picture for Live TV — keep a channel playing in a floating window while you use the rest of Cedar.

#### Live TV, sports and DVR

- Hide sports scores — choose Show, Hide While Live or Hide All. Requested by JaxxonDellabate on Discord.
- Sports Branches — use the shared Branch editor. Showcase is sized like Feature, and the Sports Bar Poster Style is set per profile. Requested by JaxxonDellabate on Discord.
- Sports channels — guide matching for sports channels is more accurate.
- Stop Recording — end a Cedar Server recording early and keep what was recorded. Needs Cedar Server 1.1.0. Requested by RaidZilla on Discord.

#### Home and posters

- Top 10 numbering — number the titles in any Branch.
- Poster details — posters can show N New episode counts, Time to Finish, Finale and Premiere labels, chart movement and spoiler-safe stills.
- Poster menu — the long-press menu is simpler, and includes Remove from Continue Watching. Requested by youripeters on Discord.
- Continue Watching — fills in more reliably.
- Shuffle — syncs per profile, and Apple TV gets a Sort menu. Requested by JamminJerome on Discord.
- Minimalist styles — Minimalist Home and Detail styles. Experimental.
- Match Logo colour — the Play button can take its colour from the title's logo. It's off by default.
- Hero — trailers play only when a Tobacco Tie can play them, and swiping between titles is smoother.

#### Playback and subtitles

- Search Subtitles — search from the player in any language, see every result, and pick another season or episode when the match is wrong. Experimental. Requested by mulderbog on Discord.
- Subtitle translation — translate subtitles into your language. Experimental.
- Subtitles — more languages are found, including German, sidecar files are picked up, and more providers are searched. Requested by youripeters on Discord.
- External players — Jellyfin, Emby and Plex streams open in Infuse and other external players. Experimental. Requested by Citharae on Discord.
- Kids screen time — set a daily viewing limit and a bedtime for Kids profiles. Experimental.
- Lock icon — the player's lock icon stays hidden until you tap the screen. Requested by Para.192 on Discord.
- Playback engine — updated, with better MKV handling and catch-up retries.

#### Sources and connections

- Stalker portals — enter a serial number and device ID for Stalker portals. Requested by LazzyEviil on Discord.
- IPTV playlist icons — playlists show their own icon, and titles show Playlist Availability badges.
- Silo menus — choose quality and audio track for Silo titles.
- Soundtrack — a rebuilt Soundtrack section with Listen On links. Requested by Citharae on Discord.
- Bridge servers — bridge-server streams use a single connection.

#### Fixes

- Up Next no longer jumps to the next episode about 30 seconds in when an episode has wrong credits timing. Requested by Citharae on Discord.
- Continue Watching no longer disappears after Mark as Unwatched with Simkl. Requested by mazzi526 on Discord.
- Home Branches no longer stop at 20 titles. Requested by garvkapur on Discord.
- Folders no longer show as Wide. Requested by F on Discord.
- Jellyfin bridge-server streams no longer freeze 15 to 20 minutes in. Requested by Rochoinoface on Discord.
- DVR padding controls can be reached, and the record badge no longer lights on two channels with the same name. Requested by RaidZilla on Discord.
- Tvheadend DVB-T2 streams no longer drop.
- Silo signs in without a proxy, and Silo Library posters appear.
- Switching audio tracks no longer flashes 0:00, and Dolby Vision no longer flashes twice when changing channel or episode.
- A paused channel no longer stays paused on the next channel.
- Taps on the Home title menu always register, ratings of 0.0 are hidden, and long overlay text is no longer cut off.

#### Known issues

- The player's episode list doesn't use season sections yet. Use the title page to jump between seasons.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-81/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-81)

### 1.0.0 · build 80 · 2026-10-31

October 31, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Cedar Server — pair Cedar with the free Cedar Server container on a NAS, mini PC or Raspberry Pi. Cedar sends it your Live TV sources and guides, and recordings run with every app closed.
- Recordings — a new Recordings page with Recording Now, Recent and a Shows grid, plus a Recordings Branch in Library. Watch Live joins a recording in progress just behind live.
- Watch Together — on a FaceTime call, play a title for everyone and keep it in sync. Pick the name others see in Settings › Playback.
- Trailer previews — add a trailer Tobacco Tie such as Trailerio and trailers play muted behind the Home hero, with a mute button.
- Apple control layout — choose Apple in Settings › Playback › Player Controls › Control Layout for large glass buttons, a volume control, and Info, Episodes and Continue Watching pills.

#### Home and Search

- People in Search — Search shows actors and directors in their own rail. It’s hidden on Kids profiles.
- Search results — up to 40 results with exact title matches first, so regional versions of a show are no longer cut off.
- Search rails — results scroll sideways in rails instead of a tall grid.
- Branch Group art — Portrait and Square Branch Groups show service and studio artwork with the logo, and portraits for people, instead of cropped lettering.
- Long seasons — seasons with more than 150 episodes split into 100-episode ranges you can jump between.
- Reset Progress — cards with a partial progress bar offer Reset Progress. Your watch history stays.

#### Playback and sources

- Source Settings — requirements now apply in Automatic mode too, resolutions and release types are single menus, and the Sorting Preset offers Custom.
- Start Streams Early — replaces the old preload option and also warms the stream saved by Reuse Last Link.
- Seeking — the timeline jumps to where you seeked and shows a spinner straight away, and repeated skips add up.

#### Live TV and DVR

- Recordable Sources — choose which Live TV sources Cedar Server can record from.
- Refresh Progress — Settings › Notifications can hide the source and guide refresh pop-up on this device. Failed refreshes still show.

#### Connections and tracking

- Silo playback — Silo servers play their copies, with progress and watched state kept in sync both ways.
- Requests — Seerr gains Quick Connect and a Requested state that avoids duplicate requests. Silo servers can take requests too.
- Tobacco Tie switches — each installed Tobacco Tie has an on/off switch in Settings, so you can keep it without using it.
- Catalog links — AIOMetadata and other catalog links load whole catalogs, import anime lists and answer Search.
- MDBList — the Upcoming calendar fills again, and episodes released today show Out Today.

#### Fixes

- Seerr sign-in works again.
- A phone call no longer leaves the movie frozen when you return.
- 4K60 and HDR live channels no longer stall, and live HEVC uses hardware decoding.
- Branches inside folders no longer reload when you scroll back to them.
- Streaming folder Branches with nothing to show are hidden instead of saying No Titles.
- Subtitle libraries include FreeType, FriBidi and HarfBuzz security fixes.

#### Known issues

- Picture adjustments don’t apply to 4K60 or HDR live channels, so those channels keep playing smoothly.
- The player’s episode list still shows long seasons in full. Use the title page to jump by range.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-80/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-80)

### 1.0.0 · build 79 · 2026-10-29

October 29, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Movies and TV Shows pages — IPTV movies and series get their own pages, with Branches on top and category boxes with counts below. Rename, hide, rearrange or add any box to Home.
- Streaming service folders — single-service folders gain Top 10, New on, Coming Soon, Originals and Hidden Gems Branches. Existing groups offer to add them once.
- VPN — built-in WireGuard VPN with sign-in for popular providers or your own config. Movies and shows use it while live channels stay direct, with per-source choices.
- Sports pages — games and teams open like posters, and the player’s sports button shows a row of game cards with your teams first.
- Airplane Mode — with no network, Cedar shows your downloads in a full-screen Ready to Watch view.

#### Home and Branches

- Shuffle — a Shuffle sort for any Branch, including Top 10 and charts, with Shuffle Again. Requested by JamminJerome on Discord.
- Live TV Branches — add IPTV categories, favourite or recent channels, custom channels and custom lineups to Home as Branches. Requested by flyboy787 on Discord.
- Follow people — follow actors and directors from their page or a cast portrait, and build Branches from their work.
- Enhanced Posters — Band Color matches a fog band to the artwork, plus Score Color, new labels such as In Cinemas, and starter styles.
- Titles — Edit Branch has one Titles picker: Two Lines, One Line or Hide.
- Folder focus art — folders that carry focus art switch to it when highlighted.

#### Playback

- Arrange Controls — put each player control in the top bar, bottom bar or Options menu, or hide it. In Settings › Playback › Player Controls.
- Picture (Experimental) — brightness, contrast, saturation and gamma, with presets such as Cinema, Vivid and Anime, from the player’s Options. SDR video only. Requested by lionel on Discord.
- Surround Sound — convert DTS and TrueHD audio to Dolby Digital Plus or lossless PCM for your receiver. In Settings › Audio & Subtitles.
- Reuse Last Link — replays the last working stream for a title without searching again. In Source Settings › Memory.
- Subtitle preview — plays a real clip, matches the player’s sizes and applies changes straight away.

#### Network and downloads

- Use VPN — the Blocked by This Network card can retry that source through the VPN.
- Fit to Size — downloads pick the best copy under your size limit.

#### Sports

- Every sport — tennis draws, golf leaderboards, F1 weekends, cricket scorecards and team lineups.
- Where to Watch — broadcast networks for your region, and Choose Source searches their other names.
- Spoiler-free teams — hide one team’s scores and plays everywhere from its page.
- Watch from Kickoff — catch-up for a finished game starts at kickoff.
- Sports Bar — opens on Following and hides leagues with no games.

#### Profiles and tracking

- New device restore — Who’s Watching shows profiles arriving from iCloud, and restored profiles skip setup.
- Drop Show — on Next Up cards for every tracking service, with a Dropped Shows list.

#### Fixes

- Playback no longer refreshes Home and the title page behind the player.
- A playback error keeps the controls and offers Choose Another Source.
- Long source lists no longer make the player stutter.
- Xtream movie and series lists import in seconds instead of minutes.
- IPTV episodes no longer leave a second Continue Watching card that won’t open.
- AIOStreams bridge servers find sources again, and identical Tobacco Tie streams show once.
- “No Tobacco Ties Installed” no longer shows after switching profiles.
- Series missing from TMDB, or with extra provider episodes, list all their episodes.
- Creating a Cedar Household no longer crashes.
- Full Screen no longer closes a game started from Home.

#### Known issues

- Silo can be added under Media Servers, but its copies can’t play yet.
- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-79)

### 1.0.0 · build 75 · 2026-10-26

October 26, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Live page — channels play inside the page beside a programme panel, with Right Now for live games, favourites on air and reminders.
- Watch page — details sit under the picture, with Episodes, Chapters and Sources tabs, cast and related titles.
- Blocked by This Network — when a network swaps a live stream for a web page, the player says so and quotes what the page said.
- When Resuming — choose Ask, Always Resume or Always Start Over for titles you have partly watched. Requested by pH_low on Discord.
- Theme Style — new looks for the whole app, chosen from Settings and free for everyone.

#### Live TV

- Playing channel — the channel playing in the Live page is marked on its logo in the guide.
- Live sidebar — the sidebar lists every category, so the drop-down at the top is gone, and it stays open after you pick one.
- Country flags and sport icons — channel and category names can show flags and sport icons, with settings to turn them off.
- One-connection accounts — Cedar waits briefly for the provider to free the connection before trying another stream format.

#### Playback

- Grouped sources — the Sources tab and the Change menu group copies by source and sort by quality, size or Cedar's ranking.
- Subtitle placement — every lower position now sits at its own height, Left and Right stay on screen, and there is a Light weight, a Fine edge, a Light preset and a vertical offset.
- Next Episode continuity — the next episode stays close to the copy you were watching, including its release group, resolution and the language you heard.

#### Home and library

- Parallax hero — a Home hero style where the artwork trails your swipe.
- Server marks — with several servers of one kind, posters show a short mark for the server that has the title.
- Trakt charts — public Trakt charts can be added as Branches.
- Jellyfin libraries — large libraries load titles first and faster, and the Media Servers list is redesigned.
- PublicMetaDB Continue Watching — PublicMetaDB can supply Continue Watching and Next Up.

#### Sports

- UFC fight cards — fight nights show their full card, with fighter pages.
- Team and league search — find any team or league from one search in the Sports Bar.
- Sports sources — choose a game's stream from any Tobacco Tie live catalog.

#### Fixes

- The guide's times now stay matched to the programmes when you scroll sideways.
- Playing a channel in the Live page no longer keeps Cedar busy and slow.
- A Live category no longer flashes "No Channels" while it loads.
- MDBList as a tracking service now imports episodes, not only movies.
- The sports source list no longer spins forever after you back out of a stream.
- New devices in an iCloud household sync faster, and WeTrakr sync uses less of its daily limit.

#### Known issues

- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-75)

### 1.0.0 · build 70 · 2026-10-23

October 23, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Play on TV — send a movie or episode to your Apple TV from its menu, through iCloud. Cedar Remote and the Devices page are gone.
- Branch row designs — Marquee, VHS, Logo and Spine Numbers give any Branch row a new look.
- Sleep Timer — stop a video or Radio after a set time, or at the end of the episode or programme.
- Catalog bridge servers — servers that serve streaming catalogs over the Jellyfin API are recognised and browsed live, with rows that load as you scroll.

#### Home and Branches

- Next Episodes — choose whether next episodes appear in Continue Watching, on their own Next Up row, or not at all.
- Episode Heat Map — an optional series section that shows every episode at a glance, shaded by what you have watched or by rating.
- Channel logo cards — channels without artwork show their logo on a glass card.
- Wide View All — landscape groups and wide rows open into wide grids.
- Poster menu — a redesigned press-and-hold menu, with Play Options and Next Up grouped together.
- Hero Style — Match Home now follows your Home hero details.

#### Playback

- Cedar badges — a built-in badge pack shows resolution, HDR and audio in the player, with nothing to install.
- Jellyfin scrub previews — thumbnails while scrubbing, on Jellyfin servers that create trickplay images.

#### Sources and libraries

- WebDAV under Media Servers — WebDAV shares now sit with your media servers, and their passwords sync to your devices through iCloud.
- Source Settings — the separate Sources page is gone. Only Show Titles I Can Play is in Source Settings, and Home offers Add Playlist and Media Servers.
- Lighter Xtream syncs — series episodes load when you open a series, not during every sync.
- Connected Lists — paste a list link, search every connected service at once, and preview posters before adding.
- Source problems explained — when a source fails, Cedar says what probably went wrong and what to try.

#### Live TV, sports and DVR

- On Now — everything airing right now, by genre, from the Guide.
- Game Alerts — a notification before your teams play, set from the Sports Bar.
- Expiry Reminders — a reminder before an IPTV subscription runs out.

#### Profiles and system

- Who’s Watching — Cedar waits until you pick a profile before connecting its accounts and sources.
- Search Settings — find any setting by name.
- Siri, Spotlight and Handoff — Cedar titles work with Siri, appear in Spotlight and hand off between devices.
- Keyboard shortcuts — player shortcuts on iPad with a hardware keyboard.

#### Fixes

- Home no longer crashes at launch on iOS 18.
- Signing in to Jellyfin on one profile no longer signs the other profiles out.
- Jellyfin-compatible servers that ignore change dates no longer re-read the whole library on every sync.
- Profiles can be deleted while household credentials are still downloading.
- Library Recently Watched keeps its titles after you mark something unwatched.

#### Known issues

- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-70)

### 1.0.0 · build 69 · 2026-10-21

October 21, 2026 · Released to External TestFlight for iPad.

#### Home and Branches

- Branch Groups go deeper: hub rows inside folders, sagas and cinematic universes with their own logos, Cross With… to combine two folders, and new presets for Directors, Actors, World Cinema & TV, Formats and Awards & Festivals. Decades now reach back to the 1920s.
- Branches inside Branch Groups get the same Describe and full filters as standalone Branches, including keywords, people and several genres at once. Requested by neayhey on Discord.
- Describe a whole Branch Group, such as “a Halloween group for the whole family”, and Cedar builds its folders and Branches. Apple Intelligence on iPhone, iPad and Mac.
- Seasonal Groups: ready-made Halloween, Christmas & Holidays, Valentine’s Day and Summer Branch Groups.
- Each Branch Group now uses one card shape for all its folders.
- Branch Group folders open with a full-screen hero, category label and logo.
- Sort, Hide Watched and Filters are combined into one menu on Branch pages.
- The Home hero can follow a saved Branch or one of its folders.
- New Home layouts: Cinematic, Detailed, Super Hero and Compact.
- Trakt smart lists appear in My Lists and can be added to Home.
- Media servers can add a Home row for each library.
- Hide Watched only hides series you have finished, not every series you started.
- When discovery is limited to playable titles, Trending, Genre and Service rows keep filling instead of showing one title, and Home explains the setting once. Reported by HungDaddy on Discord.

#### Posters and appearance

- Cedar Overlays Style: Default, Glass or Native, where badges sit flush with the poster as edge tabs and corner flags.
- Cedar Posters labels now vary per title, with new labels such as True Story, Hidden Gem, ’80s Classic and “X Saga”, and award labels like “2× Oscar Winner”.
- XRDB posters, with eight styles and no key needed.
- Watched Posters: dim watched artwork or show it in black and white.
- Pure Black for OLED screens in Settings › Appearance.
- Hero Style: detail pages can match a Super Hero Home.
- A simpler Cedar Posters editor, with saved styles in the style strip.

#### Playback

- Updated player engine with a rebuilt FFmpeg. Adds RealMedia (.rm/.rmvb), 3GP, Theora (.ogv), VobSub subtitles and DVD LPCM audio.
- More reliable live channels and catch-up on slow or busy IPTV servers.
- The player shows the selected badge pack for a stream’s resolution, HDR and audio.

#### Libraries, sources and tracking

- Large Plex libraries sync faster, and very large Plex, Jellyfin and Emby libraries no longer fail partway through.
- Each media server has a Tracking choice, so the server or Cedar records your plays without counting them twice.
- Tobacco Ties without streams are offered as Branches instead of joining Cedar Library.
- Tobacco Ties can use self-hosted http addresses, with a warning before install.

#### .cedar files and profiles

- Profile .cedar files: export a profile with the parts you choose, including sealed media servers and watch history, and import it on any device.
- Imported files keep your hero when they have none, and can set the profile photo and a source badge pack.
- Cedar now imports only .cedar files. Use the converters on the Cedar website for files from other apps.

#### Live TV and sports

- Program details show XMLTV artwork, cast and crew, ratings, premiere and last-chance flags, and audio and subtitle details.
- Follow leagues outside ESPN, starting with the Albanian Superliga. Requested by Para.192 on Discord.

#### Radio

- Artist stations from your listening history, played through Apple Music. Requested by mazzi526 on Discord.
- Radio rows on Home show favourite, recent and library stations with the current song.
- Each profile has its own Radio stations, and Kids profiles have their own approved list.
- Synced lyrics line up with what you hear.

#### Navigation, widgets and settings

- Swipe from the left edge to open a sidebar with the pages you choose.
- Navigation items set to overflow become sidebar-only tabs.
- Redesigned widgets: Tonight with six modes, Radio with controls, My Teams and Recordings, plus Live Activities.
- Complete German, Spanish, French, Brazilian Portuguese and Arabic translations.
- Cedar Link has been retired. Nearby profile copy, Cedar Remote and channel share links still work.

#### Fixes

- With Parental Controls on, the profile menu no longer opens Customize Navigation or profile settings without the PIN.
- A household Trakt connection that was replaced on another device no longer leaves tracking stuck; Cedar asks you to connect it again.
- Library’s Recently Watched row no longer disappears after Mark as Unwatched.

#### Known issues

- Media-server Live TV has no catch-up; Plex Live TV isn’t supported yet.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-69)

### 1.0.0 · build 68 · 2026-10-13

October 13, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Network shares re-index only changed folders.
- Radio: stations by country and genre, synced lyrics and Shazam. Add it in Settings › Navigation.
- What Should I Watch in Search returns ranked picks you can save as a Home row.
- Jellyfin and Emby Live TV join Live TV, with lineups, multiview and Cedar DVR.
- Share and import .cedar setup files with passphrase-locked passwords, plus Strand, Xperience, Fusion and Nuvio imports.
- Detail pages: press and hold a section to reorder or hide it. New sections include Tagline, Themes and Box Office.
- Mark Segments sends intro, recap and credits times to IntroDB and SkipDB.
- Top 10 Charts, public MDBList lists and Sports Bar scores on Home.
- Faster Cedar Posters, with new styles, presets and per-title styles.
- Watched movies show Watch Again instead of Play. Requested by godzilladad on Discord.
- Guide: open past or upcoming programme details, or press and hold for more actions. Requested by mazzi526 on Discord.
- Custom Range release years, such as 1996–2003, for branches and custom channels. Requested by mazzi526 on Discord.
- Tobacco Ties: one login for several Cedar Library URLs. Requested by MrT on Discord.
- Faster HEVC live channel starts, and no more live audio stutter with Live rewind off.

## Fixes

- Decade filters show their real years behind UTC.
- Ambient channels stay out of Continue Watching.
- Poster labels no longer collide with badges.
- Closing a media-server channel releases its tuner.

#### Known issues

- Media-server Live TV has no catch-up; Plex Live TV isn't supported yet.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-68)

### 1.0.0 · build 65 · 2026-10-09

October 9, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Downloads can auto-fetch next episodes, save to several locations including external storage, and organize files for Plex, Jellyfin and Emby.
- Customize the profile menu in Settings › Navigation.
- My Taste Home: an optional Home filled with For You, Because You Watched and genre picks from what you watch, with “Why am I seeing this?” and Not Interested.
- Viewing Stats show your viewing time, genres and trends, synced across the profile’s devices.
- Hide genres you never want to see from Home, Search and Explore.
- Cedar works as its own tracking service, adds AniList and MyAnimeList, and shares tracking accounts with the profile’s household devices.
- Custom appearance adds soft light or dark background colours.
- Custom channel presets rebuild classic lineups like Saturday morning cartoons, retro networks and soap operas.
- Audio Boost lifts quiet dialogue without distorting loud scenes.
- Describe understands TV categories like soap operas and reality TV, networks, countries and topics, and tells you what it applied.
- Stream Tags in the source picker, with installable tag packs, source-type priority and an IMAX-first option.
- Live TV catch-up shows your provider’s full archive and plays reliably.
- The calendar shows the past week alongside the weeks ahead.
- Fixed brief player stutters during long playback.

#### Known issues

- Audio Boost is unavailable when AAC, Dolby Digital, Dolby Digital Plus or Atmos audio passes through unchanged.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-65)

### 1.0.0 · build 64 · 2026-10-05

October 5, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Cedar asks once per profile before downloading from a media server or Cedar Library; change it in Downloads settings.
- Cedar Library now lives under Media Servers and holds all your Tobacco Ties.
- The Next Up shelf shows your next episodes; Continue Watching keeps only unfinished playback.
- Described Home branches understand star ratings, vote counts, year ranges and excluded languages, and highest-rated lists skip titles with very few votes.
- Expanded branches offer consistent All, Movies, TV Shows and, where available, Live TV tabs.
- The Home hero button says what it opens, such as Go to Series or Go to Channel.
- Choosing a source starts playback right away, and leaving the player returns to the details page.
- Simkl Mark Watched covers every episode of a show, and the Parental Controls PIN locks briefly after repeated wrong entries.
- Fixed poster badges overlapping the progress bar and spurious watched-state errors.

#### Known issues

- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-64)

### 1.0.0 · build 62 · 2026-10-03

October 3, 2026 · Released to External TestFlight for iPad.

#### Highlights

- Sign in to Seerr with a linked Jellyfin, Emby or Plex account. Sessions renew automatically, and API-key sign-in remains available.
- Find anime subtitles in ZIP archives by episode filename and numbered range folders. Conflicting or ambiguous matches are skipped.
- Soundtrack results show a song once with the count of distinct episodes where it was identified, while saved discoveries are preserved.
- Episode matching handles split add-on catalogues and alternate season numbering while preserving successful lookups and provider filters.
- Add channels to a Live TV lineup from channel menus, create a lineup inline, and reorder lineups or channels.

#### Known issues

- Live TV lineup actions require a configured guide or source; episode matching depends on provider catalogue and guide metadata.
- Subtitle archives with conflicting or ambiguous episode names are intentionally not auto-matched.
- Seerr account sign-in requires a reachable Seerr server and an account from a supported connected service.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-62)

### 1.0.0 · build 61 · 2026-10-03

October 3, 2026 · Released to External TestFlight.

#### Highlights

- Emby, Jellyfin and Plex setup now separates connection testing from saving and library loading, with a cancellable connection check, a 20-second deadline and clearer failure messages.
- Home restores cached account content more reliably and reduces repeated work when preparing Continue Watching, Next Up and Favorites. Detail pages can show their controls while optional artwork finishes loading.
- Ratings and reviews have a consistent layout, rating distribution when available, and native rating and review controls.
- Choose Cotton Candy, Paper Worlds, Vintage Cinema or Pixel Arcade artwork for Branch Groups and Browse Genres.
- Episode cards can identify a matching live broadcast and offer its channel above on-demand sources when the connected guide supplies clear episode information.
- Expanded episode menus include season download selection and confirmed watched/unwatched episode ranges. WebDAV library indexing and metadata handling have also been refined.
- Weekly timed recording rules are available in Home DVR. Playback and subtitle updates improve text shaping, line breaking and audio/stream handling.

#### Platform changes

- Improved Home and detail loading, with fewer unnecessary account refreshes.
- Ratings and reviews adapt to wider layouts, alongside native episode/download review sheets.

#### Known issues

- Some newer controls and help text still fall back to English.
- Home DVR, Play on TV, Sports Bar, Cedar Posters/Poster Studio, AI Search and newer account integrations remain experimental or in progress.
- Remote server connections still require a reachable server address. Router forwarding, NAT loopback and server/network configuration are not changed by this update.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 60 · 2026-10-02

October 2, 2026 · Released to External TestFlight.

#### Highlights

- Channel details use a softer white selection highlight, richer expanded programme information, and consistent artwork frames. Portrait posters stay fully visible against a blurred backdrop; credits, ratings, duration and episode details appear when supplied by the guide.
- Branch folders carry their logo and brand colours into the folder and its full-list pages, with clearer bundled logos and support for custom artwork.
- Playback and subtitle updates improve authored ASS styling, multilingual text, seeking, audio-track switching, and DVB/teletext subtitles.
- Live TV lineups can be created from a channel or programme and reordered alongside their channels. Settings and catalogue browsing include additional search and filtering refinements.
- Connected accounts gain Seerr sign-in options and additional anime tracking destinations. Subtitle archive matching and soundtrack discovery handle more naming variations and repeated results.

#### Platform changes

- More compact playback controls and hold-to-2× playback return to your selected speed when released.
- Home and detail pages retain their artwork atmosphere while scrolling. Expanded synopses open in a separate reader, and channel programme details adapt to available width.
- Play on TV handoff, PiP/AirPlay subtitle handling, and Watching Now progress updates have been refined.

#### Experimental and still in progress

- Anime account connections and newer Seerr sign-in methods are still being qualified against live accounts; provider coverage and account requirements vary. WeTrakr registration remains pending.
- Cedar Posters/Poster Studio, AI Search, Home DVR, Play on TV, Sports Bar and newer playback extras remain experimental or in progress.

#### Known issues

- Some newer controls and help text still fall back to English.
- DVR rule changes can leave previously scheduled recordings in place. Check and remove unwanted individual schedules.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 53 · 2026-09-29

Build 53 · September 29, 2026 · Released to External TestFlight.

#### Highlights

- Source selection: share a total result limit across providers or set a separate limit for each source. Maximum playback quality is respected, and episode lookup has additional fallbacks for empty responses and alternate season numbering.
- Home and details: improved artwork loading and detail presentation, actor and studio discovery, and an optional Scheduled Recordings shelf with programme times and recording status.
- Connected libraries: Sign In Again renews Plex, Emby or Jellyfin credentials while preserving the saved server and library settings.
- Live TV: separate priorities for programme guides and channel logos, optional provider-guide backfill, programme search, and improved HLS recognition and playback recovery.
- Tobacco Tie metadata: improved provider ordering and fallback for title information, artwork and episodes.

#### Platform changes

- Poster cards expand into details and return to the selected card, with a reduced-motion fallback. Detail loading keeps available hero artwork behind a darker frosted surface.
- Play on TV sends a movie or exact episode to a compatible paired Apple TV or Android TV on the same network. The TV uses its own sources; both devices need compatible Cedar versions.
- Download size and resolution limits, storage controls and browsing refinements; updates to offline playback, watch-progress synchronization and AirPlay handoff.

#### Experimental and still in progress

- Cedar Posters and Poster Studio are experimental and still in progress. Opt in under Settings → Posters & Cards → Enhanced Posters → Cedar (Experimental) → On This Device. Edit portrait and landscape designs, ratings, labels, badges, title-specific styles and progress overlays with a live preview. Studio is off by default; turn it off to restore the previous native appearance.
- AI Search is experimental: describe a movie or show using your own Gemini API key. Requests use your Google quota or billing plan, and results may need refinement.
- TOP Posters, SubDL, SubSource, a configured Wyzie backend and PublicMetaDB activity/skip-marker integrations are optional and still being refined. Availability depends on your connections, provider coverage and plan.
- Home DVR, Play on TV, Sports Bar, My Channels, Quick Actions and post-play/skip/content-warning options remain in progress. Provider coverage and behavior vary by title, device and network.

#### Known issues

- DVR: pausing or deleting a recurring rule may leave already scheduled recordings in place. Check and remove unwanted individual schedules as well. If a DVR save fails, check the schedule again before relying on it.
- Artwork may occasionally remain blank after quickly leaving and returning to a card. Reopen the view to retry.
- Some newer controls and help text still fall back to English. Additional translation and device testing remain in progress.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 49 · 2026-09-25

Build 49 · September 25, 2026 · Released to External TestFlight.

#### Improvements

- Marking a title as watched removes its matching Continue Watching entry and old resume progress more reliably, including after a refresh or restart. Other episodes and later rewatches keep their progress.
- Cast, trailers, reviews and collection contents load as their sections come into view. Loaded sections stay available when returning from a person page.
- Live setup offers clear actions to add a Live TV source or create a custom channel, while keeping existing custom channels and saved Live collections accessible.
- Secondary controls over artwork and video use clear glass on supported systems, with a more opaque treatment when Reduce Transparency is enabled.
- The Live guide keeps its time axis above the channel list so the first channel rows remain visible.
- Download cards show queued, paused, active and failed transfers alongside completed downloads, with progress percentages when available. Open an unfinished card to manage its transfer.
- Completion and failure messages identify the downloaded title or episode. Movie download buttons also show progress.
- Portrait download cards use posters instead of episode stills or backdrops, while landscape episode cards retain episode artwork.
- Deleting downloads asks for confirmation, and download feedback stays within the active profile.
- Share and Choose Artwork are grouped in the detail page’s native More menu.
- Rating-service settings use more compact spacing.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)


### 1.0.0 · build 47 · 2026-09-24

Build 47 · September 24, 2026 · Released to External TestFlight.

#### Improvements

- Choose Artwork Language independently of metadata text for posters, landscape title art and logos. Missing artwork falls back to English, then language-neutral images where available.
- Library collection labels follow the selected interface language more consistently.
- Live TV channel pages bring programme information, upcoming schedules, favourites, alternate sources, reminders, recording and supported catch-up together. Watch Live always opens the current broadcast.
- Continue Watching retains progress when switching watchlist providers and handles temporary tracking connection failures more reliably.
- Mark as Unwatched clears old resume progress for the selected movie, episode, season or show without clearing unrelated progress.
- Cards show active rewatch progress without a conflicting completion checkmark or Caught Up label.
- Hero ratings retain existing provider scores during partial metadata refreshes and can reuse recently cached scores when a refresh fails. Ratings can update after the rest of the details appear.
- Home and Detail rating controls include nearby MDBList setup, simpler visibility controls and provider filters. Enabling ratings refreshes visible metadata without restarting Cedar.
- Browse channel schedules in Agenda or Timeline, change days, zoom the timeline and return to Now.

Programme actions depend on guide data and source capabilities. Artwork and ratings depend on provider coverage.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 44 · 2026-09-24

Build 44 · September 24, 2026 · Released to External TestFlight.

#### Servers and tracking

- Plex, Jellyfin and Emby now synchronize resume positions and watched state, including manual watched changes and offline playback. Failed updates are saved for retry, and newer local progress is protected from older server data.
- Choose Original, 1080p, 720p or 480p playback quality and change quality during playback. Supported server conversions include audio and subtitle choices; availability depends on your server and account permissions.
- Jellyfin/Emby connections can browse servers that require separate catalogs, find matching titles on demand and offer distinct playable versions. Version selection retains your chosen file and filters explicit title-year or episode mismatches.
- Test a source with a bounded streaming speed check. Server library shelves and version handling are more consistent.
- Trakt and MDBList use activity changes to avoid redundant library refreshes. MDBList removal tracking and recovery handle older saved cursors, and Up Next continues beyond its former 100-show limit.
- Simkl adds OAuth V2 QR/device sign-in for new connections, premium custom-list browsing and statistics on request. Existing saved legacy connections keep their credentials, and unmatched anime can retain native Simkl/MAL identifiers.
- Trakt adds recommended and favorite list sources, hidden/dropped shows with restore controls, and movie, streaming-release and premiere calendar entries. MDBList adds official, recommended and external lists, popular catalogs and direct provider links where your account supports them.

#### Live TV and personal channels

- Choose a local live-rewind window up to 60 minutes and a storage allowance. Available rewind depends on the stream, free storage, and device power/thermal conditions.
- DVR recurring rules are evaluated by the Home service without keeping the guide open. Recording conflicts use the configured concurrent-recording capacity.
- Search channel results now include the currently airing program, guide timing and provider label, with a clear fallback when no event is scheduled.
- My Channels uses whole-title setup, editable automatic builder rules and simpler Channel Options. Channels open the normal player directly, with Retry and Open Guide available if a source fails.
- Custom-channel schedules reuse cached series metadata and load upcoming episodes incrementally instead of expanding an entire series up front.

#### Playback and navigation

- The in-player guide has its own top-row button. Playback Options adds an optional Stats for Nerds overlay with the playback, network and device measurements available from the current player.
- Initial rating/content advisories use clearer category rows and corner shading, wait for controls to fade, and preserve readable accessibility presentation. Playback statistics wait until the advisory clears.
- Switching profiles preserves saved navigation layouts and opening destinations, including Sports Bar, instead of replacing them with defaults.
- Refined Quick Actions tiles and Library collection-picker icons, with accessible transparency and motion fallbacks.

#### Offline downloads

- Download quality can use an existing smaller server copy or request a supported conversion. Converted videos are saved as complete offline files, with storage checks, preferred track selection, retry and cleanup.
- Keep Cedar open while a server conversion downloads. Paused conversions restart from the beginning; ordinary direct-file downloads keep their existing background behavior.

#### iPad improvements

- Home can restore its completed first hero presentation from a matching cache, show readable title fallback when artwork is delayed, and avoid swapping a displayed logo during refresh.

#### Availability and limits

Server conversion, premium lists and direct provider links depend on the connected service and account. Native Simkl/MAL IDs preserve unmatched anime; they do not supply a playable metadata match. My Channels, Sports Bar and the newer experimental playback features may still need adjustment. Commercial skipping uses imported markers; automatic commercial detection is not included. Manual Skip Commercial is available for recordings with markers imported on the Mac DVR host.

[All release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 43 · 2026-09-23

Released to External TestFlight.

- Sports Bar in Library: follow leagues and teams, browse past and upcoming games around Today, and open scores, available statistics, standings and rosters. Game selection looks for matching programmes in your connected guides.
- Quick Actions branches: add Random Episode, Random Movie, Random Show, Recently Added and Recently Watched tiles, with optional Continue Watching, Watchlist and Favorites. Random Movie and Random Show open details; Random Episode uses your usual source selection.
- My Channels: build a personal channel from movies and series, choose All Episodes, Next Unwatched or Latest Episodes, preview the schedule and adjust estimated runtimes. New channels keep story order by default.
- My Channels guides and playback share the same persistent schedule. Join the current programme, play from the beginning, or return to the live channel; refreshes preserve the programme already on air.
- Sports Bar, My Channels, Quick Actions, and the new post-play, skip-timing and content-warning options are experimental. Coverage and behavior may vary by source, title and device; some things may still need adjusting.

### 1.0.0 · build 42 · 2026-09-17

Released to Internal TestFlight only. Downloaded-playback resume, cancellation and built-in local-file playback improvements.

### 1.0.0 · build 41 · 2026-09-17

Released to External TestFlight.

- Home hero information now reveals together, with artwork and essential metadata loading ahead of optional extras.
- Home startup respects disabled ratings and trailer options, avoiding those extra requests.
- Improved Home hero logo lookup, including original-language artwork when the initial metadata has no title image.
- Updated cached hero metadata so previously missing logos can be resolved again.
- Removed custom volume and brightness swipe controls and their settings. Hardware volume buttons use the native iOS volume indicator; double-tap seeking and temporary 2× playback remain.

### 1.0.0 · build 40 · 2026-09-17

Released to External TestFlight.

- Streaming-service folders now browse independently of your country, including HBO Max, Hulu and Peacock. Where to Watch remains region-specific.
- Corrected regional provider matching for Prime Video and Disney+, and expanded the generic Paramount+ catalogue to include its direct subscription plans.
- Artwork titles wait for the enriched image before falling back to text, avoiding plain-text-to-logo swaps.
- Added an optional Enhanced Landscape Artwork setting under Better Posters, with available metadata and remaining-episode labels. It is off by default.
- Restored the in-player volume indicator when adjusting volume with the hardware buttons.
- Improved Picture in Picture handoff to preserve playing or paused intent and prevent unintended pauses when entering PiP.

### 1.0.0 · build 39 · 2026-09-16 · testflight

Build 39 · 2026-09-16 · Released to External TestFlight.

#### Changes since build 38

- Series completion distinguishes Caught Up on ongoing shows from completed checkmarks on ended shows; partially watched series no longer appear complete.
- Global completion styles also apply to detail episode selectors and the in-player episode browser.
- Playback hides app navigation controls consistently across entry points.
- Copy Profile identifies duplicate source IDs, credential references, settings keys, branches or shelves instead of a misleading encryption error.
- Channel-swipe transitions close when the next channel starts loading; guide selections do not trigger the swipe animation.
- Improved recovery when live streams deliver no initial data and reduced unnecessary startup waiting for qualifying HEVC streams.

Copy Profile diagnostics identify the failing check; they do not automatically repair duplicate profile data.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)


### 1.0.0 · build 38 · 2026-09-16

Build 38 · 2026-09-16 · Released to External TestFlight on iPad.

#### Changes since external build 34

- Added global Cedar Overlays in Settings → Posters & Cards: customize Next, new-episode, playback-progress, series-progress and completion indicators with optional Liquid Glass capsules.
- Added grouped overlay controls and an Inception preview with portrait artwork and Home-style landscape artwork.
- Made poster captions, alignment, artwork, watched markers and branch presentation more consistent across Home, Library and collection screens.
- Improved Favorites for movies, series and Live TV, with centered channel logos and more complete collection browsing.
- Connected lists now show one card per series instead of repeating individual episodes.
- Feature-style artwork waits for the selected image instead of briefly showing another backdrop.
- Remembered-source labels now identify the selected release instead of marking every source from the same provider; source-picker filters are easier to read.
- Improved initial Search content loading and restored bundled rating icons on Critic cards.
- Feature branches fit one full-width card, and group-folder poster rows respect the three-poster layout.
- Fixed navigation reorder persistence and detail artwork with Reduce Transparency enabled.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 37 · 2026-09-16

Build 37 · 2026-09-16 · Released to Internal TestFlight on iPad. Available to invited internal testers only.

#### Changes

- Added Cedar Overlays with Default, Liquid Glass and Off styles, viewing progress and completion controls.
- Added grouped overlay settings and Inception portrait/landscape previews.
- Unified branch presentation and watched markers across Home, Library and collection destinations.
- Improved episode watched-state lookup, mixed Favorites and batched collection loading.

### 1.0.0 · build 36 · 2026-09-16

Build 36 · 2026-09-16 · Released to Internal TestFlight on iPad. Available to invited internal testers only.

#### Changes

- Unified Home poster rendering in Library and branch grids.
- Improved card sizing, artwork effects and centered channel logos.
- Fixed bundled Critic rating-icon lookup.

### 1.0.0 · build 35 · 2026-09-16

Build 35 · 2026-09-16 · Released to Internal TestFlight on iPad. Available to invited internal testers only.

#### Changes

- Aligned poster captions and reserved title space consistently.
- Fixed navigation reorder persistence and detail hero appearance with Reduce Transparency.
- Added movie, series and Live TV Favorites, with channel-logo fitting.
- Normalized connected-list episodes into series cards and improved Feature artwork loading.
- Improved remembered-release source badges, source-picker readability and initial Search content loading.


### 1.0.0 · build 34 · 2026-09-15

Build 34 · 2026-09-15 · Released to External TestFlight on iPad.

#### Changes since external build 31

- Fixed Trakt and MDBList list previews and saved Home branches failing to load.
- Removed the duplicate back arrow when browsing Connected Lists.
- Made All Platforms folder-browsing choices apply throughout a Branch Group while retaining explicit platform overrides.
- Improved spacing for Connected List account, title and help text in branch editing.
- Made Folder Preview match Home artwork, tile shapes and title visibility, including bundled studio and custom covers.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2).

### 1.0.0 · build 33 · 2026-09-15

Build 33 · 2026-09-15 · Released to Internal TestFlight on iPhone and iPad. Available to invited internal testers only.

#### Improvements

- All Platforms folder browsing settings now apply throughout a Branch Group while preserving individual overrides.
- Improved Connected List title, account and help spacing.
- Folder previews match Home artwork, tile shapes and title visibility, including bundled and custom artwork.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/)

Internal testers can install from their existing TestFlight invitation.

### 1.0.0 · build 31 · 2026-09-15

Build 31 · 2026-09-15 · Released to External TestFlight on iPad.

#### Changes since external build 28

- Add Home branches from Trakt and MDBList personal, liked and public lists, with URL lookup and a preview before adding.
- Add provider-specific watchlists from Trakt, MDBList and SIMKL, plus supported collections and enabled Plex, Jellyfin and Emby libraries.
- Keep list sources independent of the selected tracking service, preserve provider order by default, and show retryable errors when a list cannot refresh.
- Improve shared household tracking renewal and recovery across devices, and make Trakt sign-in more resilient when returning from the browser.
- Improve profile-scoped media-server login restoration and separation between profiles.
- Correct playback seek recovery handling and prefer main dialogue over descriptive/commentary tracks when automatically selecting audio.
- Update playback and artwork dependencies.

#### Household tracking upgrade

Update household devices before replacing a shared tracking connection. Reconnect once on one updated device, then use Share Connected Account for the fresh connection. Older builds cannot read the new shared connection format.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2).


### 1.0.0 · build 32 · 2026-09-15

Released to Internal TestFlight on iPhone and iPad; invited internal testers only.

- Fixed Trakt and MDBList list previews and saved Home branches failing to load.
- Removed the duplicate back arrow in Connected Lists.


### 1.0.0 · build 29 · 2026-09-14

Available to internal TestFlight testers only on iPhone, iPad, Mac and Apple TV. External testers remain on build 28.

#### Changes

- Updated AetherEngine to 6.86.0, retaining Cedar's custom playback, subtitle and PiP integration.
- Updated FFmpegBuild to 3.3.0, with framework debug symbols for better playback crash diagnostics. FFmpeg remains 8.1.2.
- Updated Kingfisher to 8.12.0 for image lifecycle and download-priority fixes.

#### Testing

Apple Debug and Release builds passed, along with automated playback bridge, artwork and focused engine regression tests. Please test seeking/resume, live pause and return to live, subtitle delay, audio switching, supported HDR/Dolby Vision/Atmos equipment, PiP where available, and poster loading while scrolling. Physical-device coverage remains the purpose of this internal build.


### 1.0.0 · build 28 · 2026-09-14

Build 28 · September 14, 2026 · External TestFlight rollout.

Available to Cedar External testers.

#### Changes

Reconciles changes since external build 24.

- Platform-specific Home branches with shared All Platforms editing, independent ordering/visibility, and new branches added at the bottom.
- Poster styles, global title visibility and depth controls, Critic rating-source selection, service icons, and depth on company/branch-group artwork.
- Simpler Library section setup, media-server connections and consistent settings navigation actions.
- iPad retains its wider platform layout and native settings navigation; the new bottom-up Settings sheet is specific to iPhone.
- Artwork-first Home Screen widgets with native spacing, fitted posters/episode thumbnails, adaptive captions and profile-aware cached content.
- Exact widget links open content directly instead of Search; Continue Watching links retain episode coordinates. Media sharing includes poster/title previews and a readable message.
- Native navigation titles and per-platform navigation previews.

Please test startup/profile switching, per-platform branch changes, poster settings, Library/media-server browsing and playback. On iPhone/iPad, also test widget sizing, larger text, tap/open/force-quit retention, direct episode links and Settings dismissal.


[Join Cedar TestFlight](https://testflight.apple.com/join/4A7sZ4q2). Availability is subject to Apple processing and beta review. Android releases are unchanged.


### 1.0.0 · build 27 · 2026-09-14

Build 27 · September 14, 2026 · Internal TestFlight, iPhone/iPad only.

Verified available to the Internal build group. This historical build was not distributed externally.

#### Widget layout and navigation

- Adopted native widget margins and artwork-first layouts with properly fitted posters and episode thumbnails.
- Added adaptive captions/actions and larger-text layouts across widget sizes.
- Replaced forced page-title positioning with native navigation titles.
- Removed the dedicated Hero option from the Apple TV branch editor on iPhone/iPad.

Settings sheets, direct widget navigation and improved sharing arrived in build 28, not build 27.


### 1.0.0 · build 26 · 2026-09-14 · Internal TestFlight

Build 26 · September 14, 2026 · Internal TestFlight, iPhone/iPad only.

Available to existing Internal build testers. This is not an external TestFlight or App Store release. External Apple testers remain on build 24; this publication does not change Apple TV, Mac, or Android availability.

#### Home and poster controls

- Edit Home branches by platform, with shared All Platforms editing and separate order, visibility, and appearance choices. New branches are added at the bottom of the selected platform lists.
- Refined poster title visibility, depth previews, company and branch-group artwork, Critic rating-source selection, and service icons.
- Expanded poster style and title-position controls while preserving full poster proportions.

#### Widgets, navigation, and Library

- Added Home Screen widgets with Cedar branding, cached movie/episode artwork, content links, progress, and watchlist Shuffle.
- Retain widget content across opening and closing Cedar while respecting profile privacy.
- Added platform navigation previews and simplified Library/media-server setup, with more consistent Back, Cancel, and Save actions and updated page-title presentation.

#### Internal testing focus

Please check platform branch changes, poster titles and ratings, crowded navigation bars, and media-server setup. Widget sizing, artwork, tap/open/close behaviour, Shuffle, and profile privacy still need physical-device testing. Include your device, OS, profile/platform, and reproduction steps in reports.


### 1.0.0 · build 25 · 2026-09-13 · Internal TestFlight

Build 25 · 2026-09-13 · Internal TestFlight build.

#### Poster Style Lab

Compare Classic, Cinema, Critic, Ledger and Gallery using real movie and series metadata from TMDB. Preview Inception and Breaking Bad with their returned titles, years, ratings and artwork.

Try title placement above, below or over the artwork, with left, centred or right alignment. Toggle ratings, years, depth and missing artwork. Metadata loading failures include a retry option.

Open Settings → Detail Page Display → Poster Card Style → Poster Style Lab. Changes stay in the preview and reset when you leave.

This build is for internal testers only. External testers remain on build 24. Visual and on-device verification of the lab is pending.

### 1.0.0 · build 24 · 2026-09-13 · testflight


Build 24 · September 13, 2026 · Available to external TestFlight testers.

#### Settings

- Combined detail-page and episode display options.
- Moved Content Titles to Home Screen & Branches.
- Joined tracking, watchlist and favorite preferences with Connected Services.
- Standardized metadata/artwork service credential pages, with status and included/public access clearly shown.
- Put metadata language, source preference, enrichment and poster options directly on Metadata & Artwork. Advanced field routing and rating icons remain separate.

#### Browsing and playback

- Includes guided Plex sign-in, source-based Library branches and poster calendar browsing from the internal builds since the previous external release.
- Improved source resolution and audio-language labels, including styled provider text and filename evidence. Source Details shows the complete language list and availability information.
- System audio preference follows system languages; explicit source-default selection remains available. Regional language codes are matched consistently.
- Improved source-loading progress and buffered VOD timeline feedback.
- Cached hero metadata can bypass unnecessary credential reads. Initial hero presentation no longer waits for optional episode/account enrichment.

#### iPhone and iPad

- Includes detail-page spacing, compact action layout, episode artwork/layout and haptic refinements.
- On-device transcription uses the selected audio track and language where the feature is available, with cancellation and separate track caches.

#### Please test

Check settings search and saved preferences after updating, source language/quality labels, audio selection, Home and Library browsing, Plex, calendar navigation, playback, subtitles and live guide tuning. Existing data should remain available. Network-dependent metadata and missing provider artwork are not guaranteed to resolve instantly.

### 1.0.0 · build 23 · 2026-09-13 · testflight


Build 23 · 2026-09-13 · Internal TestFlight build.

#### Settings organization and credential consistency

Combined episode options with Detail Page Display. Moved Content Titles to Home Screen & Branches. Joined tracking and list preferences with Connected Services. Metadata & Artwork exposes preferences directly, with only advanced editors nested. Metadata and artwork credential pages share a consistent status, credential, documentation and removal layout. Existing preference values and scopes are preserved.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 22 · 2026-09-13 · testflight


Build 22 · 2026-09-13 · Internal TestFlight build.

#### Home loading and artwork refinement

Improved Home launch, artwork loading, metadata enrichment and poster progress updates. Cached content remains usable while refreshed content is prepared.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 21 · 2026-09-12 · testflight


Build 21 · 2026-09-12 · Internal TestFlight build.

#### Mac startup and shared regression update

Internal regression coverage included profile selection, Home, credentials, playback, and the poster calendar. The Mac credential batching change does not alter iOS or tvOS reconciliation.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 20 · 2026-09-12 · testflight


Build 20 · 2026-09-12 · Internal TestFlight build.

#### Poster calendar and live guide refinements

Added poster-based calendar browsing with release counts, day selection, month navigation and Today. Selecting a channel in the player guide changes playback without the directional slide animation.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 18 · 2026-09-12 · testflight


Build 18 · 2026-09-12 · Internal TestFlight build.

#### Home browsing and poster focus

Internal regression coverage included Home, Library, branch grids, navigation, sign-in and playback. Existing libraries and settings are retained.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 17 · 2026-09-12 · testflight


Build 17 · 2026-09-12 · Internal TestFlight build.

#### Source-based Library branches

Library presents horizontal source branches with title previews, server/service identity and access to the full catalog. Customize controls source order, hidden sources and source-card choices separately from Home branches.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 16 · 2026-09-12 · testflight


Build 16 · 2026-09-12 · Internal TestFlight build.

#### Guided Plex sign-in and Library customization

Added guided Plex sign-in and server selection, with manual setup retained. Plex server-directory lookup handles HTTPS IP certificate mismatches. Refined Library destination rows, empty shelves, file sources and customization previews.

Library customization opens in a dedicated sheet; Cancel discards edits and Done saves them.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 15 · 2026-09-12 · testflight


Build 15 · 2026-09-12 · Internal TestFlight build.

#### Internal regression snapshot

Internal validation covered startup, source setup, Home and Library, the live guide, subtitles, playback controls, and saved profiles/settings. The archived notes do not identify a separate feature delta for this build.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 14 · 2026-09-10 · testflight


Build 14 · September 10, 2026 · Available to external testers on TestFlight.

#### Subtitles and playback

- Fixed add-on subtitles that appeared selected without rendering. Off, changing tracks, seeking and retrying failed downloads now keep selection and captions consistent.
- Preferred languages and release-match evidence are ranked before the result limit. Compact subtitle choices use language and a number when needed, with Forced/SDH details; file and episode names stay out of the selector.
- Added finer subtitle timing up to three minutes earlier or later, remembered locally for each profile, video and subtitle. Sync by Line supports a heard-line capture or paused position. Align with Embedded can suggest an undoable fixed offset when enough matching dialogue is available.
- Added a full-height TV Guide over continuing playback, with playlist/category selection, pinned Recently Watched and Favorites, and a one-hour timeline. Choosing another channel retunes the existing player.
- Live Sources now looks for matching station alternatives, including quality and backup variants, and labels the channel and playlist.
- Skip Intro and Next Episode use native Liquid Glass on supported Apple systems, rest lower in the player, and move above visible transport controls.

#### Details and ratings

- Fixed collection navigation retaining another movie's clearart title. Artwork results now belong to the selected movie and load request.
- Movie collections display earliest release first, using the full release date. The label says Release order; in-story chronology is not supplied.
- Simplified the rating prompt to a small How was it? panel with ten stars and Cancel / Rate actions.

#### Profiles and setup

- Add and manage profiles from Who's Watching, including installations with one profile. A new profile chooses its name/avatar and starts independent setup that can resume after restart.
- Refreshed the welcome screen with bundled poster artwork and a clearer setup action. WebDAV and Plex/Emby/Jellyfin setup open their dedicated connection screens, and Home preview artwork stays bounded.
- Fixed a household invitation callback crash, improved first-share migration ordering, batched credential cleanup during profile deletion, and retained profile refreshes arriving during an existing refresh.

#### iPhone and iPad

- Fixed previous/next live-channel edge swipes competing with other player gestures. Short pulls cancel, and control lock blocks channel changes while keeping Unlock accessible.
- Double taps now show a curved translucent edge panel with the configured seek interval.
- Brightness and device volume use compact vertical Liquid Glass level bars, with solid fallbacks for Reduce Transparency. Feedback clears after release or interrupted gestures; the volume display follows acknowledged device output.
- Improved source-panel contrast over video, including the Playing row.
- Reduced the Watching Now banner's usual height from 92 to 64 points while allowing it to grow for episode text and accessibility sizes.

#### Please test

Test add-on subtitle selection, Off, alternate releases and timing after a seek; browse collections rapidly; open the guide, change playlists and tune a favorite; create a profile and resume its setup; and try the compact rating prompt.

Subtitle releases from different cuts can still require another release; fixed-offset alignment cannot repair inserted or removed scenes. Existing CloudKit throttling/backlog recovery and translation gaps are not certified as resolved. Physical-device volume/PiP interruption and broader hardware/accessibility qualification remain release checks.

### 1.0.0 · build 13 · 2026-09-09 · testflight


Build 13 · September 9, 2026 · Available to external testers in TestFlight.

#### Changes

NEW: Add a TV Guide Home branch with Recently Played, Favorites or a saved custom lineup. Choose its title, visible row count and time window; See All keeps the same channel source. Empty guides show setup guidance.

ARTWORK: Studio and streaming-service cards are bundled, with centered logos and brand-colored backgrounds. Compact and large-screen artwork are packaged separately.

LAYOUT: Branch Group poster spacing now matches Home. Live TV Continue Watching no longer casts dark shadows into the gaps between posters.

IPHONE/IPAD: Library, Downloads, Local Files, WebDAV and Media Servers now use compact centered navigation titles.

#### Testing

PLEASE TEST: Add/edit each guide source, change rows and hours, verify lineup order and empty states, open See All, select a current program and test reminders/catch-up where supported. Check bundled cards, poster spacing and navigation.

Known limitations: Prior CloudKit backlog recovery, translation gaps and broader hardware/accessibility qualification remain open. Provider playback and all-device visual checks are not comprehensively certified.

### 1.0.0 · build 12 · 2026-09-09 · testflight


Build 12 · September 9, 2026 · TestFlight beta

#### Changes since build 11

- Household & Sync brings Apple household sharing, invitations, status and device controls together. Household discovery refreshes as iCloud imports arrive and shows initial download progress.
- Replaying unchanged household profiles no longer creates new journal mutations. Copying a profile to Android is a one-time transfer and does not establish ongoing relay sync; existing links remain available under Advanced Transfers & Links.
- Connected libraries share in-flight refreshes, briefly reuse successful snapshots and refresh individual servers explicitly. Library badges and ordering reuse a prepared index.
- Home bounds concurrent discovery work and updates affected add-on shelves without restarting unrelated shelves.
- Metadata and service caches do less maintenance on each hit, have bounded disposable entries and coalesce purgeable writes.
- Network responses are assembled in chunks; oversized downloads stop during transfer. Immediate playlist import reuses its validated download and batches category registration.
- Catalog ordering and expired-guide cleanup use additional database indexes. Existing catalog contents and query behavior are retained.
- Bitmap subtitles reuse unchanged layers, and diagnostics reuse their redaction patterns. Original hero and clear-art quality is preserved.

#### iPad details

- Home keeps its visible snapshot when returning during an interrupted load. Shared mobile atmosphere/viewport corrections and Search background consistency are included.
- Download progress updates avoid repeated full-list reloads. System Now Playing artwork uses the shared image pipeline.

#### What to test

Check native Search entry/reselection, rotation, both hero layouts, returning to Home while loading, download destinations and larger-text layouts. Also test profile switching, offline/error recovery, media-server refreshes and one-time Android copies.

#### Known limitations

Existing CloudKit export backlogs/private-shared zone problems are not automatically repaired. Production-cloud convergence, sustained physical-device media/output compatibility and large-library performance still need validation. Some Apple translations and wider TV/iPad UI test coverage remain incomplete. The mobile hero follow-up fixes require fresh physical visual confirmation. No overall FPS, battery or startup percentage improvement is claimed.

Available to the existing Cedar External TestFlight group. This beta is not an App Store release.

### 1.0.0 · build 11 · 2026-09-09 · release-candidate


Fewer unnecessary iCloud writes, improved Next Up loading, and clearer sync diagnostics. Organized download destinations preserve existing files.

#### Improvements
- Organized media-library folders can be the sole download destination, with movie/season naming and subtitle sidecars. Existing downloads and exports are preserved.
- Reduced unnecessary iCloud writes and Home reloads when saved profile values have not changed.
- Released obsolete database read snapshots to reduce checkpoint contention.
- Overlapped Next Up metadata lookups and reduced unnecessary episode enrichment.
- Improved artwork network-failure handling and repair diagnostics.

#### Please test
- Select a profile, leave Home idle, then background and reopen Cedar. Check Home stability and sync status.
- Verify Next Up episode selection and artwork.
- Select an organized download destination, download a movie/episode with subtitles, relaunch, and reconnect an external folder. Confirm files are preserved and the chosen destination remains correct.
- Check playback, source selection and settings on iPhone/iPad, Apple TV and Mac.

#### Known issue

iCloud sync: iCloud exports can still be throttled and repeatedly retried by the system. These changes reduce new writes but do not claim to fix the existing CloudKit backlog or retry behavior. Please include device/OS and time of occurrence in feedback; do not send credentials or private media URLs.

### 1.0.0 · build 10 · 2026-09-08 · testflight


Automatic media-library copies, direct App Store review access, and an organized changelog.

#### Improvements

- Optional automatic copies of completed downloads into movie and season folders, with available metadata IDs and subtitles. Pending copies survive drive disconnection and are protected from cleanup.
- Rate Cedar opens the App Store review page directly.
- Changelog highlights the installed build and collapses other versions. Apple TV retains QR links and remote-friendly expansion controls.
- Home DVR scheduling preserves explicit and XMLTV season/episode numbering. The recording Mac exports identified movies and episodes into media-server folders; unidentified broadcasts remain under Recordings.

#### Please test

- Verify source setup, playback, settings navigation and household remote control.
- Test library folders after relaunch and drive reconnection, export retries, and movie/episode matching in your media server. Refresh guide data to capture episode numbering formats. Existing exports are not renamed or overwritten.

#### Known limitations

- Commercial detection and watch-while-recording are not included.
- Signed folder-access and real-server scanning need device testing. Previously documented Mac household CloudKit-zone and legacy-Keychain migration limitations remain.

### 1.0.0 · build 9 · 2026-09-08 · testflight


A stationary, edge-to-edge onboarding poster wall with a stronger diagonal angle.

#### What changed

- Onboarding posters are stationary, fill the window edges, and use a 12-degree angle.

#### Testing notes

- Existing Mac household libraries with records split across private/shared CloudKit zones are not automatically repaired.
- Signed-app migration of restricted legacy Mac credentials still needs real-device validation.
- Phone-remote artwork and seeking still need verification during real TV playback.

This is a TestFlight build, not an App Store release.

### 1.0.0 · build 8 · 2026-09-08 · testflight


A redesigned Cedar Remote with larger controls, TV naming, a playback timeline, and reliable discovery.

#### What changed

- New artwork-led remote layout, circular playback controls, contextual actions, and TV room naming.
- Authenticated discovery filters dead entries and merges duplicate TV identities.
- Seekable timeline with compatible TVs; older TVs retain a read-only timeline.
- Hardware, installed-player, and touch-control preferences stay on each device. Languages and episode behavior remain shared.
- Clearer iCloud sync errors and progress, plus corrected household migration ordering.

#### Testing notes

- Check artwork loading and seeking during real playback; authenticated phone-to-TV connectivity was verified while idle.
- Some existing Mac household libraries with records split across private/shared CloudKit zones still cannot export. This build does not automatically repair those libraries.

This is a TestFlight build, not an App Store release.

### 1.0.0 · build 7 · 2026-09-08 · testflight


Build 7 · 2026-09-08

#### What changed

- Added direct artwork-gallery links that staged an avatar or badge pack in Cedar for explicit confirmation after startup or onboarding.

#### Release status

Available through TestFlight for eligible testers; this is not an App Store release. Status checked September 9, 2026.

### 1.0.0 · build 5 · 2026-09-08 · release-candidate


Build 5 · 2026-09-08

#### What changed

- Blended hero backgrounds smoothly between titles and expanded Settings search with corrected destinations.
- Redesigned the Cedar Supporter page for iPhone and iPad.
- Added Save to Media Library for completed downloads, with organized names, available subtitle copies and protection for existing files. Export copied the original file without transcoding.

#### Release status

Processed successfully. External TestFlight availability is not confirmed for this build; it is retained as a historical release candidate. Status checked September 9, 2026.

### 1.0.0 · build 4 · 2026-09-08 · testflight


Build 4 · 2026-09-08

#### What changed

- Fixed watched episodes in Search → Recently Viewed opening an invalid detail target. Episode cards opened their parent series while retaining history identity and episode progress.

#### Release status

Available through TestFlight for eligible testers; this is not an App Store release. Status checked September 9, 2026.

### 1.0.0 · build 3 · 2026-09-08 · release-candidate


Build 3 · 2026-09-08

#### What changed

- Updated the interface and source terminology to Tobacco Ties while retaining compatible import formats.
- Detail trailers used recognized YouTube links; retired trailer-provider settings were removed.
- Updated detail, playback, guide, pairing and Home presentation.
- Some revised strings still fell back to English. Physical-device playback, pairing, sync and accessibility acceptance remained open.

#### Release status

Processed successfully. External TestFlight availability is not confirmed for this build; it is retained as a historical release candidate. Status checked September 9, 2026.

### 1.0.0 · build 1 · 2026-09-07 · release-candidate


#### Highlights

- Browse authorized personal media in a spacious interface designed for iPad.
- Customize Home branches and shelves for favorites, recent titles, live channels, guide data, and provider collections.
- Add M3U, Xtream-compatible, and XMLTV sources with clear handling for unencrypted endpoints.
- Resume playback, choose audio and subtitle tracks, use Picture in Picture, and download supported media.

#### Private by design

- Keep credentials in Keychain and library data local by default.
- Optionally sync profiles through private iCloud data, Cedar Household, or end-to-end encrypted Cedar Link.
- Use Cedar without advertising, cross-app tracking, or a required Cedar account.

#### Release status

This is the version 1.0.0 build 1 release candidate. It is not yet an App Store release.

## Apple TV

### 1.0.0 · build 93 · 2026-12-13

December 13, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Minimal Live TV guide — Choose Minimal in Guide Style to hide times and countdowns in each row. The timeline stays visible. Standard remains the default.
- App Font — Keep your system font, switch to Inter or Source Sans 3, or choose Manrope for headings only.
- Browse from Search — Explore genres and decades without typing, or search for a sports team even if you don’t follow it.
- Sports Bar — Scores, plays and player stats now sit directly on the game background, with fewer boxes between sections.

#### Live TV and sports

- Larger TV preview — In Minimal, watch a larger preview above eight rows. Scroll to the next channel without leaving the guide.
- Late events — Search and Sports Bar still find guide listings that run past midnight. Ended events offer Watch Back when available.

#### Home and libraries

- Cedar Originals — Choose from 18 new profile pictures in Woodland Friends, Scenic Trails and Movie Night. Your existing photo stays selected.
- Branch artwork — Genre and decade cards use labelled backdrops. Service, network and studio cards use smaller logo files with matching backgrounds.
- Silo profiles — If a linked viewer is missing, Cedar asks you to reconnect instead of switching to someone else’s library.
- Cloud storage — OneDrive is no longer supported. You can still connect a Dropbox folder.

#### Playback and Listen

- Replace Address — Update a music source’s address without losing the links to your saved songs.

#### Settings and accounts

- Wyzie subtitles — Use a personal API key without entering a backend URL.
- Public profiles — Discord linking and public Cedar Profiles have been retired. To delete an old profile or post, contact support.

#### Fixes

- Test cricket — See a Test on each playing day and find broadcasts for that day.
- Jellyfin landscape artwork — Wide cards prefer your chosen artwork language and fall back to a wide image instead of cropping a portrait.
- Branch Groups — Press Up from the first row to see the full banner again.
- Listen cover art — Now Playing can reuse the current song’s artwork while a sharper version loads.
- Subtitle matches — Addic7ed searches use a series ID when available to avoid mixing up shows with similar titles.
- MDBList — Long lists now include items from later pages.

#### Known issues

- Subtitle translation requires your own Gemini API key and isn’t available on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-93/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Apple library source and relink files](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-93)

### 1.0.0 · build 90 · 2026-12-07

December 7, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Redesigned release notes reader — Settings › About and Software Update now present changelogs with clearer metadata, formatted sections and shareable QR codes.
- Tobacco Tie EPG mapping — Tobacco Ties that provide an EPG now link their live channels directly to guide programmes.
- Faster launch and navigation — smoother Home and detail scrolling, faster tab switching, and shared stream probing across playback, Multiview, downloads and previews.
- Shelf style previews — Settings previews now render through Home cards so wide artwork, ratings and titles match what you see on Home.

#### Live TV and playback

- Replay without reloading — replaying or seeking after a video ends now seeks directly instead of reloading the player.
- Shared stream probe cache — playback, Multiview, downloads and previews share one probe cache to avoid duplicate network checks.

#### Home and discovery

- Fewer repeated refreshes — coalesced artwork and metadata lookups, batched library enrichment saves, and skipped redundant tracking-list pulls.

#### Fixes

- Fixed tvOS episode browser and source picker compilation regressions.

#### Known issues

- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

### 1.0.0 · build 89 · 2026-12-05

December 5, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Cedar Profiles — connect Discord from My Profile to get a public profile, share Branches, follow people, save copies of their lists, try their look, opt in to stats and achievements, and see a feed of what they share.
- People search — start a search with “@” to find people on Cedar.
- Music charts and playlists — play Top Songs and Top Albums from Music Home, and open Apple Music playlists instantly while songs are matched in the background.
- Built-in trailers — many more movies and shows now have trailer previews.

#### Listen

- Hold menus everywhere — press and hold, or right-click on Mac, any Listen tile, song or album for its actions.
- Album pages — Apple-style shelves with popular songs.
- Music videos and spoken word — play music videos from music sources, and podcast and audiobook sources appear in Audiobooks.

#### Home and discovery

- Where to Watch opens the app — selecting a streaming service opens its app straight to the title.
- My Profile — profile, Discord and public profile settings now live on one simpler page.

#### Fixes

- Songs that play from a backup source keep their title, artist and cover art.
- Dolby Atmos and other M4A songs from music sources play reliably.
- Detail pages no longer stay blurred after switching profiles, and open with fewer repeated downloads.

#### Known issues

- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-89/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-89)

### 1.0.0 · build 88 · 2026-12-02

December 2, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Listen hub for Music, Audiobooks and Radio — browse Music, Audiobooks and Radio from one Listen home with a shared mini player that follows whichever audio played last.
- Music libraries and Ask Cedar — stream from Subsonic/Navidrome, Jellyfin, Emby or Plex with synced lyrics, EQ, ReplayGain, gapless playback, LAN Jam, Last.fm scrobbling and Ask Cedar.
- Audiobooks — listen from Audiobookshelf, Jellyfin, Emby or Plex with chapter discovery, per-book speed, sleep timer fade, smart rewind, bookmarks and progress sync.
- Cloud drives and network shares — connect Google Drive, Dropbox, OneDrive, Box, FTP, NFS and NNTP sources alongside SMB and WebDAV.

#### Listen and Books

- Syllable-timed karaoke lyrics — follow word-by-word synced lyrics in Music and Radio Now Playing from OpenSubsonic, Jellyfin and AMLL.

#### Home, discovery and appearance

- My Taste Builder — quickly rate titles in a guided taste deck to tune For You recommendations and build Taste Branches.
- Viewing Activity Timeline — browse a day-by-day history of what you watched in Viewing Stats, filtered by All, Movies or Episodes.
- Dark Filmstrip app icon — choose the new Dark Filmstrip alternate icon in Appearance settings.

#### Playback, subtitles and engine

- Default Subtitles mode — choose Off, Only for Foreign Audio or Always On from one setting in Audio & Subtitles and the player menu.
- OpenSubtitles file-hash matching — match online subtitles by media file hash for tighter sync with your exact release.
- Fill Picture Area and Binaural Object Audio — AetherEngine 7.78.0 adds automatic letterbox and pillarbox detection, binaural object audio shaping, chroma siting accuracy and FFmpeg 9.0.3.

#### Sharing and support

- Share Setup for Discord — preview a visual card of your Home layout and Branches and export a share-safe bundle for Discord.
- Send Logs to Cedar Staff — upload redacted diagnostics privately from Privacy & Diagnostics and receive a Discord reference code.

#### Fixes

- Sparse subtitles stay anchored accurately after seeking.
- HLS streams with timeline gaps or stale live edges recover more reliably.
- Native subtitle selection state stays in sync when switching tracks.
- Audio & Subtitles settings reflect the unified Default Subtitles mode cleanly across pages.

#### Known issues

- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-88/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-88)

### 1.0.0 · build 87 · 2026-11-25

November 25, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Quick Actions filtering — choose a genre and then a decade inside a Quick Actions tile before it launches, for Random actions or every action.
- Playlist Cleaner — hide Live TV categories you never use and tidy channel names with the new Cleaner in Live TV & DVR settings.
- More list links — paste Trakt, Letterboxd, boxd.it, TMDB collection, IMDb chart or public MDBList links to add them as Branches.

#### Home and Branches

- Movies and TV Shows pages — each page follows your Home layout until you customise it, so new profiles start with a familiar look.
- Branch designs — Logo and Marquee designs gain overlays, and Marquee no longer rotates on its own. VHS and Spine Numbers are retired.
- Edge-to-edge Branch hero — the hero at the top of a Branch page now runs edge to edge.
- Clearer link errors — a link Cedar can’t use as a Branch now explains what went wrong and which links work.
- Random picks never come up empty — Random Movie and Random Show fall back to popular TMDB titles when your libraries have nothing to offer.
- Restore to Continue Watching — bring back titles you removed from Continue Watching.

#### Playback and sources

- Merge Duplicate Files — identical files offered by several sources merge into one choice; on by default and can be turned off in Source Preferences.
- Player engine — AetherEngine 7.75.0 adds GPU inverse telecine, dav1d 1.5.5 and embedded fonts for MKV ASS subtitles.

#### Fixes

- Random Episode no longer picks Live TV channels.
- Tobacco Tie cached flags and runtime labels are read correctly.
- Viewing Stats shows posters correctly again.
- The Poster Calendar no longer leaves gaps.
- Dolby Vision Profile 5 MP4 files and HLS streams show scrub previews.
- Who’s Watching no longer freezes when opened from Home.
- Trailer previews mute correctly and no longer play silent.

#### Known issues

- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-87/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-87)

### 1.0.0 · build 86 · 2026-11-23

November 23, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Movies and TV Shows pages — give Movies and TV Shows their own hero, Branches, layout and IPTV categories, configured per profile in Settings › Home & Branches.
- TMDB, Letterboxd and MDBList charts — paste any public TMDB or Letterboxd list link to add it as a Branch without an account, or choose from twelve built-in MDBList charts.
- Sports Bar arrangement — reorder sports, pin favourite leagues to the top and hide leagues you never watch, saved with your profile on every device. Requested by dr.aaboulhosn on Discord.
- Live channels from Tobacco Ties — import 24/7 channels from Tobacco Ties straight into Live TV alongside your playlists, with live, upcoming and replay status badges.

#### Home and Branches

- My Teams 7-day schedule — My Teams Home Branches now show your teams’ upcoming games for the next seven days alongside live games and today’s results.

#### Discovery, ratings and stats

- Redesigned person pages — actor and creator pages feature a hero backdrop, multi-role summaries, photo galleries and cleaner filmography grouping.
- AniList ratings — anime titles can display AniList ratings alongside your other rating sources. Requested by RyZ3n on Discord.
- Viewing Stats from watch history — Viewing Stats caches past plays from connected Trakt, Simkl and MDBList accounts for fuller history and insights. Requested by RyZ3n on Discord.
- Bilingual and Arabic title matching — bilingual provider titles and Arabic numerals match TMDB entries more reliably without losing diacritics or subtitles.

#### Live TV and sports

- Missing guide labels — replace empty No Event Scheduled guide slots with colour-coded blocks titled Channel Name, Live Broadcast or Local Programming.
- M3U playlist accuracy — repeated channels across groups keep separate entries, display names come from the playlist title, and Xtream live, movie and series paths are respected.

#### Playback, subtitles and servers

- Addic7ed TV subtitles — search TV episode subtitles from Addic7ed with no API key required, toggled under Online Subtitles.
- Next-episode source matching — auto-playing the next episode stays close to the resolution, HDR, release group and audio language you were already watching, and reads structured AIOStreams metadata.
- Post-play recommendations — after a film or series ends, Watchlist and catalog recommendations rotate per title instead of repeating the same four cards.
- Player engine and FFmpeg 9.0.2 — Apple devices update AetherEngine to 7.72.0 with hardware bwdif deinterlacing, inverse telecine and MPEG-TS Dolby Vision; Android TV updates its audio decoder to FFmpeg 9.0.2.

#### Profiles and parental controls

- Regional parental ratings — Kids rating limits compare titles against your region’s own certification system rather than relying only on US ratings.
- Discord community welcome — a one-time Home prompt after installing or updating invites adult profiles to join the Cedar Discord community.

#### Fixes

- Creating a Home Branch no longer carries over state from previously opened premade options.
- Short-lived dropped live streams back off cleanly instead of triggering rapid reconnect loops.
- Live playlists joined at the start pace playback at normal speed and resume in place when reopened.
- SMB share files report permission errors clearly instead of failing silently or retrying endlessly.

#### Known issues

- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-86/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-86)

### 1.0.0 · build 85 · 2026-11-20

November 20, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Subtitle translation — translate subtitles into the language you choose, set for each profile. Show Original Too keeps the original line above the translation.
- Six new languages — Cedar is now in Italian, Japanese, Polish, Russian, Turkish and Spanish for Spain, alongside Latin American Spanish.
- Release labels — posters can show Release Date, Return Date, Airing, Renewed, Series Cancelled or Binge Ready at a glance.
- Right Now Branch — add a Home Branch with live games, favourite channels on now and reminders starting soon.
- App icons — every app icon is free for everyone, and all eight, Film Strip included, are on Apple TV and Android TV.

#### Home and Branches

- Server collections — add a Jellyfin or Emby collections view as a Branch Group, with one Branch per collection.
- Branch names — Branch names Cedar writes for you follow the app language.
- Search results — search combines discovery results with your provider’s own matches, so fewer titles go missing.

#### Posters and appearance

- Rank Bookmark — ranked titles can show their rank as a bookmark tucked into the poster’s corner.
- Based on labels — posters can say when a title is based on a novel, comic, manga, game, play or short story.
- Poster colour — a reworked colour band, new Color Only and Tinted Minimal styles, and ratings in the genre line.
- Artwork for your region — Cedar prefers artwork for your chosen country, and adds Spanish (Mexico) artwork.
- Appearance & General — settings are regrouped into Theme, Focus, App Icon & Extras and General cards.
- Film Strip — Film Strip Dark is retired, and anyone using it moves to Film Strip, art by armadillo.

#### Playback and subtitles

- Align with Embedded — corrects subtitles that slowly drift out of time, not just a fixed delay.
- Subtitles follow the profile — subtitle timing fixes, the sync offset and Translate belong to each profile.
- Use This Look on All Devices — one subtitle look for the profile on all your Apple devices.
- Playback Buffer — choose how far ahead Cedar reads a film or episode: 5 minutes, 15 minutes or as much as fits.
- Anime Upscaling — a line-art upscaler for anime and animation up to 1080p, remembered for each title.
- Server Order — rank your media servers so Cedar tries your preferred server first.
- IMDb episode ratings — episodes can show IMDb ratings, with your own OMDb key, in Advanced Metadata.
- Trakt reviews — title pages can show Trakt community reviews, without connecting Trakt.
- Next episodes — Cedar learns more reliably when you like the next episode to start.
- Player engine — DASH streams and HDR start sooner, Dolby Vision Profile 20 plays, audio-only MKA files have sound and PGS subtitles redraw after a seek.

#### Live TV and sports

- Cricket — follow international cricket, the IPL, the Big Bash League and the Sheffield Shield, with scorecards.
- Pick a Channel — link a game, team or league to the right channel, or mark one Not This Channel.
- Game window — Back shrinks a playing game into a window while you read its game page.
- List layout — show the Sports Bar as a compact list of games, league by league.
- Sports filter bar — chips for Following, All Sports and each sport playing today sit under the page title.
- Club names — games match channels even when your provider uses a club’s local-language name.
- Multiview with anything — add films, episodes and Custom Channels to Multiview, not just live channels.

#### Radio

- Lyric sync — lyrics highlight only when Cedar knows the song’s place. Select a line to sync them.

#### Settings and profiles

- Screensaver — the screensaver is off by default, and its timer restarts after video.

#### Fixes

- Home edits, downloads and PIN checks say when something goes wrong instead of failing quietly.
- Downloaded files keep the right file extension.
- Unusual 4K HEVC video no longer restarts Cedar, and Dolby Vision Profile 7 and upscaling no longer freeze on older Apple TVs.

#### Known issues

- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-85/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-85)

### 1.0.0 · build 84 · 2026-11-15

November 15, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Branch Group folders — pick a group’s folders, add more later, start from tiles, filter every folder at once, and copy Branches to other folders.
- Stats for Nerds — redesigned with chips, five columns and three live graphs for the stream you’re watching.

#### Home and Branches

- Continue Watching hero — Continue Watching can fill the Home hero, so what you’re in the middle of is the first thing you see.
- Folder Branch editor — a folder Branch opens straight away, with Choose Content and poster previews.
- Remove Empty Folders — tidy a Branch Group in one step by removing folders with nothing in them.
- Navigation editor — the editor for Cedar’s pages has been redesigned.
- Poster Play/Pause — choose whether Play/Pause on a poster plays the title or opens its Branch.

#### Live TV and sports

- Reorder custom channels — put your custom channels in the order you want.
- Show in Categories — list a Custom Lineup alongside the Live categories.
- Multiview from Tobacco Ties — add a Tobacco Tie live stream to Multiview.
- Fixtures order — league fixtures follow the league’s order, with the home side first for soccer and similar sports.
- Fight posters — feature the current bout, and title fights get a gold Title Fight label.
- Fight results — Hide While Live keeps bouts that are already decided on the card.

#### Playback and sources

- Subtitles above the controls — subtitles move up while the player controls are showing, so the controls never cover them.
- Emby Connect — sign in to Emby with your Emby Connect account.
- Live reconnects — a live stream that plays cleanly for a minute gets its full reconnect allowance back.
- Arabic search — search and title matching treat Arabic spelling variants as the same, such as أحمد and احمد.
- Dolby Vision Profile 7 — Dolby Vision Profile 7 files with a full enhancement layer show their colour more accurately.

#### Fixes

- Home no longer stays on Loading Home… with a large Xtream playlist and Only Show Titles I Can Play.
- Media server search covers the whole library, and a large import no longer holds up detail pages.
- Large Plex imports retry and resume where they stopped.
- Silo plays Dolby Vision Profile 7 originals, and seeking in remuxed files lands in the right place.
- Simkl numbers anime episodes correctly, and Trakt renews its sign-in before it expires.
- Dexter: Resurrection opens the right show, and titles match by their original title too.
- TMDB air dates no longer show a day early or late.
- Switching profile from the Apple TV sidebar asks for the PIN.
- Branch captions no longer leave a gap when a title has no year.

#### Known issues

- Film Strip icons come in a later build. Until then, App Icon is hidden in Settings.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-84/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-84)

### 1.0.0 · build 83 · 2026-11-11

November 11, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Source Cards — one page for card layout, fields and tags, with a preview of your last source search. New fields show video codec, bitrate, Dub · Sub and subtitles.
- Server Collections — Jellyfin and Emby collections, including lists your server’s plugins sync, become Branches in the server’s order. Open a server’s page and choose Branches.
- Source picker filters — set Picker Top Bar to Filters for chips that narrow one picker without changing your saved rules.

#### Home and Branches

- Clean sports cards — a sixth Sports Branch layout: a frosted card with the live clock, scores, records and the league.
- Live Sports cards — scores sit along the bottom of the card, and live cards show the game clock.

#### Playback and sources

- IPTV playlists — switch a playlist off and on, and turn every content type off.
- Tobacco Tie settings — switches for each capability, Replace Address, a Test button and Last Refreshed. On iPhone, iPad and Mac, Configure opens inside Cedar.
- Server availability — badges fill in while a large server is still being read, with a progress notice.
- Tag packs — read codecs, audio channels and streaming services more accurately.

#### Fixes

- SMB playback no longer stalls partway through large files.
- AV1 files whose container reports the wrong bit depth now play.
- Xtream playlists that send TMDB IDs as tmdb_id show Playlist Availability badges after their next refresh.
- Game cards show AET and PEN for football, and OT and SO for other sports.
- On tvOS 26, the detail page’s Play button and info chips no longer look black.

#### Known issues

- Titles from SMB shares don’t open in Infuse or other external players yet. Play them in Cedar.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-83/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-83)

### 1.0.0 · build 82 · 2026-11-09

November 9, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Right Now — a Live page that opens with live games, favorite channels on air and your reminders. On Apple TV, choose it under Live TV View.
- Cinema Lighting — dims the lights in a HomeKit room while Cedar plays and puts them back when you stop. It can follow sunset. Experimental.
- SMB network shares — connect SMB shares as well as WebDAV, together under Network Shares.
- Sports game pages — add head-to-head records, mini standings, recent form and officials, with better lineups and player photos.

#### Live TV, sports and DVR

- On Now — Favorites no longer repeat in On Now, and genres move to Browse by Genre.
- Remove from Continue Watching — remove a live channel from Continue Watching.
- Live page — Custom Lineups appear in the category list, and the guide is taller.
- Stalker portals — sign in the way MAG boxes do, with clearer errors when a portal refuses.
- Recording status — channel and programme pages show what’s recording, with Stop Recording, Cancel Recording and Watch from Start.
- Scheduled Recordings — the Scheduled Recordings shelf shows recordings as cards.
- Home DVR — the Home DVR you pick is saved with the profile.
- Preferred Channels — choose the sports networks Cedar should try first, found by scanning your guide.
- Team pages — open with the live or next game.
- Soccer clubs — a club’s games from every competition appear together.
- Lineups — lineups are clearer, with rugby and baseball layouts.
- Sports channels — guide matching for sports channels is more accurate.
- Sports cards — follow your overlay style. Feature becomes Showcase Landscape, and Feature XL is new.

#### Playback and sources

- Only When Needed — subtitles turn on when the audio isn’t in one of your subtitle languages.
- Trailer Language — choose the language trailers play in.
- Season posters — choose where season posters come from, and swipe through them.
- Stats for Nerds — a verdict row says whether playback is smooth, waiting on the source or dropping frames.
- Up Next — the countdown is easier to read.
- Continue Watching — shows with new episodes move back up.

#### Home, profiles and settings

- Reorder Profiles — put profiles in the order you want.
- Profile settings — seek, gesture and player control settings follow the profile. Download limits stay with each device.
- Always Use Posters — show landscape Branches and folders as posters when you open them.
- Age Rating — Cedar Posters can show the age rating.
- Focus Ring and Focus Color — choose how the focus highlight looks.
- Poster Style — the editor is redesigned, with Poster Depth and a frosted Glass finish. The genre line is one size across a Branch.
- Remote — holding Select opens the standard menu, and Left and Right move through the hero.
- Settings — pages are reorganised, with shorter footers.
- Calendar — includes shows you’re watching, and unstarted titles say Start Watching.

#### Fixes

- Streams play again after Cedar returns from the background with the VPN on, without toggling the VPN.
- Removed playlists no longer leave a guide behind that fails to refresh. Leftover guides can be removed in Live TV Playlists settings.
- Game pages no longer stutter as they open, and the Preferred Channels scan no longer freezes.
- Minimizing and expanding the player no longer flashes.
- Availability marks show on Cedar Posters again.
- Titles out on release day no longer appear twice in Upcoming and Continue Watching.
- A deleted AI For You Branch no longer comes back.
- A removed live channel no longer stays in Continue Watching.
- Taps on the title menu always register, and focused posters no longer overlap their neighbours.
- The content rating notice no longer jumps as it goes away.

#### Known issues

- Titles from SMB shares don’t open in Infuse or other external players yet. Play them in Cedar.
- The player’s episode list doesn’t use season sections yet. Use the title page to jump between seasons.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-82/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-82)

### 1.0.0 · build 81 · 2026-11-04

November 4, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Cedar Tracking — Settings › Connected Services › Cedar is now a full tracking hub with My Taste, imports from media servers and watch-history files, Cedar lists, Watching Now across your devices and Dropped Shows. Experimental.
- Viewing Stats — insights, achievements and goals for what you watch, plus a Year in Review. Experimental.
- Live TV guide — scrolls more smoothly with faded edges, and Play/Pause enlarges the player.
- Multiview layouts — choose Grid, Featured or Panel, and Arrange the channels. Experimental.
- Picture in Picture for Live TV — keep a channel playing in a floating window while you use the rest of Cedar.

#### Live TV, sports and DVR

- Keep Playing in Guide — Back opens the guide while the channel keeps playing. Requested by JaxxonDellabate on Discord.
- Channel up and down — Up and Down on the remote change channel, and wrap around at the ends of the list. Requested by JaxxonDellabate on Discord.
- Hide sports scores — choose Show, Hide While Live or Hide All. Requested by JaxxonDellabate on Discord.
- Sports Branches — use the shared Branch editor. Showcase is sized like Feature, and the Sports Bar Poster Style is set per profile. Requested by JaxxonDellabate on Discord.
- Sports channels — guide matching for sports channels is more accurate.
- Stop Recording — end a Cedar Server recording early and keep what was recorded. Needs Cedar Server 1.1.0. Requested by RaidZilla on Discord.
- DVR schedule — the schedule sheet is redesigned. Requested by RaidZilla on Discord.

#### Home and posters

- Top 10 numbering — number the titles in any Branch.
- Poster details — posters can show N New episode counts, Time to Finish, Finale and Premiere labels, chart movement and spoiler-safe stills.
- Continue Watching — fills in more reliably.
- Shuffle — syncs per profile, and Apple TV gets a Sort menu. Requested by JamminJerome on Discord.
- Minimalist styles — Minimalist Home and Detail styles. Experimental.
- Screensaver — Cedar's own screensaver for Apple TV. Experimental.
- Match Logo colour — the Play button can take its colour from the title's logo. It's off by default.
- Hero — trailers play only when a Tobacco Tie can play them, and swiping between titles is smoother.

#### Playback and subtitles

- Search Subtitles — search from the player in any language, see every result, and pick another season or episode when the match is wrong. Experimental. Requested by mulderbog on Discord.
- Subtitles — more languages are found, including German, sidecar files are picked up, and more providers are searched. Requested by youripeters on Discord.
- External players — Jellyfin, Emby and Plex streams open in Infuse and other external players. Experimental. Requested by Citharae on Discord.
- Kids screen time — set a daily viewing limit and a bedtime for Kids profiles. Experimental.
- Playback engine — updated, with better MKV handling and catch-up retries.

#### Sources and connections

- Stalker portals — enter a serial number and device ID for Stalker portals. Requested by LazzyEviil on Discord.
- IPTV playlist icons — playlists show their own icon, and titles show Playlist Availability badges.
- Silo menus — choose quality and audio track for Silo titles.
- Bridge servers — bridge-server streams use a single connection.

#### Fixes

- Up Next no longer jumps to the next episode about 30 seconds in when an episode has wrong credits timing. Requested by Citharae on Discord.
- Continue Watching no longer disappears after Mark as Unwatched with Simkl. Requested by mazzi526 on Discord.
- Home Branches no longer stop at 20 titles. Requested by garvkapur on Discord.
- Folders no longer show as Wide. Requested by F on Discord.
- Jellyfin bridge-server streams no longer freeze 15 to 20 minutes in. Requested by Rochoinoface on Discord.
- Choosing a source for an episode no longer freezes. Requested by lubirimasaka on Discord.
- The sports info page no longer overlaps, and its artwork is no longer zoomed. Requested by pH_low on Discord.
- The episode Ratings heat map can be reached. Requested by Citharae on Discord.
- DVR padding controls can be reached, and the record badge no longer lights on two channels with the same name. Requested by RaidZilla on Discord.
- Tvheadend DVB-T2 streams no longer drop.
- Silo signs in without a proxy, and Silo Library posters appear.
- Switching audio tracks no longer flashes 0:00, and Dolby Vision no longer flashes twice when changing channel or episode.
- A paused channel no longer stays paused on the next channel.
- Down no longer skips the first Branch, an empty Continue Watching leaves no gap, and the source picker keeps focus.
- The Live guide sidebar can be left again.
- Taps on the Home title menu always register, ratings of 0.0 are hidden, and long overlay text is no longer cut off.

#### Known issues

- The player's episode list doesn't use season sections yet. Use the title page to jump between seasons.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-81/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-81)

### 1.0.0 · build 80 · 2026-10-31

October 31, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Cedar Server — pair Cedar with the free Cedar Server container on a NAS, mini PC or Raspberry Pi. Cedar sends it your Live TV sources and guides, and recordings run with every app closed.
- Recordings — a new Recordings page with Recording Now, Recent and a Shows grid, plus a Recordings Branch in Library. Watch Live joins a recording in progress just behind live.
- Watch Together — on a FaceTime call, play a title for everyone and keep it in sync. Pick the name others see in Settings › Playback.
- Trailer previews — add a trailer Tobacco Tie such as Trailerio and trailers play muted behind the Home hero, with a mute button.

#### Home and Search

- People in Search — Search shows actors and directors in their own rail. It’s hidden on Kids profiles.
- Search results — up to 40 results with exact title matches first, so regional versions of a show are no longer cut off.
- Branch Group art — Portrait and Square Branch Groups show service and studio artwork with the logo, and portraits for people, instead of cropped lettering.
- Long seasons — seasons with more than 150 episodes split into 100-episode ranges you can jump between.
- Reset Progress — cards with a partial progress bar offer Reset Progress. Your watch history stays.
- Read Synopsis from the hero — hold Select on the hero’s Go to button and choose Read Synopsis.

#### Playback and sources

- Source Settings — requirements now apply in Automatic mode too, resolutions and release types are single menus, and the Sorting Preset offers Custom.
- Start Streams Early — replaces the old preload option and also warms the stream saved by Reuse Last Link.
- Seeking — the timeline jumps to where you seeked and shows a spinner straight away, and repeated skips add up.

#### Live TV and DVR

- Recordable Sources — choose which Live TV sources Cedar Server can record from.
- Refresh Progress — Settings › Notifications can hide the source and guide refresh pop-up on this device. Failed refreshes still show.

#### Connections and tracking

- Silo playback — Silo servers play their copies, with progress and watched state kept in sync both ways.
- Requests — Seerr gains Quick Connect and a Requested state that avoids duplicate requests. Silo servers can take requests too.
- Catalog links — AIOMetadata and other catalog links load whole catalogs, import anime lists and answer Search.
- MDBList — the Upcoming calendar fills again, and episodes released today show Out Today.

#### Fixes

- Seerr sign-in works again.
- 4K60 and HDR live channels no longer stall, and live HEVC uses hardware decoding.
- Branches inside folders no longer reload when you scroll back to them.
- Streaming folder Branches with nothing to show are hidden instead of saying No Titles.
- Subtitle libraries include FreeType, FriBidi and HarfBuzz security fixes.

#### Known issues

- Picture adjustments don’t apply to 4K60 or HDR live channels, so those channels keep playing smoothly.
- The player’s episode list still shows long seasons in full. Use the title page to jump by range.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-80/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-80)

### 1.0.0 · build 79 · 2026-10-29

October 29, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Movies and TV Shows pages — IPTV movies and series get their own pages, with Branches on top and category boxes with counts below. Rename, hide, rearrange or add any box to Home.
- Streaming service folders — single-service folders gain Top 10, New on, Coming Soon, Originals and Hidden Gems Branches. Existing groups offer to add them once.
- VPN — built-in WireGuard VPN with sign-in for popular providers or your own config. Movies and shows use it while live channels stay direct, with per-source choices.
- Sports pages — games and teams open like posters, and the player’s sports button shows a row of game cards with your teams first.
- Guide history — press Left on a programme to walk back through earlier programmes on any channel. Back returns to the logo and jumps to Now.

#### Home and Branches

- Shuffle — a Shuffle sort for any Branch, including Top 10 and charts, with Shuffle Again. Requested by JamminJerome on Discord.
- Live TV Branches — add IPTV categories, favourite or recent channels, custom channels and custom lineups to Home as Branches. Requested by flyboy787 on Discord.
- Follow people — follow actors and directors from their page or a cast portrait, and build Branches from their work.
- Enhanced Posters — Band Color matches a fog band to the artwork, plus Score Color, new labels such as In Cinemas, and starter styles.
- Titles — Edit Branch has one Titles picker: Two Lines, One Line or Hide.
- Folder focus art — folders that carry focus art switch to it when highlighted.

#### Playback

- Arrange Controls — put each player control in the top bar, bottom bar or Options menu, or hide it. In Settings › Playback › Player Controls.
- Picture (Experimental) — brightness, contrast, saturation and gamma, with presets such as Cinema, Vivid and Anime, from the player’s Options. SDR video only. Requested by lionel on Discord.
- Surround Sound — convert DTS and TrueHD audio to Dolby Digital Plus or lossless PCM for your receiver. In Settings › Audio & Subtitles.
- Reuse Last Link — replays the last working stream for a title without searching again. In Source Settings › Memory.
- Play Using — Native Player and installed players such as Infuse and VLC now appear in Play Using.
- Subtitle preview — plays a real clip, matches the player’s sizes and applies changes straight away.

#### Network and downloads

- Use VPN — the Blocked by This Network card can retry that source through the VPN.

#### Sports

- Every sport — tennis draws, golf leaderboards, F1 weekends, cricket scorecards and team lineups.
- Where to Watch — broadcast networks for your region, and Choose Source searches their other names.
- Spoiler-free teams — hide one team’s scores and plays everywhere from its page.
- Watch from Kickoff — catch-up for a finished game starts at kickoff.
- Sports Bar — opens on Following and hides leagues with no games.

#### Profiles and tracking

- New device restore — Who’s Watching shows profiles arriving from iCloud, and restored profiles skip setup.
- Drop Show — on Next Up cards for every tracking service, with a Dropped Shows list.

#### Fixes

- Playback no longer refreshes Home and the title page behind the player.
- A playback error keeps the controls and offers Choose Another Source.
- Long source lists no longer make the player stutter.
- Xtream movie and series lists import in seconds instead of minutes.
- IPTV episodes no longer leave a second Continue Watching card that won’t open.
- AIOStreams bridge servers find sources again, and identical Tobacco Tie streams show once.
- “No Tobacco Ties Installed” no longer shows after switching profiles.
- Series missing from TMDB, or with extra provider episodes, list all their episodes.
- Creating a Cedar Household no longer crashes.
- Choose Source in sports plays Tobacco Tie streams directly.
- Large and wide posters no longer overlap when focused, and wide Branches no longer stop half off screen.

#### Known issues

- Silo can be added under Media Servers, but its copies can’t play yet.
- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-79)

### 1.0.0 · build 75 · 2026-10-26

October 26, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Blocked by This Network — when a network swaps a live stream for a web page, the player says so and quotes what the page said.
- When Resuming — choose Ask, Always Resume or Always Start Over for titles you have partly watched. Requested by pH_low on Discord.
- Sports game page — a reworked game page with a hero band and a compact Play button.
- Theme Style — new looks for the whole app, chosen from Settings and free for everyone.

#### Live TV

- Country flags and sport icons — channel and category names can show flags and sport icons, with settings to turn them off.
- One-connection accounts — Cedar waits briefly for the provider to free the connection before trying another stream format.

#### Playback

- Subtitle placement — every lower position now sits at its own height, Left and Right stay on screen, and there is a Light weight, a Fine edge, a Light preset and a vertical offset.
- Next Episode continuity — the next episode stays close to the copy you were watching, including its release group, resolution and the language you heard.

#### Home and library

- Server marks — with several servers of one kind, posters show a short mark for the server that has the title.
- Trakt charts — public Trakt charts can be added as Branches.
- Jellyfin libraries — large libraries load titles first and faster, and the Media Servers list is redesigned.
- PublicMetaDB Continue Watching — PublicMetaDB can supply Continue Watching and Next Up.

#### Sports

- UFC fight cards — fight nights show their full card, with fighter pages.
- Sports sources — choose a game's stream from any Tobacco Tie live catalog.

#### Fixes

- Settings search no longer draws a keyboard over the settings page.
- MDBList as a tracking service now imports episodes, not only movies.
- The sports source list no longer spins forever after you back out of a stream.
- New devices in an iCloud household sync faster, and WeTrakr sync uses less of its daily limit.

#### Known issues

- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-75)

### 1.0.0 · build 70 · 2026-10-23

October 23, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Play on TV — iPhone, iPad and Mac send a movie or episode to this Apple TV through iCloud. Cedar Remote and the Devices page are gone.
- Branch row designs — Marquee, VHS, Logo and Spine Numbers give any Branch row a new look.
- Sleep Timer — stop a video or Radio after a set time, or at the end of the episode or programme.
- Catalog bridge servers — servers that serve streaming catalogs over the Jellyfin API are recognised and browsed live, with rows that load as you scroll.
- Player timeline — a new Apple TV timeline with markers for intros and recaps, and chapter ticks.

#### Home and Branches

- Next Episodes — choose whether next episodes appear in Continue Watching, on their own Next Up row, or not at all.
- Episode Heat Map — an optional series section that shows every episode at a glance, shaded by what you have watched or by rating.
- Channel logo cards — channels without artwork show their logo on a glass card.
- Wide View All — landscape groups and wide rows open into wide grids.

#### Playback

- Cedar badges — a built-in badge pack shows resolution, HDR and audio in the player, with nothing to install.
- Jellyfin scrub previews — thumbnails while scrubbing, on Jellyfin servers that create trickplay images.

#### Sources and libraries

- WebDAV under Media Servers — WebDAV shares now sit with your media servers, and their passwords sync to your devices through iCloud.
- Source Settings — the separate Sources page is gone. Only Show Titles I Can Play is in Source Settings, and Home offers Add Playlist and Media Servers.
- Lighter Xtream syncs — series episodes load when you open a series, not during every sync.
- Connected Lists — paste a list link, search every connected service at once, and preview posters before adding.
- Source problems explained — when a source fails, Cedar says what probably went wrong and what to try.

#### Live TV, sports and DVR

- On Now — everything airing right now, by genre, from the Guide.
- Leagues & Teams — follow leagues and teams from the Sports Bar.
- DVR pairing — Apple TV pairs with your Mac DVR through iCloud, and DVR connections recover on their own.

#### Profiles and system

- Who’s Watching — Cedar waits until you pick a profile before connecting its accounts and sources.
- Settings on Apple TV — clearer rows and predictable focus.
- Faster series pages — series pages open much faster on Apple TV.

#### Fixes

- Signing in to Jellyfin on one profile no longer signs the other profiles out.
- Jellyfin-compatible servers that ignore change dates no longer re-read the whole library on every sync.
- Profiles can be deleted while household credentials are still downloading.
- Library Recently Watched keeps its titles after you mark something unwatched.
- Live channels with a deep buffer now start, and image-based subtitles no longer cause dropped frames on high-bitrate 4K files.
- WebDAV indexing errors are shown, and Explore, filter Apply and Who’s Watching navigation behave as expected.

#### Known issues

- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-70)

### 1.0.0 · build 69 · 2026-10-21

October 21, 2026 · Released to External TestFlight for Apple TV.

#### Home and Branches

- Branch Groups go deeper: hub rows inside folders, sagas and cinematic universes with their own logos, Cross With… to combine two folders, and new presets for Directors, Actors, World Cinema & TV, Formats and Awards & Festivals. Decades now reach back to the 1920s.
- Branches inside Branch Groups get the same Describe and full filters as standalone Branches, including keywords, people and several genres at once. Requested by neayhey on Discord.
- Seasonal Groups: ready-made Halloween, Christmas & Holidays, Valentine’s Day and Summer Branch Groups.
- Each Branch Group now uses one card shape for all its folders.
- The Home hero can follow a saved Branch or one of its folders.
- Trakt smart lists appear in My Lists and can be added to Home.
- Media servers can add a Home row for each library.
- Hide Watched only hides series you have finished, not every series you started.
- When discovery is limited to playable titles, Trending, Genre and Service rows keep filling instead of showing one title, and Home explains the setting once. Reported by HungDaddy on Discord.

#### Posters and appearance

- Cedar Overlays Style: Default, Glass or Native, where badges sit flush with the poster as edge tabs and corner flags.
- Cedar Posters labels now vary per title, with new labels such as True Story, Hidden Gem, ’80s Classic and “X Saga”, and award labels like “2× Oscar Winner”.
- XRDB posters, with eight styles and no key needed.
- Watched Posters: dim watched artwork or show it in black and white.
- Pure Black for OLED screens in Settings › Appearance.
- Hero Style: detail pages can match a Super Hero Home.
- A simpler Cedar Posters editor, with saved styles in the style strip.

#### Playback

- Updated player engine with a rebuilt FFmpeg. Adds RealMedia (.rm/.rmvb), 3GP, Theora (.ogv), VobSub subtitles and DVD LPCM audio.
- More reliable live channels and catch-up on slow or busy IPTV servers.
- The player shows the selected badge pack for a stream’s resolution, HDR and audio.

#### Libraries, sources and tracking

- Large Plex libraries sync faster, and very large Plex, Jellyfin and Emby libraries no longer fail partway through.
- Each media server has a Tracking choice, so the server or Cedar records your plays without counting them twice.
- Tobacco Ties without streams are offered as Branches instead of joining Cedar Library.
- Tobacco Ties can use self-hosted http addresses, with a warning before install.

#### .cedar files and profiles

- Profile .cedar files: export a profile with the parts you choose, including sealed media servers and watch history, and import it on any device.
- Imported files keep your hero when they have none, and can set the profile photo and a source badge pack.
- Cedar now imports only .cedar files. Use the converters on the Cedar website for files from other apps.

#### Live TV and sports

- Program details show XMLTV artwork, cast and crew, ratings, premiere and last-chance flags, and audio and subtitle details.
- Follow leagues outside ESPN, starting with the Albanian Superliga. Requested by Para.192 on Discord.

#### Radio

- Artist stations from your listening history, played through Apple Music. Requested by mazzi526 on Discord.
- Radio rows on Home show favourite, recent and library stations with the current song.
- Each profile has its own Radio stations, and Kids profiles have their own approved list.
- Synced lyrics line up with what you hear.

#### Navigation, widgets and settings

- Smoother scrolling in Home rows and View All grids, and Detailed and Super Hero Home no longer cut off the next row.
- Complete German, Spanish, French, Brazilian Portuguese and Arabic translations.
- Cedar Link has been retired. Nearby profile copy, Cedar Remote and channel share links still work.

#### Fixes

- With Parental Controls on, the profile menu no longer opens Customize Navigation or profile settings without the PIN.
- A household Trakt connection that was replaced on another device no longer leaves tracking stuck; Cedar asks you to connect it again.
- Library’s Recently Watched row no longer disappears after Mark as Unwatched.

#### Known issues

- Media-server Live TV has no catch-up; Plex Live TV isn’t supported yet.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-69)

### 1.0.0 · build 68 · 2026-10-13

October 13, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Radio: stations by country and genre, synced lyrics and Shazam. Add it in Settings › Navigation.
- What Should I Watch in Search returns ranked picks you can save as a Home row.
- Jellyfin and Emby Live TV join Live TV, with lineups, multiview and Cedar DVR.
- Share and import .cedar setup files with passphrase-locked passwords, plus Strand, Xperience, Fusion and Nuvio imports.
- Detail pages: press and hold a section to reorder or hide it. New sections include Tagline, Themes and Box Office.
- Mark Segments sends intro, recap and credits times to IntroDB and SkipDB.
- Top 10 Charts, public MDBList lists and Sports Bar scores on Home.
- Faster Cedar Posters, with new styles, presets and per-title styles.
- Watched movies show Watch Again instead of Play. Requested by godzilladad on Discord.
- Guide: open past or upcoming programme details, or press and hold for more actions. Requested by mazzi526 on Discord.
- Custom Range release years, such as 1996–2003, for branches and custom channels. Requested by mazzi526 on Discord.
- Tobacco Ties: one login for several Cedar Library URLs. Requested by MrT on Discord.
- Faster HEVC live channel starts, and no more live audio stutter with Live rewind off.

## Fixes

- Decade filters show their real years behind UTC.
- Ambient channels stay out of Continue Watching.
- Poster labels no longer collide with badges.
- Closing a media-server channel releases its tuner.

#### Known issues

- Media-server Live TV has no catch-up; Plex Live TV isn't supported yet.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-68)

### 1.0.0 · build 65 · 2026-10-09

October 9, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- New Super Hero Home layout and a poster size setting.
- My Taste Home: an optional Home filled with For You, Because You Watched and genre picks from what you watch, with “Why am I seeing this?” and Not Interested.
- Viewing Stats show your viewing time, genres and trends, synced across the profile’s devices.
- Hide genres you never want to see from Home, Search and Explore.
- Cedar works as its own tracking service, adds AniList and MyAnimeList, and shares tracking accounts with the profile’s household devices.
- Custom appearance adds soft light or dark background colours.
- Custom channel presets rebuild classic lineups like Saturday morning cartoons, retro networks and soap operas.
- Audio Boost lifts quiet dialogue without distorting loud scenes.
- Describe understands TV categories like soap operas and reality TV, networks, countries and topics, and tells you what it applied.
- Stream Tags in the source picker, with installable tag packs, source-type priority and an IMAX-first option.
- Live TV catch-up shows your provider’s full archive and plays reliably.
- The calendar shows the past week alongside the weeks ahead.
- Fixed brief player stutters during long playback.

#### Known issues

- Audio Boost is unavailable when AAC, Dolby Digital, Dolby Digital Plus or Atmos audio passes through unchanged.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-65)

### 1.0.0 · build 64 · 2026-10-05

October 5, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Cedar Library now lives under Media Servers and holds all your Tobacco Ties.
- The Next Up shelf shows your next episodes; Continue Watching keeps only unfinished playback.
- Described Home branches understand star ratings, vote counts, year ranges and excluded languages, and highest-rated lists skip titles with very few votes.
- Expanded branches offer consistent All, Movies, TV Shows and, where available, Live TV tabs.
- The Home hero button says what it opens, such as Go to Series or Go to Channel.
- Choosing a source starts playback right away, and leaving the player returns to the details page.
- Simkl Mark Watched covers every episode of a show, and the Parental Controls PIN locks briefly after repeated wrong entries.
- Fixed poster badges overlapping the progress bar and spurious watched-state errors.

#### Known issues

- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-64)

### 1.0.0 · build 62 · 2026-10-03

October 3, 2026 · Released to External TestFlight for Apple TV.

#### Highlights

- Sign in to Seerr with a linked Jellyfin, Emby or Plex account. Sessions renew automatically, and API-key sign-in remains available.
- Find anime subtitles in ZIP archives by episode filename and numbered range folders. Conflicting or ambiguous matches are skipped.
- Soundtrack results show a song once with the count of distinct episodes where it was identified, while saved discoveries are preserved.
- Episode matching handles split add-on catalogues and alternate season numbering while preserving successful lookups and provider filters.
- Search Settings by control name or related term and open the matching page.
- Add a channel to a lineup from its menu or programme long-press, create a lineup while adding, and reorder lineups or channels.

#### Known issues

- Live TV lineup actions require a configured guide or source; episode matching depends on provider catalogue and guide metadata.
- Subtitle archives with conflicting or ambiguous episode names are intentionally not auto-matched.
- Seerr account sign-in requires a reachable Seerr server and an account from a supported connected service.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-62)

### 1.0.0 · build 61 · 2026-10-03

October 3, 2026 · Released to External TestFlight.

#### Highlights

- Emby, Jellyfin and Plex setup now separates connection testing from saving and library loading, with a cancellable connection check, a 20-second deadline and clearer failure messages.
- Home restores cached account content more reliably and reduces repeated work when preparing Continue Watching, Next Up and Favorites. Detail pages can show their controls while optional artwork finishes loading.
- Ratings and reviews have a consistent layout, rating distribution when available, and native rating and review controls.
- Choose Cotton Candy, Paper Worlds, Vintage Cinema or Pixel Arcade artwork for Branch Groups and Browse Genres.
- Episode cards can identify a matching live broadcast and offer its channel above on-demand sources when the connected guide supplies clear episode information.
- Expanded episode menus include season download selection and confirmed watched/unwatched episode ranges. WebDAV library indexing and metadata handling have also been refined.
- Weekly timed recording rules are available in Home DVR. Playback and subtitle updates improve text shaping, line breaking and audio/stream handling.

#### Platform changes

- Settings text and password fields now span the settings column with labels above them, making Emby credentials and other inputs easier to reach with the remote.
- Consistent field handling covers profiles, PINs, account settings, server details and other settings editors.
- Home preserves valid cached rows during startup and reduces repeated account and metadata work. Ratings and review controls support remote focus and returning from full-screen readers.

#### Known issues

- Some newer controls and help text still fall back to English.
- Home DVR, Play on TV, Sports Bar, Cedar Posters/Poster Studio, AI Search and newer account integrations remain experimental or in progress.
- Remote server connections still require a reachable server address. Router forwarding, NAT loopback and server/network configuration are not changed by this update.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 60 · 2026-10-02

October 2, 2026 · Released to External TestFlight.

#### Highlights

- Channel details use a softer white selection highlight, richer expanded programme information, and consistent artwork frames. Portrait posters stay fully visible against a blurred backdrop; credits, ratings, duration and episode details appear when supplied by the guide.
- Branch folders carry their logo and brand colours into the folder and its full-list pages, with clearer bundled logos and support for custom artwork.
- Playback and subtitle updates improve authored ASS styling, multilingual text, seeking, audio-track switching, and DVB/teletext subtitles.
- Live TV lineups can be created from a channel or programme and reordered alongside their channels. Settings and catalogue browsing include additional search and filtering refinements.
- Connected accounts gain Seerr sign-in options and additional anime tracking destinations. Subtitle archive matching and soundtrack discovery handle more naming variations and repeated results.

#### Platform changes

- Search within Settings to find controls more quickly.
- Returning from distant View All pages restores Home branch navigation more reliably.
- Guide programme details use a white focus treatment, show additional metadata, and keep artwork at a consistent size. Phone-to-TV handoff and playback recovery have also been refined.

#### Experimental and still in progress

- Anime account connections and newer Seerr sign-in methods are still being qualified against live accounts; provider coverage and account requirements vary. WeTrakr registration remains pending.
- Cedar Posters/Poster Studio, AI Search, Home DVR, Play on TV, Sports Bar and newer playback extras remain experimental or in progress.

#### Known issues

- Some newer controls and help text still fall back to English.
- DVR rule changes can leave previously scheduled recordings in place. Check and remove unwanted individual schedules.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 53 · 2026-09-29

Build 53 · September 29, 2026 · Released to External TestFlight.

#### Highlights

- Source selection: share a total result limit across providers or set a separate limit for each source. Maximum playback quality is respected, and episode lookup has additional fallbacks for empty responses and alternate season numbering.
- Home and details: improved artwork loading and detail presentation, actor and studio discovery, and an optional Scheduled Recordings shelf with programme times and recording status.
- Connected libraries: Sign In Again renews Plex, Emby or Jellyfin credentials while preserving the saved server and library settings.
- Live TV: separate priorities for programme guides and channel logos, optional provider-guide backfill, programme search, and improved HLS recognition and playback recovery.
- Tobacco Tie metadata: improved provider ordering and fallback for title information, artwork and episodes.

#### Platform changes

- Choose Cedar Custom or Native focus effects. Reduce Motion keeps a stationary focus treatment; the episode browser improves focus placement and return.
- Optional full-screen Continue Watching in Top Shelf offers separate Play and More Info actions, with poster-row fallback when wide artwork is unavailable.
- Poster Studio uses remote-friendly expandable sections and inline plus/minus adjustments.

#### Experimental and still in progress

- Cedar Posters and Poster Studio are experimental and still in progress. Opt in under Settings → Posters & Cards → Enhanced Posters → Cedar (Experimental) → On This Device. Edit portrait and landscape designs, ratings, labels, badges, title-specific styles and progress overlays with a live preview. Studio is off by default; turn it off to restore the previous native appearance.
- AI Search is experimental: describe a movie or show using your own Gemini API key. Requests use your Google quota or billing plan, and results may need refinement.
- TOP Posters, SubDL, SubSource, a configured Wyzie backend and PublicMetaDB activity/skip-marker integrations are optional and still being refined. Availability depends on your connections, provider coverage and plan.
- Home DVR, Play on TV, Sports Bar, My Channels, Quick Actions and post-play/skip/content-warning options remain in progress. Provider coverage and behavior vary by title, device and network.

#### Known issues

- DVR: pausing or deleting a recurring rule may leave already scheduled recordings in place. Check and remove unwanted individual schedules as well. If a DVR save fails, check the schedule again before relying on it.
- Artwork may occasionally remain blank after quickly leaving and returning to a card. Reopen the view to retry.
- Some newer controls and help text still fall back to English. Additional translation and device testing remain in progress.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 49 · 2026-09-25

Build 49 · September 25, 2026 · Released to External TestFlight.

#### Improvements

- Marking a title as watched removes its matching Continue Watching entry and old resume progress more reliably, including after a refresh or restart. Other episodes and later rewatches keep their progress.
- Cast, trailers, reviews and collection contents load as their sections come into view. Loaded sections stay available when returning from a person page.
- Live setup offers clear actions to add a Live TV source or create a custom channel, while keeping existing custom channels and saved Live collections accessible.
- Secondary controls over artwork and video use clear glass on supported systems, with a more opaque treatment when Reduce Transparency is enabled.
- The Live guide keeps its time axis above the channel list so the first channel rows remain visible.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)


### 1.0.0 · build 47 · 2026-09-24

Build 47 · September 24, 2026 · Released to External TestFlight.

#### Improvements

- Choose Artwork Language independently of metadata text for posters, landscape title art and logos. Missing artwork falls back to English, then language-neutral images where available.
- Library collection labels follow the selected interface language more consistently.
- Live TV channel pages bring programme information, upcoming schedules, favourites, alternate sources, reminders, recording and supported catch-up together. Watch Live always opens the current broadcast.
- Continue Watching retains progress when switching watchlist providers and handles temporary tracking connection failures more reliably.
- Mark as Unwatched clears old resume progress for the selected movie, episode, season or show without clearing unrelated progress.
- Cards show active rewatch progress without a conflicting completion checkmark or Caught Up label.
- Hero ratings retain existing provider scores during partial metadata refreshes and can reuse recently cached scores when a refresh fails. Ratings can update after the rest of the details appear.
- Home and Detail rating controls include nearby MDBList setup, simpler visibility controls and provider filters. Enabling ratings refreshes visible metadata without restarting Cedar.
- Channel details open full screen with a right-hand programme guide, expandable programme information and remote-friendly focus. Watch Live opens full-screen playback; Back returns through the programme reader and guide.

Programme actions depend on guide data and source capabilities. Artwork and ratings depend on provider coverage.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 44 · 2026-09-24

Build 44 · September 24, 2026 · Released to External TestFlight.

#### Servers and tracking

- Plex, Jellyfin and Emby now synchronize resume positions and watched state, including manual watched changes and offline playback. Failed updates are saved for retry, and newer local progress is protected from older server data.
- Choose Original, 1080p, 720p or 480p playback quality and change quality during playback. Supported server conversions include audio and subtitle choices; availability depends on your server and account permissions.
- Jellyfin/Emby connections can browse servers that require separate catalogs, find matching titles on demand and offer distinct playable versions. Version selection retains your chosen file and filters explicit title-year or episode mismatches.
- Test a source with a bounded streaming speed check. Server library shelves and version handling are more consistent.
- Trakt and MDBList use activity changes to avoid redundant library refreshes. MDBList removal tracking and recovery handle older saved cursors, and Up Next continues beyond its former 100-show limit.
- Simkl adds OAuth V2 QR/device sign-in for new connections, premium custom-list browsing and statistics on request. Existing saved legacy connections keep their credentials, and unmatched anime can retain native Simkl/MAL identifiers.
- Trakt adds recommended and favorite list sources, hidden/dropped shows with restore controls, and movie, streaming-release and premiere calendar entries. MDBList adds official, recommended and external lists, popular catalogs and direct provider links where your account supports them.

#### Live TV and personal channels

- Choose a local live-rewind window up to 60 minutes and a storage allowance. Available rewind depends on the stream, free storage, and device power/thermal conditions.
- DVR recurring rules are evaluated by the Home service without keeping the guide open. Recording conflicts use the configured concurrent-recording capacity.
- Search channel results now include the currently airing program, guide timing and provider label, with a clear fallback when no event is scheduled.
- My Channels uses whole-title setup, editable automatic builder rules and simpler Channel Options. Channels open the normal player directly, with Retry and Open Guide available if a source fails.
- Custom-channel schedules reuse cached series metadata and load upcoming episodes incrementally instead of expanding an entire series up front.

#### Playback and navigation

- The in-player guide has its own top-row button. Playback Options adds an optional Stats for Nerds overlay with the playback, network and device measurements available from the current player.
- Initial rating/content advisories use clearer category rows and corner shading, wait for controls to fade, and preserve readable accessibility presentation. Playback statistics wait until the advisory clears.
- Switching profiles preserves saved navigation layouts and opening destinations, including Sports Bar, instead of replacing them with defaults.
- Refined Quick Actions tiles and Library collection-picker icons, with accessible transparency and motion fallbacks.

#### Apple TV improvements

- Watch Live from a guide program opens full-screen playback after dismissing the program popup.
- Home cards and captions stay inside the safe scrolling area. Settings has a compact centered heading and more list space; browse pages keep centered fixed headers, and profile selection uses circular focus treatment.

#### Availability and limits

Server conversion, premium lists and direct provider links depend on the connected service and account. Native Simkl/MAL IDs preserve unmatched anime; they do not supply a playable metadata match. My Channels, Sports Bar and the newer experimental playback features may still need adjustment. Commercial skipping uses imported markers; automatic commercial detection is not included. Manual Skip Commercial is available for recordings with markers imported on the Mac DVR host.

[All release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 43 · 2026-09-23

Released to External TestFlight.

- Sports Bar in Library: follow leagues and teams, browse past and upcoming games around Today, and open scores, available statistics, standings and rosters. Game selection looks for matching programmes in your connected guides.
- Quick Actions branches: add Random Episode, Random Movie, Random Show, Recently Added and Recently Watched tiles, with optional Continue Watching, Watchlist and Favorites. Random Movie and Random Show open details; Random Episode uses your usual source selection.
- My Channels: build a personal channel from movies and series, choose All Episodes, Next Unwatched or Latest Episodes, preview the schedule and adjust estimated runtimes. New channels keep story order by default.
- My Channels guides and playback share the same persistent schedule. Join the current programme, play from the beginning, or return to the live channel; refreshes preserve the programme already on air.
- Sports Bar, My Channels, Quick Actions, and the new post-play, skip-timing and content-warning options are experimental. Coverage and behavior may vary by source, title and device; some things may still need adjusting.

### 1.0.0 · build 41 · 2026-09-17

Released to External TestFlight.

- Improved Home hero logo lookup, including original-language artwork when the initial metadata has no title image.
- Updated cached hero metadata so previously missing logos can be resolved again.

### 1.0.0 · build 40 · 2026-09-17

Released to External TestFlight.

- Streaming-service folders now browse independently of your country, including HBO Max, Hulu and Peacock. Where to Watch remains region-specific.
- Corrected regional provider matching for Prime Video and Disney+, and expanded the generic Paramount+ catalogue to include its direct subscription plans.
- Artwork titles wait for the enriched image before falling back to text, avoiding plain-text-to-logo swaps.
- Added an optional Enhanced Landscape Artwork setting under Better Posters, with available metadata and remaining-episode labels. It is off by default.
- Reduced Home navigation overhead and replaced heavy poster focus effects with a lighter outline and lift while retaining remote directional navigation.
- Aligned custom collection hero titles with media titles, improved logo contrast and removed the extra collection hero shading.
- Made Feature cards fit Cinematic Home, with the same focus treatment as other posters. Detailed Home retains its larger two-card layout.
- Tightened poster caption spacing after removing the previous parallax effect.

### 1.0.0 · build 39 · 2026-09-16 · testflight

Build 39 · 2026-09-16 · Released to External TestFlight.

#### Changes since build 38

- Series completion distinguishes Caught Up on ongoing shows from completed checkmarks on ended shows; partially watched series no longer appear complete.
- Global completion styles also apply to detail episode selectors and the in-player episode browser.
- Playback hides app navigation controls consistently across entry points.
- Copy Profile identifies duplicate source IDs, credential references, settings keys, branches or shelves instead of a misleading encryption error.
- Detailed Home keeps focused branches and titles visible while navigating down and back up, and restores the hero at the top.
- Feature branches show two larger cards across on Apple TV; other platforms keep their existing sizing.
- Fixed upward Critic-row navigation and improved spacing beneath focused portrait artwork.
- View All appears only above eight items. Landscape titles default to visible while saved preferences are respected.
- Centered and enlarged Movies / TV Shows / Live TV tabs, simplified filter focus styling, and made Sort reachable with the remote.
- Widened Critic columns to keep release years on one line.
- Collection heroes show only their title or original-colour logo; corrected logos being reused across branch groups.
- Player controls initially prefer the timeline; Back dismisses audio/subtitle controls before leaving playback.

Copy Profile diagnostics identify the failing check; they do not automatically repair duplicate profile data.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)


### 1.0.0 · build 38 · 2026-09-16

Build 38 · 2026-09-16 · Released to External TestFlight on Apple TV.

#### Changes since external build 34

- Added global Cedar Overlays in Settings → Posters & Cards: customize Next, new-episode, playback-progress, series-progress and completion indicators with optional Liquid Glass capsules.
- Added grouped overlay controls and an Inception preview with portrait artwork and Home-style landscape artwork.
- Made poster captions, alignment, artwork, watched markers and branch presentation more consistent across Home, Library and collection screens.
- Improved Favorites for movies, series and Live TV, with centered channel logos and more complete collection browsing.
- Connected lists now show one card per series instead of repeating individual episodes.
- Feature-style artwork waits for the selected image instead of briefly showing another backdrop.
- Remembered-source labels now identify the selected release instead of marking every source from the same provider; source-picker filters are easier to read.
- Improved initial Search content loading and restored bundled rating icons on Critic cards.
- Improved full-bleed Home branch rendering so focused posters are not cut off at the bottom.
- Hero titles wait for clear-art artwork before falling back to plain text.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 34 · 2026-09-15

Build 34 · 2026-09-15 · Released to External TestFlight on Apple TV.

#### Changes since external build 31

- Fixed Trakt and MDBList list previews and saved Home branches failing to load.
- Removed the duplicate back arrow when browsing Connected Lists.
- Made All Platforms folder-browsing choices apply throughout a Branch Group while retaining explicit platform overrides.
- Improved spacing for Connected List account, title and help text in branch editing.
- Made Folder Preview match Home artwork, tile shapes and title visibility, including bundled studio and custom covers.

#### Apple TV Home and Live

- Show Home hero content sooner after installing an update, without waiting for every remote branch to finish refreshing.
- Improve scrolling through Detailed Home and Live categories.
- Keep the Detailed hero carousel bounded: Left from the first hero reaches the sidebar.
- Extend Live guide artwork and cells to the right and bottom edges while keeping controls inside the safe area.
- Keep the Cinematic hero stationary when moving between poster and landscape branches, with consistent Home/detail alignment.
- Fix vertical bouncing during horizontal navigation and improve returning to the first Continue Watching item.
- Preserve native poster parallax while keeping branch paging stable.
- Keep streaming-service, studio and other Branch Group rows aligned when their hero artwork appears.
- Match group View All cards to landscape, square or portrait rows and improve spacing between group cards.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2).

### 1.0.0 · build 31 · 2026-09-15

Build 31 · 2026-09-15 · Released to External TestFlight on Apple TV.

#### Changes since external build 28

- Add Home branches from Trakt and MDBList personal, liked and public lists, with URL lookup and a preview before adding.
- Add provider-specific watchlists from Trakt, MDBList and SIMKL, plus supported collections and enabled Plex, Jellyfin and Emby libraries.
- Keep list sources independent of the selected tracking service, preserve provider order by default, and show retryable errors when a list cannot refresh.
- Improve shared household tracking renewal and recovery across devices, and make Trakt sign-in more resilient when returning from the browser.
- Improve profile-scoped media-server login restoration and separation between profiles.
- Correct playback seek recovery handling and prefer main dialogue over descriptive/commentary tracks when automatically selecting audio.
- Update playback and artwork dependencies.

#### Apple TV

- Choose between Cinematic Home and the new Detailed Home layout.
- Detailed offers a separately configured hero carousel with manual browsing, shared hero metadata styling, and a blurred background as you move down into branches.
- Keep Left/Right focused on browsing the hero carousel; Back still opens the sidebar.
- Improve safe-area handling, horizontal full-bleed branches, focus clearance, and spacing between hero details and branch titles.
- Align Home and detail heroes, give detail sections a consistent starting position, and align Settings pages and submenus.
- Improve folder-card focus, add poster-grid hero artwork for supported groups, clarify seek indicators, and move refresh status to the bottom of the screen.

#### Household tracking upgrade

Update household devices before replacing a shared tracking connection. Reconnect once on one updated device, then use Share Connected Account for the fresh connection. Older builds cannot read the new shared connection format.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2).


### 1.0.0 · build 29 · 2026-09-14

Available to internal TestFlight testers only on iPhone, iPad, Mac and Apple TV. External testers remain on build 28.

#### Changes

- Updated AetherEngine to 6.86.0, retaining Cedar's custom playback, subtitle and PiP integration.
- Updated FFmpegBuild to 3.3.0, with framework debug symbols for better playback crash diagnostics. FFmpeg remains 8.1.2.
- Updated Kingfisher to 8.12.0 for image lifecycle and download-priority fixes.

#### Testing

Apple Debug and Release builds passed, along with automated playback bridge, artwork and focused engine regression tests. Please test seeking/resume, live pause and return to live, subtitle delay, audio switching, supported HDR/Dolby Vision/Atmos equipment, PiP where available, and poster loading while scrolling. Physical-device coverage remains the purpose of this internal build.


### 1.0.0 · build 28 · 2026-09-14

Build 28 · September 14, 2026 · External TestFlight rollout.

Available to Cedar External testers.

#### Changes

Reconciles changes since external build 24.

- Platform-specific Home branches with shared All Platforms editing, independent ordering/visibility, and new branches added at the bottom.
- Poster styles, global title visibility and depth controls, Critic rating-source selection, service icons, and depth on company/branch-group artwork.
- Simpler Library section setup, media-server connections and consistent settings navigation actions.
- Apple TV-specific Home branches and navigation settings. Featured Home artwork follows branches; the separate Hero option is removed for Apple TV.
- Native TV settings/focus conventions retained, with shared poster/rating refinements.
- Episode-aware deep links preserve explicit season/episode selection through the existing playback flow.

Please test startup/profile switching, per-platform branch changes, poster settings, Library/media-server browsing and playback. On Apple TV, also test remote focus, Back navigation, branch-driven featured artwork and Top Shelf.


[Join Cedar TestFlight](https://testflight.apple.com/join/4A7sZ4q2). Availability is subject to Apple processing and beta review. Android releases are unchanged.


### 1.0.0 · build 24 · 2026-09-13 · testflight


Build 24 · September 13, 2026 · Available to external TestFlight testers.

#### Settings

- Combined detail-page and episode display options.
- Moved Content Titles to Home Screen & Branches.
- Joined tracking, watchlist and favorite preferences with Connected Services.
- Standardized metadata/artwork service credential pages, with status and included/public access clearly shown.
- Put metadata language, source preference, enrichment and poster options directly on Metadata & Artwork. Advanced field routing and rating icons remain separate.

#### Browsing and playback

- Includes guided Plex sign-in, source-based Library branches and poster calendar browsing from the internal builds since the previous external release.
- Improved source resolution and audio-language labels, including styled provider text and filename evidence. Source Details shows the complete language list and availability information.
- System audio preference follows system languages; explicit source-default selection remains available. Regional language codes are matched consistently.
- Improved source-loading progress and buffered VOD timeline feedback.
- Cached hero metadata can bypass unnecessary credential reads. Initial hero presentation no longer waits for optional episode/account enrichment.

#### Apple TV

- Hero metadata and backdrop switch as a coherent presentation. Neighbour preparation starts sooner; missing artwork resolves before a final fallback is committed.
- Repeated cached poster navigation is faster. Physical testing showed many prepared commits under 50 ms, but uncached provider requests can still take longer; these are application timings, not frame-by-frame measurements.
- View All appears at branch ends and follows poster focus styling.

#### Please test

Check settings search and saved preferences after updating, source language/quality labels, audio selection, Home and Library browsing, Plex, calendar navigation, playback, subtitles and live guide tuning. Existing data should remain available. Network-dependent metadata and missing provider artwork are not guaranteed to resolve instantly.

### 1.0.0 · build 22 · 2026-09-13 · testflight


Build 22 · 2026-09-13 · Internal TestFlight build.

#### Home loading and artwork refinement

Improved Home launch, artwork loading, metadata enrichment and poster progress updates. Cached content remains usable while refreshed content is prepared.

Core metadata and the decoded backdrop are committed together. Immediate neighbouring heroes are preloaded with bounded work. View All is shown only at branch ends. Cold metadata requests can still delay presentation.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 21 · 2026-09-12 · testflight


Build 21 · 2026-09-12 · Internal TestFlight build.

#### Mac startup and shared regression update

Internal regression coverage included profile selection, Home, credentials, playback, and the poster calendar. The Mac credential batching change does not alter iOS or tvOS reconciliation.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 20 · 2026-09-12 · testflight


Build 20 · 2026-09-12 · Internal TestFlight build.

#### Poster calendar and live guide refinements

Added poster-based calendar browsing with release counts, day selection, month navigation and Today. Selecting a channel in the player guide changes playback without the directional slide animation.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 18 · 2026-09-12 · testflight


Build 18 · 2026-09-12 · Internal TestFlight build.

#### Home browsing and poster focus

Internal regression coverage included Home, Library, branch grids, navigation, sign-in and playback. Existing libraries and settings are retained.

View all received the same poster focus, lift and Depth Effect treatment as nearby content. This build offered controls at both branch ends; build 22 later changed them to trailing-only.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 17 · 2026-09-12 · testflight


Build 17 · 2026-09-12 · Internal TestFlight build.

#### Source-based Library branches

Library presents horizontal source branches with title previews, server/service identity and access to the full catalog. Customize controls source order, hidden sources and source-card choices separately from Home branches.

Siri Remote navigation supports Library actions, source headings, horizontal title rows, full catalogs and Menu return.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 16 · 2026-09-12 · testflight


Build 16 · 2026-09-12 · Internal TestFlight build.

#### Guided Plex sign-in and Library customization

Added guided Plex sign-in and server selection, with manual setup retained. Plex server-directory lookup handles HTTPS IP certificate mismatches. Refined Library destination rows, empty shelves, file sources and customization previews.

Plex uses a browser approval code at plex.tv/link, followed by server selection.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 15 · 2026-09-12 · testflight


Build 15 · 2026-09-12 · Internal TestFlight build.

#### Internal regression snapshot

Internal validation covered startup, source setup, Home and Library, the live guide, subtitles, playback controls, and saved profiles/settings. The archived notes do not identify a separate feature delta for this build.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 14 · 2026-09-10 · testflight


Build 14 · September 10, 2026 · Available to external testers on TestFlight.

#### Subtitles and playback

- Fixed add-on subtitles that appeared selected without rendering. Off, changing tracks, seeking and retrying failed downloads now keep selection and captions consistent.
- Preferred languages and release-match evidence are ranked before the result limit. Compact subtitle choices use language and a number when needed, with Forced/SDH details; file and episode names stay out of the selector.
- Added finer subtitle timing up to three minutes earlier or later, remembered locally for each profile, video and subtitle. Sync by Line supports a heard-line capture or paused position. Align with Embedded can suggest an undoable fixed offset when enough matching dialogue is available.
- Added a full-height TV Guide over continuing playback, with playlist/category selection, pinned Recently Watched and Favorites, and a one-hour timeline. Choosing another channel retunes the existing player.
- Live Sources now looks for matching station alternatives, including quality and backup variants, and labels the channel and playlist.
- Skip Intro and Next Episode use native Liquid Glass on supported Apple systems, rest lower in the player, and move above visible transport controls.

#### Details and ratings

- Fixed collection navigation retaining another movie's clearart title. Artwork results now belong to the selected movie and load request.
- Movie collections display earliest release first, using the full release date. The label says Release order; in-story chronology is not supplied.
- Simplified the rating prompt to a small How was it? panel with ten stars and Cancel / Rate actions.

#### Profiles and setup

- Add and manage profiles from Who's Watching, including installations with one profile. A new profile chooses its name/avatar and starts independent setup that can resume after restart.
- Refreshed the welcome screen with bundled poster artwork and a clearer setup action. WebDAV and Plex/Emby/Jellyfin setup open their dedicated connection screens, and Home preview artwork stays bounded.
- Fixed a household invitation callback crash, improved first-share migration ordering, batched credential cleanup during profile deletion, and retained profile refreshes arriving during an existing refresh.

#### Apple TV

- The changelog opens in a full-screen reader with larger text, individually focusable reading blocks, and a fixed Done action. Back returns to the previous screen.
- Fixed guide focus discovery so Right can reach later programmes and reveal them while the pinned channel rail stays clear.
- The in-player guide supports remote timeline browsing, pinned guide shortcuts and Menu/Back return to the same playback session.

#### Please test

Test add-on subtitle selection, Off, alternate releases and timing after a seek; browse collections rapidly; open the guide, change playlists and tune a favorite; create a profile and resume its setup; and try the compact rating prompt.

Subtitle releases from different cuts can still require another release; fixed-offset alignment cannot repair inserted or removed scenes. Existing CloudKit throttling/backlog recovery and translation gaps are not certified as resolved. Physical-device volume/PiP interruption and broader hardware/accessibility qualification remain release checks.

### 1.0.0 · build 13 · 2026-09-09 · testflight


Build 13 · September 9, 2026 · Available to external testers in TestFlight.

#### Changes

NEW: Add a TV Guide Home branch with Recently Played, Favorites or a saved custom lineup. Choose its title, visible row count and time window; See All keeps the same channel source. Empty guides show setup guidance.

ARTWORK: Studio and streaming-service cards are bundled, with centered logos and brand-colored backgrounds. Compact and large-screen artwork are packaged separately.

LAYOUT: Branch Group poster spacing now matches Home. Live TV Continue Watching no longer casts dark shadows into the gaps between posters.

APPLE TV: A guide can be the first Home branch without waiting for poster artwork.

#### Testing

PLEASE TEST: Add/edit each guide source, change rows and hours, verify lineup order and empty states, open See All, select a current program and test reminders/catch-up where supported. Check bundled cards, poster spacing and navigation with the remote.

Known limitations: Prior CloudKit backlog recovery, translation gaps and broader hardware/accessibility qualification remain open. Provider playback and all-device visual checks are not comprehensively certified.

### 1.0.0 · build 12 · 2026-09-09 · testflight


Build 12 · September 9, 2026 · TestFlight beta

#### Changes since build 11

- Household & Sync brings Apple household sharing, invitations, status and device controls together. Household discovery refreshes as iCloud imports arrive and shows initial download progress.
- Replaying unchanged household profiles no longer creates new journal mutations. Copying a profile to Android is a one-time transfer and does not establish ongoing relay sync; existing links remain available under Advanced Transfers & Links.
- Connected libraries share in-flight refreshes, briefly reuse successful snapshots and refresh individual servers explicitly. Library badges and ordering reuse a prepared index.
- Home bounds concurrent discovery work and updates affected add-on shelves without restarting unrelated shelves.
- Metadata and service caches do less maintenance on each hit, have bounded disposable entries and coalesce purgeable writes.
- Network responses are assembled in chunks; oversized downloads stop during transfer. Immediate playlist import reuses its validated download and batches category registration.
- Catalog ordering and expired-guide cleanup use additional database indexes. Existing catalog contents and query behavior are retained.
- Bitmap subtitles reuse unchanged layers, and diagnostics reuse their redaction patterns. Original hero and clear-art quality is preserved.

#### Apple TV details

- Fullscreen hero artwork and existing native focus motion retain their original quality and presentation.
- Connected-library and Home refreshes avoid repeated work while retaining current shelves and titles.

#### What to test

Check Siri Remote sidebar, branch/episode/source selection, Menu return, cold household discovery, long playback, bitmap subtitles and iPhone remote seeking. Also test profile switching, offline/error recovery, media-server refreshes and one-time Android copies.

#### Known limitations

Existing CloudKit export backlogs/private-shared zone problems are not automatically repaired. Production-cloud convergence, sustained physical-device media/output compatibility and large-library performance still need validation. Some Apple translations and wider TV/iPad UI test coverage remain incomplete. The mobile hero follow-up fixes require fresh physical visual confirmation. No overall FPS, battery or startup percentage improvement is claimed.

Available to the existing Cedar External TestFlight group. This beta is not an App Store release.

### 1.0.0 · build 11 · 2026-09-09 · release-candidate


Fewer unnecessary iCloud writes, improved Next Up loading, and clearer sync diagnostics.

#### Improvements
- Organized media-library folders can be the sole download destination, with movie/season naming and subtitle sidecars. Existing downloads and exports are preserved.
- Reduced unnecessary iCloud writes and Home reloads when saved profile values have not changed.
- Released obsolete database read snapshots to reduce checkpoint contention.
- Overlapped Next Up metadata lookups and reduced unnecessary episode enrichment.
- Improved artwork network-failure handling and repair diagnostics.

#### Please test
- Select a profile, leave Home idle, then background and reopen Cedar. Check Home stability and sync status.
- Verify Next Up episode selection and artwork.
- Select an organized download destination, download a movie/episode with subtitles, relaunch, and reconnect an external folder. Confirm files are preserved and the chosen destination remains correct.
- Check playback, source selection and settings on iPhone/iPad, Apple TV and Mac.

#### Known issue

iCloud sync: iCloud exports can still be throttled and repeatedly retried by the system. These changes reduce new writes but do not claim to fix the existing CloudKit backlog or retry behavior. Please include device/OS and time of occurrence in feedback; do not send credentials or private media URLs.

### 1.0.0 · build 10 · 2026-09-08 · testflight


An organized changelog and improved guide identity for Home DVR scheduling.

#### Improvements

- Changelog highlights the installed build and collapses other versions. Apple TV retains QR links and remote-friendly expansion controls.
- Home DVR scheduling preserves explicit and XMLTV season/episode numbering. The recording Mac exports identified movies and episodes into media-server folders; unidentified broadcasts remain under Recordings.

#### Please test

- Verify source setup, playback, settings navigation and household remote control.
- Test library folders after relaunch and drive reconnection, export retries, and movie/episode matching in your media server. Refresh guide data to capture episode numbering formats. Existing exports are not renamed or overwritten.

#### Known limitations

- Commercial detection and watch-while-recording are not included.
- Signed folder-access and real-server scanning need device testing. Previously documented Mac household CloudKit-zone and legacy-Keychain migration limitations remain.

### 1.0.0 · build 9 · 2026-09-08 · testflight


A stationary, edge-to-edge onboarding poster wall with a stronger diagonal angle.

#### What changed

- Onboarding posters are stationary, fill the window edges, and use a 12-degree angle.

#### Testing notes

- Existing Mac household libraries with records split across private/shared CloudKit zones are not automatically repaired.
- Signed-app migration of restricted legacy Mac credentials still needs real-device validation.
- Phone-remote artwork and seeking still need verification during real TV playback.

This is a TestFlight build, not an App Store release.

### 1.0.0 · build 8 · 2026-09-08 · testflight


Full-screen heroes, cleaner TV settings, local playback preferences, and improved phone remote control.

#### What changed

- Heroes always render full-screen, even when another device selects Card.
- Removed touch-only settings and unavailable search results; external-player choices match installed TV apps.
- Improved remote transport with authenticated artwork/status and seek support.
- Hardware, installed-player, and touch-control preferences stay on each device. Languages and episode behavior remain shared.
- Clearer iCloud sync errors and progress, plus corrected household migration ordering.

#### Testing notes

- Check artwork loading and seeking during real playback; authenticated phone-to-TV connectivity was verified while idle.
- Some existing Mac household libraries with records split across private/shared CloudKit zones still cannot export. This build does not automatically repair those libraries.

This is a TestFlight build, not an App Store release.

### 1.0.0 · build 7 · 2026-09-08 · testflight


Build 7 · 2026-09-08

#### What changed

- Kept Apple TV artwork setup available through copied URLs and Cedar Link. Direct website-to-app artwork opening applied to iPhone, iPad and Mac.

#### Release status

Available through TestFlight for eligible testers; this is not an App Store release. Status checked September 9, 2026.

### 1.0.0 · build 5 · 2026-09-08 · release-candidate


Build 5 · 2026-09-08

#### What changed

- Blended hero backgrounds smoothly between titles and expanded Settings search with corrected destinations.

#### Release status

Processed successfully. External TestFlight availability is not confirmed for this build; it is retained as a historical release candidate. Status checked September 9, 2026.

### 1.0.0 · build 4 · 2026-09-08 · testflight


Build 4 · 2026-09-08

#### What changed

- Fixed watched episodes in Search → Recently Viewed opening an invalid detail target. Episode cards opened their parent series while retaining history identity and episode progress.

#### Release status

Available through TestFlight for eligible testers; this is not an App Store release. Status checked September 9, 2026.

### 1.0.0 · build 3 · 2026-09-08 · release-candidate


Build 3 · 2026-09-08

#### What changed

- Updated the interface and source terminology to Tobacco Ties while retaining compatible import formats.
- Detail trailers used recognized YouTube links; retired trailer-provider settings were removed.
- Updated detail, playback, guide, pairing and Home presentation.
- Some revised strings still fell back to English. Physical-device playback, pairing, sync and accessibility acceptance remained open.

#### Release status

Processed successfully. External TestFlight availability is not confirmed for this build; it is retained as a historical release candidate. Status checked September 9, 2026.

### 1.0.0 · build 2 · 2026-09-07 · release-candidate


Build 2 · 2026-09-07

#### What changed

- Repaired Apple TV Top Shelf device capabilities and added the required wide images with a Cedar wordmark fallback. This replaced the build 1 upload that Apple rejected during processing.

#### Release status

Processed successfully. External TestFlight availability is not confirmed for this build; it is retained as a historical release candidate. Status checked September 9, 2026.

### 1.0.0 · build 1 · 2026-09-07 · rejected


#### Highlights

- Browse authorized personal media through a remote-first, ten-foot Home experience.
- Customize branches and shelves for favorites, next plays, live channels, guide data, and provider collections.
- Add M3U, Xtream-compatible, and XMLTV sources, then navigate a focused Live TV guide.
- Resume playback, choose audio and subtitle tracks, and use controls designed for television focus.

#### Pair and sync

- Pair Cedar devices over the local network.
- Optionally sync profiles through private iCloud data, Cedar Household, or end-to-end encrypted Cedar Link.
- Use Cedar without advertising, cross-app tracking, or a required Cedar account.

#### Release status

Apple rejected this build 1 upload during processing because required Top Shelf device capabilities and wide images were missing. It was not available to testers. Build 2 corrected these issues. The feature descriptions above record the intended initial baseline, not a successful release.

## Mac

### 1.0.0 · build 93 · 2026-12-13

December 13, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Minimal Live TV guide — Choose Minimal in Guide Style to hide times and countdowns in each row. The timeline stays visible. Standard remains the default.
- App Font — Keep your system font, switch to Inter or Source Sans 3, or choose Manrope for headings only.
- Browse from Search — Explore genres and decades without typing, or search for a sports team even if you don’t follow it.
- Sports Bar — Scores, plays and player stats now sit directly on the game background, with fewer boxes between sections.

#### Live TV and sports

- Late events — Search and Sports Bar still find guide listings that run past midnight. Ended events offer Watch Back when available.

#### Home and libraries

- Cedar Originals — Choose from 18 new profile pictures in Woodland Friends, Scenic Trails and Movie Night. Your existing photo stays selected.
- Branch artwork — Genre and decade cards use labelled backdrops. Service, network and studio cards use smaller logo files with matching backgrounds.
- Silo profiles — If a linked viewer is missing, Cedar asks you to reconnect instead of switching to someone else’s library.
- Cloud storage — OneDrive is no longer supported. You can still connect a Dropbox folder.

#### Playback and Listen

- Replace Address — Update a music source’s address without losing the links to your saved songs.

#### Settings and accounts

- Wyzie subtitles — Use a personal API key without entering a backend URL.
- Public profiles — Discord linking and public Cedar Profiles have been retired. To delete an old profile or post, contact support.

#### Fixes

- Test cricket — See a Test on each playing day and find broadcasts for that day.
- Jellyfin landscape artwork — Wide cards prefer your chosen artwork language and fall back to a wide image instead of cropping a portrait.
- Listen cover art — Now Playing can reuse the current song’s artwork while a sharper version loads.
- Subtitle matches — Addic7ed searches use a series ID when available to avoid mixing up shows with similar titles.
- MDBList — Long lists now include items from later pages.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-93/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 90 · 2026-12-07

December 7, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Redesigned release notes reader — Settings › About and Software Update now present changelogs with clearer metadata, formatted sections and shareable QR codes.
- Tobacco Tie EPG mapping — Tobacco Ties that provide an EPG now link their live channels directly to guide programmes.
- Faster launch and navigation — smoother Home and detail scrolling, faster tab switching, and shared stream probing across playback, Multiview, downloads and previews.
- Shelf style previews — Settings previews now render through Home cards so wide artwork, ratings and titles match what you see on Home.

#### Live TV and playback

- Replay without reloading — replaying or seeking after a video ends now seeks directly instead of reloading the player.
- Shared stream probe cache — playback, Multiview, downloads and previews share one probe cache to avoid duplicate network checks.

#### Home and discovery

- Fewer repeated refreshes — coalesced artwork and metadata lookups, batched library enrichment saves, and skipped redundant tracking-list pulls.

#### Fixes

- Removed macOS tab-switch polling and isolated per-tab observation for smoother sidebar navigation.

### 1.0.0 · build 89 · 2026-12-05

December 5, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Cedar Profiles — connect Discord from My Profile to get a public profile, share Branches, follow people, save copies of their lists, try their look, opt in to stats and achievements, and see a feed of what they share.
- People search — start a search with “@” to find people on Cedar.
- Music charts and playlists — play Top Songs and Top Albums from Music Home, and open Apple Music playlists instantly while songs are matched in the background.
- Richer notifications — a redesigned Notifications page with a status card and Send Test, grouped episode alerts with artwork and logos, and Watch Now, Snooze 10 Minutes and Retry buttons.
- Built-in trailers — many more movies and shows now have trailer previews.

#### Listen

- Hold menus everywhere — press and hold, or right-click on Mac, any Listen tile, song or album for its actions.
- Album pages — Apple-style shelves with popular songs.
- Music videos and spoken word — play music videos from music sources, and podcast and audiobook sources appear in Audiobooks.
- Downloads from music sources — save songs from your music sources for offline listening.
- Listen in the Mac sidebar — Listen pages and Library sit in the Mac sidebar with large titles, and artist pages get a wide motion hero with Latest Release beside Top Songs.

#### Home and discovery

- Where to Watch opens the app — selecting a streaming service opens its app straight to the title.
- My Profile — profile, Discord and public profile settings now live on one simpler page.

#### Fixes

- Songs that play from a backup source keep their title, artist and cover art.
- Dolby Atmos and other M4A songs from music sources play reliably.
- Detail pages no longer stay blurred after switching profiles, and open with fewer repeated downloads.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-89/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-89)

### 1.0.0 · build 88 · 2026-12-02

December 2, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Listen hub for Music, Audiobooks and Radio — browse Music, Audiobooks and Radio from one Listen home with a shared mini player that follows whichever audio played last.
- Music libraries and Ask Cedar — stream from Subsonic/Navidrome, Jellyfin, Emby or Plex with synced lyrics, EQ, ReplayGain, gapless playback, LAN Jam, Last.fm scrobbling and Ask Cedar.
- Audiobooks — listen from Audiobookshelf, Jellyfin, Emby or Plex with chapter discovery, per-book speed, sleep timer fade, smart rewind, bookmarks and progress sync.
- Books and Read-Along — read EPUB, PDF and CBZ files with highlights, sticky notes and Markdown export, or pair an EPUB with its audiobook for Follow Narration.
- Cloud drives and network shares — connect Google Drive, Dropbox, OneDrive, Box, FTP, NFS and NNTP sources alongside SMB and WebDAV.

#### Listen and Books

- Syllable-timed karaoke lyrics — follow word-by-word synced lyrics in Music and Radio Now Playing from OpenSubsonic, Jellyfin and AMLL.
- Offline audiobook downloads — download audiobooks for offline listening and remove local copies from the audiobook detail page.
- Reading journal and stats — review saved highlights and notes in one journal, track reading stats and sync ebook progress with Audiobookshelf.

#### Home, discovery and appearance

- My Taste Builder — quickly rate titles in a guided taste deck to tune For You recommendations and build Taste Branches.
- Viewing Activity Timeline — browse a day-by-day history of what you watched in Viewing Stats, filtered by All, Movies or Episodes.
- Dark Filmstrip app icon — choose the new Dark Filmstrip alternate icon in Appearance settings.

#### Playback, subtitles and engine

- Default Subtitles mode — choose Off, Only for Foreign Audio or Always On from one setting in Audio & Subtitles and the player menu.
- OpenSubtitles file-hash matching — match online subtitles by media file hash for tighter sync with your exact release.
- Offline subtitle downloads — save external subtitles alongside downloaded movies and episodes for offline playback.
- Fill Picture Area and Binaural Object Audio — AetherEngine 7.78.0 adds automatic letterbox and pillarbox detection, binaural object audio shaping, chroma siting accuracy and FFmpeg 9.0.3.

#### Sharing and support

- Share Setup for Discord — preview a visual card of your Home layout and Branches and export a share-safe bundle for Discord.
- Send Logs to Cedar Staff — upload redacted diagnostics privately from Privacy & Diagnostics and receive a Discord reference code.

#### Fixes

- Sparse subtitles stay anchored accurately after seeking.
- HLS streams with timeline gaps or stale live edges recover more reliably.
- Native subtitle selection state stays in sync when switching tracks.
- Audio & Subtitles settings reflect the unified Default Subtitles mode cleanly across pages.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-88/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-88)

### 1.0.0 · build 87 · 2026-11-25

November 25, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Quick Actions filtering — choose a genre and then a decade inside a Quick Actions tile before it launches, for Random actions or every action.
- Playlist Cleaner — hide Live TV categories you never use and tidy channel names with the new Cleaner in Live TV & DVR settings.
- More list links — paste Trakt, Letterboxd, boxd.it, TMDB collection, IMDb chart or public MDBList links to add them as Branches.
- Radio Now Playing — a redesigned full-screen player with large artwork and synced lyrics; swipe up on the mini player to open it.

#### Home and Branches

- Movies and TV Shows pages — each page follows your Home layout until you customise it, so new profiles start with a familiar look.
- Branch designs — Logo and Marquee designs gain overlays, and Marquee no longer rotates on its own. VHS and Spine Numbers are retired.
- Edge-to-edge Branch hero — the hero at the top of a Branch page now runs edge to edge.
- Simpler wide layouts — the Cinematic, Detailed and Compact wide Home layouts are retired in favour of the remaining layouts.
- Clearer link errors — a link Cedar can’t use as a Branch now explains what went wrong and which links work.
- Random picks never come up empty — Random Movie and Random Show fall back to popular TMDB titles when your libraries have nothing to offer.
- Restore to Continue Watching — bring back titles you removed from Continue Watching.

#### Social and artwork

- Poster Stories — share a poster card as a Story on your Social page.
- Save Artwork — save or share any image from a title’s artwork editor.

#### Live TV, sports and calendar

- Calendar events — Apple Calendar events open the title in Cedar, show the network as the location and flag premieres and finales.

#### Playback and sources

- Merge Duplicate Files — identical files offered by several sources merge into one choice; on by default and can be turned off in Source Preferences.
- Player Size — resize the player window to Original, 2160p, 1080p or 720p from Window › Player Size or with Control-Command-0 to 3.
- Player engine — AetherEngine 7.75.0 adds GPU inverse telecine, dav1d 1.5.5 and embedded fonts for MKV ASS subtitles.

#### Fixes

- Random Episode no longer picks Live TV channels.
- Tobacco Tie cached flags and runtime labels are read correctly.
- Viewing Stats shows posters correctly again.
- The Poster Calendar no longer leaves gaps.
- Dolby Vision Profile 5 MP4 files and HLS streams show scrub previews.
- Drag-to-reorder no longer crashes on iOS 27 and macOS 27.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-87/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-87)

### 1.0.0 · build 86 · 2026-11-23

November 23, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Movies and TV Shows pages — give Movies and TV Shows their own hero, Branches, layout and IPTV categories, configured per profile in Settings › Home & Branches.
- TMDB, Letterboxd and MDBList charts — paste any public TMDB or Letterboxd list link to add it as a Branch without an account, or choose from twelve built-in MDBList charts.
- Sports Bar arrangement — reorder sports, pin favourite leagues to the top and hide leagues you never watch, saved with your profile on every device. Requested by dr.aaboulhosn on Discord.
- Live channels from Tobacco Ties — import 24/7 channels from Tobacco Ties straight into Live TV alongside your playlists, with live, upcoming and replay status badges.
- Apple Calendar sync — sync upcoming episodes and movie releases into a dedicated Apple Calendar, with your choice of look-ahead window.

#### Home and Branches

- Separate Tab Bar and Sidebar — the Tab Bar and Mac Toolbar now keep their own pages and order apart from the Cedar Sidebar, with the More tab optional.
- My Teams 7-day schedule — My Teams Home Branches now show your teams’ upcoming games for the next seven days alongside live games and today’s results.

#### Discovery, ratings and stats

- Redesigned person pages — actor and creator pages feature a hero backdrop, multi-role summaries, photo galleries and cleaner filmography grouping.
- AniList ratings — anime titles can display AniList ratings alongside your other rating sources. Requested by RyZ3n on Discord.
- Viewing Stats from watch history — Viewing Stats caches past plays from connected Trakt, Simkl and MDBList accounts for fuller history and insights. Requested by RyZ3n on Discord.
- Bilingual and Arabic title matching — bilingual provider titles and Arabic numerals match TMDB entries more reliably without losing diacritics or subtitles.

#### Live TV and sports

- Missing guide labels — replace empty No Event Scheduled guide slots with colour-coded blocks titled Channel Name, Live Broadcast or Local Programming.
- M3U playlist accuracy — repeated channels across groups keep separate entries, display names come from the playlist title, and Xtream live, movie and series paths are respected.

#### Playback, subtitles and servers

- Addic7ed TV subtitles — search TV episode subtitles from Addic7ed with no API key required, toggled under Online Subtitles.
- Next-episode source matching — auto-playing the next episode stays close to the resolution, HDR, release group and audio language you were already watching, and reads structured AIOStreams metadata.
- Post-play recommendations — after a film or series ends, Watchlist and catalog recommendations rotate per title instead of repeating the same four cards.
- Player engine and FFmpeg 9.0.2 — Apple devices update AetherEngine to 7.72.0 with hardware bwdif deinterlacing, inverse telecine and MPEG-TS Dolby Vision; Android TV updates its audio decoder to FFmpeg 9.0.2.

#### Profiles and parental controls

- Regional parental ratings — Kids rating limits compare titles against your region’s own certification system rather than relying only on US ratings.
- Discord community welcome — a one-time Home prompt after installing or updating invites adult profiles to join the Cedar Discord community.

#### Fixes

- Creating a Home Branch no longer carries over state from previously opened premade options.
- Short-lived dropped live streams back off cleanly instead of triggering rapid reconnect loops.
- Live playlists joined at the start pace playback at normal speed and resume in place when reopened.
- SMB share files report permission errors clearly instead of failing silently or retrying endlessly.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-86/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-86)

### 1.0.0 · build 85 · 2026-11-20

November 20, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Subtitle translation — translate subtitles into the language you choose, set for each profile. Show Original Too keeps the original line above the translation.
- Six new languages — Cedar is now in Italian, Japanese, Polish, Russian, Turkish and Spanish for Spain, alongside Latin American Spanish.
- Release labels — posters can show Release Date, Return Date, Airing, Renewed, Series Cancelled or Binge Ready at a glance.
- Right Now Branch — add a Home Branch with live games, favourite channels on now and reminders starting soon.
- App icons — every app icon is free for everyone, and all eight, Film Strip included, are on Apple TV and Android TV.

#### Home and Branches

- Server collections — add a Jellyfin or Emby collections view as a Branch Group, with one Branch per collection.
- Spotlight search — a quick search panel over any page. It’s the default on Mac, and Command-K opens it.
- Sidebar and tab bar — choose the Tab Bar or Toolbar, the More tab and which parts of the sidebar appear.
- Branch names — Branch names Cedar writes for you follow the app language.
- Search results — search combines discovery results with your provider’s own matches, so fewer titles go missing.

#### Posters and appearance

- Rank Bookmark — ranked titles can show their rank as a bookmark tucked into the poster’s corner.
- Based on labels — posters can say when a title is based on a novel, comic, manga, game, play or short story.
- Poster colour — a reworked colour band, new Color Only and Tinted Minimal styles, and ratings in the genre line.
- Artwork for your region — Cedar prefers artwork for your chosen country, and adds Spanish (Mexico) artwork.
- Appearance & General — settings are regrouped into Theme, Focus, App Icon & Extras and General cards.

#### Playback and subtitles

- AI Subtitles for streams — AI Subtitles now transcribe streams and MKV files as they play. On Mac they need macOS 26.
- Align with Embedded — corrects subtitles that slowly drift out of time, not just a fixed delay.
- Subtitles follow the profile — subtitle timing fixes, the sync offset and Translate belong to each profile.
- Use This Look on All Devices — one subtitle look for the profile on all your Apple devices.
- Playback Buffer — choose how far ahead Cedar reads a film or episode: 5 minutes, 15 minutes or as much as fits.
- Anime Upscaling — a line-art upscaler for anime and animation up to 1080p, remembered for each title.
- Server Order — rank your media servers so Cedar tries your preferred server first.
- IMDb episode ratings — episodes can show IMDb ratings, with your own OMDb key, in Advanced Metadata.
- Trakt reviews — title pages can show Trakt community reviews, without connecting Trakt.
- Next episodes — Cedar learns more reliably when you like the next episode to start.
- Player engine — DASH streams and HDR start sooner, Dolby Vision Profile 20 plays, audio-only MKA files have sound and PGS subtitles redraw after a seek.

#### Live TV and sports

- Cricket — follow international cricket, the IPL, the Big Bash League and the Sheffield Shield, with scorecards.
- Pick a Channel — link a game, team or league to the right channel, or mark one Not This Channel.
- List layout — show the Sports Bar as a compact list of games, league by league.
- Club names — games match channels even when your provider uses a club’s local-language name.
- Multiview with anything — add films, episodes and Custom Channels to Multiview, not just live channels.

#### Radio

- Lyric sync — lyrics highlight only when Cedar knows the song’s place. Select a line to sync them.

#### Fixes

- Home edits, downloads and PIN checks say when something goes wrong instead of failing quietly.
- Downloaded files keep the right file extension.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-85/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-85)

### 1.0.0 · build 84 · 2026-11-15

November 15, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Branch Group folders — pick a group’s folders, add more later, start from tiles, filter every folder at once, and copy Branches to other folders.
- Stats for Nerds — redesigned with chips, five columns and three live graphs for the stream you’re watching.

#### Home and Branches

- Continue Watching hero — Continue Watching can fill the Home hero, so what you’re in the middle of is the first thing you see.
- Folder Branch editor — a folder Branch opens straight away, with Choose Content and poster previews.
- Remove Empty Folders — tidy a Branch Group in one step by removing folders with nothing in them.
- Navigation editor — the editor for Cedar’s pages has been redesigned.

#### Live TV and sports

- Reorder custom channels — put your custom channels in the order you want.
- Show in Categories — list a Custom Lineup alongside the Live categories.
- Multiview from Tobacco Ties — add a Tobacco Tie live stream to Multiview.
- Fixtures order — league fixtures follow the league’s order, with the home side first for soccer and similar sports.
- Fight posters — feature the current bout, and title fights get a gold Title Fight label.
- Fight results — Hide While Live keeps bouts that are already decided on the card.

#### Playback and sources

- Subtitles above the controls — subtitles move up while the player controls are showing, so the controls never cover them.
- Emby Connect — sign in to Emby with your Emby Connect account.
- Live reconnects — a live stream that plays cleanly for a minute gets its full reconnect allowance back.
- Arabic search — search and title matching treat Arabic spelling variants as the same, such as أحمد and احمد.
- Downloads — downloads show their speed and the time left.
- Dolby Vision Profile 7 — Dolby Vision Profile 7 files with a full enhancement layer show their colour more accurately.

#### Fixes

- Home no longer stays on Loading Home… with a large Xtream playlist and Only Show Titles I Can Play.
- Media server search covers the whole library, and a large import no longer holds up detail pages.
- Large Plex imports retry and resume where they stopped.
- Silo plays Dolby Vision Profile 7 originals, and seeking in remuxed files lands in the right place.
- Simkl numbers anime episodes correctly, and Trakt renews its sign-in before it expires.
- Dexter: Resurrection opens the right show, and titles match by their original title too.
- TMDB air dates no longer show a day early or late.
- Trailers no longer crash on Mac, and opening in Infuse no longer crashes on iPhone.
- Branch captions no longer leave a gap when a title has no year.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-84/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-84)

### 1.0.0 · build 83 · 2026-11-11

November 11, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Source Cards — one page for card layout, fields and tags, with a preview of your last source search. New fields show video codec, bitrate, Dub · Sub and subtitles.
- Server Collections — Jellyfin and Emby collections, including lists your server’s plugins sync, become Branches in the server’s order. Open a server’s page and choose Branches.
- Source picker filters — set Picker Top Bar to Filters for chips that narrow one picker without changing your saved rules.

#### Home and Branches

- Clean sports cards — a sixth Sports Branch layout: a frosted card with the live clock, scores, records and the league.
- Live Sports cards — scores sit along the bottom of the card, and live cards show the game clock.

#### Playback and sources

- IPTV playlists — switch a playlist off and on, and turn every content type off.
- Tobacco Tie settings — switches for each capability, Replace Address, a Test button and Last Refreshed. On iPhone, iPad and Mac, Configure opens inside Cedar.
- Server availability — badges fill in while a large server is still being read, with a progress notice.
- Tag packs — read codecs, audio channels and streaming services more accurately.

#### Fixes

- SMB playback no longer stalls partway through large files.
- AV1 files whose container reports the wrong bit depth now play.
- Xtream playlists that send TMDB IDs as tmdb_id show Playlist Availability badges after their next refresh.
- Game cards show AET and PEN for football, and OT and SO for other sports.

#### Known issues

- Titles from SMB shares don’t open in Infuse or other external players yet. Play them in Cedar.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-83/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-83)

### 1.0.0 · build 82 · 2026-11-09

November 9, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Share to Discord — show what you’re watching as your Discord status, and share your ratings to #ratings on Cedar’s Discord. Experimental.
- SMB network shares — connect SMB shares as well as WebDAV, together under Network Shares.
- Sports game pages — add head-to-head records, mini standings, recent form and officials, with better lineups and player photos.

#### Live TV, sports and DVR

- On Now — Favorites no longer repeat in On Now, and genres move to Browse by Genre.
- Remove from Continue Watching — remove a live channel from Continue Watching.
- Stalker portals — sign in the way MAG boxes do, with clearer errors when a portal refuses.
- Recording status — channel and programme pages show what’s recording, with Stop Recording, Cancel Recording and Watch from Start.
- Scheduled Recordings — the Scheduled Recordings shelf shows recordings as cards.
- Home DVR — the Home DVR you pick is saved with the profile.
- Preferred Channels — choose the sports networks Cedar should try first, found by scanning your guide.
- Team pages — open with the live or next game.
- Soccer clubs — a club’s games from every competition appear together.
- League Overview — a league page opens on an Overview of games, standings and news.
- Lineups — lineups are clearer, with rugby and baseball layouts.
- Sports channels — guide matching for sports channels is more accurate.
- Sports cards — follow your overlay style. Feature becomes Showcase Landscape, and Feature XL is new.

#### Playback and sources

- Only When Needed — subtitles turn on when the audio isn’t in one of your subtitle languages.
- Trailer Language — choose the language trailers play in.
- Season posters — choose where season posters come from, and swipe through them.
- Stats for Nerds — a verdict row says whether playback is smooth, waiting on the source or dropping frames.
- Continue Watching — shows with new episodes move back up.

#### Home, profiles and settings

- Social Home — a Home Layout with story rings for trailers, For You, services, networks and studios. Experimental.
- Discord sign-in — syncs across your devices, and your Discord avatar can be your profile picture.
- Reorder Profiles — put profiles in the order you want.
- Profile settings — seek, gesture and player control settings follow the profile. Download limits stay with each device.
- Always Use Posters — show landscape Branches and folders as posters when you open them.
- Age Rating — Cedar Posters can show the age rating.
- Poster Style — the editor is redesigned, with Poster Depth and a frosted Glass finish. The genre line is one size across a Branch.
- Settings — pages are reorganised, with shorter footers.
- Calendar — includes shows you’re watching, and unstarted titles say Start Watching.

#### Fixes

- Streams play again after Cedar returns from the background with the VPN on, without toggling the VPN.
- Removed playlists no longer leave a guide behind that fails to refresh. Leftover guides can be removed in Live TV Playlists settings.
- Game pages no longer stutter as they open, and the Preferred Channels scan no longer freezes.
- Minimizing and expanding the player no longer flashes.
- Availability marks show on Cedar Posters again.
- Titles out on release day no longer appear twice in Upcoming and Continue Watching.
- A deleted AI For You Branch no longer comes back.
- A removed live channel no longer stays in Continue Watching.
- Taps on the title menu always register, and focused posters no longer overlap their neighbours.
- The content rating notice no longer jumps as it goes away.

#### Known issues

- Titles from SMB shares don’t open in Infuse or other external players yet. Play them in Cedar.
- The player’s episode list doesn’t use season sections yet. Use the title page to jump between seasons.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-82/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-82)

### 1.0.0 · build 81 · 2026-11-04

November 4, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Cedar Tracking — Settings › Connected Services › Cedar is now a full tracking hub with My Taste, imports from media servers and watch-history files, Cedar lists, Watching Now across your devices and Dropped Shows. Experimental.
- Viewing Stats — insights, achievements and goals for what you watch, plus a Year in Review. Experimental.
- Multiview layouts — choose Grid, Featured or Panel, and Arrange the channels. Experimental.
- Picture in Picture for Live TV — keep a channel playing in a floating window while you use the rest of Cedar.

#### Live TV, sports and DVR

- Hide sports scores — choose Show, Hide While Live or Hide All. Requested by JaxxonDellabate on Discord.
- Sports Branches — use the shared Branch editor. Showcase is sized like Feature, and the Sports Bar Poster Style is set per profile. Requested by JaxxonDellabate on Discord.
- Sports channels — guide matching for sports channels is more accurate.
- Stop Recording — end a Cedar Server recording early and keep what was recorded. Needs Cedar Server 1.1.0. Requested by RaidZilla on Discord.

#### Home and posters

- Top 10 numbering — number the titles in any Branch.
- Poster details — posters can show N New episode counts, Time to Finish, Finale and Premiere labels, chart movement and spoiler-safe stills.
- Poster menu — the long-press menu is simpler, and includes Remove from Continue Watching. Requested by youripeters on Discord.
- Continue Watching — fills in more reliably.
- Shuffle — syncs per profile, and Apple TV gets a Sort menu. Requested by JamminJerome on Discord.
- Minimalist styles — Minimalist Home and Detail styles. Experimental.
- Match Logo colour — the Play button can take its colour from the title's logo. It's off by default.
- Hero — trailers play only when a Tobacco Tie can play them, and swiping between titles is smoother.

#### Playback and subtitles

- Search Subtitles — search from the player in any language, see every result, and pick another season or episode when the match is wrong. Experimental. Requested by mulderbog on Discord.
- Subtitle translation — translate subtitles into your language. Experimental.
- Subtitles — more languages are found, including German, sidecar files are picked up, and more providers are searched. Requested by youripeters on Discord.
- External players — Jellyfin, Emby and Plex streams open in Infuse and other external players. Experimental. Requested by Citharae on Discord.
- Kids screen time — set a daily viewing limit and a bedtime for Kids profiles. Experimental.
- Playback engine — updated, with better MKV handling and catch-up retries.

#### Sources and connections

- Stalker portals — enter a serial number and device ID for Stalker portals. Requested by LazzyEviil on Discord.
- IPTV playlist icons — playlists show their own icon, and titles show Playlist Availability badges.
- Silo menus — choose quality and audio track for Silo titles.
- Soundtrack — a rebuilt Soundtrack section with Listen On links. Requested by Citharae on Discord.
- Bridge servers — bridge-server streams use a single connection.

#### Fixes

- Up Next no longer jumps to the next episode about 30 seconds in when an episode has wrong credits timing. Requested by Citharae on Discord.
- Continue Watching no longer disappears after Mark as Unwatched with Simkl. Requested by mazzi526 on Discord.
- Home Branches no longer stop at 20 titles. Requested by garvkapur on Discord.
- Folders no longer show as Wide. Requested by F on Discord.
- Jellyfin bridge-server streams no longer freeze 15 to 20 minutes in. Requested by Rochoinoface on Discord.
- DVR padding controls can be reached, and the record badge no longer lights on two channels with the same name. Requested by RaidZilla on Discord.
- The scrollbar no longer sits slightly out of place. Requested by F on Discord.
- Tvheadend DVB-T2 streams no longer drop.
- Silo signs in without a proxy, and Silo Library posters appear.
- Switching audio tracks no longer flashes 0:00, and Dolby Vision no longer flashes twice when changing channel or episode.
- A paused channel no longer stays paused on the next channel.
- Taps on the Home title menu always register, ratings of 0.0 are hidden, and long overlay text is no longer cut off.

#### Known issues

- The player's episode list doesn't use season sections yet. Use the title page to jump between seasons.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-81/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-81)

### 1.0.0 · build 80 · 2026-10-31

October 31, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Recordings — a new Recordings page with Recording Now, Recent and a Shows grid, plus a Recordings Branch in Library. Watch Live joins a recording in progress just behind live.
- Watch Together — on a FaceTime call, play a title for everyone and keep it in sync. Pick the name others see in Settings › Playback.
- Trailer previews — add a trailer Tobacco Tie such as Trailerio and trailers play muted behind the Home hero, with a mute button.

#### Home and Search

- People in Search — Search shows actors and directors in their own rail. It’s hidden on Kids profiles.
- Search results — up to 40 results with exact title matches first, so regional versions of a show are no longer cut off.
- Search rails — results scroll sideways in rails instead of a tall grid.
- Branch Group art — Portrait and Square Branch Groups show service and studio artwork with the logo, and portraits for people, instead of cropped lettering.
- Long seasons — seasons with more than 150 episodes split into 100-episode ranges you can jump between.
- Reset Progress — cards with a partial progress bar offer Reset Progress. Your watch history stays.
- Mac hover previews — rest the pointer on a poster to see its trailer in a floating card.

#### Playback and sources

- Source Settings — requirements now apply in Automatic mode too, resolutions and release types are single menus, and the Sorting Preset offers Custom.
- Start Streams Early — replaces the old preload option and also warms the stream saved by Reuse Last Link.
- Seeking — the timeline jumps to where you seeked and shows a spinner straight away, and repeated skips add up.
- Player polish — the Next Episode pill stays at the bottom and the post-play tile shows only the video.

#### Live TV and DVR

- Refresh Progress — Settings › Notifications can hide the source and guide refresh pop-up on this device. Failed refreshes still show.

#### Connections and tracking

- Silo playback — Silo servers play their copies, with progress and watched state kept in sync both ways.
- Requests — Seerr gains Quick Connect and a Requested state that avoids duplicate requests. Silo servers can take requests too.
- Tobacco Tie switches — each installed Tobacco Tie has an on/off switch in Settings, so you can keep it without using it.
- Catalog links — AIOMetadata and other catalog links load whole catalogs, import anime lists and answer Search.
- MDBList — the Upcoming calendar fills again, and episodes released today show Out Today.

#### Fixes

- Seerr sign-in works again.
- 4K60 and HDR live channels no longer stall, and live HEVC uses hardware decoding.
- Branches inside folders no longer reload when you scroll back to them.
- Streaming folder Branches with nothing to show are hidden instead of saying No Titles.
- Subtitle language menus in the player no longer flicker.
- Subtitle libraries include FreeType, FriBidi and HarfBuzz security fixes.

#### Known issues

- Picture adjustments don’t apply to 4K60 or HDR live channels, so those channels keep playing smoothly.
- The player’s episode list still shows long seasons in full. Use the title page to jump by range.
- Cedar for Mac can host its own Home DVR but can’t use Cedar Server yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-80/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-80)

### 1.0.0 · build 79 · 2026-10-29

October 29, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Movies and TV Shows pages — IPTV movies and series get their own pages, with Branches on top and category boxes with counts below. Rename, hide, rearrange or add any box to Home.
- Streaming service folders — single-service folders gain Top 10, New on, Coming Soon, Originals and Hidden Gems Branches. Existing groups offer to add them once.
- VPN — built-in WireGuard VPN with sign-in for popular providers or your own config. Movies and shows use it while live channels stay direct, with per-source choices.
- Sports pages — games and teams open like posters, and the player’s sports button shows a row of game cards with your teams first.
- Airplane Mode — with no network, Cedar shows your downloads in a full-screen Ready to Watch view.

#### Home and Branches

- Shuffle — a Shuffle sort for any Branch, including Top 10 and charts, with Shuffle Again. Requested by JamminJerome on Discord.
- Live TV Branches — add IPTV categories, favourite or recent channels, custom channels and custom lineups to Home as Branches. Requested by flyboy787 on Discord.
- Follow people — follow actors and directors from their page or a cast portrait, and build Branches from their work.
- Enhanced Posters — Band Color matches a fog band to the artwork, plus Score Color, new labels such as In Cinemas, and starter styles.
- Titles — Edit Branch has one Titles picker: Two Lines, One Line or Hide.
- Folder focus art — folders that carry focus art switch to it when highlighted.

#### Playback

- Arrange Controls — put each player control in the top bar, bottom bar or Options menu, or hide it. In Settings › Playback › Player Controls.
- Picture (Experimental) — brightness, contrast, saturation and gamma, with presets such as Cinema, Vivid and Anime, from the player’s Options. SDR video only. Requested by lionel on Discord.
- Surround Sound — convert DTS and TrueHD audio to Dolby Digital Plus or lossless PCM for your receiver. In Settings › Audio & Subtitles.
- Reuse Last Link — replays the last working stream for a title without searching again. In Source Settings › Memory.
- Cedar volume — the player has its own volume and mute, separate from the Mac’s, with ⌘↑, ⌘↓ and M.
- Subtitle preview — plays a real clip, matches the player’s sizes and applies changes straight away.

#### Network and downloads

- Use VPN — the Blocked by This Network card can retry that source through the VPN.
- Fit to Size — downloads pick the best copy under your size limit.

#### Sports

- Every sport — tennis draws, golf leaderboards, F1 weekends, cricket scorecards and team lineups.
- Where to Watch — broadcast networks for your region, and Choose Source searches their other names.
- Spoiler-free teams — hide one team’s scores and plays everywhere from its page.
- Watch from Kickoff — catch-up for a finished game starts at kickoff.
- Sports Bar — opens on Following and hides leagues with no games.

#### Profiles and tracking

- New device restore — Who’s Watching shows profiles arriving from iCloud, and restored profiles skip setup.
- Drop Show — on Next Up cards for every tracking service, with a Dropped Shows list.

#### Fixes

- Playback no longer refreshes Home and the title page behind the player.
- A playback error keeps the controls and offers Choose Another Source.
- Long source lists no longer make the player stutter.
- Xtream movie and series lists import in seconds instead of minutes.
- IPTV episodes no longer leave a second Continue Watching card that won’t open.
- AIOStreams bridge servers find sources again, and identical Tobacco Tie streams show once.
- “No Tobacco Ties Installed” no longer shows after switching profiles.
- Series missing from TMDB, or with extra provider episodes, list all their episodes.
- Creating a Cedar Household no longer crashes.
- Choose Source in sports opens the full player.

#### Known issues

- Silo can be added under Media Servers, but its copies can’t play yet.
- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-79)

### 1.0.0 · build 75 · 2026-10-26

October 26, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Live page — channels play inside the page beside a programme panel, with Right Now for live games, favourites on air and reminders.
- Watch page — details sit under the picture, with Episodes, Chapters and Sources tabs, cast and related titles.
- Blocked by This Network — when a network swaps a live stream for a web page, the player says so and quotes what the page said.
- When Resuming — choose Ask, Always Resume or Always Start Over for titles you have partly watched. Requested by pH_low on Discord.
- Theme Style — new looks for the whole app, chosen from Settings and free for everyone.

#### Live TV

- Playing channel — the channel playing in the Live page is marked on its logo in the guide.
- Country flags and sport icons — channel and category names can show flags and sport icons, with settings to turn them off.
- One-connection accounts — Cedar waits briefly for the provider to free the connection before trying another stream format.

#### Playback

- Grouped sources — the Sources tab and the Change menu group copies by source and sort by quality, size or Cedar's ranking.
- Subtitle placement — every lower position now sits at its own height, Left and Right stay on screen, and there is a Light weight, a Fine edge, a Light preset and a vertical offset.
- Next Episode continuity — the next episode stays close to the copy you were watching, including its release group, resolution and the language you heard.

#### Home and library

- Parallax hero — a Home hero style where the artwork trails your swipe.
- Server marks — with several servers of one kind, posters show a short mark for the server that has the title.
- Trakt charts — public Trakt charts can be added as Branches.
- Jellyfin libraries — large libraries load titles first and faster, and the Media Servers list is redesigned.
- PublicMetaDB Continue Watching — PublicMetaDB can supply Continue Watching and Next Up.

#### Sports

- UFC fight cards — fight nights show their full card, with fighter pages.
- Team and league search — find any team or league from one search in the Sports Bar.
- Sports sources — choose a game's stream from any Tobacco Tie live catalog.

#### Fixes

- The guide's times now stay matched to the programmes when you scroll sideways.
- Playing a channel in the Live page no longer keeps Cedar busy and slow.
- A Live category no longer flashes "No Channels" while it loads.
- MDBList as a tracking service now imports episodes, not only movies.
- The sports source list no longer spins forever after you back out of a stream.
- New devices in an iCloud household sync faster, and WeTrakr sync uses less of its daily limit.

#### Known issues

- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-75)

### 1.0.0 · build 70 · 2026-10-23

October 23, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Play on TV — send a movie or episode to your Apple TV from its menu, through iCloud. Cedar Remote and the Devices page are gone.
- Branch row designs — Marquee, VHS, Logo and Spine Numbers give any Branch row a new look.
- Sleep Timer — stop a video or Radio after a set time, or at the end of the episode or programme.
- Catalog bridge servers — servers that serve streaming catalogs over the Jellyfin API are recognised and browsed live, with rows that load as you scroll.

#### Home and Branches

- Next Episodes — choose whether next episodes appear in Continue Watching, on their own Next Up row, or not at all.
- Episode Heat Map — an optional series section that shows every episode at a glance, shaded by what you have watched or by rating.
- Channel logo cards — channels without artwork show their logo on a glass card.
- Wide View All — landscape groups and wide rows open into wide grids.
- Poster menu — a redesigned press-and-hold menu, with Play Options and Next Up grouped together.
- Hero Style — Match Home now follows your Home hero details.

#### Playback

- Cedar badges — a built-in badge pack shows resolution, HDR and audio in the player, with nothing to install.
- Jellyfin scrub previews — thumbnails while scrubbing, on Jellyfin servers that create trickplay images.

#### Sources and libraries

- WebDAV under Media Servers — WebDAV shares now sit with your media servers, and their passwords sync to your devices through iCloud.
- Source Settings — the separate Sources page is gone. Only Show Titles I Can Play is in Source Settings, and Home offers Add Playlist and Media Servers.
- Lighter Xtream syncs — series episodes load when you open a series, not during every sync.
- Connected Lists — paste a list link, search every connected service at once, and preview posters before adding.
- Source problems explained — when a source fails, Cedar says what probably went wrong and what to try.

#### Live TV, sports and DVR

- On Now — everything airing right now, by genre, from the Guide.
- Game Alerts — a notification before your teams play, set from the Sports Bar.
- Expiry Reminders — a reminder before an IPTV subscription runs out.
- DVR pairing — Apple TV pairs with your Mac DVR through iCloud, and DVR connections recover on their own.

#### Profiles and system

- Who’s Watching — Cedar waits until you pick a profile before connecting its accounts and sources.
- Search Settings — find any setting by name.

#### Fixes

- Signing in to Jellyfin on one profile no longer signs the other profiles out.
- Jellyfin-compatible servers that ignore change dates no longer re-read the whole library on every sync.
- Profiles can be deleted while household credentials are still downloading.
- Library Recently Watched keeps its titles after you mark something unwatched.

#### Known issues

- Watch Together (SharePlay) appears in the player options but is not ready yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-70)

### 1.0.0 · build 69 · 2026-10-21

October 21, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Home and Branches

- Branch Groups go deeper: hub rows inside folders, sagas and cinematic universes with their own logos, Cross With… to combine two folders, and new presets for Directors, Actors, World Cinema & TV, Formats and Awards & Festivals. Decades now reach back to the 1920s.
- Branches inside Branch Groups get the same Describe and full filters as standalone Branches, including keywords, people and several genres at once. Requested by neayhey on Discord.
- Describe a whole Branch Group, such as “a Halloween group for the whole family”, and Cedar builds its folders and Branches. Apple Intelligence on iPhone, iPad and Mac.
- Seasonal Groups: ready-made Halloween, Christmas & Holidays, Valentine’s Day and Summer Branch Groups.
- Each Branch Group now uses one card shape for all its folders.
- Sort, Hide Watched and Filters are combined into one menu on Branch pages.
- The Home hero can follow a saved Branch or one of its folders.
- New Home layouts: Cinematic, Detailed, Super Hero and Compact.
- Trakt smart lists appear in My Lists and can be added to Home.
- Media servers can add a Home row for each library.
- Hide Watched only hides series you have finished, not every series you started.
- When discovery is limited to playable titles, Trending, Genre and Service rows keep filling instead of showing one title, and Home explains the setting once. Reported by HungDaddy on Discord.

#### Posters and appearance

- Cedar Overlays Style: Default, Glass or Native, where badges sit flush with the poster as edge tabs and corner flags.
- Cedar Posters labels now vary per title, with new labels such as True Story, Hidden Gem, ’80s Classic and “X Saga”, and award labels like “2× Oscar Winner”.
- XRDB posters, with eight styles and no key needed.
- Watched Posters: dim watched artwork or show it in black and white.
- Pure Black for OLED screens in Settings › Appearance.
- Hero Style: detail pages can match a Super Hero Home.
- A simpler Cedar Posters editor, with saved styles in the style strip.

#### Playback

- Updated player engine with a rebuilt FFmpeg. Adds RealMedia (.rm/.rmvb), 3GP, Theora (.ogv), VobSub subtitles and DVD LPCM audio.
- More reliable live channels and catch-up on slow or busy IPTV servers.
- The player shows the selected badge pack for a stream’s resolution, HDR and audio.
- Picture in Picture hides Cedar while it floats and brings it back when you return.

#### Libraries, sources and tracking

- Large Plex libraries sync faster, and very large Plex, Jellyfin and Emby libraries no longer fail partway through.
- Each media server has a Tracking choice, so the server or Cedar records your plays without counting them twice.
- Tobacco Ties without streams are offered as Branches instead of joining Cedar Library.
- Tobacco Ties can use self-hosted http addresses, with a warning before install.

#### .cedar files and profiles

- Profile .cedar files: export a profile with the parts you choose, including sealed media servers and watch history, and import it on any device.
- Imported files keep your hero when they have none, and can set the profile photo and a source badge pack.
- Cedar now imports only .cedar files. Use the converters on the Cedar website for files from other apps.

#### Live TV and sports

- Program details show XMLTV artwork, cast and crew, ratings, premiere and last-chance flags, and audio and subtitle details.
- Follow leagues outside ESPN, starting with the Albanian Superliga. Requested by Para.192 on Discord.

#### Radio

- Artist stations from your listening history, played through Apple Music. Requested by mazzi526 on Discord.
- Radio rows on Home show favourite, recent and library stations with the current song.
- Each profile has its own Radio stations, and Kids profiles have their own approved list.
- Synced lyrics line up with what you hear.

#### Navigation, widgets and settings

- Complete German, Spanish, French, Brazilian Portuguese and Arabic translations.
- Cedar Link has been retired. Nearby profile copy, Cedar Remote and channel share links still work.

#### Fixes

- With Parental Controls on, the profile menu no longer opens Customize Navigation or profile settings without the PIN.
- A household Trakt connection that was replaced on another device no longer leaves tracking stuck; Cedar asks you to connect it again.
- Library’s Recently Watched row no longer disappears after Mark as Unwatched.

#### Known issues

- Media-server Live TV has no catch-up; Plex Live TV isn’t supported yet.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-69)

### 1.0.0 · build 68 · 2026-10-13

October 13, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Radio: stations by country and genre, synced lyrics and Shazam. Add it in Settings › Navigation.
- What Should I Watch in Search returns ranked picks you can save as a Home row.
- Jellyfin and Emby Live TV join Live TV, with lineups, multiview and Cedar DVR.
- Share and import .cedar setup files with passphrase-locked passwords, plus Strand, Xperience, Fusion and Nuvio imports.
- Detail pages: press and hold a section to reorder or hide it. New sections include Tagline, Themes and Box Office.
- Mark Segments sends intro, recap and credits times to IntroDB and SkipDB.
- Top 10 Charts, public MDBList lists and Sports Bar scores on Home.
- Faster Cedar Posters, with new styles, presets and per-title styles.
- Watched movies show Watch Again instead of Play. Requested by godzilladad on Discord.
- Guide: open past or upcoming programme details, or press and hold for more actions. Requested by mazzi526 on Discord.
- Custom Range release years, such as 1996–2003, for branches and custom channels. Requested by mazzi526 on Discord.
- Tobacco Ties: one login for several Cedar Library URLs. Requested by MrT on Discord.
- Faster HEVC live channel starts, and no more live audio stutter with Live rewind off.

## Fixes

- Decade filters show their real years behind UTC.
- Ambient channels stay out of Continue Watching.
- Poster labels no longer collide with badges.
- Closing a media-server channel releases its tuner.

#### Known issues

- Media-server Live TV has no catch-up; Plex Live TV isn't supported yet.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-68)

### 1.0.0 · build 65 · 2026-10-09

October 9, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Downloads can auto-fetch next episodes, save to several locations including external storage, and organize files for Plex, Jellyfin and Emby.
- Sports Bar (experimental) game pages add box scores, win probability, team stats and player details.
- My Taste Home: an optional Home filled with For You, Because You Watched and genre picks from what you watch, with “Why am I seeing this?” and Not Interested.
- Viewing Stats show your viewing time, genres and trends, synced across the profile’s devices.
- Hide genres you never want to see from Home, Search and Explore.
- Cedar works as its own tracking service, adds AniList and MyAnimeList, and shares tracking accounts with the profile’s household devices.
- Custom appearance adds soft light or dark background colours.
- Custom channel presets rebuild classic lineups like Saturday morning cartoons, retro networks and soap operas.
- Audio Boost lifts quiet dialogue without distorting loud scenes.
- Describe understands TV categories like soap operas and reality TV, networks, countries and topics, and tells you what it applied.
- Stream Tags in the source picker, with installable tag packs, source-type priority and an IMAX-first option.
- Live TV catch-up shows your provider’s full archive and plays reliably.
- The calendar shows the past week alongside the weeks ahead.
- Fixed brief player stutters during long playback.

#### Known issues

- Audio Boost is unavailable when AAC, Dolby Digital, Dolby Digital Plus or Atmos audio passes through unchanged.
- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-65)

### 1.0.0 · build 64 · 2026-10-05

October 5, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Cedar asks once per profile before downloading from a media server or Cedar Library; change it in Downloads settings.
- Sports Bar (experimental) adds a sport sidebar, calendar-style day navigation, and team pages with recent matches and rosters.
- Cedar Library now lives under Media Servers and holds all your Tobacco Ties.
- The Next Up shelf shows your next episodes; Continue Watching keeps only unfinished playback.
- Described Home branches understand star ratings, vote counts, year ranges and excluded languages, and highest-rated lists skip titles with very few votes.
- Expanded branches offer consistent All, Movies, TV Shows and, where available, Live TV tabs.
- The Home hero button says what it opens, such as Go to Series or Go to Channel.
- Choosing a source starts playback right away, and leaving the player returns to the details page.
- Simkl Mark Watched covers every episode of a show, and the Parental Controls PIN locks briefly after repeated wrong entries.
- Fixed poster badges overlapping the progress bar and spurious watched-state errors.

#### Known issues

- Sports Bar, Home DVR, Play on TV, Poster Studio and AI Search remain experimental.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-64)

### 1.0.0 · build 62 · 2026-10-03

October 3, 2026 · Released to External TestFlight for native Apple silicon Mac.

#### Highlights

- Sign in to Seerr with a linked Jellyfin, Emby or Plex account. Sessions renew automatically, and API-key sign-in remains available.
- Find anime subtitles in ZIP archives by episode filename and numbered range folders. Conflicting or ambiguous matches are skipped.
- Soundtrack results show a song once with the count of distinct episodes where it was identified, while saved discoveries are preserved.
- Episode matching handles split add-on catalogues and alternate season numbering while preserving successful lookups and provider filters.
- Manage named Live TV lineups and reorder channels or lineups using keyboard and pointer input.

#### Known issues

- Live TV lineup actions require a configured guide or source; episode matching depends on provider catalogue and guide metadata.
- Subtitle archives with conflicting or ambiguous episode names are intentionally not auto-matched.
- Seerr account sign-in requires a reachable Seerr server and an account from a supported connected service.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)
[Matching library source and platform relinking kits](https://github.com/CedarTV/cedar-tv-updates/releases/tag/apple-source-1.0.0-build-62)

### 1.0.0 · build 61 · 2026-10-03

October 3, 2026 · Released to External TestFlight.

#### Highlights

- Emby, Jellyfin and Plex setup now separates connection testing from saving and library loading, with a cancellable connection check, a 20-second deadline and clearer failure messages.
- Home restores cached account content more reliably and reduces repeated work when preparing Continue Watching, Next Up and Favorites. Detail pages can show their controls while optional artwork finishes loading.
- Ratings and reviews have a consistent layout, rating distribution when available, and native rating and review controls.
- Choose Cotton Candy, Paper Worlds, Vintage Cinema or Pixel Arcade artwork for Branch Groups and Browse Genres.
- Episode cards can identify a matching live broadcast and offer its channel above on-demand sources when the connected guide supplies clear episode information.
- Expanded episode menus include season download selection and confirmed watched/unwatched episode ranges. WebDAV library indexing and metadata handling have also been refined.
- Weekly timed recording rules are available in Home DVR. Playback and subtitle updates improve text shaping, line breaking and audio/stream handling.

#### Platform changes

- Media cards and interactive guide buttons gain native pointer highlighting with accessibility-aware motion.
- Ratings and reviews adapt to the window width and support keyboard dismissal.
- Shared connection, loading, library and playback fixes are included in the native Apple-silicon Mac app.

#### Known issues

- Some newer controls and help text still fall back to English.
- Home DVR, Play on TV, Sports Bar, Cedar Posters/Poster Studio, AI Search and newer account integrations remain experimental or in progress.
- Remote server connections still require a reachable server address. Router forwarding, NAT loopback and server/network configuration are not changed by this update.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 60 · 2026-10-02

October 2, 2026 · Released to External TestFlight.

#### Highlights

- Channel details use a softer white selection highlight, richer expanded programme information, and consistent artwork frames. Portrait posters stay fully visible against a blurred backdrop; credits, ratings, duration and episode details appear when supplied by the guide.
- Branch folders carry their logo and brand colours into the folder and its full-list pages, with clearer bundled logos and support for custom artwork.
- Playback and subtitle updates improve authored ASS styling, multilingual text, seeking, audio-track switching, and DVB/teletext subtitles.
- Live TV lineups can be created from a channel or programme and reordered alongside their channels. Settings and catalogue browsing include additional search and filtering refinements.
- Connected accounts gain Seerr sign-in options and additional anime tracking destinations. Subtitle archive matching and soundtrack discovery handle more naming variations and repeated results.

#### Platform changes

- Channel programme information adapts to the window width, with fixed artwork sizing and readable credits.
- Branch folder branding and playback/subtitle improvements are included in the native Mac app.
- Watching Now progress handles late duration updates and account changes more reliably.

#### Experimental and still in progress

- Anime account connections and newer Seerr sign-in methods are still being qualified against live accounts; provider coverage and account requirements vary. WeTrakr registration remains pending.
- Cedar Posters/Poster Studio, AI Search, Home DVR, Play on TV, Sports Bar and newer playback extras remain experimental or in progress.

#### Known issues

- Some newer controls and help text still fall back to English.
- DVR rule changes can leave previously scheduled recordings in place. Check and remove unwanted individual schedules.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 53 · 2026-09-29

Build 53 · September 29, 2026 · Released to External TestFlight.

#### Highlights

- Source selection: share a total result limit across providers or set a separate limit for each source. Maximum playback quality is respected, and episode lookup has additional fallbacks for empty responses and alternate season numbering.
- Home and details: improved artwork loading and detail presentation, actor and studio discovery, and an optional Scheduled Recordings shelf with programme times and recording status.
- Connected libraries: Sign In Again renews Plex, Emby or Jellyfin credentials while preserving the saved server and library settings.
- Live TV: separate priorities for programme guides and channel logos, optional provider-guide backfill, programme search, and improved HLS recognition and playback recovery.
- Tobacco Tie metadata: improved provider ordering and fallback for title information, artwork and episodes.

#### Platform changes

- Home DVR adds a menu-bar recording indicator and controls, Library recordings, and optional pairing through the same Apple Account and iCloud Keychain. Cedar must remain running to record.
- Download size and resolution limits, storage controls and browsing refinements; updates to offline playback and watch-progress synchronization.

#### Experimental and still in progress

- Cedar Posters and Poster Studio are experimental and still in progress. Opt in under Settings → Posters & Cards → Enhanced Posters → Cedar (Experimental) → On This Device. Edit portrait and landscape designs, ratings, labels, badges, title-specific styles and progress overlays with a live preview. Studio is off by default; turn it off to restore the previous native appearance.
- AI Search is experimental: describe a movie or show using your own Gemini API key. Requests use your Google quota or billing plan, and results may need refinement.
- TOP Posters, SubDL, SubSource, a configured Wyzie backend and PublicMetaDB activity/skip-marker integrations are optional and still being refined. Availability depends on your connections, provider coverage and plan.
- Home DVR, Play on TV, Sports Bar, My Channels, Quick Actions and post-play/skip/content-warning options remain in progress. Provider coverage and behavior vary by title, device and network.

#### Known issues

- DVR: pausing or deleting a recurring rule may leave already scheduled recordings in place. Check and remove unwanted individual schedules as well. If a DVR save fails, check the schedule again before relying on it.
- Artwork may occasionally remain blank after quickly leaving and returning to a card. Reopen the view to retry.
- Some newer controls and help text still fall back to English. Additional translation and device testing remain in progress.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 49 · 2026-09-25

Build 49 · September 25, 2026 · Released to External TestFlight.

#### Improvements

- Marking a title as watched removes its matching Continue Watching entry and old resume progress more reliably, including after a refresh or restart. Other episodes and later rewatches keep their progress.
- Cast, trailers, reviews and collection contents load as their sections come into view. Loaded sections stay available when returning from a person page.
- Live setup offers clear actions to add a Live TV source or create a custom channel, while keeping existing custom channels and saved Live collections accessible.
- Secondary controls over artwork and video use clear glass on supported systems, with a more opaque treatment when Reduce Transparency is enabled.
- The Live guide keeps its time axis above the channel list so the first channel rows remain visible.
- Download cards show queued, paused, active and failed transfers alongside completed downloads, with progress percentages when available. Open an unfinished card to manage its transfer.
- Completion and failure messages identify the downloaded title or episode. Movie download buttons also show progress.
- Portrait download cards use posters instead of episode stills or backdrops, while landscape episode cards retain episode artwork.
- Deleting downloads asks for confirmation, and download feedback stays within the active profile.
- Share and Choose Artwork are grouped in the detail page’s native More menu, with standard Mac toolbar controls.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)


### 1.0.0 · build 47 · 2026-09-24

Build 47 · September 24, 2026 · Released to External TestFlight.

#### Improvements

- Choose Artwork Language independently of metadata text for posters, landscape title art and logos. Missing artwork falls back to English, then language-neutral images where available.
- Library collection labels follow the selected interface language more consistently.
- Live TV channel pages bring programme information, upcoming schedules, favourites, alternate sources, reminders, recording and supported catch-up together. Watch Live always opens the current broadcast.
- Continue Watching retains progress when switching watchlist providers and handles temporary tracking connection failures more reliably.
- Mark as Unwatched clears old resume progress for the selected movie, episode, season or show without clearing unrelated progress.
- Cards show active rewatch progress without a conflicting completion checkmark or Caught Up label.
- Hero ratings retain existing provider scores during partial metadata refreshes and can reuse recently cached scores when a refresh fails. Ratings can update after the rest of the details appear.
- Home and Detail rating controls include nearby MDBList setup, simpler visibility controls and provider filters. Enabling ratings refreshes visible metadata without restarting Cedar.
- Browse channel schedules and programme actions alongside the refreshed ratings and artwork-language controls.

Programme actions depend on guide data and source capabilities. Artwork and ratings depend on provider coverage.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 44 · 2026-09-24

Build 44 · September 24, 2026 · Submitted for External TestFlight; Apple beta review pending. Not yet available to external testers.

#### Servers and tracking

- Plex, Jellyfin and Emby now synchronize resume positions and watched state, including manual watched changes and offline playback. Failed updates are saved for retry, and newer local progress is protected from older server data.
- Choose Original, 1080p, 720p or 480p playback quality and change quality during playback. Supported server conversions include audio and subtitle choices; availability depends on your server and account permissions.
- Jellyfin/Emby connections can browse servers that require separate catalogs, find matching titles on demand and offer distinct playable versions. Version selection retains your chosen file and filters explicit title-year or episode mismatches.
- Test a source with a bounded streaming speed check. Server library shelves and version handling are more consistent.
- Trakt and MDBList use activity changes to avoid redundant library refreshes. MDBList removal tracking and recovery handle older saved cursors, and Up Next continues beyond its former 100-show limit.
- Simkl adds OAuth V2 QR/device sign-in for new connections, premium custom-list browsing and statistics on request. Existing saved legacy connections keep their credentials, and unmatched anime can retain native Simkl/MAL identifiers.
- Trakt adds recommended and favorite list sources, hidden/dropped shows with restore controls, and movie, streaming-release and premiere calendar entries. MDBList adds official, recommended and external lists, popular catalogs and direct provider links where your account supports them.

#### Live TV and personal channels

- Choose a local live-rewind window up to 60 minutes and a storage allowance. Available rewind depends on the stream, free storage, and device power/thermal conditions.
- DVR recurring rules are evaluated by the Home service without keeping the guide open. Recording conflicts use the configured concurrent-recording capacity.
- Search channel results now include the currently airing program, guide timing and provider label, with a clear fallback when no event is scheduled.
- My Channels uses whole-title setup, editable automatic builder rules and simpler Channel Options. Channels open the normal player directly, with Retry and Open Guide available if a source fails.
- Custom-channel schedules reuse cached series metadata and load upcoming episodes incrementally instead of expanding an entire series up front.

#### Playback and navigation

- The in-player guide has its own top-row button. Playback Options adds an optional Stats for Nerds overlay with the playback, network and device measurements available from the current player.
- Initial rating/content advisories use clearer category rows and corner shading, wait for controls to fade, and preserve readable accessibility presentation. Playback statistics wait until the advisory clears.
- Switching profiles preserves saved navigation layouts and opening destinations, including Sports Bar, instead of replacing them with defaults.
- Refined Quick Actions tiles and Library collection-picker icons, with accessible transparency and motion fallbacks.

#### Offline downloads

- Download quality can use an existing smaller server copy or request a supported conversion. Converted videos are saved as complete offline files, with storage checks, preferred track selection, retry and cleanup.
- Keep Cedar open while a server conversion downloads. Paused conversions restart from the beginning; ordinary direct-file downloads keep their existing background behavior.

#### Mac improvements

- Import EDL or JSON commercial markers from a recording’s menu on the Mac DVR host. Marked recordings offer manual Skip Commercial during playback on connected Cedar clients.

#### Availability and limits

Server conversion, premium lists and direct provider links depend on the connected service and account. Native Simkl/MAL IDs preserve unmatched anime; they do not supply a playable metadata match. My Channels, Sports Bar and the newer experimental playback features may still need adjustment. Commercial skipping uses imported markers; automatic commercial detection is not included.

[All release notes](https://cedartv.github.io/cedar-tv-updates/releases/) · [Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 43 · 2026-09-23

Released to External TestFlight.

- Sports Bar in Library: follow leagues and teams, browse past and upcoming games around Today, and open scores, available statistics, standings and rosters. Game selection looks for matching programmes in your connected guides.
- Quick Actions branches: add Random Episode, Random Movie, Random Show, Recently Added and Recently Watched tiles, with optional Continue Watching, Watchlist and Favorites. Random Movie and Random Show open details; Random Episode uses your usual source selection.
- My Channels: build a personal channel from movies and series, choose All Episodes, Next Unwatched or Latest Episodes, preview the schedule and adjust estimated runtimes. New channels keep story order by default.
- My Channels guides and playback share the same persistent schedule. Join the current programme, play from the beginning, or return to the live channel; refreshes preserve the programme already on air.
- Sports Bar, My Channels, Quick Actions, and the new post-play, skip-timing and content-warning options are experimental. Coverage and behavior may vary by source, title and device; some things may still need adjusting.

### 1.0.0 · build 41 · 2026-09-17

Released to External TestFlight.

- Mac Home now uses the same core-first hero loading path as iPhone and iPad.
- Disabled hero ratings and trailers no longer trigger optional loading; title artwork resolves before text fallback.
- Improved Home hero logo lookup, including original-language artwork when the initial metadata has no title image.
- Updated cached hero metadata so previously missing logos can be resolved again.

### 1.0.0 · build 40 · 2026-09-17

Released to External TestFlight.

- Streaming-service folders now browse independently of your country, including HBO Max, Hulu and Peacock. Where to Watch remains region-specific.
- Corrected regional provider matching for Prime Video and Disney+, and expanded the generic Paramount+ catalogue to include its direct subscription plans.
- Artwork titles wait for the enriched image before falling back to text, avoiding plain-text-to-logo swaps.
- Added an optional Enhanced Landscape Artwork setting under Better Posters, with available metadata and remaining-episode labels. It is off by default.

### 1.0.0 · build 39 · 2026-09-16 · testflight

Build 39 · 2026-09-16 · Released to External TestFlight.

#### Changes since build 38

- Series completion distinguishes Caught Up on ongoing shows from completed checkmarks on ended shows; partially watched series no longer appear complete.
- Global completion styles also apply to detail episode selectors and the in-player episode browser.
- Playback hides app navigation controls consistently across entry points.
- Copy Profile identifies duplicate source IDs, credential references, settings keys, branches or shelves instead of a misleading encryption error.
- Improved recovery when live streams deliver no initial data and reduced unnecessary startup waiting for qualifying HEVC streams.

Copy Profile diagnostics identify the failing check; they do not automatically repair duplicate profile data.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)


### 1.0.0 · build 38 · 2026-09-16

Build 38 · 2026-09-16 · Released to External TestFlight on Mac.

#### Changes since external build 34

- Added global Cedar Overlays in Settings → Posters & Cards: customize Next, new-episode, playback-progress, series-progress and completion indicators with optional Liquid Glass capsules.
- Added grouped overlay controls and an Inception preview with portrait artwork and Home-style landscape artwork.
- Made poster captions, alignment, artwork, watched markers and branch presentation more consistent across Home, Library and collection screens.
- Improved Favorites for movies, series and Live TV, with centered channel logos and more complete collection browsing.
- Connected lists now show one card per series instead of repeating individual episodes.
- Feature-style artwork waits for the selected image instead of briefly showing another backdrop.
- Remembered-source labels now identify the selected release instead of marking every source from the same provider; source-picker filters are easier to read.
- Improved initial Search content loading and restored bundled rating icons on Critic cards.
- Fixed navigation reorder persistence and detail artwork with Reduce Transparency enabled.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2)

### 1.0.0 · build 34 · 2026-09-15

Build 34 · 2026-09-15 · Released to External TestFlight on Mac.

#### Changes since external build 31

- Fixed Trakt and MDBList list previews and saved Home branches failing to load.
- Removed the duplicate back arrow when browsing Connected Lists.
- Made All Platforms folder-browsing choices apply throughout a Branch Group while retaining explicit platform overrides.
- Improved spacing for Connected List account, title and help text in branch editing.
- Made Folder Preview match Home artwork, tile shapes and title visibility, including bundled studio and custom covers.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2).

### 1.0.0 · build 31 · 2026-09-15

Build 31 · 2026-09-15 · Released to External TestFlight on Mac.

#### Changes since external build 28

- Add Home branches from Trakt and MDBList personal, liked and public lists, with URL lookup and a preview before adding.
- Add provider-specific watchlists from Trakt, MDBList and SIMKL, plus supported collections and enabled Plex, Jellyfin and Emby libraries.
- Keep list sources independent of the selected tracking service, preserve provider order by default, and show retryable errors when a list cannot refresh.
- Improve shared household tracking renewal and recovery across devices, and make Trakt sign-in more resilient when returning from the browser.
- Improve profile-scoped media-server login restoration and separation between profiles.
- Correct playback seek recovery handling and prefer main dialogue over descriptive/commentary tracks when automatically selecting audio.
- Update playback and artwork dependencies.

#### Household tracking upgrade

Update household devices before replacing a shared tracking connection. Reconnect once on one updated device, then use Share Connected Account for the fresh connection. Older builds cannot read the new shared connection format.

[Join TestFlight](https://testflight.apple.com/join/4A7sZ4q2).


### 1.0.0 · build 29 · 2026-09-14

Available to internal TestFlight testers only on iPhone, iPad, Mac and Apple TV. External testers remain on build 28.

#### Changes

- Updated AetherEngine to 6.86.0, retaining Cedar's custom playback, subtitle and PiP integration.
- Updated FFmpegBuild to 3.3.0, with framework debug symbols for better playback crash diagnostics. FFmpeg remains 8.1.2.
- Updated Kingfisher to 8.12.0 for image lifecycle and download-priority fixes.

#### Testing

Apple Debug and Release builds passed, along with automated playback bridge, artwork and focused engine regression tests. Please test seeking/resume, live pause and return to live, subtitle delay, audio switching, supported HDR/Dolby Vision/Atmos equipment, PiP where available, and poster loading while scrolling. Physical-device coverage remains the purpose of this internal build.


### 1.0.0 · build 28 · 2026-09-14

Build 28 · September 14, 2026 · External TestFlight rollout.

Available to Cedar External testers.

#### Changes

Reconciles changes since external build 24.

- Platform-specific Home branches with shared All Platforms editing, independent ordering/visibility, and new branches added at the bottom.
- Poster styles, global title visibility and depth controls, Critic rating-source selection, service icons, and depth on company/branch-group artwork.
- Simpler Library section setup, media-server connections and consistent settings navigation actions.
- Mac-specific navigation layout and previews, with native desktop settings conventions.
- Canonical media links open directly in the configured navigation workspace. Media sharing supplies title/year and poster metadata where supported by the native share service.
- Explicit episode selections survive account progress refreshes.

Please test startup/profile switching, per-platform branch changes, poster settings, Library/media-server browsing and playback. On Mac, also test window resizing, navigation customization and keyboard controls.


[Join Cedar TestFlight](https://testflight.apple.com/join/4A7sZ4q2). Availability is subject to Apple processing and beta review. Android releases are unchanged.


### 1.0.0 · build 24 · 2026-09-13 · testflight


Build 24 · September 13, 2026 · Available to external TestFlight testers.

#### Settings

- Combined detail-page and episode display options.
- Moved Content Titles to Home Screen & Branches.
- Joined tracking, watchlist and favorite preferences with Connected Services.
- Standardized metadata/artwork service credential pages, with status and included/public access clearly shown.
- Put metadata language, source preference, enrichment and poster options directly on Metadata & Artwork. Advanced field routing and rating icons remain separate.

#### Browsing and playback

- Includes guided Plex sign-in, source-based Library branches and poster calendar browsing from the internal builds since the previous external release.
- Improved source resolution and audio-language labels, including styled provider text and filename evidence. Source Details shows the complete language list and availability information.
- System audio preference follows system languages; explicit source-default selection remains available. Regional language codes are matched consistently.
- Improved source-loading progress and buffered VOD timeline feedback.
- Cached hero metadata can bypass unnecessary credential reads. Initial hero presentation no longer waits for optional episode/account enrichment.

#### Mac

- Includes batched household credential reads for profile startup, cached Home presentation, native detail controls and player refinements.
- Left/Right keys switch live channels when the player is active; guide navigation and Option-arrow seeking retain their own behavior.

#### Please test

Check settings search and saved preferences after updating, source language/quality labels, audio selection, Home and Library browsing, Plex, calendar navigation, playback, subtitles and live guide tuning. Existing data should remain available. Network-dependent metadata and missing provider artwork are not guaranteed to resolve instantly.

### 1.0.0 · build 22 · 2026-09-13 · testflight


Build 22 · 2026-09-13 · Internal TestFlight build.

#### Home loading and artwork refinement

Improved Home launch, artwork loading, metadata enrichment and poster progress updates. Cached content remains usable while refreshed content is prepared.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 21 · 2026-09-12 · testflight


Build 21 · 2026-09-12 · Internal TestFlight build.

#### Mac startup and shared regression update

Internal regression coverage included profile selection, Home, credentials, playback, and the poster calendar. The Mac credential batching change does not alter iOS or tvOS reconciliation.

Profile startup batches household credential reads and removes a redundant routing count query. This requires no schema migration. Also includes Mac player, Hero picker and Liquid Glass refinements.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 20 · 2026-09-12 · testflight


Build 20 · 2026-09-12 · Internal TestFlight build.

#### Poster calendar and live guide refinements

Added poster-based calendar browsing with release counts, day selection, month navigation and Today. Selecting a channel in the player guide changes playback without the directional slide animation.

Left/Right keys switch live channels in windowed and fullscreen playback, without retuning while browsing the guide or player panels. Option-arrow seeking remains unchanged.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 19 · 2026-09-12 · testflight


Build 19 · 2026-09-12 · Internal TestFlight build.

#### Faster cached Home on Mac

Cached Home content remains visible during refresh. Hero enrichment no longer blocks the first display, and profile changes keep cached content isolated. The first completed load seeds the Home cache.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 18 · 2026-09-12 · testflight


Build 18 · 2026-09-12 · Internal TestFlight build.

#### Home browsing and poster focus

Internal regression coverage included Home, Library, branch grids, navigation, sign-in and playback. Existing libraries and settings are retained.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 17 · 2026-09-12 · testflight


Build 17 · 2026-09-12 · Internal TestFlight build.

#### Source-based Library branches

Library presents horizontal source branches with title previews, server/service identity and access to the full catalog. Customize controls source order, hidden sources and source-card choices separately from Home branches.

Home, Library, Live and Search have visible navigation labels and one Settings action. Destination-specific menus and search controls leave the toolbar when switching away.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 16 · 2026-09-12 · testflight


Build 16 · 2026-09-12 · Internal TestFlight build.

#### Guided Plex sign-in and Library customization

Added guided Plex sign-in and server selection, with manual setup retained. Plex server-directory lookup handles HTTPS IP certificate mismatches. Refined Library destination rows, empty shelves, file sources and customization previews.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 15 · 2026-09-12 · testflight


Build 15 · 2026-09-12 · Internal TestFlight build.

#### Internal regression snapshot

Internal validation covered startup, source setup, Home and Library, the live guide, subtitles, playback controls, and saved profiles/settings. The archived notes do not identify a separate feature delta for this build.

This historical entry records the internal build; it does not imply that this build was distributed externally.

### 1.0.0 · build 14 · 2026-09-10 · testflight


Build 14 · September 10, 2026 · Available to external testers on TestFlight.

#### Subtitles and playback

- Fixed add-on subtitles that appeared selected without rendering. Off, changing tracks, seeking and retrying failed downloads now keep selection and captions consistent.
- Preferred languages and release-match evidence are ranked before the result limit. Compact subtitle choices use language and a number when needed, with Forced/SDH details; file and episode names stay out of the selector.
- Added finer subtitle timing up to three minutes earlier or later, remembered locally for each profile, video and subtitle. Sync by Line supports a heard-line capture or paused position. Align with Embedded can suggest an undoable fixed offset when enough matching dialogue is available.
- Added a full-height TV Guide over continuing playback, with playlist/category selection, pinned Recently Watched and Favorites, and a one-hour timeline. Choosing another channel retunes the existing player.
- Live Sources now looks for matching station alternatives, including quality and backup variants, and labels the channel and playlist.
- Skip Intro and Next Episode use native Liquid Glass on supported Apple systems, rest lower in the player, and move above visible transport controls.

#### Details and ratings

- Fixed collection navigation retaining another movie's clearart title. Artwork results now belong to the selected movie and load request.
- Movie collections display earliest release first, using the full release date. The label says Release order; in-story chronology is not supplied.
- Simplified the rating prompt to a small How was it? panel with ten stars and Cancel / Rate actions.

#### Profiles and setup

- Add and manage profiles from Who's Watching, including installations with one profile. A new profile chooses its name/avatar and starts independent setup that can resume after restart.
- Refreshed the welcome screen with bundled poster artwork and a clearer setup action. WebDAV and Plex/Emby/Jellyfin setup open their dedicated connection screens, and Home preview artwork stays bounded.
- Fixed a household invitation callback crash, improved first-share migration ordering, batched credential cleanup during profile deletion, and retained profile refreshes arriving during an existing refresh.

#### Mac

- Improved source-panel contrast over video, including the Playing row.
- Added the missing push entitlement for CloudKit delivery and fixed household reconciliation failing on protected legacy Keychain entries without changing their permissions.
- Sync-status rows expose separate, current accessibility values instead of one combined stale reading.

#### Please test

Test add-on subtitle selection, Off, alternate releases and timing after a seek; browse collections rapidly; open the guide, change playlists and tune a favorite; create a profile and resume its setup; and try the compact rating prompt.

Subtitle releases from different cuts can still require another release; fixed-offset alignment cannot repair inserted or removed scenes. Existing CloudKit throttling/backlog recovery and translation gaps are not certified as resolved. Physical-device volume/PiP interruption and broader hardware/accessibility qualification remain release checks.

### 1.0.0 · build 13 · 2026-09-09 · testflight


Build 13 · September 9, 2026 · Available to external testers on TestFlight. Availability verified September 10, 2026.

#### Changes

NEW: Add a TV Guide Home branch with Recently Played, Favorites or a saved custom lineup. Choose its title, visible row count and time window; See All keeps the same channel source. Empty guides show setup guidance.

ARTWORK: Studio and streaming-service cards are bundled, with centered logos and brand-colored backgrounds. Compact and large-screen artwork are packaged separately.

LAYOUT: Branch Group poster spacing now matches Home. Live TV Continue Watching no longer casts dark shadows into the gaps between posters.

#### Testing

PLEASE TEST: Add/edit each guide source, change rows and hours, verify lineup order and empty states, open See All, select a current program and test reminders/catch-up where supported. Check bundled cards, poster spacing and navigation.

Known limitations: Prior CloudKit backlog recovery, translation gaps and broader hardware/accessibility qualification remain open. Provider playback and all-device visual checks are not comprehensively certified.

### 1.0.0 · build 12 · 2026-09-09 · release-candidate


Build 12 · September 9, 2026 · Beta release candidate

#### Changes since build 11

- Household & Sync brings Apple household sharing, invitations, status and device controls together. Household discovery refreshes as iCloud imports arrive and shows initial download progress.
- Replaying unchanged household profiles no longer creates new journal mutations. Copying a profile to Android is a one-time transfer and does not establish ongoing relay sync; existing links remain available under Advanced Transfers & Links.
- Connected libraries share in-flight refreshes, briefly reuse successful snapshots and refresh individual servers explicitly. Library badges and ordering reuse a prepared index.
- Home bounds concurrent discovery work and updates affected add-on shelves without restarting unrelated shelves.
- Metadata and service caches do less maintenance on each hit, have bounded disposable entries and coalesce purgeable writes.
- Network responses are assembled in chunks; oversized downloads stop during transfer. Immediate playlist import reuses its validated download and batches category registration.
- Catalog ordering and expired-guide cleanup use additional database indexes. Existing catalog contents and query behavior are retained.
- Bitmap subtitles reuse unchanged layers, and diagnostics reuse their redaction patterns. Original hero and clear-art quality is preserved.

#### Mac details

- Download progress updates avoid repeated full-list reloads. Existing organized media-library destinations and native Mac controls remain.
- DVR scheduling reacts to deadlines and changes; export maintenance uses pending work and retry timing instead of repeatedly scanning idle history.
- System Now Playing artwork uses the shared image pipeline; bitmap subtitles retain their existing imagery and placement.

#### What to test

Check scheduled recording/edit/cancel, sleep/resume, disconnected export folders and retries, signed-app credential migration, native controls, long playback and subtitles. Also test profile switching, offline/error recovery, media-server refreshes and one-time Android copies.

#### Known limitations

Existing CloudKit export backlogs/private-shared zone problems are not automatically repaired. Production-cloud convergence, sustained physical-device media/output compatibility and large-library performance still need validation. Some Apple translations and wider TV/iPad UI test coverage remain incomplete. The mobile hero follow-up fixes require fresh physical visual confirmation. No overall FPS, battery or startup percentage improvement is claimed.

Apple controls beta processing and external review. This candidate is not an App Store release; availability is recorded separately from upload completion.

### 1.0.0 · build 11 · 2026-09-09 · release-candidate


Fewer unnecessary iCloud writes, improved Next Up loading, and clearer sync diagnostics. Organized download destinations preserve existing files.

#### Improvements
- Organized media-library folders can be the sole download destination, with movie/season naming and subtitle sidecars. Existing downloads and exports are preserved.
- Reduced unnecessary iCloud writes and Home reloads when saved profile values have not changed.
- Released obsolete database read snapshots to reduce checkpoint contention.
- Overlapped Next Up metadata lookups and reduced unnecessary episode enrichment.
- Improved artwork network-failure handling and repair diagnostics.

#### Please test
- Select a profile, leave Home idle, then background and reopen Cedar. Check Home stability and sync status.
- Verify Next Up episode selection and artwork.
- Select an organized download destination, download a movie/episode with subtitles, relaunch, and reconnect an external folder. Confirm files are preserved and the chosen destination remains correct.
- Check playback, source selection and settings on iPhone/iPad, Apple TV and Mac.

#### Known issue

iCloud sync: iCloud exports can still be throttled and repeatedly retried by the system. These changes reduce new writes but do not claim to fix the existing CloudKit backlog or retry behavior. Please include device/OS and time of occurrence in feedback; do not send credentials or private media URLs.

### 1.0.0 · build 10 · 2026-09-08 · testflight


Editable native connection forms, automatic media-library copies, improved DVR organization, and a cleaner changelog.

#### Improvements

- Native source-picker and Downloads panels. Connection editors now have editable fields, wider sheets, and visible Save/Cancel.
- Optional automatic copies of completed downloads into movie and season folders, with available metadata IDs and subtitles. Pending copies survive drive disconnection and are protected from cleanup.
- Rate Cedar opens the App Store review page directly.
- Changelog highlights the installed build and collapses other versions. Apple TV retains QR links and remote-friendly expansion controls.
- Home DVR scheduling preserves explicit and XMLTV season/episode numbering. The recording Mac exports identified movies and episodes into media-server folders; unidentified broadcasts remain under Recordings.

#### Please test

- Verify source setup, playback, settings navigation and household remote control.
- Test library folders after relaunch and drive reconnection, export retries, and movie/episode matching in your media server. Refresh guide data to capture episode numbering formats. Existing exports are not renamed or overwritten.

#### Known limitations

- Commercial detection and watch-while-recording are not included.
- Signed folder-access and real-server scanning need device testing. Previously documented Mac household CloudKit-zone and legacy-Keychain migration limitations remain.

### 1.0.0 · build 9 · 2026-09-08 · testflight


Native Mac settings and playback menus, fewer Keychain prompts, and cleaner connection sheets.

#### What changed

- Onboarding posters are stationary, fill the window edges, and use a 12-degree angle.
- Settings now use native grouped forms, switches, pop-up menus, and value rows while retaining custom previews and editors.
- Playback options, audio, and subtitles use native menus. Controls stay visible while a menu is open.
- Media-server connection rows no longer have an extra blue button background.
- Source selection and download-location sheets have usable minimum dimensions.
- New credentials use the data-protection Keychain. Accessible older credentials migrate without password dialogs; restricted older credentials may need reconnection.
- Cleaned up add-on refresh and credential-sync compiler warnings while preserving legacy Keychain prompt suppression.

#### Testing notes

- Existing Mac household libraries with records split across private/shared CloudKit zones are not automatically repaired.
- Signed-app migration of restricted legacy Mac credentials still needs real-device validation.
- Phone-remote artwork and seeking still need verification during real TV playback.

This is a TestFlight build, not an App Store release.

### 1.0.0 · build 8 · 2026-09-08 · testflight


Local playback preferences, clearer iCloud status, and household migration ordering improvements.

#### What changed

- Removed touch-only player guidance and unavailable settings search entries.
- Hardware, installed-player, and touch-control preferences stay on each device. Languages and episode behavior remain shared.
- Clearer iCloud sync errors and progress, plus corrected household migration ordering.

#### Testing notes

- Check artwork loading and seeking during real playback; authenticated phone-to-TV connectivity was verified while idle.
- Some existing Mac household libraries with records split across private/shared CloudKit zones still cannot export. This build does not automatically repair those libraries.

This is a TestFlight build, not an App Store release.

### 1.0.0 · build 7 · 2026-09-08 · testflight


Build 7 · 2026-09-08

#### What changed

- Added direct artwork-gallery links that staged an avatar or badge pack in Cedar for explicit confirmation after startup or onboarding.

#### Release status

Available through TestFlight for eligible testers; this is not an App Store release. Status checked September 9, 2026.

### 1.0.0 · build 6 · 2026-09-08 · testflight


Build 6 · 2026-09-08

#### What changed

- Corrected the installed Mac application name to Cedar, including the app bundle and executable. This addressed the TestFlight review rejection of Mac build 4; build 5 had retained the old name.

#### Release status

Available through TestFlight for eligible testers; this is not an App Store release. Status checked September 9, 2026.

### 1.0.0 · build 5 · 2026-09-08 · release-candidate


Build 5 · 2026-09-08

#### What changed

- Blended hero backgrounds smoothly between titles and expanded Settings search with corrected destinations.
- Added Mac Picture in Picture and downloads. Cedar must remain running during Mac downloads.
- Added Save to Media Library for completed downloads, with organized names, available subtitle copies and protection for existing files. Export copied the original file without transcoding.

#### Release status

Processed successfully. External TestFlight availability is not confirmed for this build; it is retained as a historical release candidate. Status checked September 9, 2026.

### 1.0.0 · build 4 · 2026-09-08 · expired


Build 4 · 2026-09-08

#### What changed

- Fixed watched episodes in Search → Recently Viewed opening an invalid detail target. Episode cards opened their parent series while retaining history identity and episode progress.

#### Release status

Expired. Mac build 4 was rejected in beta review for its installed application name; the correction shipped in Mac build 6. Status checked September 9, 2026.

### 1.0.0 · build 3 · 2026-09-08 · release-candidate


Build 3 · 2026-09-08

#### What changed

- Updated the interface and source terminology to Tobacco Ties while retaining compatible import formats.
- Detail trailers used recognized YouTube links; retired trailer-provider settings were removed.
- Updated detail, playback, guide, pairing and Home presentation.
- Some revised strings still fell back to English. Physical-device playback, pairing, sync and accessibility acceptance remained open.

#### Release status

Processed successfully. External TestFlight availability is not confirmed for this build; it is retained as a historical release candidate. Status checked September 9, 2026.

### 1.0.0 · build 1 · 2026-09-07 · release-candidate


#### Highlights

- Organize and play authorized personal media in a native Mac app.
- Import supported playlist and guide files through Finder, drag and drop, and sandboxed file access.
- Customize Home branches and shelves for favorites, recent titles, live channels, guide data, and provider collections.
- Resume playback, choose audio and subtitle tracks, use system media controls, and hand off to an external player where offered.

#### Private by design

- Keep credentials in Keychain and library data local by default.
- Optionally sync profiles through private iCloud data, Cedar Household, or end-to-end encrypted Cedar Link.
- Use Cedar without advertising, cross-app tracking, or a required Cedar account.

#### Release status

This is the version 1.0.0 build 1 release candidate. It is not yet an App Store release.

## Android TV, Google TV and Fire TV

### 1.0.0 · build 102 · 2027-01-01

January 1, 2027 · Early beta for Android TV and Google TV.

#### Highlights

- Live TV Setup — Choose the countries, languages and channels you watch. Cedar sorts your playlist into those categories and keeps copies as backups.
- Hidden Genres — Hide Anime, or any other genre, from Home, Search and Explore.
- Winter theme — A dark blue theme with snow, plus a preview of every theme in Settings.
- More live channels play — Channels whose providers rely on session cookies should now play instead of failing.

#### Appearance

- Theme per profile — Each profile keeps its own theme, and Custom colours now apply.

#### Privacy

- Profile transfer error reports — If a profile transfer fails, Cedar automatically sends its staff a private, redacted error log. The privacy text in Cedar now says so.

#### Fixes

- Copying profiles to Android TV — Profiles with duplicate playlists no longer fail with “Failed requirement”, and your hidden genres come across too.

#### Known issues

- Google Drive on Android TV — Google Drive is not available on Android TV in this build. You can still connect a Dropbox folder.
- DTS:X and DTS Express on Android TV — Cedar’s audio decoder doesn’t support DTS:X or DTS Express. Try another audio track if you hear no sound.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/) · [Install on Android TV](https://github.com/CedarTV/cedar-tv-updates/releases/latest/download/Cedar-TV.apk)

### 1.0.0 · build 101 · 2026-12-29

December 29, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Easier My Channels — Start from a suggestion, a rule or your own picks. The editor opens on a preview, and each channel has its own page to watch, edit or duplicate it.
- Channels keep playing — When a source fails or sends a placeholder video, My Channels tries another source before moving on to the next program.
- Your lists in Library — A new Lists button gathers your Cedar, MDBList, Trakt and SIMKL lists. Hold a list to show it in Library, or show them all as My Lists.
- Rotating Branch artwork — Premade services, sagas, genres, studios and networks can change backgrounds using their own titles, from every six hours to monthly. Your custom images stay.

#### My Channels

- Smarter descriptions — Asking for game, quiz, dating, talent, panel, variety or court shows, or sitcoms, now finds real ones. Recreate existing game show and sitcom channels to update them.
- Better schedules — Daily shuffle changes every day without splitting multi-part stories, and Movie Night plays movies only from 7 PM to midnight.
- Fewer surprises — Cedar rebuilds the lineup when you change a filter, warns about empty time blocks and asks before discarding your edits.

#### Search and Now Playing

- Clearer search — Search tells you when a provider is unavailable and lets you retry it without losing other results. Empty music categories offer Show All Results.
- Episode numbers in Now Playing — The system’s Now Playing card includes the season and episode number with the episode title.

#### Android TV navigation

- Back keeps your place — Leaving with Back sends Cedar to the background, so reopening returns you to the same page. Audio stops, and PIN-locked profiles still ask for the PIN.

#### Performance

- Faster behind the scenes — Matching games to channels, ranking subtitles, looking up watch status and cleaning up artwork all take less work.

#### Fixes

- Next Episode on Android TV — Next Episode now appears for IPTV, media server and Tobacco Tie episodes, including when you start from Home or finish a season.
- Copying profiles to Android TV — Profiles with MDBList branches no longer fail with “Invalid list identifier”, and one unreadable channel no longer stops the whole copy.
- Search filters on Android TV — Pressing Down now works from every filter, not just the first one.

#### Known issues

- Google Drive on Android TV — Google Drive is not available on Android TV in this build. You can still connect a Dropbox folder.
- DTS:X and DTS Express on Android TV — Cedar’s audio decoder doesn’t support DTS:X or DTS Express. Try another audio track if you hear no sound.

### 1.0.0 · build 100 · 2026-12-27

December 27, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Night Mode & audio delay — Soften loud scenes with Light, Medium or Strong Night Mode, and keep per-output audio sync adjustments.
- Auto-skip outros & credits — Automatically skip episode outros and movie end credits while keeping post-credits scenes intact.
- Advanced source filtering — Exclude CAM and telesync releases, restrict allowed video codecs, and configure preferred or blocked release groups and regex rules.
- Subtitle & picture tuning — Hide hearing-impaired (SDH) sound descriptions, use custom subtitle fonts, and enable video debanding.
- MDBList management & release alerts — Create and manage MDBList lists directly in Cedar, and get notified when followed episodes air.

### 1.0.0 · build 99 · 2026-12-26

December 26, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Faster Live TV guide and EPG — Switching Live TV categories reuses cached channel indexes instead of rebuilding them from SQLite, slim grid queries load much faster, and unchanged XMLTV guides skip re-importing completely.
- More reliable Cedar Sync — Cross-device sync now compresses larger profiles automatically, avoids rate-limit interruptions across multi-device households, pulls before pushing so an oversized record never blocks updates, and cleanly leaves a group from Settings.
- Set Up with Your Phone — Scan a code to add a Live TV provider, Tobacco Tie, Jellyfin, Emby or WebDAV share by typing on your phone instead of the remote while on the same network.
- Guide synopsis — The top of the Live TV guide now describes the programme you’re focused on, not just what’s airing now, so you can read about later shows without opening them.

#### Cedar Sync

- Smarter polling and backoff — Background sync now polls on a gentler schedule with jitter, coalesces playback progress checkpoints, and honors server cooldowns so households with several devices stay well within limits.
- Clean Leave Group and clear status — Leaving a sync group removes the device on the relay before clearing local credentials, and sync errors or cooldowns now surface directly in Sync settings.
- Pair with a QR link — Opening a Cedar Sync pairing link jumps straight to the Join screen with your 10-character code filled in.

#### Fixes

- Tracking account sign-in stability — Excluded personal Trakt, Simkl and MDBList OAuth tokens from profile transfers and sync so refresh-token rotation cannot sign other devices out, while keeping explicit shared tracking intact.
- Cleaner sync conflict options — Removed the inactive Settings Priority picker from Cedar Sync setup.

#### Known issues

- Google Drive — Google Drive is not available on Android TV in this build. You can still connect a Dropbox folder.
- Cedar’s audio decoder doesn’t support DTS:X or DTS Express. Try another audio track if you hear no sound.

### 1.0.0 · build 98 · 2026-12-25

December 25, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Pause screen — Pause a movie or episode for eight seconds to see its logo, synopsis, time left and finish time over artwork. Press Play to carry on, or anything else to return to the frame you paused on. After five minutes it dims to protect your screen; turn it off in Playback settings.
- Auto Sync subtitles — Fix a downloaded subtitle that’s out of time from the subtitle menu. Cedar matches it to a subtitle inside the video, in any language, and you can undo it.
- Skip Intro from chapters — Files with chapters named Opening, Recap or End Credits now power Skip Intro, Skip Recap and Up Next when no other timing is available.
- Automatic updates — Cedar can download a new version while closed, then ask you once on Home to install. On Android 12 and later it can finish without a second prompt, with download progress and build numbers. Turn off Download Updates Automatically in Notifications settings to check manually.

#### Live TV and playback

- Channel up and down — Changing channels in the player now works when you opened the channel from Home, Search or Sports, or when a guide filter hides it. The channel buttons on your remote work too.
- Match Frame Rate — Interlaced channels ask for 50 or 60 Hz so sports keep their full motion.
- Audiobooks — Pick up a book after a break and Cedar steps back 10 seconds after a minute, 20 after ten minutes, or 30 after an hour, even after Cedar has been closed.

#### Fixes

- Screensaver — With Remove Animations turned on, screensaver artwork stays still.
- Media controls — Skipping songs after watching a video or listening to Radio takes the media controls back reliably.
- Performance — Reduced hot-path work across guide search, library loading and tracking writes.

#### Known issues

- Google Drive — Google Drive is not available on Android TV in this build. You can still connect a Dropbox folder.
- Cedar’s audio decoder doesn’t support DTS:X or DTS Express. Try another audio track if you hear no sound.

### 1.0.0 · build 95 · 2026-12-19

December 19, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Single Connection Protection — Turn it on in a playlist's settings to keep a one-connection playlist from opening extra streams while you watch.
- External Audio — Choose another live channel's sound from the Audio Track picker, then step Audio Sync until it lines up.
- Playback problem reports — Playing Poorly or Freezing? now asks what you noticed and keeps your previous play for ten minutes so a report can include it.
- Logo Card Artwork — Turn it on in Home Screen & Branches to show darkened backdrops behind Branch logos.

#### Fixes

- Bundled Branches — Rows that used to load empty now fill. FX leads with Drama Series instead of an empty On the Air row.

#### Known issues

- Google Drive — Google Drive is not available on Android TV in this build. You can still connect a Dropbox folder.
- Cedar’s audio decoder doesn’t support DTS:X or DTS Express. Try another audio track if you hear no sound.

### 1.0.0 · build 93 · 2026-12-13

December 13, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Minimal Live TV guide — Choose Minimal in Guide Style to hide times and countdowns in each row. The timeline stays visible. Standard remains the default.
- App Font — Keep your system font, switch to Inter or Source Sans 3, or choose Manrope for headings only.
- Browse from Search — Explore genres and decades without typing, or search for a sports team even if you don’t follow it.
- Sports Bar — Scores, plays and player stats now sit directly on the game background, with fewer boxes between sections.

#### Live TV and sports

- Larger TV preview — In Minimal, watch a larger preview above eight rows. Scroll to the next channel without leaving the guide.
- Late events — Search and Sports Bar still find guide listings that run past midnight. Ended events offer Watch Back when available.
- Choose a broadcast — Compare feeds by provider, with separate choices to watch, set a reminder or record when supported.

#### Home and libraries

- Cedar Originals — Choose from 18 new profile pictures in Woodland Friends, Scenic Trails and Movie Night. Your existing photo stays selected.
- Branch artwork — Genre and decade cards use labelled backdrops. Service, network and studio cards use smaller logo files with matching backgrounds.
- Silo video libraries — Connect a Silo server and choose the viewer whose library and playback progress you want to use.
- Cloud storage — OneDrive is no longer supported. You can still connect a Dropbox folder.
- Movies and TV Shows — Choose separate layouts and visible Branches for each page without changing Home.

#### Playback and Listen

- Replace Address — Update a music source’s address without losing the links to your saved songs.
- Stats for Nerds — Network measures incoming stream data. Combined audio and video can appear as A+V.
- Live TV buffer — Choose Automatic, 5, 10 or 20 seconds. Longer buffers can put playback further behind the broadcast.
- Multiview — Pick a source for each tile before adding it to the layout.

#### Settings and accounts

- What’s New shortcuts — After an update, choose Open Setting to jump to the matching row with your remote. Requested by MGmd on Discord.
- Sign in on TV — Trakt, SIMKL and MDBList show the QR code, address and activation code together until sign-in finishes or the code expires.
- Connected Services — Preview local watch history before importing it, or copy missing watchlist titles without changing your primary account.
- Trakt Sync Now — See whether a refresh is running or unavailable. A refresh does not import your entire local history.
- Parental controls — Set or change a profile PIN and edit blocked genres directly on TV.
- Wyzie subtitles — Use a personal API key without entering a backend URL.

#### Fixes

- Test cricket — See a Test on each playing day and find broadcasts for that day.
- Jellyfin landscape artwork — Wide cards prefer your chosen artwork language and fall back to a wide image instead of cropping a portrait.
- Branch Groups — Press Up from the first row to see the full banner again.
- Trakt history — When sync is on, Cedar can send episodes matched by series, season and episode number.
- Subtitle matches — Addic7ed searches use a series ID when available to avoid mixing up shows with similar titles.
- MDBList — Long lists now include items from later pages.

#### Known issues

- Google Drive — Google Drive is not available on Android TV in this build. You can still connect a Dropbox folder.
- Cedar’s audio decoder doesn’t support DTS:X or DTS Express. Try another audio track if you hear no sound.
- Subtitle translation requires your own Gemini API key and isn’t available on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-93/) · [Install on Android TV](https://github.com/CedarTV/cedar-tv-updates/releases/latest/download/Cedar-TV.apk)

### 1.0.0 · build 90 · 2026-12-07 · preview

December 7, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Redesigned release notes reader — Settings › About and Software Update now present changelogs with clearer metadata, formatted sections and shareable QR codes.
- Tobacco Tie EPG mapping — Tobacco Ties that provide an EPG now link their live channels directly to guide programmes.

#### Live TV and playback

- Media server reachability — improved reachability checks when connecting to personal media servers.

#### Home and discovery

- Home branches and music matching — improved Home branch layout and shelf artwork handling, plus better song matching in music source libraries.

#### Known issues

- DTS:X and DTS Express aren’t decoded yet, and TrueHD Atmos plays as 7.1.
- A new app icon appears after you leave Cedar.
- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

### 1.0.0 · build 89 · 2026-12-05 · preview

December 5, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Cedar Profiles — connect Discord from My Profile to get a public profile, share Branches, follow people, save copies of their lists, try their look, opt in to stats and achievements, and see a feed of what they share.
- People search — start a search with “@” to find people on Cedar.
- Music charts and playlists — play Top Songs and Top Albums from Music Home, and open Apple Music playlists instantly while songs are matched in the background.
- Built-in trailers — many more movies and shows now have trailer previews.

#### Listen

- Hold menus everywhere — press and hold, or right-click on Mac, any Listen tile, song or album for its actions.
- Album pages — Apple-style shelves with popular songs.
- Music videos and spoken word — play music videos from music sources, and podcast and audiobook sources appear in Audiobooks.

#### Home and discovery

- Where to Watch opens the app — selecting a streaming service opens its app straight to the title.
- My Profile — profile, Discord and public profile settings now live on one simpler page.
- Programme reminders — tapping a reminder plays its channel on the profile that set it, and reminders say when and where the programme starts.

#### Fixes

- Songs that play from a backup source keep their title, artist and cover art.
- Large IPTV playlists and guides no longer refresh over and over after launch, so Cedar stays responsive while a source updates.
- Faster networking with pooled HTTP/2 connections, and fewer repeated TMDB downloads when opening and leaving detail pages.

#### Known issues

- DTS:X and DTS Express aren’t decoded yet, and TrueHD Atmos plays as 7.1.
- A new app icon appears after you leave Cedar.
- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-89/) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)

### 1.0.0 · build 88 · 2026-12-02 · preview

December 2, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Listen hub for Music, Audiobooks and Radio — browse Music, Audiobooks and Radio from one Listen home with a shared mini player that follows whichever audio played last.
- Music libraries and Ask Cedar — stream from Subsonic/Navidrome, Jellyfin, Emby or Plex with synced lyrics, EQ, ReplayGain, gapless playback, LAN Jam, Last.fm scrobbling and Ask Cedar.
- Audiobooks — listen from Audiobookshelf, Jellyfin, Emby or Plex with chapter discovery, per-book speed, sleep timer fade, smart rewind, bookmarks and progress sync.
- Cloud drives and network shares — connect Google Drive, Dropbox, OneDrive, Box, FTP, NFS and NNTP sources alongside SMB and WebDAV.

#### Listen and Books

- Syllable-timed karaoke lyrics — follow word-by-word synced lyrics in Music and Radio Now Playing from OpenSubsonic, Jellyfin and AMLL.

#### Home, discovery and appearance

- My Taste Builder — quickly rate titles in a guided taste deck to tune For You recommendations and build Taste Branches.
- Viewing Activity Timeline — browse a day-by-day history of what you watched in Viewing Stats, filtered by All, Movies or Episodes.
- Dark Filmstrip app icon — choose the new Dark Filmstrip alternate icon in Appearance settings.
- Five new interface languages — use Cedar in Italian, Japanese, Polish, Russian and Turkish.

#### Playback, subtitles and engine

- Default Subtitles mode — choose Off, Only for Foreign Audio or Always On from one setting in Audio & Subtitles and the player menu.
- OpenSubtitles file-hash matching — match online subtitles by media file hash for tighter sync with your exact release.
- FFmpeg 9.0.3 audio decoder — updates the bundled software audio decoder to FFmpeg 9.0.3 across all four Android ABIs.

#### Sharing and support

- Share Setup for Discord — preview a visual card of your Home layout and Branches and export a share-safe bundle for Discord.
- Send Logs to Cedar Staff — upload redacted diagnostics privately from Privacy & Diagnostics and receive a Discord reference code.

#### Fixes

- Audio & Subtitles settings reflect the unified Default Subtitles mode cleanly across pages.

#### Known issues

- DTS:X and DTS Express aren’t decoded yet, and TrueHD Atmos plays as 7.1.
- A new app icon appears after you leave Cedar.
- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-88/) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)

### 1.0.0 · build 87 · 2026-11-25 · preview

November 25, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Quick Actions filtering — choose a genre and then a decade inside a Quick Actions tile before it launches, for Random actions or every action.
- Playlist Cleaner — hide Live TV categories you never use and tidy channel names with the new Cleaner in Live TV & DVR settings.
- More list links — paste Trakt, Letterboxd, boxd.it, TMDB collection, IMDb chart or public MDBList links to add them as Branches.

#### Home and Branches

- Movies and TV Shows Branches — the Movies and TV Shows pages leave out Live TV, sports, radio, recordings and Quick Actions Branches.
- Branch designs — Logo and Marquee designs gain overlays, and Marquee no longer rotates on its own. VHS and Spine Numbers are retired.
- Random picks never come up empty — Random Movie and Random Show fall back to popular TMDB titles when your libraries have nothing to offer.
- Restore to Continue Watching — bring back titles you removed from Continue Watching.

#### Live TV, sports and calendar

- Box Score team switcher — switch teams with their logos in Box Score, with columns that fit the screen or scroll.

#### Playback and sources

- Merge Duplicate Files — identical files offered by several sources merge into one choice; on by default and can be turned off in Source Preferences.

#### Fixes

- Random Episode no longer picks Live TV channels.
- Tobacco Tie cached flags and runtime labels are read correctly.
- Viewing Stats shows posters correctly again.

#### Known issues

- DTS:X and DTS Express aren’t decoded yet, and TrueHD Atmos plays as 7.1.
- A new app icon appears after you leave Cedar.
- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-87/) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)

### 1.0.0 · build 86 · 2026-11-23 · preview

November 23, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Movies and TV Shows pages — give Movies and TV Shows their own hero, Branches, layout and IPTV categories, configured per profile in Settings › Home & Branches.
- TMDB, Letterboxd and MDBList charts — paste any public TMDB or Letterboxd list link to add it as a Branch without an account, or choose from twelve built-in MDBList charts.
- Sports Bar arrangement — reorder sports, pin favourite leagues to the top and hide leagues you never watch, saved with your profile on every device. Requested by dr.aaboulhosn on Discord.
- Live channels from Tobacco Ties — import 24/7 channels from Tobacco Ties straight into Live TV alongside your playlists, with live, upcoming and replay status badges.

#### Home and Branches

- My Teams 7-day schedule — My Teams Home Branches now show your teams’ upcoming games for the next seven days alongside live games and today’s results.

#### Discovery, ratings and stats

- Redesigned person pages — actor and creator pages feature a hero backdrop, multi-role summaries, photo galleries and cleaner filmography grouping.
- AniList ratings — anime titles can display AniList ratings alongside your other rating sources. Requested by RyZ3n on Discord.
- Viewing Stats from watch history — Viewing Stats caches past plays from connected Trakt, Simkl and MDBList accounts for fuller history and insights. Requested by RyZ3n on Discord.
- Bilingual and Arabic title matching — bilingual provider titles and Arabic numerals match TMDB entries more reliably without losing diacritics or subtitles.

#### Live TV and sports

- Missing guide labels — replace empty No Event Scheduled guide slots with colour-coded blocks titled Channel Name, Live Broadcast or Local Programming.
- Sports matchup artwork — Sports Bar and Sports Branch cards render full team matchup artwork matching Apple TV.
- M3U playlist accuracy — repeated channels across groups keep separate entries, display names come from the playlist title, and Xtream live, movie and series paths are respected.

#### Playback, subtitles and servers

- Addic7ed TV subtitles — search TV episode subtitles from Addic7ed with no API key required, toggled under Online Subtitles.
- Next-episode source matching — auto-playing the next episode stays close to the resolution, HDR, release group and audio language you were already watching, and reads structured AIOStreams metadata.
- Skip chips and media server Resume — one-shot Intro, Recap and Preview skip chips and direct Resume and Next Up syncing from Jellyfin, Emby and Plex arrive from Apple TV.
- Post-play recommendations — after a film or series ends, Watchlist and catalog recommendations rotate per title instead of repeating the same four cards.
- Player engine and FFmpeg 9.0.2 — Apple devices update AetherEngine to 7.72.0 with hardware bwdif deinterlacing, inverse telecine and MPEG-TS Dolby Vision; Android TV updates its audio decoder to FFmpeg 9.0.2.

#### Profiles and parental controls

- Regional parental ratings — Kids rating limits compare titles against your region’s own certification system rather than relying only on US ratings.
- Discord community welcome — a one-time Home prompt after installing or updating invites adult profiles to join the Cedar Discord community.

#### Fixes

- Creating a Home Branch no longer carries over state from previously opened premade options.
- Short-lived dropped live streams back off cleanly instead of triggering rapid reconnect loops.

#### Known issues

- DTS:X and DTS Express aren’t decoded yet, and TrueHD Atmos plays as 7.1.
- A new app icon appears after you leave Cedar.
- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-86/) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)

### 1.0.0 · build 85 · 2026-11-20 · early beta

November 20, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Subtitle translation — translate subtitles into the language you choose, set for each profile. Show Original Too keeps the original line above the translation.
- Six new languages — Cedar is now in Italian, Japanese, Polish, Russian, Turkish and Spanish for Spain, alongside Latin American Spanish.
- Release labels — posters can show Release Date, Return Date, Airing, Renewed, Series Cancelled or Binge Ready at a glance.
- Right Now Branch — add a Home Branch with live games, favourite channels on now and reminders starting soon.
- App icons — every app icon is free for everyone, and all eight, Film Strip included, are on Apple TV and Android TV.

#### Home and Branches

- Server collections — add a Jellyfin or Emby collections view as a Branch Group, with one Branch per collection.
- Branch names — Branch names Cedar writes for you follow the app language.

#### Posters and appearance

- Rank Bookmark — ranked titles can show their rank as a bookmark tucked into the poster’s corner.
- Poster colour — a reworked colour band, new Color Only and Tinted Minimal styles, and ratings in the genre line.
- Appearance & General — settings are regrouped into Theme, Focus, App Icon & Extras and General cards.
- Film Strip — Film Strip Dark is retired, and anyone using it moves to Film Strip, art by armadillo.

#### Playback and subtitles

- Align with Embedded — corrects subtitles that slowly drift out of time, not just a fixed delay.
- Subtitles follow the profile — subtitle timing fixes, the sync offset and Translate belong to each profile.
- Playback Buffer — choose how far ahead Cedar reads a film or episode: 5 minutes, 15 minutes or as much as fits.
- Server Order — rank your media servers so Cedar tries your preferred server first.
- IMDb episode ratings — episodes can show IMDb ratings, with your own OMDb key, in Advanced Metadata.
- Trakt reviews — title pages can show Trakt community reviews, without connecting Trakt.
- Next episodes — Cedar learns more reliably when you like the next episode to start.

#### Live TV and sports

- Cricket — follow international cricket, the IPL, the Big Bash League and the Sheffield Shield, with scorecards.
- Pick a Channel — link a game, team or league to the right channel, or mark one Not This Channel.
- Game window — Back shrinks a playing game into a window while you read its game page.
- List layout — show the Sports Bar as a compact list of games, league by league.
- Sports filter bar — chips for Following, All Sports and each sport playing today sit under the page title.
- Club names — games match channels even when your provider uses a club’s local-language name.
- Sports Bar on Android TV — search, Hide While Live scores, More Games and tennis, golf and Formula 1 views arrive from Apple TV.

#### Radio

- Synced lyrics — Radio shows time-synced lyrics for the song playing, as on Apple TV.
- Lyric sync — lyrics highlight only when Cedar knows the song’s place. Select a line to sync them.

#### Settings and profiles

- Source Filters — filter the source picker from its top bar, as on Apple TV.
- Tobacco Ties — turn a Tobacco Tie’s parts on or off and change its address without reinstalling it.
- Profile order and trailer language — reorder profiles and choose the language for trailers.
- Rapid Mode and Simkl sign-in — Limit Rapid Mode Switching works, and Simkl signs in with a browser code.

#### Fixes

- A PIN check that can’t read the PIN says so instead of reporting a wrong PIN.
- Kids profiles hide titles above the Rating Limit from Home rows, Search and Explore.
- Search no longer shows results for a query you were still typing.
- A saved stream link that stops working recovers instead of failing playback.
- Imported DVR settings keep their excluded sources.

#### Known issues

- DTS:X and DTS Express aren’t decoded yet, and TrueHD Atmos plays as 7.1.
- A new app icon appears after you leave Cedar.
- Subtitle translation on Apple TV and Android TV needs your own Gemini key, and never runs on Kids profiles.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-85/) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)

### 1.0.0 · build 84 · 2026-11-15 · early beta

November 15, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Film Strip icons — two new app icons with art by armadillo from Cedar Discord, in light and dark. Choose them in Settings › App Icon.
- Branch Group folders — pick a group’s folders, add more later, start from tiles, filter every folder at once, and copy Branches to other folders.
- Stats for Nerds — redesigned with chips, five columns and three live graphs for the stream you’re watching.
- Radio — listen to radio stations on your TV and keep your favourites, as on Apple TV.
- DTS and TrueHD audio — these soundtracks play on any TV or soundbar, with a Downmix setting for stereo and 5.1 speakers.

#### Home and Branches

- Folder Branch editor — a folder Branch opens straight away, with Choose Content and poster previews.
- Remove Empty Folders — tidy a Branch Group in one step by removing folders with nothing in them.
- Navigation editor — the editor for Cedar’s pages has been redesigned.
- Poster Play/Pause — choose whether Play/Pause on a poster plays the title or opens its Branch.
- Kids Screen Time and Rating Limit — set Screen Time and a Rating Limit for each Kids profile.
- Import a Profile — bring a profile from a .cedar file onto your TV.
- More from Apple TV — Cedar Lists, Year in Review, the Minimalist look, a Screensaver, Poster Studio and Pop-out Top 10 arrive from Apple TV.

#### Live TV and sports

- Reorder custom channels — put your custom channels in the order you want.
- Show in Categories — list a Custom Lineup alongside the Live categories.
- Multiview from Tobacco Ties — add a Tobacco Tie live stream to Multiview.
- Fixtures order — league fixtures follow the league’s order, with the home side first for soccer and similar sports.
- Fight posters — feature the current bout, and title fights get a gold Title Fight label.
- Fight results — Hide While Live keeps bouts that are already decided on the card.
- Live TV — rebuilt around Right Now, with what’s on across your channels.
- Sports on Home — sports Branches on Home, with fight cards for fight nights.

#### Playback and sources

- Subtitles above the controls — subtitles move up while the player controls are showing, so the controls never cover them.
- Emby Connect — sign in to Emby with your Emby Connect account.
- Live reconnects — a live stream that plays cleanly for a minute gets its full reconnect allowance back.
- Arabic search — search and title matching treat Arabic spelling variants as the same, such as أحمد and احمد.
- Large files — very large files keep playing: a stalled connection reconnects instead of buffering forever.
- Large playlists — huge Xtream playlists import in about a minute instead of several.
- Profile loading — profiles load and switch faster, most noticeably on Fire TV Stick.

#### Fixes

- Huge playlists no longer stop with “catalog exceeded its safety limit”.
- Continue Watching offers the next episode without a tracking service, and Trakt no longer asks to reconnect.
- Poster overlays draw at full size, focus rings are no longer dimmed, and Back works in the guide.

#### Known issues

- Kids Rating Limit blocks titles above the limit when they’re played, but doesn’t hide them from Home rows, Search or Explore yet.
- DTS:X and DTS Express aren’t decoded yet, and TrueHD Atmos plays as 7.1.
- Search is no longer on the Live page. Use the main Search to find channels.
- Search rebuilds its index after the update, so results may be incomplete for a few minutes.
- A new app icon appears after you leave Cedar.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-84/) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)

### 1.0.0 · build 83 · 2026-11-11 · early beta

November 11, 2026 · Early beta for Android TV and Google TV.

#### Highlights

- Source Cards — one page for card layout, fields and tags, with a preview of your last source search. New fields show video codec, bitrate, Dub · Sub and subtitles.
- Branch Groups — every Branch Group preset from Apple TV, from streaming services, networks and studios to genres, decades, sagas, directors and actors, plus Cross With… to combine two folders.
- More Branches — Top 10 Chart, Top Picks for You, Because You Watched, Upcoming, and Home DVR Branches for Recordings, Recording Now and Recorded Shows.

#### Home and Branches

- New streaming service Branches — when a Branch Group preset gains services, Home offers to add them once.
- Branch editor — pick genres, studios, services, networks, keywords, languages and countries by name, choose a Trending window, feature a person, and let new Branches name themselves from their filters.
- Connected Lists — choose Trakt, MDBList or Simkl, then your Watchlist, Collection, Recommended, Favorites or your own lists.
- Top 10 — titles are numbered by chart place, with a number style per Branch and movement badges.
- Folders — choose folder artwork and one card shape for the whole group. Seasonal Branches take a year.

#### Playback and sources

- Sleep Timer — stop playback after a set time or at the end of the episode, from the player’s options.
- Mark Segments — mark intros, recaps, previews and credits from the player and send them in.
- IPTV playlists — switch a playlist off and on, and turn every content type off.
- Tag packs — read codecs, audio channels and streaming services more accurately.
- Stalker portals — sign-in explains blocked, login-required and refused-MAC profiles.
- Live categories — choosing a category moves focus to the guide’s first channel.

#### Fixes

- Xtream playlists that send TMDB IDs as tmdb_id show Playlist Availability badges after their next refresh.
- Game cards show AET and PEN for football, and OT and SO for other sports.
- Continue Watching and Next Up use the same order.

#### Known issues

- Server Collections Branches, source picker filters and the redesigned Tobacco Tie settings aren’t on Android TV yet.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/apple/releases/1.0.0-build-83/) · [Cedar Server setup](https://cedartv.github.io/cedar-tv-updates/server/)

### 1.0.0 · build 12 · 2026-11-04 · early beta

November 4, 2026 · Early beta for Android TV and Google TV.

Cedar for Android TV starts a fresh beta line at 1.0.0. It replaces 1.4.1, brings Android much closer to Apple TV, and reworks the look throughout.

#### Highlights

- New look — Settings, Explore, Library, Sources and detail pages are redesigned to match Apple TV.
- Viewing Stats — see your watching in numbers. Experimental.
- Live TV Branches — put live channels and what is on now on Home.
- Follow people — follow actors and directors, and their work gathers in Your People folders on Home.
- When Resuming — choose Ask, Always Resume or Always Start Over. Always Resume is the default. Requested by pH_low on Discord.

#### Home and Branches

- Branch Shuffle — shuffle a Branch, then Shuffle Again for a new order. Requested by JamminJerome on Discord.
- Branch Titles — show titles on two lines, one line, or hide them.
- Branch import review — check Branches before they are added from a file.
- Empty Branches — Branches that load nothing are left out of folder pages.
- Drop Show — drop a series from Next Up cards, whichever tracker you use.
- Only Show Titles I Can Play — Search and Explore leave out titles your playlists and libraries don't have.
- Search People — actors and directors appear in search results.

#### Posters and appearance

- Theme styles — Cyber and Halloween.
- Country flags and sport icons — show or hide them on live channel names.
- Spectrum badges — Cedar's built-in quality badges for the player.
- Landscape artwork — each card loads one image, so Branches fill in faster.
- Ratings — scores of 0.0 are hidden.

#### Playback

- Arrange player controls — put each player control in the top bar, bottom bar or options, or hide it.
- Picture adjustments — brightness, contrast, saturation and gamma, with presets such as Cinema, Sports and Anime. Experimental. Requested by lionel on Discord.
- Reuse Last Link — play the stream that worked last time for a title.
- Refresh Progress — turn off the progress refresh pop-up.

#### Sources and Live TV

- IPTV playlist icons — playlists show their own icon, and titles show Playlist Availability badges.
- Sports channel matching — the guide matches sports channels more accurately.
- Long seasons — seasons with more than 150 episodes are split into ranges of 100.
- MDBList calendars — calendar lists load, and Out Today uses the release date.

#### Feedback

- Send Feedback — post to the public tracker from Settings, with optional private diagnostics.
- Requested — see the titles you have requested.

#### Fixes

- Holding Select no longer triggers the wrong action.
- Up Next no longer jumps to the next episode early when an episode has wrong credits timing. Requested by Citharae on Discord.
- Episodes that are only on your media server are no longer hidden when TMDB lists fewer.
- Signing in to Jellyfin or Emby on one profile no longer signs out another.

#### Not yet on Android

- Cedar Tracking hub, Multiview layouts, Top 10 numbering and Match Logo colour.
- Sports Branches in the shared editor, and hiding sports scores.
- Stalker serial and device IDs, and the simplified poster menu.
- Search Subtitles, and Infuse or external players for media server streams.
- Surround Sound output.

Update from Settings → Software Update, or install the APK over your current Cedar app from this release line. The original Cedar Android app (version 1.2.85) uses a separate package and does not receive this update.

[Install Cedar 1.0.0](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-tv-1.0.0/Cedar-TV-1.0.0.apk) · [Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/#version-1-0-0-build-12) · [Teletext decoder source](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-tv-1.0.0/Cedar-Teletext-Source-1.0.0.tar.gz)


### 1.4.1 · build 11 · 2026-10-25 · public release

October 25, 2026 · Public release for Android TV and Google TV.

- Bug fixes and improvements.

Update from Settings → Software Update, or install the APK over your current Cedar app from this release line. The original Cedar Android app (version 1.2.85) uses a separate package and does not receive this update.

[Install Cedar 1.4.1](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-tv-1.4.1/Cedar-TV-1.4.1.apk) · [Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/#version-1-4-1-build-11) · [Teletext decoder source](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-tv-1.4.1/Cedar-Teletext-Source-1.4.1.tar.gz)


### 1.4.0 · build 10 · 2026-10-21 · public release

October 21, 2026 · Public release for Android TV and Google TV.

- Branch Groups gain Saga and Collection folders.
- Describe a whole Branch Group, such as “a Halloween group for the whole family”, and Cedar builds its folders and Branches. Uses AI Search when it is on for the profile.
- Seasonal Groups: ready-made Halloween, Christmas & Holidays, Valentine’s Day and Summer Branch Groups.
- Trakt smart lists appear in My Lists and can be added to Home.
- Media servers can add a Home row for each library.
- Hide Watched only hides series you have finished, not every series you started.
- What Should I Watch: answer a few questions for ranked picks you can save as a Home row.
- My Taste Home content and Live Rewind on live channels, with a local buffer of up to 60 minutes.
- Home opens before large catalogs finish loading.
- Cedar Overlays Style: Default, Glass or Native, where badges sit flush with the poster as edge tabs and corner flags.
- Cedar Posters labels now vary per title, with new labels such as True Story, Hidden Gem, ’80s Classic and “X Saga”, and award labels like “2× Oscar Winner”.
- XRDB posters, with eight styles and no key needed.
- Watched Posters: dim watched artwork or show it in black and white.
- Pure Black for OLED screens in Settings › Appearance.
- Hero Style: detail pages can match a Super Hero Home.
- Enhanced Posters, Cedar Overlays and card appearance rebuilt to match Apple TV, including posters drawn on textless artwork and a Watching Now label.
- Page backgrounds, rating icons and enhanced landscape artwork in Settings.
- Each media server has a Tracking choice, so the server or Cedar records your plays without counting them twice.
- Prewarm Debrid Links, a preferred Tobacco Tie metadata source, per-field episode metadata sources and Refresh Library Metadata.
- Import profile .cedar files, including their watch history.
- Program details show XMLTV artwork, cast and crew, ratings, premiere and last-chance flags, and audio and subtitle details.
- Follow leagues outside ESPN, starting with the Albanian Superliga. Requested by Para.192 on Discord.
- A Multiview Presets page, Embedded Subtitles and the Sports Bar playlist in Settings.
- Default Profile, Auto-Rotate Hero, Home restore, source preferences, and About, privacy and storage pages in Settings.

Update from Settings → Software Update, or install the APK over your current Cedar app from this release line. The original Cedar Android app (version 1.2.85) uses a separate package and does not receive this update.

[Install Cedar 1.4.0](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-tv-1.4.0/Cedar-TV-1.4.0.apk) · [Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/#version-1-4-0-build-10) · [Teletext decoder source](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-tv-1.4.0/Cedar-Teletext-Source-1.4.0.tar.gz)


### 1.3.0 · build 9 · 2026-10-17 · public release

October 17, 2026 · Public release for Android TV and Google TV.

- Cedar now uses normal version numbers, and the app appears as Cedar on your Home screen instead of Cedar Preview. It updates in place, so your profiles and settings stay as they are.
- Browse the new Explore tab for films by celebrated directors, award winners and genre traditions.
- Hold left or right on the playback timeline to scrub, speeding up the longer you hold. A single click still skips by your seek interval.
- Watch Cedar Home DVR recordings while they are still recording, with the timeline growing as the programme continues.
- Record a whole series from Live TV, and pick channels for Multiview from a dedicated channel picker. Expanding a Multiview tile no longer restarts its stream.
- Live TV switches to the healthiest backup feed for a channel when the current one fails.
- Jellyfin Live TV keeps the channel categories from your playlist.
- Turn up quiet dialogue with Audio Boost: Low, Medium or High.
- Subtitles in Cyrillic, Greek, Hebrew, Arabic, Thai and East Asian scripts display correctly even when the file does not say which text encoding it uses.
- Series pages show the episode you are up to, such as S01E03, beside Resume or Play Next.
- Choose your own colours with the Custom theme, and new edge-tab poster labels match Cedar on Apple TV.
- Cedar Link and browser setup have been retired. Cedar removes the leftover Cedar Link sign-in from your TV; use a .cedar setup file to move profiles between devices.

Update from Settings → Software Update, or install the APK over your current Cedar Preview or Cedar app from this release line. The original Cedar Android app (version 1.2.85) uses a separate package and does not receive this update.

[Install Cedar 1.3.0](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-tv-1.3.0/Cedar-TV-1.3.0.apk) · [Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/#version-1-3-0-build-9) · [Teletext decoder source](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-tv-1.3.0/Cedar-Teletext-Source-1.3.0.tar.gz)


### 1.3.0-preview.8 · build 8 · 2026-10-11 · public preview

October 11, 2026 · Public Preview for Android TV and Google TV.

- Copy large profiles from iPhone, iPad, Mac or Apple TV without the "configuration value is too large" error.
- Add a Quick Actions branch to Home: Random Movie, Random Show and Random Episode, plus shortcuts to Recently Added, Recently Watched, Continue Watching, Watchlist and Favorites.
- Hide Watched titles beside Sort on branch pages, and order Watchlist and Favorites by date added.
- Open Channel Details from the Live TV channel menu, with a day-by-day programme guide, catch-up, reminders and recording. The menu also finds the same channel on your other sources, edits channel information with logos from your guides, and hides channels.
- Group different-quality feeds of the same station when adding to a lineup or matching backup feeds, and add a Grayscale Program Cells guide option.
- Show separate Movies and Series rows in Search, add the Available scope, group source results by provider, and remember recent searches for each profile.
- Search Settings from the top of the Settings page.
- Load artwork for every visible wide card, prefer artwork in your language, and keep episode stills on continuation cards.
- Match subtitle style presets to Cedar on Apple devices.

Update from Settings → Software Update in Cedar Preview, or install the APK over the existing Preview app. The legacy Cedar Android app uses a separate package and does not receive this Preview update.

[Install Cedar Preview](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-preview-1.3.0-preview.8/Cedar-Preview-1.3.0-preview.8.apk) · [Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/#version-1-3-0-preview-8-build-8) · [Teletext decoder source](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-preview-1.3.0-preview.8/Cedar-Teletext-Source-1.3.0-preview.8.tar.gz)


### 1.3.0-preview.7 · build 7 · 2026-10-03 · public preview

October 3, 2026 · Public Preview for Android TV and Google TV.

- Move directly from the Detailed Home hero into the first branch, including while titles are loading.
- Keep the Live TV guide and category list steady when moving between them.
- Open a playing Live preview with a single Back press, or expand after holding Back for two seconds without waiting for release. The video expands smoothly without reconnecting.
- Keep player controls visible while navigating them, and simplify Slim playback controls.
- Show artwork language labels for posters, backdrops and episode thumbnails, and restore thumbnail images in the artwork gallery.
- Display clear titles without a gray background in Choose a Source.
- Show View All only for branches with more than eight titles. Refine Continue Watching and Next Up with appropriate movie and episode captions and artwork.
- Save sorting choices for each branch and profile, order watchlists by date added, and offer four branch-art themes with updated account-page presentation.

Update from Settings → Software Update in Cedar Preview, or install the APK over the existing Preview app. The legacy Cedar Android app uses a separate package and does not receive this Preview update.

[Install Cedar Preview](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-preview-1.3.0-preview.7/Cedar-Preview-1.3.0-preview.7.apk) · [Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/#version-1-3-0-preview-7-build-7) · [Teletext decoder source](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-preview-1.3.0-preview.7/Cedar-Teletext-Source-1.3.0-preview.7.tar.gz)


### 1.3.0-preview.6 · build 6 · 2026-10-02 · public preview

October 2, 2026 · Public Preview for Android TV and Google TV.

- Connect WeTrakr and PunchPlay with device-code sign-in and optional playback updates.
- Connect MyAnimeList and AniList to manage anime lists, scores and statuses, and track progress using confirmed title and episode matches.
- Updated player controls, subtitle and audio menus, chapter and episode navigation, episode stream selection and watch-prefix actions, settings pages, Home layouts, artwork customization, and profile setup bring the Android TV interface closer to Cedar on Apple TV.
- Added teletext subtitles for transport streams and HLS, including automatic or manual page selection, plus more precise episode matching in subtitle archives.
- Sign in to Seerr with a Seerr, Jellyfin, Emby or Plex account, or an API key.
- Add channels directly to named lineups, group backup feeds, and reorder lineups and channels.

Update from Settings → Software Update in Cedar Preview, or install the APK over the existing Preview app. The legacy Cedar Android app uses a separate package and does not receive this Preview update.

[Install Cedar Preview](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-preview-1.3.0-preview.6/Cedar-Preview-1.3.0-preview.6.apk) · [Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/) · [Teletext decoder source](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-preview-1.3.0-preview.6/Cedar-Teletext-Source-1.3.0-preview.6.tar.gz)

### 1.3.0-preview.5 · build 5 · 2026-09-28 · public preview

September 28, 2026 · Released as a public preview for Android TV.

- Redesigned Cinematic and Detailed Home heroes, with clearer title artwork, ratings and navigation.
- Updated movie and series detail screens, playback actions, season selection and episode layouts.
- Expanded Plex and Jellyfin sign-in, source settings, quality selection and playback progress support.
- More Home and Leaves customization, Hero controls, poster overlays and viewing actions.
- Improved Tobacco Tie imports and list management, source switching and subtitle timing controls.

Install this update from Software Update in Cedar Preview. Preview remains a separate app from the original Cedar release; existing Preview profiles and settings are retained during an update.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/#version-1-3-0-preview-5-build-5) · [Install Cedar Preview](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-preview-1.3.0-preview.5/Cedar-Preview-1.3.0-preview.5.apk)

### 1.3.0-preview.4 · build 4 · 2026-09-28 · public preview

September 28, 2026 · Released as a public preview for Android TV.

- Configure your TV from a phone or computer with encrypted browser setup.
- Copy a profile from Cedar on an Apple device.
- Updated Home layouts, detail options, My Channels and playback controls.
- Fixes browser setup on a fresh Android installation.
- Enabled in-app update checks for Cedar Preview.

This preview installs alongside the original Cedar app. Existing Cedar installations are not automatically migrated; use Receive Profile Copy in Cedar Preview to copy your profile from an Apple device.

Preview 4 is an earlier preview. Preview 5 was released later on September 28 and is available through Software Update.

[Full release notes](https://cedartv.github.io/cedar-tv-updates/releases/android-tv/#version-1-3-0-preview-4-build-4) · [Install Cedar Preview](https://github.com/CedarTV/cedar-tv-updates/releases/download/android-preview-1.3.0-preview.4/Cedar-Preview-1.3.0-preview.4.apk)


### 1.2.85 · build 88 · 2026-09-09 · released


Custom Home TV guides, bundled studio and streaming-service artwork, and refined poster corners across Android TV, Google TV and Android-based Fire TV.

Build 88 · September 9, 2026

#### TV Guide branches

- Add a TV Guide from Manage Branches → Add Branch → Quick Add. Choose Recently Played, Favorites or a saved Custom Lineup, then set a title, 1–12 visible rows and a 1, 2, 3, 6 or 12-hour window.
- See All opens the larger guide with the same channel source. Recently Played follows viewing history, Favorites sorts by name and lineups preserve saved order while resolving available channel variants.
- Home resolves only its configured rows; the full guide loads up to 500 channels. Hidden channels and disabled sources are excluded. The timeline refreshes while Home is open.
- Current channels open fullscreen playback. Programs reuse catch-up, reminders and DVR actions where supported.
- Empty guides stay visible and focus returns correctly after See All. Apple-imported guide settings are supported, including matching saved lineup IDs.

#### Artwork and layout

- Bundled cards for 32 studios/organizations and 12 streaming services use the approved Apple artwork. Standard cards no longer fetch cover artwork from an API.
- Streaming-service cards feature centered logos and smooth brand-colored backgrounds. Android TV packages only the large-screen assets.
- Poster artwork and focus borders use consistent continuous corners inspired by the Apple presentation, including rating-strip edges.

#### Testing notes

38 Home unit tests and two focused emulator UI tests passed during feature verification. The ordinary app creation flow saved guide source, rows and hours. Populated UI action tests used deterministic fixtures; real provider playback and broad hardware qualification are not certified. Previously documented limitations remain.

### 1.2.84 · build 87 · 2026-09-09 · released


Build 87 · September 9, 2026

#### Profiles and Apple compatibility

- Profile copies stay independent. Receive a fresh transfer to update the current profile or create a new copy. Older linked profiles apply Apple configuration changes only when you choose Update Legacy Linked Profile Now.
- Background remote/device communication and tracking-account sync remain separate from manual profile updates.
- Imported profiles preserve this TV's player, quality limit, HDR, display matching, Dolby Vision handling, preview decoding and seek interval. Shared language and episode preferences still import.
- New copies retain normal profile selection and parental checks. Failed imports clean up the new copy, and Cedar enforces its eight-profile limit.
- Apple remotes can read playback artwork and seek supported on-demand Android playback. Legacy browser command names remain supported.

#### Artwork and navigation

- Clear-art begins loading sooner: Cedar publishes primary artwork before optional metadata finishes and removes a second settle delay.
- Visible hero/clear-art requests take priority over queued posters. Replacing an image at the same size reliably starts the new request.
- Scrolling between Home branches now animates. Hero backgrounds and titles dissolve over 240 ms, retaining the outgoing background while new artwork loads.
- Background refreshes retain the title being browsed. Imported collections retain their chosen covers.
- Removed the retired Ratings Panel poster style while preserving ordinary scores and detail ratings.
- Onboarding uses a stationary, edge-to-edge poster background tilted 12 degrees.
- Original hero and clear-art quality, rendition and decode policies are preserved.

#### Performance and reliability

- Source and guide refreshes update their affected data without unnecessarily restarting unrelated Home providers.
- Search groups and Home feeds appear as results arrive. Home requests only the feeds required by enabled content.
- Catalog identity work runs off the UI thread with stale-result protection. Disposable metadata caches and keyed work have bounded lifetimes.
- Cancelled TMDb requests close their connections. Artwork writes avoid repeated full-directory scans.

#### Testing and known limitations

The application passed 577 unit tests and 19 selected emulator regressions before packaging. Release packaging verifies the permanent signer, non-debuggable configuration, package/version, native ABI coverage and 16 KiB alignment. These checks do not certify every physical TV, codec or provider.

Profile updates merge imported data; they are not exact deletion mirrors. Android subtitle startup/delivery and permanent changelog history still differ from Apple. Physical transfer/remote, sustained playback, accessibility and hardware performance checks remain. No overall FPS, battery or startup percentage gain is claimed.

### 1.2.83 · build 86 · 2026-09-07 · released


Cedar 1.2.83 makes device transfers and ongoing profile sync easier to follow.

#### What changed

- Pair from Mac, iPhone, iPad, or Apple TV with updated nearby-device instructions.
- Profile import shows its current stage and elapsed time, including when the profile is saved and ongoing sync is being linked.
- Manual Cedar Link sync reports fetching, saving, and confirming stages, with elapsed time and a timeout/retry result.
- Completion confirms when changes are saved on this television. A duplicate manual request cannot start another simultaneous sync.
- Encrypted pairing receipts now separately report ongoing sync enrollment, so compatible Apple senders can distinguish a copied profile from a working link.

#### Qualification

- 541 unit tests and Android lint passed.
- A current tvOS simulator sent a real profile to the physical Android TV: 83 items acknowledged in about 15 seconds.
- Two subsequent production-relay updates changed and restored a detail-display preference on the Android TV. Each receiver import completed in under four seconds.
- Full cross-platform certification remains open: physical macOS-to-Apple-TV iCloud propagation, deletion reconciliation, and broader data-domain coverage still require verification. Nearby transfer completion does not certify iCloud or catalogue/EPG refresh completion.

### 1.2.82 · build 85 · 2026-09-07 · released


Cedar 1.2.82 brings current tvOS channel-name cleanup and automatic focused-channel previews to the Android live guide.

#### What changed

- Clean Up Names removes provider prefixes and technical clutter, preserves meaningful names, and displays the strongest resolution as a separate quality badge.
- Category labels show country flags while preserving broad regions. Provider IDs and EPG matching remain intact.
- Focus a channel for 450 ms to start a muted preview. Moving focus cancels stale requests; browsing does not add recent channels.
- Selecting the preview restores audio and opens fullscreen using the same player and media item.
- Live TV & DVR settings include controls for name cleanup and focused previews. Cleaned names also appear in search and the live player.
- Existing category refresh controls, hero image quality, branding, and the Android sidebar are preserved.

#### Qualification

- 541 unit tests and Android lint passed.
- Eight targeted tests passed on the physical Android TV, covering cleanup settings, focus cancellation, no browsing recents, quality badges, player reuse, muted-to-fullscreen playback, and guide time alignment.
- Full bilateral parity certification remains open; this release qualifies the listed live-guide behavior.

### 1.2.81 · build 84 · 2026-09-07 · released


Cedar 1.2.81 adds Live TV category refresh controls and bulk actions from current tvOS, preserving imported category preferences and making excluded playlists easy to restore.

#### What changed

- Stop Fetching Category independently controls future ingestion. Existing channels remain cached until a successful playlist refresh.
- Show All Categories, Hide All Categories, and Hide All and Stop Fetching match the current tvOS bulk actions. Renaming and ordering are retained.
- Xtream refreshes skip excluded category stream requests. M3U and Stalker imports exclude matching live channels while retaining category definitions for editing.
- Playlists stay selectable when every category is excluded. Re-enable fetching and refresh to restore their channels.
- Apple-profile transfer and local profile copies preserve category refresh exclusions. Category saves capture the owning profile and handle storage failures.
- Explicit MDBList API-key transport supports private account qualification; the normal viewer connection remains OAuth. Personal credentials and manifest links are not bundled.

#### Qualification

- 538 unit tests passed; Android lint passed.
- Four targeted physical-TV tests passed: category controls, M3U cache/exclusion recovery, Xtream request exclusion, and manifest playback with a verified MDBList watched-state write and restoration.
- Full live-guide parity remains open for name cleanup, automatic focused-channel previews, and bilateral guide behavior qualification. This release does not claim full parity certification.

### 1.2.80 · build 83 · 2026-09-07 · released


Cedar 1.2.80 matches the current Apple MDBList settings branding and advances live-account parity qualification while retaining full-screen Settings and display-resolution hero artwork.

#### What changed

- MDBList connection, status, and independent-watchlist rows now use the same compact brand mark and colors as current Cedar on Apple platforms.
- Android continues to use Cedar’s tvOS MDBList application client ID. Personal test credentials are kept out of source, APKs, and published updates.
- Hero backdrops retain original TMDb requests, up to 4K decoding for full-screen surfaces, and fitted transparent title artwork. No artwork-resolution policy was reduced.

#### Qualification

- 535 unit tests passed and Android lint passed, including artwork-resolution and title-artwork regression coverage.
- Eight authenticated MDBList read endpoints passed a read-only account smoke test. This does not certify OAuth approval, refresh, or account mutation round trips.
- Full parity remains in progress, including durable offline tracking updates, manual watched-state controls, and cross-platform reconciliation.
- Six targeted physical-TV tests passed, including live account reads, device-code registration, Settings flows, and a full 3840 × 2160 image decode.

### 1.2.79 · build 82 · 2026-09-07 · released


Cedar 1.2.79 adds MDBList account tracking with device authorization, profile-owned sessions, library synchronization, and optional scrobbling.

#### What changed

- Connect MDBList through a short-lived device code in Accounts & Sync. Connecting an account stays separate from choosing its Tracking Authority; select the connected service explicitly to enable activity synchronization.
- Read MDBList watched history, playback progress, Next Up, watchlist, ratings, collection, statistics, and available calendar events.
- Send watchlist and rating changes through the selected tracking authority. Completed playback can forward watched state when MDBList is active; optional scrobbling uses MDBList's episode payload format.
- Refresh MDBList OAuth sessions with profile-scoped encrypted storage. Profile switches cancel pending authorization, and disconnect serializes with token refresh.
- Detect rejected updates, repeated pagination cursors, and oversized snapshots; retain the previous cached library when a full refresh fails.
- Preserve independent MDBList API-key ratings/watchlists, full-screen Settings, display-resolution hero artwork, and signed OTA updates.

#### Qualification

- 535 unit tests passed, including 15 new MDBList transport/decoding tests. Android lint passed.
- Personal-account approval and live account read/write round trips remain part of the parity certification work; requesting a device code alone does not certify those flows.
- Twelve physical-TV tests passed, including native MDBList account controls and a live device-code request using Cedar’s configured client ID.

### 1.2.78 · build 81 · 2026-09-07 · released


Cedar 1.2.78 adopts the latest full-screen television Settings layout and preserves hero artwork detail at the app's display resolution.

#### What changed

- Settings now fills the screen, with controls on the left and contextual help on the right. The sidebar remains on the main destinations; Back from Settings returns Home.
- Removed the automatic 720p hero limit on televisions with less physical memory.
- Full-screen artwork uses the measured app surface up to 4K, while retaining bounded downloads, concurrent loads, and bitmap memory safety limits.
- TMDb backdrop metadata retains original image URLs. Older cached smaller URLs upgrade when necessary to cover the displayed surface.
- Synchronized the parity contract's tracking-authority title with the current Apple catalog. Full product parity certification remains pending complete behavioral evidence on both platforms.

#### Validation

- 520 unit tests passed; Android lint reported zero errors.
- Parity contract validation passes on both repositories at revision 3; all 42 validator regression tests pass.
- The connected TV exposes a 1920 × 1080 app surface. Full-screen image targets now preserve that resolution; a separate hardware decode test verifies 3840 × 2160 pixels.
- All ten TV instrumented tests passed, including Settings geometry and focus, 4K decoding, all Settings destinations, post-play, playback controls, and sidebar behavior.

### 1.2.77 · build 80 · 2026-09-07 · released


Cedar 1.2.77 extends television parity with local-history Next Up branches, bounded episode discovery, and steadier focus during post-play recommendations.

#### What changed

- Next Up combines local completed-episode history with the selected tracking account, preferring local candidates and keeping active series in Continue Watching.
- Episode discovery uses exact IMDb/TMDb series identities, reuses cached metadata, limits lookups to four at a time, and discards results after profile changes.
- The furthest completed regular episode establishes progression. Unknown or future immediate successors do not cause a jump to a later episode, and stale partial progress before that point does not block local progression.
- New Next Up branches are series-only. Keep Separate from Continue Watching is available in the native branch editor and survives profile transfer and branch editing.
- Editing a branch preserves its portable query parameters.
- Post-play recommendations use parent-series metadata for episodes and remain independent of whether the Related detail-page section is visible.
- Player auto-hide no longer takes focus away from Next Episode or post-play recommendations. Back dismisses those overlays before leaving playback.
- Retained the Settings, transport, audio-information, and signed OTA improvements from 1.2.76.

#### Validation

- 519 unit tests passed.
- Eight instrumented tests passed on the connected Android TV, covering Settings, sidebar focus, playback controls, post-play focus, and metadata identity lookup.
- Release signing, non-debuggable configuration, ZIP alignment, and native-library page alignment checks passed.
- Dolby Digital Plus over HDMI ARC was verified during the 1.2.76 hardware session. Physical speaker mapping and acoustic sync still require listening confirmation.

### 1.2.76 · build 79 · 2026-09-07 · released


Cedar 1.2.76 brings the current Apple TV Settings organization and post-play discovery to Android TV, while improving remote playback controls and preserving the compact sidebar.

#### What changed

- Organized Settings into Personal, Sources, Services, Watching, and App, with General first and the current television destination names.
- Separated add-on, Live TV, media-server, and WebDAV management and expanded the Settings control column.
- Added post-play recommendations from available title metadata, with paged cards, Return to Player, a configurable movie trigger, and Next Episode priority.
- Added transfer of post-play preferences from Apple Cedar profiles.
- Fixed Back being consumed by hidden player controls instead of closing playback.
- Paused the Next Episode countdown while playback is paused, a player menu is open, or Cedar is in the background.
- Added source audio codec, channel count, and sample-rate information to Stream Information.
- Preserved Cedar's existing app signer, signed update verification, profile storage, and Android navigation sidebar.

#### Television validation

- All 513 Android unit tests passed.
- The connected Smart TV Pro passed tests covering the 18 Settings destinations, post-play paging/return focus, repeated stop/replay, and controls reappearing after auto-hide.
- A six-channel Dolby Digital Plus fixture produced active E-AC-3 output over HDMI ARC to the connected sound system. This confirms the digital output path; it does not independently verify the soundbar's physical speaker mapping or acoustic synchronization.


### 1.2.75 · build 78 · 2026-08-31 · released


Cedar 1.2.75 safely migrates the Android TV update channel to Cedar's new `CedarTV` GitHub namespace.

#### What changed

- Cedar now prefers the branded `cedartv.github.io` update and Cedar Link host.
- The previous Pages address remains a temporary, exact-host fallback during the account cutover.
- Manifest failover is limited to endpoint availability failures such as DNS, connection, timeout, or HTTP errors.
- Signed-manifest, schema, package, URL-policy, and cryptographic verification failures still fail closed and never fall back.
- Both transition hosts remain restricted to HTTPS on the existing bounded OTA allowlist.

#### Migration validation

- The OTA unit suite covers fallback URL parsing, deduplication, and strict failure classification.
- Cedar's permanent release signer and signed-manifest public key remain unchanged.
- This bridge build was prepared before the GitHub username changed from `24gx4xx5jv-cloud` to `CedarTV`.

### 1.2.74 · build 77 · 2026-08-31 · released


Cedar 1.2.74 completes the cache-only TorBox Instant path and hardens private credential provisioning on physical Fire TV devices.

#### What changed

- TorBox API keys can be imported by themselves through Cedar's bounded private-setup bundle, without replacing or refreshing existing IPTV sources.
- Imported TorBox keys use the same encrypted, active-profile credential scope as Quick Setup and normal playback resolution.
- TorBox Instant checks unknown hashes before preparation and always uses TorBox's cache-only create option, so Cedar never starts an uncached download.
- Signed playback links are accepted only over HTTPS on TorBox's documented API/CDN domains. Wrong, duplicated, disguised, or off-domain credential parameters are rejected.
- Signed TorBox links stay transient and are never written to Cedar settings, reports, or source-selection memory; URL query values remain redacted from diagnostics.
- The private provisioning workflow now supports Fire OS versions that require matching app/test signatures, while the normal GitHub release pipeline refuses every debuggable APK.

#### Fire TV validation

- Imported a TorBox-only setup bundle into Cedar's Android Keystore-backed vault on the connected AFTKM Fire TV Stick without clearing app data.
- Resolved a confirmed cached torrent through Cedar's device-side TorBox API flow, including file selection and signed URL generation, in 1.9 seconds.
- After explicit authorization, Cedar opened the TorBox CDN stream, rendered its first video frame, and sustained Media3 playback beyond five seconds; the bounded device test completed in 14.1 seconds.
- The disposable test package, plaintext setup/response files, temporary debuggable APKs, and temporary unsigned release output were removed before restoring the signed non-debuggable 1.2.74 build.
- The complete Android unit suite and the 1.2.74 release lint gate pass.

### 1.2.73 · build 76 · 2026-08-31 · released


Cedar 1.2.73 hardens Live TV refreshes and cross-platform Cedar Link synchronization while reducing unnecessary video work in the embedded guide preview.

#### What changed

- The current guide remains visible while the same profile refreshes its IPTV playlist and XMLTV data, instead of replacing usable content with a loading state.
- Large IPTV and guide rebuilds are serialized to reduce peak memory and CPU contention on memory-constrained televisions.
- Cedar Link coalesces a relay backlog to the newest complete Apple profile snapshot, imports it once, and advances the relay cursor only after a successful transaction.
- Foreground and background Cedar Link syncs now share one process-wide coordinator, preventing duplicate concurrent profile imports.
- Importing an Apple profile no longer republishes the same profile back to Apple, removing the observed Apple-to-Android feedback loop while preserving heartbeat and remote-device messages.
- The embedded Live guide preview now requests an adaptive rendition no higher than 540p. Entering fullscreen immediately restores the viewer's configured quality ceiling on the same tuned player.
- Fixed-resolution IPTV streams remain at their supplied resolution; Cedar does not silently transcode or reduce their playback quality.

#### Fire TV validation

- Installed and exercised on an AFTKM Fire TV Stick running Android 11 with approximately 1.7 GB RAM.
- Verified playlist and XMLTV retention, 4K HEVC live preview, fullscreen player reuse, playback source controls, and remote focus traversal.
- A fixed 3840 × 2160 HEVC test feed continued to play at its native resolution, as expected. Warm guide-navigation passes measured 49.2% and 54.3% janky frames versus the earlier 55–66% range, while guide-only warmed passes remained 11.7–12.5%.
- A staged Apple profile backlog produced one authenticated Android import with no echo publication or Cedar Link error.

### 1.2.72 · build 75 · 2026-08-31 · released


Cedar 1.2.72 reduces expensive fullscreen hero work while rapidly traversing Home and Branch Group rows on memory-constrained televisions.

#### What changed

- A deliberate single focus move keeps Cedar's existing hero response time.
- Repeated D-pad moves within a navigation burst receive an adaptive settle window, allowing superseded hero jobs to cancel before their fullscreen backdrop commits.
- The final focused item still receives the same full-screen backdrop without a fade or quality reduction.
- Detail metadata, availability, and trailer prefetch remain staged after the visible hero settles.
- No bitmap decoder or cache-size experiment that regressed physical Fire TV performance is included.

#### Fire TV validation

Two ordered A/B comparisons improved three-run median jank by 5.6% and 4.9%. A matched Perfetto pass improved jank from 22.81% to 18.41%, reduced app GC time by 9.0%, reduced texture-upload time by 15.5%, and lowered the worst measured UI frame from 39.54 ms to 29.00 ms. Late-session settled Graphics PSS fell 2.5%.

Performance remained variable: the pooled six-run median did not improve because of one candidate outlier, and total bitmap decode time rose in the matched trace. Cedar therefore keeps the change narrowly scoped to rapid focus bursts and does not alter single-step navigation, artwork quality, or cache capacity.

### 1.2.71 · build 74 · 2026-08-31 · released


Cedar 1.2.71 brings Android TV branch navigation in line with tvOS and reduces artwork work during aggressive remote navigation.

#### What changed

- Branch Groups now open as independent horizontal content rows, matching Cedar on tvOS.
- Removed the conflicting **Browse All** branch action and tab-style branch switching on television layouts.
- Added stable focus restoration and progressive skeleton loading while branch rows populate.
- Backdrops remain full-screen and cinematic without a fade overlay.
- Right-sized TMDB backdrops are requested and decoded for the surface that displays them.
- Memory-constrained TVs retain full-screen backdrops at up to 1280 x 720; capable devices retain the existing 1920 x 1080 ceiling.
- Artwork loading is limited to two concurrent jobs, uses a bounded decoded-bitmap cache, and avoids duplicate work for the same URL.
- Detail, availability, and trailer prefetch now waits for focus to settle instead of competing with rapid navigation.
- Explicit HTTP IPTV artwork and stream destinations remain supported, while HTTPS-to-HTTP redirects continue to be rejected.

#### Fire TV validation

On the connected Fire TV Stick, a three-run aggressive navigation pass on the final installed APK improved median janky frames from 18.02% to 16.14% (10.4% relative). Trace evidence showed 23% fewer bitmap decodes, 61% less total decode time, and an 85% reduction in the slowest bitmap decode. Results vary on cold installs while Android rebuilds runtime profiles and the device is under system memory pressure.

Linked profiles continue to treat Apple/iCloud as the authority for portable Cedar settings. Android-only preferences such as TorBox Instant and device playback tuning remain local to the Android TV.

### 1.2.60 · build 63 · 2026-08-31 · released


Cedar Android TV 1.2.60 completes Cedar's latest hardware-focused playback, performance, and television-parity pass.

- Adds reliable playback for supported Dolby Vision Profile 7 Matroska titles on compatible Fire TV hardware by converting video to Profile 8.1 while preserving direct TrueHD Atmos 7.1 output when the device and HDMI path support it.
- Reduces hidden-player polling and tightens player, artwork, and memory lifecycles for smoother operation on constrained televisions.
- Adds device-memory-aware focus motion, keeps Home artwork as a clean full-screen backdrop, and removes the redundant Browse All action from Home branch headers.
- Expands native television controls for Home branches, manifest add-ons, source ranking, EPG source binding, person pages, Live search and numeric tuning, subtitle timing, content advisories, and Cedar Link import and sync.
- Adds optional TorBox Instant source preparation with cached-only, bounded behavior that never starts an uncached torrent download.
- Preserves Cedar's permanent Android signing identity and 16 KiB native-library compatibility across all four packaged ABIs.

The Dolby Vision and TrueHD path was verified on physical Fire TV hardware with high-bitrate test titles. Availability still depends on the television, streaming device, receiver, source format, and licensed platform decoders.

### 1.2.44 · build 47 · 2026-08-29 · released


Cedar Android TV 1.2.44 brings Cedar's newest browsing, source, playback, profile, and appearance improvements to Android TV.

- Adds Browse All to eligible Home rails, with sorting and paged results.
- Adds automatic source and guide refresh schedules, source health and last-updated details, and adjustable Xtream catch-up timing.
- Adds safe, selective local-profile configuration copying for sources, add-ons, API keys, Home branches, and preferences without copying personal activity or account sessions.
- Adds Dark, System, and Light appearances, optional HTTPS source badge packs, and focused-title detail prefetch controls.
- Improves cross-provider matching and playback fallback while preserving provider-specific authorization.
- Adds optional Anime Skip intro, recap, and outro segments.
- Hardens Cedar Link sync compatibility and adds privacy-preserving companion status plus short-lived remote controls for linked Android TVs.
- Improves initial D-pad focus handoff between the navigation rail and screen content.
- Preserves RTMP playback with an official-source rebuild that supports Android's 16 KB page-size requirement across all four packaged ABIs.

The matching RTMP source and relinking kit, including provenance, checksums, build instructions, and license texts, is attached to this release.

### 1.2.43 · build 46 · 2026-08-27 · released


Cedar Link is now available for production Android TV profile transfers and encrypted Apple-to-Android profile sync.

- Adds **Profiles & Sharing → Link or Transfer Profile** and the matching Cedar device-pairing flow.
- Imports Cedar profiles from iPhone or iPad as one authenticated, transactional transfer, including compatible sources, settings, connected services, and protected credentials.
- Receives end-to-end encrypted profile updates through Cedar's ciphertext-only relay while keeping the television's last working local profile available during network failures.
- Supports bounded cross-platform compression for mature Apple profiles that exceed the original sync-document size, without increasing the relay's public request limits.
- Keeps small profile documents backward compatible and rejects oversized or malformed compressed payloads before import.
- Improves pairing, linked-profile status, manual resync, and failure messaging throughout Android TV settings.

Existing installations signed with Cedar's permanent Android release key can update normally from inside Cedar. Development-signed installations still require one manual replacement before joining the production update channel.

### 1.2.41 · build 44 · 2026-08-26 · released


Initial GitHub update-channel bridge for Cedar Android TV.

- Adds signed update manifests served by GitHub Pages.
- Adds versioned APK delivery through GitHub Releases.
- Allows only bounded HTTPS release redirects to Cedar's exact host allowlist.
- Keeps full manifest, APK hash, package, version, and Android signer verification before installation.

This build uses Cedar's permanent Android release signer. Existing development-signed installations require one manual replacement; subsequent versions can update from inside Cedar.

