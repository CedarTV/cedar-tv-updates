// Browser preferences are independent from both the household and the guest's library.
// Use a schema of closed choices: no untrusted text, URLs or credentials can be saved.
import { captionAppearanceSchema, captionStateDataset, captionControlStates } from './caption-appearance.js';
import { mountNavigationEditor } from './navigation-editor.js';
const key = 'cedar.web.preview.settings.v1';
const sizes = [['standard', 'Standard'], ['large', 'Large'], ['larger', 'Larger']];
const languages = [['auto', 'Automatic'], ['en', 'English'], ['es', 'Spanish'], ['fr', 'French'],
  ['de', 'German'], ['it', 'Italian'], ['pt', 'Portuguese'], ['ja', 'Japanese'], ['ko', 'Korean'], ['zh', 'Chinese']];
const {sourceSchema={}, sourceSections=[]}=typeof document!=='undefined'&&document.querySelector('meta[name="cedar-tailnet-ties"]')?await import('./source-preferences.js?v=2'):{};
const yearPositions = [['auto','Automatic'], ['topLeft','Top Left'], ['topCenter','Top Centre'], ['topRight','Top Right'],
  ['bottomLeft','Bottom Left'], ['bottomCenter','Bottom Centre'], ['bottomRight','Bottom Right']];
const episodeControls = typeof document!=='undefined' && !!document.querySelector('meta[name="cedar-silo-signin"]');
const schema = {
  ...(episodeControls ? {nextEpisodeEnabled:[false],waitForEpisodeToEnd:[false],
    nextEpisodeCountdownSeconds:[30,[5,10,15,20,30,45,60,90].map(n=>[n,n+' seconds'])]} : {}),
  ...sourceSchema,
  colorScheme: ['system', [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']]],
  appFont: ['system', [['system', 'System'], ['inter', 'Inter'], ['manrope-headings', 'Manrope Headings'], ['source-sans-3', 'Source Sans 3']]],
  startPage: ['home', [['home', 'Home'], ['live', 'Live'], ['library', 'Library'], ['search', 'Search']]],
  hideThumbnails: [false],
  captionColor: ['white', [['white', 'White'], ['yellow', 'Yellow'], ['cyan', 'Cyan']]],
  textSize: ['standard', sizes],
  highContrast: [false],
  posterDepth: [false],
  posterEdge: [28, [[28, 'Subtle'], [42, 'Balanced'], [56, 'Bold']]],
  posterSheen: [10, [[0, 'Off'], [10, 'Soft'], [16, 'Bright']]],
  posterCoverage: [0, [[0, 'Top'], [50, 'Half'], [100, 'Full']]],
  posterParallax: [false],
  reduceMotion: [false],
  phonePosterSize: ['standard', [['standard','Standard'], ['large','Large'], ['extraLarge','Extra Large']]],
  desktopPosterSize: ['standard', [['standard','Standard'], ['small','Small'], ['extraSmall','Extra Small']]],
  posterTitles: ['two', [['two','Two Lines'], ['one','One Line'], ['hidden','Hide']]],
  posterStyle: ['standard', [['standard','Default'], ['glass','Glass'], ['native','Native']]],
  posterYear: [true],
  posterYearPosition: ['auto', yearPositions],
  landscapeYearPosition: ['auto', yearPositions],
  posterProgress: ['standard', [['standard','Default'], ['percentage','Percentage'], ['remaining','Time Remaining'],
    ['bar','Progress Bar'], ['ring','Progress Ring'], ['off','Off']]],
  showProgress: [true],
  playbackRate: [1, [.5, .75, 1, 1.25, 1.5, 1.75, 2].map(rate => [rate, rate + '×'])],
  skipSeconds: [10, [10, 15, 30].map(seconds => [seconds, seconds + ' seconds'])],
  resumeBehavior: ['ask', [['ask', 'Ask Every Time'], ['resume', 'Always Resume'], ['startOver', 'Always Start Over']]],
  showRemainingTime: [true],
  showFinishTime: [false],
  videoFit: ['contain', [['contain', 'Fit'], ['cover', 'Fill']]],
  startMuted: [false],
  audioLanguage: ['auto', languages],
  captions: [false],
  captionLanguage: ['auto', languages],
  captionSize: ['standard', sizes],
  ...captionAppearanceSchema,
  guideStyle: ['standard', [['standard', 'Standard'], ['minimal', 'Minimal']]],
  timeFormat: ['system', [['system', 'System'], ['12h', '12-hour'], ['24h', '24-hour']]],
  cleanUpNames: [true],
  countryFlags: ['show', [['show', 'Show'], ['provider', "Provider's Only"], ['hide', 'Hide']]],
  sportIcons: ['provider', [['show', 'Show'], ['provider', "Provider's Only"], ['hide', 'Hide']]],
  emptySlotLabel: ['none', [
    ['none', 'No Event Scheduled'],
    ['channelName', 'Channel Name'],
    ['continuousTransmission', 'Continuous Transmission'],
    ['localProgramming', 'Local Programming'],
    ['programmingContinues', 'Programming Continues'],
    ['liveBroadcast', 'Live Broadcast']
  ]]
};
const valid = (field, value) => Object.hasOwn(schema, field) &&
  (schema[field][1]?.some(([option]) => option === value) ?? typeof value === 'boolean');

export function readPreferences(data) {
  // Former Compact Cards is closest to Extra Small on Mac. Phone starts at Standard.
  if (data && Object.hasOwn(data,'compactCards') && data.compactCards === true &&
      !Object.hasOwn(data,'desktopPosterSize')) data = { ...data, desktopPosterSize:'extraSmall' };
  return Object.fromEntries(Object.entries(schema).map(([field, [fallback]]) =>
    [field, data && Object.hasOwn(data, field) && valid(field, data[field]) ? data[field] : fallback]));
}

export function createSettingsStore(storage) {
  let value = readPreferences(), saved = true;
  try {
    if (storage === undefined) storage = window.localStorage;
    const raw = storage.getItem(key);
    if (raw && raw.length < 2048) value = readPreferences(JSON.parse(raw));
  } catch { saved = false; }
  function persist(reset) {
    try {
      if (reset) storage.removeItem(key);
      else storage.setItem(key, JSON.stringify(value));
      saved = true;
    } catch { saved = false; }
  }
  return {
    get: () => ({ ...value }),
    saved: () => saved,
    setMany(changes) {
      if (!Object.entries(changes).every(([field, value]) => valid(field, value))) return false;
      Object.assign(value, changes);
      persist(false);
      return true;
    },
    set(field, next) {
      if (!valid(field, next)) return false;
      value[field] = next;
      persist(false);
      return true;
    },
    reset() {
      value = readPreferences();
      persist(true);
    }
  };
}

// Select only media tracks exposed by the browser. Never touch metadata or chapter cues.
const matches = (track, language) => {
  // QuickTime's MP4 tracks can identify Spanish as spa rather than es.
  const tag = track.language;
  if (typeof tag !== 'string' || tag.length > 48 || !/^[a-z]{2,3}(?:-[a-z0-9]{1,8})*$/i.test(tag)) return false;
  const primary = tag.toLowerCase().split('-')[0];
  if (primary === language) return true;
  try { return Intl.getCanonicalLocales(primary)[0] === language; }
  catch { return false; }
};
export function applyTrackPreferences(video, prefs) {
  if (prefs.audioLanguage !== 'auto' && video.audioTracks) {
    const tracks = Array.from(video.audioTracks);
    const preferred = tracks.find(t => matches(t, prefs.audioLanguage));
    if (preferred) {
      // WebKit may mark its default track enabled after adding the preferred
      // one. Only disable other tracks once activation actually succeeds.
      try {
        if (!preferred.enabled) preferred.enabled = true;
        if (preferred.enabled) for (const t of tracks) if (t !== preferred && t.enabled) t.enabled = false;
      } catch {} // Some embedded engines expose read-only tracks.
    }
  }
  if (!prefs.captions || !video.textTracks) return;
  const tracks = Array.from(video.textTracks).filter(t => t.kind === 'captions' || t.kind === 'subtitles');
  const selected = tracks.find(t => matches(t, prefs.captionLanguage)) ||
    tracks.find(t => t.mode === 'showing') || tracks[0];
  for (const track of tracks) {
    if (track === selected) track.mode = 'showing';
    else if (track.mode === 'showing') track.mode = 'disabled';
  }
}

// Native cards the browser can't act on. Their rows are text only: no control, no saved value.
const appOnlyFields = new Set(['dvr','homeTrailers','homeAdvanced','homePosters','homeShare']);
const appOnly = (group, ...labels) => labels.map(label => {
  const field = `app.${group}.${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  appOnlyFields.add(field);
  return [field, label, ''];
});

// Mirrors Apps/Shared/SettingsCatalog.swift. Unsupported capabilities are described
// rather than presenting credentials, activation buttons or switches that do nothing.
export const settingsCatalog = [
  ['Appearance & Navigation', [
    ['general', 'Appearance & General', [
      ['Theme', [
        ['appFont', 'App Font', 'Manrope changes headings only. Video captions stay separate.'],
        ['colorScheme', 'Light & Dark', 'System follows the appearance of this device.'],
        ['highContrast', 'Increase Contrast', 'Make secondary labels and outlines easier to see.'],
        ['themeAppOnly', 'Theme Style, Accent Color & Background (App only)', 'Cyber and Halloween theme styles, accent colors and backgrounds are set in the Cedar app and don’t apply to this preview.']
      ]],
      ['Browser Display', [
        ['textSize', 'Text Size', 'Scale text throughout Cedar Web.'],
        ['reduceMotion', 'Reduce Motion', 'Limit animation and movement.'],
        ['generalAppOnly', 'App Language, Haptics & Setup Assistant (App only)', 'These settings only exist in the Cedar app. This browser follows your system language.']
      ]]
    ]],
    ['navigationLayout', 'Navigation', [
      ['On This Device', [
        ['startPage', 'Start Page', 'Where Cedar opens the next time you load it.'],
        ['navigationOrder', 'Edit Navigation', 'Reorder and show or hide pages in this browser. Renaming and the Cedar app’s other navigation choices stay in the app.']
      ]]
    ]]
  ]],
  ['Home & Display', [
    ['branches', 'Home Screen & Branches', [
      ['Home', [
        ['customize','Layout','Customize Home, Super Hero, Minimalist'],
        ['homeContent','Content','Standard, My Taste'],
        ['homeTrailers','Trailer Previews','Trailer language and timing']
      ]],
      ['Hero', [
        ['homeStyle','Hero Style','Carousel, card, fullscreen, fade'],
        ['homeRotate','Auto-Rotate Hero','Automatic rotation, idle timer'],
        ['homeAdvanced','Advanced Hero Options','Primary Source, Secondary Source, lists and titles'],
        ['homeFacts','Hero Details','Metadata and ratings']
      ]],
      ['Branches', [
        ['homeRows','Branches','Visibility, order, add branch, branch groups'],
        ['homePosters','Always Use Posters','Expanded branches and folders'],
        ['homeShare','Import & Export Branches','Import from file, import from link, export branches, share setup'],
        ['homeRestore','Restore Default Branches','Reset the arrangement']
      ]]
    ]],
    ['posters', 'Posters & Cards', [
      ['Poster Size', [
        ['phonePosterSize', 'Size', 'This browser only. Larger sizes show fewer titles.'],
        ['desktopPosterSize', 'Size', 'This browser only. Smaller sizes show more titles.']
      ]],
      ['Appearance', [
        ['posterTitles','Titles','Show two lines, one line, or hide titles on Home and Library cards.'],
        ['postersAppOnly','Enhanced Posters (App only)','External poster providers and Poster Studio require the Cedar app.']
      ]],
      ['Cedar Overlays', [
        ['posterStyle','Style','Default and Glass float over the artwork. Native uses fixed edge positions.'],
        ['posterYear','Release Year','Only when the title has a release year. Automatic places it below the title, or over the art when titles are hidden.'],
        ['posterYearPosition','Poster Position','Release year on portrait artwork.'],
        ['landscapeYearPosition','Landscape Position','Release year on wide artwork.'],
        ['posterProgress','Continue Watching','Uses saved playback progress in this browser. Show Progress Time must be on.'],
        ['completionAppOnly','Watched Status & Series Progress (App only)','The web player doesn’t receive completion history.']
      ]],
      ['Poster Depth', [
        ['posterDepth', 'Depth Effect', 'A soft edge highlight and top sheen.'],
        ['posterEdge', 'Edge Glow', 'Customize the highlight.'],
        ['posterSheen', 'Top Sheen', 'Customize the reflected light.'],
        ['posterCoverage', 'Edge Coverage', 'Customize how far the highlight extends.']
      ]],
      ['Motion', [['posterParallax', 'Poster Parallax', 'Move artwork slightly as you browse. Paused with Reduce Motion.']]]
    ]],
    ['contentDisplay', 'Detail Page Display', [
      ['Playback', [['showProgress', 'Show Progress Time', 'Show the saved position in Continue Watching and on detail pages. Hiding it keeps your progress.']]],
      ['Detail Page Sections', [['contentDisplayAppOnly', 'Hero Style, Badges & Ratings (App only)', 'Hero Style, Button Color, Detail Badges, rating sources and order, and reordering detail page sections are only available in the Cedar app.']]]
    ]],
    ['metadata', 'Metadata & Artwork', [
      ['Artwork', [['hideThumbnails', 'Hide Chapter Artwork', 'Avoid spoilers when browsing chapters on a title page.']]],
      ['Metadata Sources', [['metadataAppOnly', 'Metadata Services & Languages (App only)', 'Choosing metadata sources, metadata and artwork languages, and TMDB/TVDB/Fanart/RPDB keys are only available in the Cedar app.']]]
    ]]
  ]],
  ['Playback', [
    ['playback', 'Playback', [
      ['In This Browser', [
        ['playbackRate', 'Playback Speed', 'Default speed for new videos.'],
        ['videoFit', 'Video Display', 'Fill crops the edges to remove black bars.']
      ]],
      ['Player Controls', appOnly('controls', 'Control Layout', 'Arrange Controls')],
      ['Player Orientation', appOnly('orientation', 'Player Orientation')],
      ['Player App', appOnly('player', 'Play Using')],
      ['Quality', appOnly('quality', 'Maximum Quality', 'Prefer HDR')],
      ['Playback Buffer', appOnly('buffer', 'Read Ahead', 'Live TV')],
      ['Picture (Experimental)', appOnly('picture', 'Preset', 'Brightness', 'Contrast', 'Saturation', 'Gamma')],
      ['Gesture Controls', appOnly('gesture', 'Double-Tap Sides to Skip', 'Double-Tap Middle',
        'Swipe Left Side for Brightness', 'Swipe Right Side for Volume', 'Pinch to Fill Screen',
        'Hold Speed', 'Slide While Holding to Change Speed')],
      ['Seeking', [
        ['skipSeconds', 'Skip Interval', 'Sets Skip Back and Skip Forward together.'],
        ...appOnly('seeking', 'Precise Seeking', 'Preview Frames While Scrubbing')
      ]],
      ['Time Display', [
        ['showRemainingTime', 'Show Remaining Time', 'Otherwise the player shows the total length.'],
        ['showFinishTime', 'Show Finish Time', 'Shows when playback will end at the current speed.'],
        ...appOnly('time', 'Show Intro & Recap Markers')
      ]],
      ['Episode Playback', episodeControls ? [
        ...appOnly('episode','Automatically Skip Intros','Automatically Skip Recaps'),
        ['nextEpisodeEnabled','Next Episode','Offer the next available episode in this Silo season. Choose Play on its detail page.'],
        ['waitForEpisodeToEnd','Wait for Episode to End','Show the offer only when the episode finishes.'],
        ...appOnly('episodeAuto','Automatically Start Next Episode'),
        ['nextEpisodeCountdownSeconds','Show Next Episode','Time before the end of the episode.']
      ] : appOnly('episode', 'Automatically Skip Intros', 'Automatically Skip Recaps',
        'Next Episode', 'Wait for Episode to End', 'Automatically Start Next Episode', 'Next Episode Countdown')],
      ['Learn Next Episode Timing', appOnly('learning', 'Learn Next Episode Timing')],
      ['Resume Playback', [['resumeBehavior', 'When Resuming', 'Applies to progress saved in this browser.']]],
      ['Watch Together', appOnly('together', 'Your Name')],
      ['Player Presentation', appOnly('presentation', 'Smart Completion', 'Source Badges')],
      ['Post-Play Recommendations', appOnly('postplay', 'Post-Play Recommendations',
        'Recommendation Source', 'Movie Recommendation Timing')],
      ['Player Notices', appOnly('notices', 'Content Advisories & Timed Warnings', 'Post-Credits Scene Notices')],
      ['Cinema Lighting', appOnly('lighting', 'Cinema Lighting')]
    ]],
    ['audioSubtitles', 'Audio & Subtitles', [
      ['In This Browser', [['startMuted', 'Start Muted', 'Open each video with sound off.']]],
      ['Languages', [
        ['audioLanguage', 'Audio Language', 'Prefer a matching track when the browser exposes one.'],
        ['captionLanguage', 'Subtitle Language', 'Used when Prefer Captions is on.'],
        ...appOnly('languages', 'Prefer Hearing-Impaired Subtitles', 'Only Show Preferred Languages')
      ]],
      ['Audio Boost', appOnly('boost', 'Default Boost')],
      ['Surround Sound', appOnly('surround', 'Convert DTS & TrueHD To')],
      ['Automatic Subtitles', [
        ['captions', 'Prefer Captions', 'Show captions or subtitles when available. Otherwise use browser defaults.'],
        ...appOnly('automatic', 'Show Forced Subtitles', 'Show When Muted', 'Show on Skip Back')
      ]],
      ['Subtitle Sources', appOnly('subsources', 'Embedded Subtitles', 'AI Subtitles', 'Search Online Subtitles',
        'Subtitle Services', 'Online Subtitle Limit', 'Show Subtitle Sources')],
      ['Translation', appOnly('translation', 'Translate Subtitles', 'Translate To', 'Show Original Too')],
      ['Presentation', appOnly('style-mode', 'Style')],
      ['Presets', appOnly('presets', 'Subtitle Presets')],
      ['Text', [
        ['captionFont', 'Font', 'Browser Default keeps the browser’s caption font. Other choices use fonts on this device.'],
        ['captionSize', 'Subtitle Size', 'System players may use device settings.'],
        ['captionWeight', 'Weight', 'Browser Default keeps the browser’s caption weight.'],
        ...appOnly('text', 'Italic'),
        ['captionColor', 'Text Colour', 'For web captions where supported.'],
        ...appOnly('custom', 'Custom Text Colour')
      ]],
      ['Style', [
        ['captionEdge', 'Edge Style', 'Outline and shadow are drawn on the text.'],
        ['captionEdgeThickness', 'Edge Thickness', 'Used with Outline and Outline + Shadow.'],
        ...appOnly('edge', 'Edge Colour', 'Custom Edge Colour', 'Backdrop', 'Backdrop Colour', 'Opacity')
      ]],
      ['Position', appOnly('position', 'Horizontal Alignment', 'Vertical Alignment', 'Vertical Offset',
        'Left Margin', 'Right Margin', 'Sync Offset')],
      ['Image Subtitles', appOnly('image', 'Image Scale', 'Horizontal Offset', 'Vertical Offset')],
      ['Online Subtitles', appOnly('online', 'Addic7ed (TV Episodes)')],
      ['HDR', appOnly('hdr', 'Dim Subtitles in HDR')],
      ['Devices', appOnly('devices', 'Use This Look on All Devices', 'Reset to Defaults')]
    ]],
    ['sourcePreferences', 'Source Settings', [
      ['In This Browser', [['source', 'Open a Video', 'Choose a compatible local video without uploading it.']]],
      ['Discovery', appOnly('discovery', 'Only Show Titles I Can Play')],
      ['Selection', appOnly('selection', 'Sorting Preset', 'Auto-Play Best Source', 'Quick Play from Posters',
        'Prioritize Source Types')],
      ['Requirements', appOnly('requirements', 'Resolutions', 'Release Types', 'Minimum File Size',
        'Maximum File Size', 'HDR Only', 'Dolby Vision Only', 'Dolby Atmos Only', 'Cached Streams Only',
        'Preferred Audio Language Only', 'Excluded Audio Languages', 'Allowed Audio Formats',
        'Minimum Audio Channels', 'Keep Sources With Unknown Details')],
      ['Fetching', appOnly('fetching', 'Preload Stream Results', 'Source Timeout')],
      ['Limits', appOnly('limits', 'Max Sources', 'Limit per Source', 'Merge Duplicate Files')],
      ['Appearance', appOnly('cards', 'Source Cards', 'Picker Top Bar')],
      ['Memory', appOnly('memory', 'Remember Source Selection', 'Reuse Last Link', 'Reset Source Preferences')]
    ]],
    ['downloads', 'Downloads', [
      ['In This Browser', [['offline', 'Offline Playback', 'This browser does not download titles. Use Library to play video files already on this device.']]],
      ['Airplane Mode', appOnly('airplane', 'Airplane Mode', 'Switch Automatically')],
      ['Offline Downloads', appOnly('queue', 'Manage Downloads')],
      ['Selection & Limits', appOnly('selection-limits', 'Auto-Select Download', 'Download Quality', 'Maximum Resolution')],
      ['Queue & Network', appOnly('network', 'Simultaneous Downloads', 'Download Using')],
      ['Next Episodes', appOnly('next', 'Download Next Episodes')],
      ['Retention', appOnly('retention', 'Delete After Watching', 'Storage Limit')],
      ['Offline Languages', appOnly('offline-languages', 'Download Subtitles', 'Preferred Audio', 'Preferred Subtitles')],
      ['Source Permissions', appOnly('permissions', 'Emby', 'Plex', 'Jellyfin', 'Cedar Library')]
    ]],
    ['liveTVDVR', 'Live TV & DVR', [
      ['Guide Display', [
        ['guideStyle', 'Guide Style', 'Minimal puts the name beside the logo and hides program times.'],
        ['timeFormat', 'Time Format', 'Use your system clock or choose a time display.'],
        ['cleanUpNames', 'Clean Up Names', 'Show concise channel names in the guide.'],
        ['countryFlags', 'Country Flags', 'Choose whether country flags appear in cleaned channel names.'],
        ['sportIcons', 'Sport Icons', 'Choose whether sport icons appear in cleaned channel names.'],
        ['emptySlotLabel', "When There's No Guide Data", 'Choose what to show when a channel has no scheduled listings.'],
        ...appOnly('guide', 'Recent Channel Guide')
      ]],
      ['Channel Experience', appOnly('channels', 'Custom Lineups', 'Multiview', 'Cleaner')],
      ['Sports Bar', appOnly('sports', 'Sports Bar')],
      ['IPTV Playlists', appOnly('playlists', 'Add Playlist', 'Expiry Reminders')],
      ['Live Rewind', appOnly('rewind', 'Rewind Window', 'Rewind Storage')],
      ['Recording', [['dvr', 'Home DVR', 'Recording is not connected in this browser.']]]
    ]]
  ]],
  ['Accounts & Services', [
    ['connectedServices', 'Connected Services', [
      ['Watchlists & Ratings', [['tracking', 'Tracking Accounts', 'Trakt, Simkl and MDBList watch history is not synced. My List is local to this browser.']]]
    ]],
    ['mediaServers', 'Media Servers', [
      ['Sources', [['servers', 'Jellyfin & Silo', 'Private media servers are not connected in this browser. No server credentials are requested.']]]
    ]],
    ['whereToWatch', 'Where to Watch', [
      ['Availability', [['services', 'Streaming Services', 'This browser does not look up regional offers or subscriptions.']]]
    ]],
    ['vpn', 'VPN', [
      ['Network', [['network', 'Device VPN', 'Cedar Web uses the network connection provided by your browser. Manage VPN connections in your device settings.']]]
    ]]
  ]],
  ['Profiles & Sync', [
    ['profiles', 'Profiles & Family', [
      ['On This Device', [['profile', 'Edit Profile', 'Guest on this browser. No Cedar Home is connected.']]]
    ]],
    ['settingsSync', 'Household & Sync', [
      ['Cedar Home', [['pair', 'Device Pairing', 'Pairing is available on the private Cedar Web host. This public preview never asks for your account or server credentials.']]]
    ]]
  ]],
  ['App', [
    ['notifications', 'Notifications', [
      ['Alerts', [['alerts', 'Notifications', 'Cedar Web does not request notification permission or send alerts.']]]
    ]],
    ['dataStorage', 'Storage & Maintenance', [
      ['On This Device', [
        ['reset', 'Reset Preferences', 'Restore default browser settings. Your list, Home layout and saved progress stay intact.'],
        ['clear', 'Clear Demo Data', 'Remove My List and playback progress from this browser. Keep your preferences.']
      ]]
    ]],
    ['privacyDiagnostics', 'Privacy & Security', [
      ['Privacy', [
        ['storage', 'Browser Storage', 'Settings, My List and saved positions stay in this browser. Local files are not uploaded.'],
        ['stream', 'Playback', 'The sample streams from Mux when you press Play. No household sign-in is needed.']
      ]]
    ]],
    ['about', 'About Cedar', [
      ['Cedar Web', [['version', 'Web Preview', 'Browser playback for sample media and your own files. Settings apply to this browser only.']]]
    ]]
  ]]
];

// Monochrome web glyphs with the same visual roles as the native sidebar symbols.
const paths = {
  general: 'M19 15c6-2 2-12-7-12a10 10 0 1 0 0 18c5 0-1-6 4-6z M6 11h.5 M9 7h.5 M14 7h.5 M18 10h.5',
  navigationLayout: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2zm6 0v16M5 8h2m-2 4h2',
  branches: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  posters: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2z',
  contentDisplay: 'M4 8h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2v-9q0-2 2-2zM5 5h14M8 2h8',
  metadata: 'M15 15l6 6M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zM7 8h6m-6 4h4',
  playback: 'M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1zM10 9l5 3-5 3z',
  audioSubtitles: 'M5 3h14q3 0 3 3v9q0 3-3 3h-7l-5 4v-4H5q-3 0-3-3V6q0-3 3-3zM6 10h12M6 14h5m3 0h4',
  sourcePreferences: 'M3 5h5m3 0h10M3 12h12m3 0h3M3 19h3m3 0h12M9 3v4m7 3v4M7 17v4',
  downloads: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v11m-4-4 4 4 4-4',
  liveTVDVR: 'M2 4h20v13H2zM8 20h8M10 8l5 2.5-5 2.5z',
  guideStyle: 'M3 4h18v6H3zM3 14h18v6H3z',
  connectedServices: 'M15 10a6 6 0 1 0 0 5H9l-2 2H4l-2-2v-3l2-2zM19 12h.2',
  mediaServers: 'M3 3h18v5H3zM3 10h18v5H3zM3 17h18v5H3zM17 5.5h1M17 12.5h1M17 19.5h1',
  whereToWatch: 'M3 8h18v13H3zM5 5h14M8 2h8M10 12l5 2.5-5 2.5z',
  vpn: 'M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M9 11h6v5H9zM10 11V9a2 2 0 1 1 4 0v2',
  profiles: 'M11 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0zM1 20q1-12 13 0zm14-9a3 3 0 1 0 0-6M16 14q6 0 7 6h-5',
  settingsSync: 'M6 18a5 5 0 0 1 0-10 6 6 0 0 1 12 1 4.5 4.5 0 0 1 0 9z',
  notifications: 'M5 11a7 7 0 0 1 14 0q0 4 2 6H3q2-2 2-6zM10 20q2 3 4 0M12 2v2',
  dataStorage: 'M2 14l4-9h12l4 9v5H2zm0 0h20M17 16.5h1M5 16.5h4',
  privacyDiagnostics: 'M6 12V5q2-3 3 0v5-7q2-3 3 0v7-6q2-3 3 0v6-4q2-3 3 0v7l2-3q4-1 1 4l-4 6q-6 5-11-2l-4-6q-1-4 4 0z',
  about: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM11 11h1v6m-1 0h2M12 7v.3',
  search: 'M16 16l5 5M18 11a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0z',
  add: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0zM7 12h10M12 7v10',
  next: 'M9 5l7 7-7 7',
  cedarLibrary: 'M12 2 5 11h3l-5 7h18l-5-7h3zM12 18v4',
  silo: 'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  close: 'M5 5l14 14M5 19 19 5', back: 'M15 4l-8 8 8 8'
};
const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim();
const keywords = {
  guideStyle: 'standard minimal epg channel name logo program time minutes remaining display',
  timeFormat: 'system clock 12 24 hour',
  cleanUpNames: 'clean up channel names concise prefix suffix quality',
  countryFlags: 'country flags emoji region channel names',
  sportIcons: 'sport icons emoji football basketball soccer',
  emptySlotLabel: 'empty guide no event scheduled channel name continuous transmission local programming live broadcast',
  skipSeconds: 'forward backward skip 10 15 30 seconds',
  appFont: 'inter system manrope headings source sans 3 font typography',
  colorScheme: 'system dark light appearance',
  customize: 'hero layout order hide',
  pair: 'link sync code copy device household',
  ties: 'manifest url install tobacco tie username password',
  captionLanguage: 'closed captions subtitles',
  captionColor: 'color text subtitle',
  captionFont: 'font typeface typography subtitles captions',
  captionWeight: 'weight bold light thickness subtitles captions',
  captionEdge: 'edge outline shadow subtitles captions',
  captionEdgeThickness: 'edge outline thickness thin thick subtitles captions'
};
export function settingsSearch(query, entries=settingsCatalog) {
  const text = normalize(query);
  const tokens = text.match(/[\p{L}\p{N}]+/gu);
  if (!tokens) return [];
  const results = [];
  // Match all words; exact row titles beat prefixes and destination-only matches.
  for (const [category, routes] of entries) {
    for (const [route, title, sections] of routes) {
      function add(field, label, extra = '') {
        const candidate = normalize([label, title, category, extra, keywords[field] || ''].join(' '));
        if (!tokens.every(t => candidate.includes(t))) return;
        const name = normalize(label), parent = normalize(title);
        const appRow = appOnlyFields.has(field);
        const rank = (name === text ? 0 : name.startsWith(text) ? 1 : name.includes(text) ? 2 :
          parent === text ? 3 : parent.startsWith(text) ? 4 : 5) + (appRow ? .5 : 0);
        results.push({ field, label, route, title, rank, appOnly: appRow });
      }
      add(null, title);
      for (const [section, items] of sections) {
        for (const [field, label, hint] of items) add(field, label, section + ' ' + hint);
      }
    }
  }
  return results.sort((a, b) => a.rank - b.rank || a.label.localeCompare(b.label));
}

// Cedar's creator seals one configured URL per username component. Open
// exactly one locally. The private broker still enforces its own origin and
// path policy, and neither half of the credential pair is sent to it.
async function openCedarTie(username, password, subtle) {
  function decode(value) {
    if (!/^[A-Za-z0-9_-]+$/.test(value)) throw Error('Invalid credentials');
    const raw = value.replaceAll('-', '+').replaceAll('_', '/');
    const bytes = atob(raw);
    if (btoa(bytes).replace(/=+$/, '') !== raw) throw Error('Invalid credentials');
    return Uint8Array.from(bytes, ch => ch.charCodeAt(0));
  }
  if (!username.startsWith('cedar-user1.') || username.length > 8192 ||
      !/^cedar-pass1\.[A-Za-z0-9_-]{43}$/.test(password)) throw Error('Invalid credentials');
  const box = decode(username.slice('cedar-user1.'.length));
  if (box.length < 29) throw Error('Invalid credentials');
  const raw = decode(password.slice('cedar-pass1.'.length));
  let plaintext;
  try {
    const key = await subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    plaintext = new Uint8Array(await subtle.decrypt({
      name:'AES-GCM', iv:box.subarray(0,12), tagLength:128,
      additionalData:new TextEncoder().encode('cedar-tie1.'),
    }, key, box.subarray(12)));
    const value = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(plaintext));
    if (value?.v !== 1 || value.kind !== 'addon' || typeof value.url !== 'string')
      throw Error('Invalid credentials');
    return value.url;
  } finally {
    raw.fill(0);
    plaintext?.fill(0);
  }
}

export function mountSettings(root, { homeSetup, onChange, onReset, onPair, onClose, storage, filterTrackDefaults, webAccessLabel='Manage Browser Access', navigation, tieAPI, openTieTitle } = {}) {
  const state = createSettingsStore(storage);
  const doc = root.ownerDocument;
  const directSilo = !!onPair && !!doc.querySelector('meta[name="cedar-silo-signin"]');
  // A private account form is not a general-purpose pairing or guide grant.
  // Filter the catalog before building either the list or its search index.
  const ties = (directSilo || !!tieAPI) && !!doc.querySelector('meta[name="cedar-tailnet-ties"]') &&
    !!doc.querySelector('.nav-item[data-view="search"]');
  const trialEnabled = !tieAPI && ties && !!doc.querySelector('meta[name="cedar-home-trial"]');
  let refreshTrial;
  const tracking = !tieAPI && ties && !!doc.querySelector('meta[name="cedar-tracking"]');
  const noGuide = !!onPair && !doc.querySelector('meta[name="cedar-live-guide"]');
  const guideOnly = directSilo && !noGuide && !!doc.querySelector('meta[name="cedar-tailnet-guide"]');
  const directRows = {
    profile: ['Edit Profile','Your display name is local to this browser. It does not change your Silo viewer.'],
    servers: ['Silo', ties ? 'Optional. Sign in to browse your Silo library.' :
      'Sign in to open your Silo library. Local video files do not need a Silo account.'],
    stream: ['Playback','Signing out stops Silo playback and clears this tab’s Silo library, list and progress.'],
    storage: ['Browser Storage','Display preferences stay in your browser. Local videos are not uploaded.'],
    version: ['Cedar Web', ties ? 'Search movies and shows, add a Tobacco Tie or open your Silo library.' :
      'Play videos from your Silo library or this device.'],
  };
  const unavailable = new Set(['downloads','whereToWatch','vpn','settingsSync','notifications','connectedServices']);
  // The owner-only web preview follows the Apple settings catalogue even when
  // a feature has no web implementation. Informational rows never render controls.
  const previewUnavailable = {
    whereToWatch: [
      ['Country',[['availabilityCountry','Country','Set the lookup region in the Cedar app. Regional offers aren’t available in Cedar Web.']]],
      ['Selected Services',[['services','Streaming Services','Choose your services in the Cedar app.']]],
      ['Availability Types',[['availabilityTypes','Availability Types','Streaming, rental and purchase filters are available in the Cedar app.']]],
      ['Playback',[['availabilityPlayback','Playback','Opening provider apps is available in the Cedar app.']]],
      ['Display',[['availabilityDisplay','Display','Availability display can be changed in the Cedar app.']]],
    ],
    vpn: [
      ['Set Up VPN',[['vpnService','Choose a VPN Service','Cedar Web uses the browser’s network. Set up per-source VPN routing in the Cedar app.']]],
      ['Other Ways to Add',[
        ['vpnImport','Import WireGuard File…','Import a configuration in the Cedar app.'],
        ['vpnPaste','Paste Configuration','Paste a configuration in the Cedar app.'],
      ]],
    ],
    settingsSync: [
      ['Your Household',[
        ['householdProfiles','Profiles','Manage synced profiles in the Cedar app.'],
        ['syncUnavailable','People & Sharing','Cedar Home is not connected in this web preview. Changes here do not currently sync to other devices.'],
      ]],
      ['Other Devices',[['copyProfile','Copy a Profile','Send or receive a one-time copy in the Cedar app.']]],
    ],
    notifications: [
      ['New Releases',[['alerts','Release Notifications','Cedar Web does not send alerts or request notification permission.']]],
      ['Sports',[['sportsAlerts','Game Alerts','Set game reminders in the Cedar app.']]],
      ['Apple Calendar',[['calendarAlerts','Apple Calendar','Calendar integration is available in the Cedar app.']]],
      ['On This Device',[['deviceAlerts','Notifications','Manage notification permissions on your device.']]],
    ],
    connectedServices: [['Accounts',[['tracking','Tracking Accounts','Trakt, Simkl and other tracking accounts are not available on this preview host.']]]]
  };
  const subtitles = directSilo ? {mediaServers:ties?'Cedar Library · Silo':'Silo',
    profiles:'Local display name',liveTVDVR:guideOnly?'Schedule only':undefined} : {};
  const entries = settingsCatalog.map(([category,routes]) => [
    directSilo && !ties && category === 'Profiles & Sync' ? 'Profile' : category,
    routes.flatMap(([route,title,sections]) => {
      if (route === 'liveTVDVR' && noGuide) return [];
      if (!directSilo && !tieAPI) return [[route,title,sections]];
      if (route==='connectedServices'&&tracking) return [[route,title,[['Accounts',[['tracking','Watch Statistics','Connect Trakt or Simkl to view account statistics. Playback sync is not available yet.']]]]]];
      if (route==='settingsSync'&&trialEnabled) return [[route,title,[
        ['Cedar Home',[['homeTrial','Auto-Rotate Hero','Connect Test Mac']]],
        ['Your Household',[['householdProfiles','Profiles','Manage synced profiles in the Cedar app.'],
          ['syncUnavailable','People & Sharing','This test shares only Auto-Rotate Hero. Household profiles and sources are not shared.']]],
        ['Other Devices',[['copyProfile','Copy a Profile','Send or receive a one-time copy in the Cedar app.']]]
      ]]];
      if (unavailable.has(route)) return ties ? [[route,title,previewUnavailable[route] ?? sections]] : [];
      if (route==='sourcePreferences'&&ties) {
        // Each working control takes the place of its native row.
        const native = {sourceSort:'Sorting Preset', sourceMinResolution:'Resolutions',
          sourceMinBytes:'Minimum File Size', sourceMaxBytes:'Maximum File Size', sourceCachedOnly:'Cached Streams Only',
          sourceKeepUnknown:'Keep Sources With Unknown Details', sourceMaxResults:'Max Sources'};
        const working = sourceSections.flatMap(([,items]) => items);
        return [[route,title,sections.map(([name,items]) => [name,items.map(row =>
          working.find(([field]) => native[field] === row[1]) || row)])]];
      }
      if (route === 'mediaServers' && ties) {
        return [[route,title,[['Add Connection',[
          ['ties','Cedar Library','Add Tobacco Ties to your Cedar Library.'],
          ['servers', ...directRows.servers],
        ]]]]];
      }
      if (route === 'liveTVDVR' && !ties) title = 'Live TV';
      // Hosts without the full preview list only what they can do.
      if (route === 'profiles' && !ties) title = 'Browser Profile';
      if (route === 'dataStorage' && ties) return [[route,title,[
        ['Artwork Cache',[['artCacheInfo','Artwork Cache','Cedar Web manages cached artwork automatically.']]],
        ['Metadata Cache',[['metadataCacheInfo','Metadata Cache','Cedar Web refreshes cached title information automatically.']]],
        ['Catalogue',[['catalogueInfo','Catalogue','Rebuilding or clearing a media catalogue must be done in the Cedar app.']]],
        ['Danger Zone',[
          ['reset','Reset Preferences','Restore default browser settings without disconnecting.'],
          ...(onReset ? [['clear','Clear Demo Data','Remove browser playback progress and My List without changing settings.']] : []),
        ]],
      ]]];
      if (route === 'about' && ties) return [[route,title,[
        ['Cedar Web',[['version',...directRows.version]]],
        ['About Cedar',[
          ['aboutChangelog','Changelog','The release history is available in the Cedar app.'],
          ['aboutRate','Rate Cedar','Rate the Cedar app in the App Store.'],
          ['aboutIntegrations','Integrations','See available providers in Connected Services and Media Servers.'],
          ['aboutAcknowledgements','Acknowledgements','See acknowledgements and open-source licences in the Cedar app.'],
          ['aboutPrivacy','Privacy Policy','See the privacy policy in the Cedar app.'],
          ['aboutContent','Content Policy','See the content policy in the Cedar app.'],
        ]],
      ]]];
      if (route === 'profiles' && ties) return [[route,title,[
        ['Profiles',[
          ['profile',...directRows.profile],
          ['addHouseholdProfile','Add Profile','Create household profiles in the Cedar app.'],
        ]],
        ['Administration',[['parentalControls','Parental Controls','PINs and age restrictions are managed in the Cedar app.']]],
      ]]];
      if (route === 'privacyDiagnostics' && ties) return [[route,title,[
        ['Profile Locks',[['privacyLocks','PINs & Parental Controls','Profile locks are configured in the Cedar app.']]],
        ['Privacy',[['storage',...directRows.storage],['stream',...directRows.stream]]],
        ['Diagnostics',[['localDiagnostics','Diagnostics','View and manage diagnostic logs in the Cedar app.']]],
      ]]];
      return [[route,title,sections.map(([name,items]) => [
        name,items.filter(([field]) => (ties || !appOnlyFields.has(field)) && (field !== 'clear' || onReset))
          .map(row => Object.hasOwn(directRows,row[0]) ? [row[0],...directRows[row[0]]] : row),
      ]).filter(([,items]) => items.length)]];
    }),
  ]).filter(([,routes]) => routes.length);
  function currentPreferences() {
    const prefs = state.get();
    // Keep the saved choice intact for hosts that actually provide the guide.
    if (noGuide && prefs.startPage === 'live') prefs.startPage = 'home';
    return prefs;
  }
  const video = doc.getElementById('video');
  const speed = doc.getElementById('playback-speed');
  const controller = new AbortController();
  const listen = (el, event, fn) => el?.addEventListener(event, fn, { signal: controller.signal });
  const node = (type, className, text) => {
    const el = doc.createElement(type);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const button = (label, action) => {
    const el = node('button', 'pref-action', label);
    el.type = 'button';
    listen(el, 'click', action);
    return el;
  };

  const layout = node('div', 'preferences');
  const compact = doc.defaultView.matchMedia('(max-width: 760px)');
  // Use the phone shell breakpoint, including a phone rotated into landscape.
  const phoneShelves = doc.defaultView.matchMedia('(max-width:800px), (max-width:960px) and (max-height:500px) and (pointer:coarse)');
  const posterField = () => phoneShelves.matches ? 'phonePosterSize' : 'desktopPosterSize';
  const posterRows = new Map();
  const controls = new Map(), rows = new Map(), panels = new Map();
  const browser = node('div', 'pref-browser');
  const routes = node('nav', 'pref-routes');
  routes.setAttribute('aria-label', 'Settings categories');
  const catalog = node('div', 'pref-catalog');
  const matches = node('div', 'pref-matches');
  const detail = node('div', 'pref-detail');
  const bar = node('div', 'pref-bar');
  const title = node('h2', 'pref-title', 'Appearance & General');
  title.tabIndex = -1;
  const content = node('div', 'pref-content');
  const status = node('p', 'pref-status');
  status.setAttribute('role', 'status');
  const count = node('p', 'pref-sr');
  count.setAttribute('role', 'status');
  const warning = node('p', 'pref-warning', 'Browser storage is unavailable. Changes may only last until you reload.');
  warning.setAttribute('role', 'status');
  const search = node('input', 'pref-search');
  search.type = 'search';
  search.autocomplete = 'off';
  search.placeholder = 'Search Settings';
  search.setAttribute('aria-label', search.placeholder);
  search.maxLength = 128;
  const icon = name => {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = doc.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', paths[name]);
    svg.append(path);
    return svg;
  };
  const iconButton = (name, label, action) => {
    const el = button('', action);
    el.className = 'pref-icon pref-' + name;
    el.setAttribute('aria-label', label);
    el.append(icon(name));
    return el;
  };
  let confirmation, lastTrigger, tiesControl, selected = 'general';
  // Borrow the existing form, not a second copy of drafts, save logic or viewer bindings.
  const homePage=homeSetup?.inline;
  function homeHeading(name) {
    layout.classList.toggle('pref-nested',!!name);
    goBack.setAttribute('aria-label',name?'Back to Home & Branches':'Back to Settings');
    title.textContent=name||'Home & Branches';
    content.scrollTop=0;
    title.focus({preventScroll:true});
  }
  function leave() {
    if (homePage?.busy() || tiesControl?.pendingInstall()) return;
    homePage?.hide();
    confirmation?.cancel();
    tiesControl?.reset();
    if (onClose) onClose();
    else doc.querySelector('[data-view="home"]')?.click();
    doc.querySelector('.avatar[data-view="settings"]')?.focus({ preventScroll: true });
  }
  function back() {
    if (homePage?.busy() || homePage?.back()) return;
    homePage?.hide();
    confirmation?.cancel();
    if (tiesControl?.back()) return;
    layout.classList.remove('pref-pushed');
    lastTrigger?.focus({ preventScroll: true });
  }
  const close = iconButton('close', 'Close Settings', leave);
  const goBack = iconButton('back', 'Back to Settings', back);
  const cancelSearch = iconButton('close', 'Cancel Search', () => {
    search.value = '';
    search.blur();
    filter();
    close.focus();
  });
  cancelSearch.className = 'pref-icon pref-cancel';
  const heading = node('div', 'pref-heading', 'Settings');
  const searchBox = node('div', 'pref-searchbox');
  searchBox.append(icon('search'), search, cancelSearch);
  const header = node('div', 'pref-header');
  header.append(heading, searchBox);
  const empty = node('div', 'pref-empty');
  empty.append(icon('search'), node('h3', '', 'No Results'), node('p', '', 'Try another setting or keyword.'));
  routes.append(catalog, matches, empty, count);
  browser.append(header, routes);
  bar.append(goBack, title);
  detail.append(bar, content);
  layout.append(close, browser, detail, warning);
  root.replaceChildren(layout);

  function selectRoute(route, trigger, target) {
    if (homePage?.busy()) return;
    if (route!=='branches') homePage?.hide();
    confirmation?.cancel();
    tiesControl?.reset();
    status.textContent = '';
    selected = route;
    if (trigger) lastTrigger = trigger;
    for (const [id, panel] of panels) panel.hidden = id !== selected;
    for (const button of routes.querySelectorAll('button')) {
      if (button.dataset.prefRoute === selected && (!button.dataset.prefField || button === trigger))
        button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    title.textContent = panels.get(route).getAttribute('aria-label');
    content.scrollTop = 0;
    layout.classList.toggle('pref-pushed', Boolean(trigger));
    if (route === 'branches' && homePage) {
      title.textContent='Home & Branches';
      homePage.show(panels.get(route),homeHeading,()=>{
        if (compact.matches) back();
        else homeHeading(null);
      });
    }
    if (route === 'settingsSync') refreshTrial?.();
    if (route === 'mediaServers') tiesControl?.refresh();
    if (route === 'posters' && refreshPosters) target = refreshPosters.enter(target);
    if (target === 'ties' && tiesControl) { tiesControl.library(); return; }
    if (target) {
      const row = rows.get(target);
      const focus = row.matches('button,input,select') ? row : row.querySelector('button,input,select') || row;
      focus.focus({ preventScroll: true });
      row.scrollIntoView({ block: 'center', inline: 'nearest' });
    } else if (trigger && compact.matches) title.focus({ preventScroll: true });
  }
  function routeButton(route, label, field, subtitle) {
    const el = node('button', 'pref-route');
    el.type = 'button';
    el.dataset.prefRoute = route;
    if (field) el.dataset.prefField = field;
    const text = node('span', '', label);
    const note = field ? subtitle : subtitles[route] || subtitle;
    if (note && note !== label) text.append(node('small', '', note));
    el.append(icon(paths[field] ? field : route), text);
    return el;
  }
  function group(name, parent) {
    const section = node('section', 'pref-group');
    const list = node('div', 'pref-list');
    section.append(node('h3', '', name), list);
    parent.append(section);
    return list;
  }
  listen(routes, 'click', event => {
    const trigger = event.target.closest('[data-pref-route]');
    if (trigger) selectRoute(trigger.dataset.prefRoute, trigger, trigger.dataset.prefField);
  });
  function filter() {
    const searching = Boolean(search.value.trim());
    layout.classList.toggle('pref-searching', searching);
    const results = searching ? settingsSearch(search.value,entries).filter(it => !it.field || (rows.has(it.field) && (!posterRows.has(it.field) || it.field === posterField()))) : [];
    matches.replaceChildren();
    if (results.length) {
      const list = group('Search Results', matches);
      for (const result of results) list.append(routeButton(result.route, result.label, result.field,
        result.appOnly ? result.title + ' · App only' : result.title));
    }
    matches.hidden = !results.length;
    catalog.hidden = searching;
    empty.hidden = !searching || results.length > 0;
    count.textContent = searching ? results.length + (results.length === 1 ? ' setting' : ' settings') : '';
    routes.scrollTop = 0;
  }
  function open() {
    search.value = '';
    filter();
    selectRoute(compact.matches ? 'general' : selected);
  }
  function openMediaServers() {
    selectRoute('mediaServers', catalog.querySelector('[data-pref-route="mediaServers"]'));
    if (!compact.matches) title.focus({ preventScroll: true });
  }
  listen(search, 'input', filter);
  listen(layout, 'keydown', event => {
    if (event.defaultPrevented || event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (confirmation) { confirmation.cancel(); return; }
      if (layout.classList.contains('pref-nested') || (compact.matches && layout.classList.contains('pref-pushed'))) back();
      else if (search.value) { search.value = ''; filter(); search.focus(); }
      else leave();
    } else if (event.target === search && event.key === 'Enter' && search.value.trim()) {
      matches.querySelector('button')?.click();
    } else if (['ArrowUp', 'ArrowDown'].includes(event.key) && routes.contains(event.target)) {
      event.preventDefault();
      const buttons = [...(catalog.hidden ? matches : catalog).querySelectorAll('button')];
      const next = buttons.indexOf(event.target.closest('button')) + (event.key === 'ArrowDown' ? 1 : -1);
      buttons[next]?.focus();
    }
  });

  // Pointer movement never captures a gesture or changes card hit areas.
  const motion = doc.defaultView.matchMedia('(prefers-reduced-motion: reduce)');
  listen(doc, 'pointermove', event => {
    const data = doc.documentElement.dataset;
    if (event.pointerType === 'touch' || data.posterParallax !== 'true' ||
        data.reduceMotion === 'true' || motion.matches) return;
    const thumb = event.target.closest?.(':is(.tile,.ties-card) > .thumb');
    if (!thumb) return;
    const bounds = thumb.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const shift = fraction => (Math.min(1, Math.max(0, fraction)) - .5) * -4 + '%';
    thumb.style.setProperty('--poster-x', shift((event.clientX - bounds.left) / bounds.width));
    thumb.style.setProperty('--poster-y', shift((event.clientY - bounds.top) / bounds.height));
  });
  let refreshPosters;
  function mountPosterDepth(list, items) {
    const preview = node('button', 'pref-depth-preview');
    preview.type = 'button';
    preview.setAttribute('aria-label', 'Poster depth preview. Hold to compare.');
    const samples = node('span', 'pref-depth-samples');
    const caption = node('span');
    // Reuse decoded guest artwork only. Never fetch photos or retain server URLs in preferences.
    for (let i = 0; i < 3; i++) {
      const sample = node('span', 'thumb');
      const canvas = node('canvas');
      canvas.width = 208;
      canvas.height = 312;
      sample.append(canvas);
      samples.append(sample);
    }
    function paintSamples() {
      const images = [...doc.querySelectorAll('#view-home .cd-branch .poster .thumb img:not(.cd-fallback)')]
        .filter(img => img.complete && img.naturalWidth > 0);
      samples.querySelectorAll('canvas').forEach((canvas, i) => {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
        const image = images[i];
        if (image) {
          const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
          const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
          ctx?.drawImage(image, (canvas.width-w)/2, (canvas.height-h)/2, w, h);
        }
      });
    }
    function compare(pressed) {
      samples.classList.toggle('pref-depth-flat', pressed);
      caption.textContent = preview.disabled ? 'Turn on Depth Effect to preview it' :
        pressed ? 'Showing posters without depth' : 'Touch and hold to compare';
    }
    listen(preview, 'pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || preview.disabled) return;
      preview.setPointerCapture(event.pointerId);
      compare(true);
    });
    listen(preview, 'lostpointercapture', () => compare(false));
    listen(preview, 'keydown', e => { if (e.key === ' ' || e.key === 'Enter') compare(true); });
    listen(preview, 'keyup', () => compare(false));
    listen(preview, 'blur', () => compare(false));
    preview.append(samples, caption);
    list.append(preview);
    appendRow(list, ...items[0]);
    const fields = items.slice(1).map(([key]) => key);
    const presets = [[28,10,0], [42,10,50], [56,16,100]];
    const settings = node('div', 'pref-depth-settings');
    function segments(label, options, select) {
      const group = node('div', 'pref-depth-segments');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', label);
      for (const [value, name] of options) {
        const option = button(name, () => select(value));
        option.dataset.choice = String(value);
        group.append(option);
      }
      return group;
    }
    function setPreset(index) {
      state.setMany(Object.fromEntries(fields.map((field, i) => [field, presets[index][i]])));
      status.textContent = '';
      refresh('posterDepth');
      onChange?.(currentPreferences(), 'posterDepth');
    }
    const styles = segments('Style', [[0,'Subtle'],[1,'Balanced'],[2,'Bold']], setPreset);
    const custom = node('details', 'pref-depth-custom');
    custom.append(node('summary', '', 'Customize'));
    const groups = items.slice(1).map(([field, title]) => {
      const row = node('div', 'pref-depth-choice');
      const group = segments(title, schema[field][1], value => change(field, value));
      row.append(node('span', '', title), group);
      rows.set(field, row);
      custom.append(row);
      return group;
    });
    const resetDepth = button('Reset to Default', () => setPreset(0));
    custom.append(resetDepth);
    settings.append(styles, custom);
    list.append(settings);
    const mark = (group, choice) => {
      for (const option of group.children) option.setAttribute('aria-pressed', String(option.dataset.choice === String(choice)));
    };
    function update(prefs) {
      const data = doc.documentElement.dataset;
      for (const field of ['posterDepth', ...fields, 'posterParallax']) data[field] = String(prefs[field]);
      settings.hidden = !prefs.posterDepth;
      preview.disabled = !prefs.posterDepth;
      compare(false);
      const preset = presets.findIndex(values => fields.every((key, i) => prefs[key] === values[i]));
      mark(styles, preset);
      groups.forEach((group, i) => mark(group, prefs[fields[i]]));
      resetDepth.hidden = preset === 0;
      custom.querySelector('summary').textContent = preset < 0 ? 'Customize · Custom' : 'Customize';
    }
    update.enter = target => {
      paintSamples();
      if (fields.includes(target)) {
        if (settings.hidden) return 'posterDepth';
        custom.open = true;
      }
      return target;
    };
    return update;
  }

  function refresh(field) {
    const prefs = currentPreferences();
    for (const [name, control] of controls) {
      if (control.type === 'checkbox') control.checked = prefs[name];
      else control.value = String(prefs[name]);
    }
    if (controls.has('waitForEpisodeToEnd')) {
      controls.get('waitForEpisodeToEnd').disabled=!prefs.nextEpisodeEnabled;
      controls.get('nextEpisodeCountdownSeconds').disabled=!prefs.nextEpisodeEnabled || prefs.waitForEpisodeToEnd;
    }
    refreshPosters?.(prefs);
    warning.hidden = state.saved();
    const dataset = doc.documentElement.dataset;
    for (const name of ['colorScheme', 'appFont', 'captionColor', 'hideThumbnails', 'textSize', 'highContrast', 'reduceMotion', 'videoFit', 'captionSize']) {
      dataset[name] = String(prefs[name]);
    }
    Object.assign(dataset, captionStateDataset(prefs));
    for (const [name, disabled] of Object.entries(captionControlStates(prefs)))
      if (controls.get(name)) controls.get(name).disabled = disabled;
    for (const name of ['posterTitles','posterStyle','posterYear','posterProgress'])
      dataset[name] = String(prefs[name]);
    for (const name of ['posterYearPosition','landscapeYearPosition']) {
      const fixed = prefs.posterStyle==='native';
      dataset[name] = fixed ? 'auto' : prefs[name];
      const control = controls.get(name);
      if (control) {
        control.disabled = fixed || !prefs.posterYear;
        if (fixed) control.value = 'auto';
      }
    }
    dataset.posterSize = prefs[posterField()];
    dataset.remainingTime = String(prefs.showRemainingTime);
    dataset.finishTime = String(prefs.showFinishTime);
    for (const [name, row] of posterRows) {
      row.hidden = name !== posterField();
      for (const input of row.querySelectorAll('input')) input.checked = input.value === prefs[name];
    }
    if (!field || field === 'playbackRate') {
      if (speed) speed.value = String(prefs.playbackRate);
      if (video) video.defaultPlaybackRate = prefs.playbackRate;
    }
    if (video && (!field || field === 'startMuted')) video.muted = prefs.startMuted;
  }
  listen(phoneShelves,'change',()=>{
    const refocus = [...posterRows.values()].some(row => row.contains(doc.activeElement));
    refresh(posterField());
    if (search.value) filter();
    if (refocus) posterRows.get(posterField())?.querySelector('input:checked')?.focus({preventScroll:true});
  });
  function change(field, value) {
    if (noGuide && field === 'startPage' && value === 'live') return false;
    if (!state.set(field, value)) return false;
    status.textContent = '';
    refresh(field);
    onChange?.(currentPreferences(), field);
    return true;
  }
  function reset() {
    state.reset();
    refresh();
    onChange?.(currentPreferences(), 'reset');
    status.textContent = state.saved() ? 'Preferences reset.' : 'Preferences reset for this session.';
  }
  function confirmAction(trigger, action) {
    confirmation?.cancel();
    status.textContent = '';
    const box = node('div', 'pref-confirm');
    box.setAttribute('role', 'group');
    const clearing = action === 'clear';
    const removing = action === 'removeTie';
    const message = removing ? (trigger.dataset.saved === 'true' ?
      'Remove this Tobacco Tie and forget it in all tabs of this browser?' : 'Remove this Tobacco Tie from this browser?') :
      clearing ? 'Remove My List and saved progress? This can’t be undone.' : 'Restore default preferences?';
    box.setAttribute('aria-label', message);
    const cancel = () => {
      box.remove();
      trigger.hidden = false;
      confirmation = null;
    };
    const dismiss = () => { cancel(); trigger.focus(); };
    const keep = button('Cancel', dismiss);
    const confirm = button(removing ? 'Remove' : clearing ? 'Clear data' : 'Reset', async () => {
      if (removing) { cancel(); tiesControl.remove(); return; }
      if (!clearing) { dismiss(); reset(); return; }
      confirm.disabled = keep.disabled = true;
      let result;
      try { result = await onReset(); } catch { result = false; }
      if (confirmation?.cancel === cancel) dismiss();
      status.textContent = result === true ? 'Demo data cleared.' :
        result === false ? 'Could not clear all demo data.' : 'Check Library and Continue Watching to verify the change.';
    });
    confirm.classList.add('pref-destructive');
    listen(box, 'keydown', event => {
      if (event.key === 'Escape' && !keep.disabled) { event.preventDefault(); dismiss(); }
    });
    box.append(node('p', '', message), keep, confirm);
    trigger.hidden = true;
    trigger.after(box);
    confirmation = { cancel };
    keep.focus();
  }

  // Mirror the native Media Servers → Cedar Library flow. The private host
  // supports one Tie per session; it must never appear to offer a second slot.
  function mountHomeTrial(panel) {
    const win=doc.defaultView;
    const trial=group('Cedar Home · Test Mac',panel);
    const row=node('div','pref-row'),copy=node('div','pref-copy'),label=node('strong'),state=node('p');
    state.setAttribute('role','status');state.setAttribute('aria-live','polite');
    const start=button('Connect Test Mac',()=>perform('start',{}));
    const stop=button('End Test',()=>perform('revoke',{}));stop.classList.add('pref-destructive');
    const retry=button('Check Again',()=>perform('status'));
    copy.append(label,state);row.append(copy,start,retry,stop);trial.append(row);
    const setting=node('label','pref-row'),detail=node('div','pref-copy'),note=node('p'),input=node('input','pref-input');
    input.type='checkbox';input.setAttribute('role','switch');input.setAttribute('aria-label','Auto-Rotate Hero');
    detail.append(node('strong','','Auto-Rotate Hero'),note);setting.append(detail,input);trial.append(setting);
    trial.parentElement.append(node('p','pref-server-footer',
      'Test one Home setting for up to 10 minutes. Change it once, then undo it. Ending the test asks the Mac to restore the original setting. Your browser’s saved settings stay separate.'));
    rows.set('homeTrial',row);
    let active=null,timer,busy=false,last=null;
    function reflect(value){
      if(last===value)return;
      last=value;win.dispatchEvent(new win.CustomEvent('cedar:trial-rotation',{detail:value}));
    }
    function draw(data) {
      active=data;
      const waiting=data.state==='waiting',ready=data.state==='ready',done=data.state==='revoked',failure=data.state==='error';
      start.hidden=waiting||ready||failure||(done&&!data.confirmed);
      stop.hidden=!waiting&&!ready&&!failure;
      retry.hidden=!failure;
      setting.hidden=!ready;
      start.disabled=retry.disabled=stop.disabled=busy;
      input.disabled=busy||!ready||data.pending||data.changes>=2;
      input.checked=ready&&data.autoRotate;
      const expiry=(ready||waiting)?new Date(data.expiresAt).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):'';
      if(waiting){
        label.textContent='Pairing code: '+data.code;
        state.textContent='Confirm this code in the test app on your Mac by '+expiry+'.';
      }else if(ready){
        label.textContent='Connected to Test Mac';
        state.textContent='Auto-Rotate Hero only · Ends at '+expiry;
        note.textContent=data.pending?'Waiting for the Mac to confirm…':data.changes===2?'Original setting confirmed by Mac.':
          data.changes===1?'Change confirmed by Mac. Switch again to undo.':'Current setting from Mac. Applies to the featured titles on Home.';
      }else if(done){
        label.textContent='Test ended';
        state.textContent=data.reason==='conflict'?'The Mac setting changed elsewhere. Check it on the Mac.':
          !data.confirmed?'Access ended. Mac restoration has not been confirmed.':'This browser is disconnected.';
      }else if(failure){
        label.textContent='Connection unavailable';
        state.textContent=data.message||'Couldn’t verify the Mac connection. Check again before making changes.';
      }else{
        label.textContent='Test Home sync';
        state.textContent='Approve this browser on your Mac to try Auto-Rotate Hero.';
      }
      reflect(ready?data.autoRotate:null);
    }
    async function perform(route,body) {
      if(busy||controller.signal.aborted)return;
      busy=true;clearTimeout(timer);
      if(active)draw(active);
      try{
        const result=await win.fetch('/v1/web/home-trial/'+route,{
          mode:'same-origin',credentials:'same-origin',cache:'no-store',redirect:'error',referrerPolicy:'same-origin',
          method:body?'POST':'GET',headers:{'X-Cedar-Home-Trial':'1',...(body?{'Content-Type':'application/json'}:{})},
          body:body?JSON.stringify(body):undefined,signal:AbortSignal.any([controller.signal,AbortSignal.timeout(5000)])
        });
        const data=await result.json();
        if(controller.signal.aborted)return;
        if(!result.ok)throw Object.assign(Error('Trial unavailable'),{code:data.code});
        if(!['idle','waiting','ready','revoked'].includes(data.state)||
          (data.state==='waiting'&&!/^\d{6}$/.test(data.code))||
          (data.state==='ready'&&(typeof data.autoRotate!=='boolean'||!/^[A-Za-z0-9_-]{32}$/.test(data.revision))))
          throw Error('Invalid trial response');
        active=data;
      }catch(e){
        active={state:'error',message:e.code==='busy'?'A test is already in progress in a different browser.':
          e.code==='refresh'?'This setting has changed. Check again for the latest value.':''};
      }finally{
        busy=false;
        if(!controller.signal.aborted){
          draw(active);
          if(active.state==='waiting'||active.state==='ready'||(active.state==='revoked'&&!active.confirmed))
            timer=setTimeout(()=>perform('status'),active.pending?750:2000);
        }
      }
    }
    listen(input,'change',()=>{
      const next=input.checked;input.checked=active?.autoRotate===true;
      if(active?.state==='ready'&&!input.disabled)perform('change',{revision:active.revision,autoRotate:next});
    });
    listen(win,'pageshow',e=>{if(e.persisted)perform('status');});
    listen(win,'pagehide',()=>{clearTimeout(timer);reflect(null);});
    controller.signal.addEventListener('abort',()=>{clearTimeout(timer);reflect(null);},{once:true});
    draw({state:'idle'});perform('status');
    return ()=>perform('status');
  }

  function mountMediaServers(panel) {
    const win = doc.defaultView;
    const overview = node('div'), library = node('div'), install = node('div');
    panel.append(overview, library, install);
    const personal = group('Personal Libraries', overview);
    personal.parentElement.append(node('p','pref-server-footer',
      'Choose a title to see available sources. Silo titles appear in your library.'));
    const posters = group('Posters', overview);
    const connections = group('Add Connection', overview);
    const installed = group('Installed', library);
    const label = node('strong'), description = node('p');
    description.id = 'pref-hint-ties';
    description.setAttribute('role', 'status');
    const entry = node('div','pref-row'), copy = node('div','pref-copy');
    copy.append(label, description);
    entry.append(copy);
    installed.append(entry);
    const hint = 'Add a Tobacco Tie for playback sources. This preview supports one at a time.';
    let rememberedUntil = null, canRemember = false;
    let busy = false, installing = false, connected = null, needsRefresh = false, current = overview;
    // Mirror ConnectedSourceKind.connectionBrandImage; use a monochrome
    // fallback if the private host does not have the native branding assets.
    const marks = {cedarLibrary:'cedar.png',emby:'emby.png',plex:'plex.png',jellyfin:'jellyfin.png',
      silo:'silo.png',ftp:'ftp.svg',nfs:'nfs.svg',googleDrive:'drive.svg',dropbox:'dropbox.svg',seerr:'seerr.svg'};
    const symbols = {
      storage:'M3 9l2-5h14l2 5v6H3V9Zm0 0h18m-4 3h.3M12 15v4m-9 0h18',
      music:'M10 17V5l10-2v12M10 17a3 2.5 0 1 1-3-2.5h3zm10-2a3 2.5 0 1 1-3-2.5h3z',
      headphones:'M3 14v-3a9 9 0 0 1 18 0v3M3 13h4v8H5q-2 0-2-2zm18 0h-4v8h2q2 0 2-2z',
      posters:'M9 7h10v14H9zM6 17H4V3h10v1',
    };
    function providerMark(kind) {
      const svg=icon(paths[kind]?kind:'mediaServers');
      if(symbols[kind])svg.firstChild.setAttribute('d',symbols[kind]);
      if(tieAPI||!marks[kind])return svg;
      const img=node('img','pref-server-mark');
      img.alt='';img.width=img.height=24;
      listen(img,'error',()=>img.replaceWith(svg));
      img.src='/art/media/'+marks[kind];
      return img;
    }
    function source(kind, name, action) {
      const value = node(action ? 'button' : 'div','pref-provider');
      if (action) {
        value.type = 'button';
        value.dataset.serverKind = kind;
        listen(value, 'click', action);
      }
      const note = node('small'), text = node('span');
      text.append(node('strong','',name),note);
      value.append(providerMark(kind),text);
      if (action) value.append(icon('next'));
      return {value,note};
    }
    const empty = source('mediaServers','No Media Servers');
    empty.note.textContent = 'Set up Cedar Library or connect a Silo account.';
    const cedar = source('cedarLibrary','Cedar Library',()=>navigate(library));
    const silo = source('silo','Silo',onPair);
    rows.set('ties',cedar.value);
    rows.set('servers',silo.value);
    personal.append(empty.value);
    const inactive = (kind,name,detail) => {
      const {value,note}=source(kind,name);
      value.classList.add('pref-app-only');
      note.textContent=detail;
      value.append(node('small','pref-availability','App only'));
      return value;
    };
    posters.append(inactive('posters','Server Availability','Show server logos on posters.'));
    // Informational rows have no chevron, focus target, listener or input.
    const beforeSilo=[
      inactive('emby','Emby','Emby Connect or a server account.'),
      inactive('plex','Plex','Choose a Plex server.'),
      inactive('jellyfin','Jellyfin','Connect a Jellyfin account.'),
    ];
    const afterSilo=[
      inactive('headphones','Audiobookshelf','Connect an audiobook server.'),
      inactive('music','Navidrome / Subsonic','Connect a compatible music server.'),
      inactive('storage','WebDAV','Connect a WebDAV folder.'),
      inactive('storage','SMB','Open a shared folder on a Mac, PC or NAS.'),
      inactive('ftp','FTP','Connect an FTP or FTPS server.'),
      inactive('nfs','NFS','Connect an NFS network export.'),
      inactive('googleDrive','Google Drive','Use your own OAuth client.'),
      inactive('dropbox','Dropbox','Connect a Dropbox account.'),
      inactive('seerr','Seerr','Request missing movies and TV shows.'),
    ];
    connections.append(...beforeSilo,...afterSilo);
    overview.append(node('p','pref-server-footer',
      tieAPI?'Tobacco Ties run directly in this browser. Other connections are available in the Cedar app.':'One Tobacco Tie per browser. Silo sign-in is temporary. Other connections are available in the Cedar app.'));
    function updateOverview() {
      const siloReady = doc.body.dataset.state === 'ready';
      empty.value.hidden = !!connected || siloReady;
      if (connected === null && !siloReady) empty.value.querySelector('strong').textContent =
        needsRefresh ? 'Connection status unavailable' : 'Checking connections…';
      else empty.value.querySelector('strong').textContent = 'No Media Servers';
      empty.note.hidden = connected === null;
      if(tieAPI)empty.note.textContent='Connect Cedar Library to add a source.';
      cedar.note.textContent = rememberedUntil ? (connected ? '1 Tobacco Tie remembered' : 'Saved Tie unavailable') :
        connected ? '1 Tobacco Tie installed for this session' : 'Add Tobacco Ties to your Cedar Library.';
      silo.note.textContent = tieAPI?'Available in the Cedar app.':siloReady ? 'Connected · Manage your Silo account.' : 'Connect a Silo account.';
      const cedarList = connected ? personal : connections;
      const siloList = siloReady ? personal : connections;
      if (cedar.value.parentNode !== cedarList)
        cedarList.insertBefore(cedar.value,connected ? personal.querySelector('[data-server-kind=silo]') : beforeSilo[0]);
      if (silo.value.parentNode !== siloList)
        siloList.insertBefore(silo.value,siloReady ? null : afterSilo[0]);
      connections.parentElement.hidden = !connections.childElementCount;
    }
    const observer = new win.MutationObserver(updateOverview);
    observer.observe(doc.body, {attributes:true,attributeFilter:['data-state']});
    controller.signal.addEventListener('abort', () => observer.disconnect(), {once:true});
    updateOverview();

    const start = button('Add a Tobacco Tie',()=>navigate(install));
    start.prepend(icon('add'));
    start.dataset.addTie = '';
    start.classList.add('pref-add-tie');
    installed.append(start);
    const remove = button('Remove source', () => confirmAction(remove, 'removeTie'));
    remove.classList.add('pref-destructive');
    const retry = button('Try Again', () => update('status'));
    start.hidden = remove.hidden = retry.hidden = true;
    let catalogBrowser;
    const browseCatalogs=button('Browse Tobacco Tie Catalogs',async ()=>{
      if(connected!==true||controller.signal.aborted)return;
      try{
        const {mountTieCatalogBrowser}=await import('./tie-catalog-browser.js?v=1');
        if(connected!==true||current!==library||controller.signal.aborted)return;
        catalogBrowser??=mountTieCatalogBrowser({document:doc,api:requestCatalog,onTitle:openTieTitle});
        catalogBrowser.open(browseCatalogs);
      }catch{description.textContent='Catalog browser couldn’t load. Try again.';}
    });
    browseCatalogs.hidden=true;
    entry.append(browseCatalogs,remove,retry);
    controller.signal.addEventListener('abort',()=>catalogBrowser?.close(),{once:true});
    async function requestCatalog(route,body,signal) {
      if(connected!==true||!['catalogs','catalog'].includes(route))throw Object.assign(Error('Unavailable'),{status:401});
      if(tieAPI)return tieAPI(route,body,signal);
      const response=await win.fetch('/v1/web/ties/'+route,{
        method:'POST',mode:'same-origin',credentials:'same-origin',redirect:'error',cache:'no-store',referrerPolicy:'same-origin',
        headers:{'Content-Type':'application/json','X-Cedar-Ties':'1'},body:JSON.stringify(body),
        signal:AbortSignal.any([signal,controller.signal,AbortSignal.timeout(10000)])
      });
      if(!response.ok)throw Object.assign(Error('Unavailable'),{status:response.status});
      return response.json();
    }

    const editor = node('form', 'pref-tie-editor');
    editor.autocomplete = 'off';
    let generation = 0, direct = !!tieAPI || !win.crypto?.subtle;
    const modes = node('div','pref-tie-modes');
    modes.setAttribute('role','group');
    modes.setAttribute('aria-label','Install using');
    const pairMode = button('Credentials',()=>setMode(false));
    const urlMode = button('Manifest URL',()=>setMode(true));
    modes.append(pairMode,urlMode);
    if (win.crypto?.subtle) install.append(modes);
    const pairFields = node('div');
    const server = node('div','pref-tie-field','Server URL');
    const cedarSite = 'https://cedartv.github.io/cedar-tv-updates/';
    server.append(node('span','pref-tie-server',cedarSite));
    pairFields.append(server);
    function masked(parent, label, placeholder, limit) {
      const line = node('label','pref-tie-field',label);
      const input = node('input', 'pref-tie-url');
      input.type = 'password';
      input.autocomplete = 'off';
      input.autocapitalize = 'none';
      input.spellcheck = false;
      input.required = true;
      input.maxLength = limit;
      input.enterKeyHint = 'done';
      input.placeholder = placeholder;
      line.append(input);
      parent.append(line);
      listen(input,'input',syncControls);
      return input;
    }
    const username = masked(pairFields,'Username','Copy from Cedar’s website',65536);
    username.enterKeyHint = 'next';
    const password = masked(pairFields,'Password','Copy from Cedar’s website',256);
    const creator = node('a','pref-tie-creator','Create a Tobacco Tie');
    creator.href = cedarSite + 'create-tobacco-tie/';
    creator.target = '_blank';
    creator.rel = 'noopener noreferrer';
    creator.append(icon('next'));
    pairFields.append(creator);
    const directFields = node('div');
    const address = masked(directFields,'Manifest URL','Paste manifest URL',4500);
    address.setAttribute('aria-label', 'Tobacco Tie manifest URL');
    const add = node('button', 'pref-action pref-add-tie', 'Install');
    add.prepend(icon('add'));
    add.type = 'submit';
    const help = node('p','pref-server-footer');
    help.setAttribute('role','status');
    const opt = node('label','pref-row'), remember = node('input'), optCopy = node('span','pref-copy');
    remember.type='checkbox';remember.setAttribute('role','switch');remember.autocomplete='off';
    remember.setAttribute('aria-label','Remember this browser for 7 days');
    optCopy.append(node('strong','','Remember this browser for 7 days'),
      node('p','','Anyone using this browser can use the Tie. Leave off on shared devices. Your private link is encrypted on the preview Mac.'));
    opt.hidden=true;opt.append(optCopy,remember);
    editor.append(pairFields,directFields,opt,add);
    const box = node('div','pref-list');
    box.append(editor);
    install.append(box,help);
    function syncControls() {
      goBack.disabled = close.disabled = installing && current === install;
      remember.disabled = busy || !canRemember;
      address.disabled = !direct || busy;
      username.disabled = password.disabled = direct || busy;
      pairMode.disabled = urlMode.disabled = busy;
      add.disabled = busy || !(direct ? address.value.trim() : username.value.trim() && password.value.trim());
    }
    function clear() {
      generation++;
      address.value = username.value = password.value = '';
      remember.checked = false;
      syncControls();
    }
    function setMode(asURL) {
      if (asURL !== direct) clear();
      direct = asURL;
      pairMode.setAttribute('aria-pressed',String(!direct));
      urlMode.setAttribute('aria-pressed',String(direct));
      pairFields.hidden = direct;
      directFields.hidden = !direct;
      help.textContent = direct ? (tieAPI?'Paste a configured manifest. Cedar connects directly, and the link stays in this tab.':'Use the private manifest for one approved source. Keep the link private.') :
        (tieAPI?'A Tie from Cedar’s website opens in this browser.':'Use one Tie from Cedar’s website. Your credentials open it on this device. Only the manifest URL is sent to the private preview.');
      syncControls();
    }
    setMode(direct);
    listen(win, 'pagehide', clear);
    controller.signal.addEventListener('abort', clear, {once:true});
    function navigate(next,focus=true) {
      confirmation?.cancel();
      clear();
      const previous = current;
      if(next!==library)catalogBrowser?.close();
      current = next;
      syncControls();
      if (next === install && !busy) setMode(!!tieAPI || !win.crypto?.subtle);
      for (const page of [overview,library,install]) page.hidden = page !== next;
      layout.classList.toggle('pref-nested',next !== overview);
      goBack.setAttribute('aria-label', next === install ? 'Back to Cedar Library' :
        next === library ? 'Back to Media Servers' : 'Back to Settings');
      if (!focus) return;
      title.textContent = next === install ? 'Add a Tobacco Tie' : next === library ? 'Cedar Library' : 'Media Servers';
      content.scrollTop = 0;
      const destination = next === overview ? cedar.value : next === library && previous === install && !start.hidden ? start : title;
      destination.focus({preventScroll:true});
    }
    // The manifest can carry a private token. Never put it into preferences,
    // navigation, error copy or the event sent to Search.
    function notify(value) {
      const detail = {connected:value.connected === true, metadata:value.metadata === true,
        searchReady:value.searchReady === true};
      win.dispatchEvent(new win.CustomEvent('cedar:ties-source-change', {detail}));
    }
    // Announce only an invalidation, never a source URL or session material.
    const tabs=win.BroadcastChannel ? new win.BroadcastChannel('cedar.private.tie-changed.v1') : null;
    if(tabs){
      listen(tabs,'message',()=>{
        needsRefresh=true;
        if(!busy)update('status');
      });
      controller.signal.addEventListener('abort',()=>tabs.close(),{once:true});
    }
    async function request(route, body) {
      if(tieAPI)return tieAPI(route,body,controller.signal);
      const response = await win.fetch('/v1/web/ties/' + route, {
        mode:'same-origin', credentials:'same-origin', redirect:'error', cache:'no-store',
        referrerPolicy:body ? 'same-origin' : 'no-referrer',
        signal:AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]),
        ...(body ? {method:'POST', headers:{'Content-Type':'application/json','X-Cedar-Ties':'1'},
          body:JSON.stringify(body)} : {}),
      });
      if (!response.ok) throw Object.assign(Error('Connection failed'), {status:response.status});
      const value = await response.json();
      if (typeof value?.connected !== 'boolean' || (route !== 'status' && value.connected !== (route === 'setup')))
        throw Error('Invalid connection status');
      return value;
    }
    async function update(route, body) {
      if (busy || controller.signal.aborted) return;
      busy = remove.disabled = true;
      installing = route === 'setup';
      syncControls();
      retry.hidden = true;
      if (route === 'setup') help.textContent = 'Installing…';
      if (route === 'remove') description.textContent = 'Removing…';
      if (connected === null) description.textContent = 'Checking connection…';
      let removed = false;
      try {
        let value = await request(route, body);
        // Removal retires the old cookie. Obtain a new search-only session
        // before Search tries to load the current query again.
        if (route === 'remove') {
          removed = true;rememberedUntil=null;
          tabs?.postMessage('changed');
          value = await request('status');
        }
        if (controller.signal.aborted) return;
        const changed = connected !== null && connected !== value.connected;
        connected = value.connected;
        canRemember=value.canRemember===true;
        opt.hidden=!canRemember;
        rememberedUntil=canRemember&&Number.isSafeInteger(value.rememberedUntil)?value.rememberedUntil:null;
        if(route==='setup')tabs?.postMessage('changed');
        start.hidden = connected || !!rememberedUntil;
        browseCatalogs.hidden = connected !== true || !doc.querySelector('meta[name="cedar-tailnet-tie-catalogs"]');
        if(connected!==true)catalogBrowser?.close();
        remove.hidden = !connected && !rememberedUntil;
        remove.dataset.saved=String(!!rememberedUntil);
        remove.textContent = rememberedUntil?'Remove & Forget':'Remove source';
        retry.hidden=!value.restoreUnavailable;
        label.textContent = connected ? '1 Tobacco Tie installed' : rememberedUntil?'Saved Tie unavailable':'No Tobacco Ties Installed';
        description.textContent = rememberedUntil ? (value.restoreUnavailable ?
          'Couldn’t reconnect. Try again in 15 seconds, or remove the saved Tie.' :
          'Remembered until '+new Date(rememberedUntil).toLocaleString()+'.') :
          connected ? 'Connected for this session. Choose a title in Search to see sources.' :
          removed ? 'Source removed. Search is still available.' : hint;
        if (route !== 'status' || changed || needsRefresh) notify(value);
        needsRefresh = false;
        if (connected && current === install) navigate(library);
      } catch (error) {
        if (controller.signal.aborted) return;
        if (removed) notify({connected:false});
        const check = route === 'status' || removed;
        if (check) {
          remove.hidden = start.hidden = browseCatalogs.hidden = true;
          catalogBrowser?.close();
          label.textContent = 'Connection status unavailable';
          retry.hidden = false;
          connected = null;
          needsRefresh = true;
        }
        (route === 'setup' ? help : description).textContent = removed ? 'Source removed. Reconnect to Search.' :
          error.status === 429 ? 'Too many requests. Wait a minute and try again.' :
          check ? 'Couldn’t check your connection.' :
          route === 'setup' ? (direct ? 'Couldn’t connect. Check your manifest URL and try again.' :
            'Couldn’t connect to this Tie. Check that the preview supports its source.') :
          'Couldn’t confirm removal. Try again.';
      } finally {
        busy = remove.disabled = false;
        installing = false;
        syncControls();
        updateOverview();
      }
    }
    listen(editor, 'submit', async event => {
      event.preventDefault();
      if (busy || connected !== false || add.disabled || current !== install) return;
      const rememberTie = canRemember && remember.checked;
      const user = username.value.trim(), pass = password.value.trim();
      let url = address.value.trim();
      clear();
      const attempt = generation;
      if (!direct) {
        if (user.startsWith('cedar-user1.') && user.split('.',3).length > 2) {
          help.textContent = 'This preview accepts one source. Create a Tie with a single URL.';
          username.focus();
          return;
        }
        try {
          url = await openCedarTie(user, pass, win.crypto.subtle);
        } catch {
          if (attempt !== generation) return;
          help.textContent = 'Couldn’t open this Tie. Copy both fields from the same Tie on Cedar’s website.';
          username.focus();
          return;
        }
        if (attempt !== generation || busy || controller.signal.aborted) return;
      }
      if (!/^(?:https|stremio):\/\/[^\s?#\\]+\/manifest\.json$/i.test(url) ||
          url.length > 4500 || url.split('/')[2].includes('@')) {
        help.textContent = direct ? 'Paste an HTTPS or Stremio link ending in /manifest.json.' :
          'This preview needs an approved HTTPS manifest without query parameters.';
        (direct ? address : username).focus();
        return;
      }
      update('setup', rememberTie ? {url,remember:true} : {url});
    });
    return {
      clear, reset:() => navigate(overview,false), library:() => navigate(library),
      pendingInstall:() => installing && current === install,
      back:() => {
        if (current === overview) return false;
        if (installing && current === install) return true;
        navigate(current === install ? library : overview);
        return true;
      },
      remove:() => update('remove', {}), refresh:() => update('status'),
    };
  }

  const personal = {
    pair: 'Approve this browser on a trusted Cedar device. Access is temporary and read-only.',
    profile: 'A local display name does not change the profile on your Cedar device.',
    tracking: 'Tracking services are not synced. My List is cleared when this session ends.',
    servers: 'The Cedar device chooses which media server title to share. No server credentials are requested here.',
    stream: 'Playback uses only the approved title. Disconnect to clear the shared library and stop playback.',
    storage: 'Settings and Home layout stay in your browser. My List and viewing position stay in this tab only.',
    version: 'Private browser playback from Cedar Home and local video files.',
    reset: 'Restore default browser preferences without disconnecting.',
    showProgress: 'Show the position of a title you started in this tab.',
  };
  function appendRow(list, field, label, hint) {
    if (field === 'navigationOrder') {
      // Browser-only layout: the editor is its own control group, not a stored preference row.
      if (navigation) {
        const holder = node('div', 'pref-nav-editor');
        holder.append(node('strong', 'pref-nav-title', label));
        list.append(holder);
        mountNavigationEditor(holder, navigation.store, { onChange: navigation.onChange });
      }
      return;
    }
    if (onPair && Object.hasOwn(personal, field) && !(directSilo && Object.hasOwn(directRows,field))) {
      hint = personal[field];
      if (field === 'version') label = 'Cedar Web';
    }
    if (field === 'guideStyle' && guideOnly) hint = 'Schedule only. Minimal places the channel name beside the logo and hides programme times.';
    if (field === 'clear' && !onReset) return;
    const row = node('div', 'pref-row');
    row.tabIndex = -1;
    const copy = node('div', 'pref-copy');
    const noTracks = field === 'audioLanguage' && !video?.audioTracks;
    const unsupported = noTracks || appOnlyFields.has(field);
    const labelEl = node(schema[field] && !unsupported ? 'label' : 'strong', '', label);
    const description = node('p', '', hint);
    description.id = 'pref-hint-' + field;
    if (field === 'profile' && !onPair) {
      const name = node('span', '', 'Guest');
      name.setAttribute('data-home-name', '');
      description.replaceChildren(name, ' on this browser. No Cedar Home is connected.');
    }
    copy.append(labelEl);
    if (hint) copy.append(description);
    row.append(copy);
    if (unsupported) {
      row.classList.add('pref-app-only');
      row.append(node('small', 'pref-availability', noTracks ? 'Not in this browser' : 'App only'));
    } else if (field === 'phonePosterSize' || field === 'desktopPosterSize') {
      posterRows.set(field,row);
      row.classList.add('pref-poster-size');
      const group = node('div','pref-size-segments');
      group.setAttribute('role','radiogroup');
      group.setAttribute('aria-label','Poster Size');
      group.setAttribute('aria-describedby',description.id);
      copy.replaceChildren(node('strong','',label));
      for (const [value,name] of schema[field][1]) {
        const segment = node('label');
        const radio = node('input');
        radio.type='radio'; radio.name=field; radio.value=value;
        listen(radio,'change',()=>{ if (radio.checked) change(field,value); });
        segment.append(radio,node('span','',name));
        group.append(segment);
      }
      row.append(group,description);
    } else if (schema[field]) {
      const options = schema[field][1];
      const input = node(options ? 'select' : 'input', 'pref-input');
      input.id = 'pref-' + field;
      labelEl.htmlFor = input.id;
      input.setAttribute('aria-describedby', description.id);
      if (options) {
        for (const [value, text] of options) {
          if (field === 'startPage' && noGuide && value === 'live') continue;
          const option = node('option', '', text);
          option.value = String(value);
          input.append(option);
        }
        const picker = node('span', 'pref-picker');
        picker.append(input);
        row.append(picker);
      } else {
        input.type = 'checkbox';
        input.setAttribute('role', 'switch');
        row.append(input);
      }
      listen(input, 'change', () => {
        const value = options ? options.find(([value]) => String(value) === input.value)?.[0] : input.checked;
        change(field, value);
      });
      controls.set(field, input);
    } else if (field === 'servers' && directSilo) {
      const access = button(doc.body.dataset.state === 'ready' ? 'Manage Silo' : 'Sign In to Silo', () => {
        tiesControl?.clear();
        onPair();
      });
      access.setAttribute('aria-describedby', description.id);
      access.dataset.siloAccess = '';
      row.append(access);
    } else if (field === 'pair' && onPair && !directSilo) {
      const access = button(webAccessLabel,onPair);
      access.dataset.pair = '';
      row.append(access);
    }
    else if (field === 'source') {
      const local = doc.getElementById('open-local-video');
      if (local) row.append(button('Choose Video', () => local.click()));
    } else if (field === 'profile') {
      const trigger = node('button', 'pref-action', 'Edit');
      trigger.type = 'button';
      trigger.dataset.homeSetup = '';
      row.append(trigger);
    } else if (field === 'clear' || field === 'reset') {
      const trigger = button(field === 'clear' ? 'Clear demo data' : 'Reset preferences', () => confirmAction(trigger, field));
      trigger.classList.add('pref-destructive');
      trigger.setAttribute('aria-describedby', description.id);
      row.append(trigger);
    }
    list.append(row);
    rows.set(field, row);
  }
  for (const [category, destinations] of entries) {
    const links = group(category, catalog);
    for (const [route, label, sections] of destinations) {
      links.append(routeButton(route, label));
      const panel = node('div', 'pref-panel');
      panel.setAttribute('aria-label', label);
      panel.setAttribute('role', 'group');
      panel.dataset.prefPanel = route;
      if (route === 'audioSubtitles') {
        const preview = node('div', 'pref-caption-preview');
        preview.setAttribute('aria-label', 'Subtitle preview');
        preview.append(node('span', '', 'This is a subtitle preview.\nEvery line stays easy to read.'));
        panel.append(preview);
      }
      if (route==='branches' && homePage) {
        for (const [field,control] of Object.entries(homePage.targets)) if (control) rows.set(field,control);
      } else if(route==='connectedServices'&&tracking){
        import('./connected-services.js?v=2').then(({mountConnectedServices})=>mountConnectedServices(panel,controller.signal))
          .catch(()=>{panel.textContent='Couldn’t open Connected Services. Reload and try again.';});
      }else if (route === 'mediaServers' && ties) tiesControl = mountMediaServers(panel);
      else for (const [name, items] of sections) {
        if (!panel.querySelector('.pref-app-note') && items.some(([field]) => appOnlyFields.has(field)) &&
            ['playback','audioSubtitles','sourcePreferences','downloads','liveTVDVR'].includes(route))
          panel.append(node('p', 'pref-app-note', 'Rows marked App only are set in the Cedar app. They change nothing here.'));
        if(route==='settingsSync'&&trialEnabled&&name==='Cedar Home'){
          refreshTrial=mountHomeTrial(panel); continue;
        }
        const list = group(name, panel);
        if (route === 'posters' && name === 'Poster Depth') {
          refreshPosters = mountPosterDepth(list, items);
          continue;
        }
        for (const [field, title, hint] of items) appendRow(list, field, title, hint);
      }
      if (route === 'dataStorage') panel.append(status);
      panels.set(route, panel);
      content.append(panel);
    }
  }
  // Reapply at the start of a new item, not during playback or user track changes.
  const tracks = () => {
    const prefs = state.get();
    // A late-arriving track must not undo a choice in the current player.
    applyTrackPreferences(video, filterTrackDefaults?.(prefs) ?? prefs);
  };
  listen(video, 'loadstart', () => {
    const prefs = state.get();
    if (speed) speed.value = String(prefs.playbackRate);
    video.muted = prefs.startMuted;
  });
  listen(video, 'loadedmetadata', () => {
    video.playbackRate = state.get().playbackRate;
    tracks();
  });
  listen(video, 'loadeddata', tracks);
  listen(video?.textTracks, 'addtrack', tracks);
  listen(video?.audioTracks, 'addtrack', tracks);
  refresh();
  open();
  return { open, openMediaServers, get: currentPreferences, set: change, reset, destroy: () => controller.abort() };
}
