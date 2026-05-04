/**
 * ============================================================================
 *  AMV HUB — SINGLE CONTENT FILE
 * ============================================================================
 *  This is the ONLY file you need to touch to manage everything on the site:
 *    - Presets (the file-explorer on /presets)
 *    - Overlays + SFX (the cards on /overlays-sfx)
 *    - Project files (the YouTube cards on /project-files)
 *    - Folder-level "Download Folder" links
 *    - Toast helpers used by the download buttons
 *
 *  See TEMPLATE_GUIDE.md (in this artifact's root) for a step-by-step tutorial.
 * ============================================================================
 */

import { toast } from "sonner";

/* ============================================================================
 * SECTION 1 · TYPES
 * ========================================================================= */

export type ProductCategory = 'preset' | 'overlay' | 'sfx' | 'project-file';

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  tags: string[];
  /** Generic GDrive / external download link (used by presets, overlays, sfx). */
  link?: string;
  /** YouTube preview URL (used on project-files cards). */
  ytLink?: string;
  /** GDrive folder URL for the project file zip (used on project-files cards). */
  downloadLink?: string;
  /** Path inside /public for direct browser download (project files). */
  zipPath?: string;
  pageSlug: string;
};

export type FSFile = {
  type: 'file';
  name: string;
  ext: string;
  size?: string;
  /** Remote (GDrive) link — copied to clipboard if `localFile` is not set. */
  downloadUrl?: string;
  /** Path inside /public (e.g. "presets/color-correction/Foo.ffx").
   *  When present, clicking download triggers an instant browser download
   *  instead of copying the remote link. */
  localFile?: string;
  description?: string;
};

export type FSFolder = {
  type: 'folder';
  name: string;
  children: (FSFolder | FSFile)[];
  /** GDrive folder link — exposes a "Download Folder" button. */
  folderDownloadUrl?: string;
};

export type FSItem = FSFolder | FSFile;

/* ============================================================================
 * SECTION 2 · PRESETS, OVERLAYS, SFX, PROJECT FILES
 * (drives the cards on /, /overlays-sfx, /project-files)
 * ========================================================================= */

export const presets: Product[] = [
  { id: 'pr1', name: 'Crimson Glitch V3', category: 'preset', description: 'Heavy RGB glitch and chromatic abberation preset for intense AMV cuts', tags: ['glitch', 'rgb', 'intense'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
  { id: 'pr2', name: 'Velocity Bloom', category: 'preset', description: 'Motion blur bloom preset synced for fast-paced action sequences', tags: ['bloom', 'motion', 'action'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
  { id: 'pr3', name: 'Dark Exposure Curve', category: 'preset', description: 'Cinematic dark grade with deep shadows and vivid highlights', tags: ['color grade', 'dark', 'cinematic'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
  { id: 'pr4', name: 'Sakura Drift', category: 'preset', description: 'Soft pink and white tones with bloom ideal for emotional AMV scenes', tags: ['soft', 'pink', 'emotional'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
  { id: 'pr5', name: 'Shadow Pulse', category: 'preset', description: 'Pulsating shadow vignette that reacts to beat drops', tags: ['shadow', 'beat', 'pulse'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
  { id: 'pr6', name: 'Neon Katana', category: 'preset', description: 'Neon edge glow with sharp contrast for sword-fight sequences', tags: ['neon', 'glow', 'fight'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
  { id: 'pr7', name: 'Aether Fade', category: 'preset', description: 'Ethereal dreamy fade with soft light leaks', tags: ['fade', 'dreamy', 'light leak'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
  { id: 'pr8', name: 'Overdrive Warp', category: 'preset', description: 'Speed warp distortion with lens compression', tags: ['warp', 'speed', 'distortion'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
  { id: 'pr9', name: 'Phantom Flicker', category: 'preset', description: 'Rapid flicker effect for dramatic reveal moments', tags: ['flicker', 'dramatic', 'reveal'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
  { id: 'pr10', name: 'Ember Storm', category: 'preset', description: 'Warm ember tones with particle-style grain overlay', tags: ['ember', 'warm', 'grain'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/presets' },
];

export const overlays: Product[] = [
  { id: 'ov1', name: 'Light Leak Burst 01', category: 'overlay', description: 'Explosive light leak overlay for transitions', tags: ['light', 'transition', 'burst'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'ov2', name: 'Film Grain 4K', category: 'overlay', description: 'Authentic analog film grain, 4K resolution', tags: ['film', 'grain', 'analog'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'ov3', name: 'Chromatic Split', category: 'overlay', description: 'RGB channel split overlay for psychedelic visuals', tags: ['rgb', 'split', 'psychedelic'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'ov4', name: 'Rain on Glass', category: 'overlay', description: 'Realistic rain droplet overlay for moody scenes', tags: ['rain', 'moody', 'glass'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'ov5', name: 'Scanline Glitch', category: 'overlay', description: 'Retro CRT scanline with digital noise', tags: ['crt', 'retro', 'glitch'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'ov6', name: 'Dust & Scratches', category: 'overlay', description: 'Old film dust and scratch overlay pack', tags: ['dust', 'film', 'vintage'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
];

export const sfx: Product[] = [
  { id: 'sf1', name: 'Bass Whoosh Impact', category: 'sfx', description: 'Deep bass whoosh for hard cut transitions', tags: ['bass', 'whoosh', 'impact'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'sf2', name: 'Sword Clash Pack', category: 'sfx', description: '12 unique sword clash and metal clang sounds', tags: ['sword', 'metal', 'clash'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'sf3', name: 'Sub Drop Boom', category: 'sfx', description: 'Heavy sub-bass drop for beat synchronized edits', tags: ['sub', 'boom', 'bass'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'sf4', name: 'Glitch Stutter FX', category: 'sfx', description: 'Digital stutter and glitch audio effects pack', tags: ['glitch', 'digital', 'stutter'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'sf5', name: 'Wind Shear Cut', category: 'sfx', description: 'Sharp wind cut for speed transition effects', tags: ['wind', 'speed', 'cut'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
  { id: 'sf6', name: 'Reverse Cymbal Rise', category: 'sfx', description: 'Reversed cymbal swell for tension build-up', tags: ['cymbal', 'tension', 'reverse'], link: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', pageSlug: '/overlays-sfx' },
];

export const projectFiles: Product[] = [
  {
    id: 'pf1',
    name: 'Demon Slayer — Unholy Edit',
    category: 'project-file',
    description: 'Full After Effects project file for a cinematic Demon Slayer AMV. Includes all presets, overlays, and audio stems.',
    tags: ['demon slayer', 'cinematic', 'intense'],
    ytLink: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    downloadLink: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID',
    zipPath: 'projects/demon-slayer-unholy-edit.zip',
    pageSlug: '/project-files',
  },
  {
    id: 'pf2',
    name: 'Jujutsu Kaisen — Ryomen',
    category: 'project-file',
    description: 'Dark and aggressive JJK AMV project file with custom glitch animations and beat-sync markers.',
    tags: ['jjk', 'dark', 'glitch'],
    ytLink: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    downloadLink: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID',
    zipPath: 'projects/jjk-ryomen.zip',
    pageSlug: '/project-files',
  },
  {
    id: 'pf3',
    name: 'Attack on Titan — Rumbling',
    category: 'project-file',
    description: 'Epic scale AOT AMV with multi-layer compositing and custom typography animations.',
    tags: ['aot', 'epic', 'typography'],
    ytLink: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    downloadLink: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID',
    pageSlug: '/project-files',
  },
  {
    id: 'pf4',
    name: 'Vinland Saga — Warrior',
    category: 'project-file',
    description: 'Emotional and cinematic Vinland Saga AMV project with color grade workflow included.',
    tags: ['vinland', 'emotional', 'color grade'],
    ytLink: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    downloadLink: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID',
    pageSlug: '/project-files',
  },
];

export const allProducts: Product[] = [...presets, ...overlays, ...sfx, ...projectFiles];

/**
 * Top-level GDrive folder links for whole-section bundles.
 * Empty strings show a friendly "coming soon" toast — fill in the URLs once
 * the GDrive folders are public.
 */
export const folderDownloads = {
  overlays: '',
  sfx: '',
  projectFiles: '',
} as const;

/* ============================================================================
 * SECTION 3 · PRESETS FILE-EXPLORER TREE
 * (drives the macOS-style file explorer on /presets)
 * ========================================================================= */

// ─────────────────────────────────────────────────────────────────────────────
// HOW TO ADD FILES — TWO OPTIONS PER FILE ENTRY:
//
//   OPTION A — Google Drive link (copied to clipboard on click):
//     { type: 'file', name: 'My Preset.ffx', ext: 'ffx', size: '12 KB',
//       downloadUrl: 'https://drive.google.com/drive/folders/YOUR_ID',
//       description: 'What it does' }
//
//   OPTION B — Direct upload (instant browser download):
//     1. Drop the file into  artifacts/web/public/presets/my-folder/My Preset.ffx
//     2. Use localFile instead of downloadUrl:
//     { type: 'file', name: 'My Preset.ffx', ext: 'ffx', size: '12 KB',
//       localFile: 'presets/my-folder/My Preset.ffx',
//       description: 'What it does' }
//
//   You can mix both — each file independently uses whichever option you set.
//   A green "↓ Direct" badge appears in the explorer for direct-download files.
// ─────────────────────────────────────────────────────────────────────────────
export const presetsFileSystem: FSFolder = {
  type: 'folder',
  name: 'AMV Hub Presets',
  children: [
    {
      type: 'folder',
      name: 'Color Correction',
      folderDownloadUrl: '',
      children: [
        { type: 'file', name: 'Dark Exposure Curve.ffx', ext: 'ffx', size: '12 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Cinematic dark grade with deep shadows and vivid highlights' },
        { type: 'file', name: 'Shadow Crush.ffx', ext: 'ffx', size: '9 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Crushed blacks with lifted shadows for a filmic look' },
        { type: 'file', name: 'Bleach Bypass.ffx', ext: 'ffx', size: '11 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'High contrast desaturated film look' },
        { type: 'file', name: 'Warm Ember Grade.ffx', ext: 'ffx', size: '10 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Warm orange-red color grade for intense scenes' },
        { type: 'file', name: 'Sakura Teal.ffx', ext: 'ffx', size: '8 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Pink and teal complementary grade for emotional scenes' },
        { type: 'file', name: 'Midnight Blue.ffx', ext: 'ffx', size: '13 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Cool blue-tinted night scene color grade' },
      ],
    },
    {
      type: 'folder',
      name: 'Twixtor Settings',
      folderDownloadUrl: '',
      children: [
        { type: 'file', name: 'Smooth Slow 25%.ffx', ext: 'ffx', size: '6 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Twixtor slow motion at 25% speed, smooth interpolation' },
        { type: 'file', name: 'Smooth Slow 50%.ffx', ext: 'ffx', size: '6 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Twixtor slow motion at 50% speed' },
        { type: 'file', name: 'Speed Ramp In.ffx', ext: 'ffx', size: '7 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Speed ramp from normal to fast using Twixtor' },
        { type: 'file', name: 'Speed Ramp Out.ffx', ext: 'ffx', size: '7 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Speed ramp from fast to slow using Twixtor' },
        { type: 'file', name: 'Twixtor AMV Standard.ffx', ext: 'ffx', size: '9 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'My standard Twixtor settings for anime AMV footage' },
      ],
    },
    {
      type: 'folder',
      name: 'My Effects',
      folderDownloadUrl: '',
      children: [
        { type: 'file', name: 'Crimson Glitch V3.ffx', ext: 'ffx', size: '22 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Heavy RGB glitch and chromatic aberration preset' },
        { type: 'file', name: 'Phantom Flicker.ffx', ext: 'ffx', size: '17 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Rapid flicker effect for dramatic reveals' },
        { type: 'file', name: 'Neon Katana.ffx', ext: 'ffx', size: '20 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Neon edge glow with sharp contrast' },
        { type: 'file', name: 'Aether Fade.ffx', ext: 'ffx', size: '12 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Ethereal dreamy fade with light leaks' },
        { type: 'file', name: 'Bloom Burst.ffx', ext: 'ffx', size: '16 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Explosive bloom for highlight moments' },
        { type: 'file', name: 'Digital Tear.ffx', ext: 'ffx', size: '19 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Digital image tearing glitch effect' },
        { type: 'file', name: 'Corrupt Signal.ffx', ext: 'ffx', size: '21 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'VHS-style corrupt signal glitch' },
      ],
    },
    {
      type: 'folder',
      name: 'Shakes Turb.Warp',
      folderDownloadUrl: '',
      children: [
        {
          type: 'folder',
          name: 'Shake',
          folderDownloadUrl: '',
          children: [
            { type: 'file', name: 'Impact Shake Heavy.ffx', ext: 'ffx', size: '14 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Heavy impact camera shake for hit frames' },
            { type: 'file', name: 'Impact Shake Light.ffx', ext: 'ffx', size: '12 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Subtle camera shake for motion' },
            { type: 'file', name: 'Continuous Shake.ffx', ext: 'ffx', size: '13 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Looping continuous shake effect' },
          ],
        },
        {
          type: 'folder',
          name: 'Position',
          folderDownloadUrl: '',
          children: [
            { type: 'file', name: 'Position Drift.ffx', ext: 'ffx', size: '10 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Subtle positional drift for handheld feel' },
            { type: 'file', name: 'Slide Jitter.ffx', ext: 'ffx', size: '11 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Quick slide jitter on position' },
          ],
        },
        {
          type: 'folder',
          name: 'Turbulence',
          folderDownloadUrl: '',
          children: [
            { type: 'file', name: 'Turb Displace Standard.ffx', ext: 'ffx', size: '15 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Standard turbulent displacement for organic movement' },
            { type: 'file', name: 'Turb Displace Heavy.ffx', ext: 'ffx', size: '18 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Heavy turbulent displacement — intense distortion' },
            { type: 'file', name: 'Fluid Warp Turb.ffx', ext: 'ffx', size: '16 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Fluid turbulence warp for dreamy morphing' },
          ],
        },
        {
          type: 'folder',
          name: 'Warp Shakes',
          folderDownloadUrl: '',
          children: [
            { type: 'file', name: 'Warp Shake Combo.ffx', ext: 'ffx', size: '22 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Combined warp + shake for peak impact frames' },
            { type: 'file', name: 'Elastic Warp.ffx', ext: 'ffx', size: '19 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Elastic warp distortion with positional shake' },
          ],
        },
      ],
    },
    {
      type: 'folder',
      name: 'Text Effects',
      folderDownloadUrl: '',
      children: [
        {
          type: 'folder',
          name: 'Text Effects',
          folderDownloadUrl: '',
          children: [
            { type: 'file', name: 'Glitch Type.ffx', ext: 'ffx', size: '24 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Glitching text reveal effect' },
            { type: 'file', name: 'Flame Text.ffx', ext: 'ffx', size: '21 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Fire and flame style text effect' },
            { type: 'file', name: 'Neon Glow Text.ffx', ext: 'ffx', size: '18 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Neon glow outline text effect' },
            { type: 'file', name: 'Echo Trail.ffx', ext: 'ffx', size: '17 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Text echo trail ghost effect' },
          ],
        },
        {
          type: 'folder',
          name: 'Text Animation',
          folderDownloadUrl: '',
          children: [
            { type: 'file', name: 'Slam Title.ffx', ext: 'ffx', size: '28 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Hard slam title entrance animation' },
            { type: 'file', name: 'Stagger Reveal.ffx', ext: 'ffx', size: '19 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Staggered character-by-character reveal' },
            { type: 'file', name: 'Typewriter Smash.ffx', ext: 'ffx', size: '16 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Fast typewriter with impact finish' },
            { type: 'file', name: 'Blur In Fly.ffx', ext: 'ffx', size: '15 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Text flies in from blur' },
          ],
        },
      ],
    },
    {
      type: 'folder',
      name: 'Audio Effects',
      folderDownloadUrl: '',
      children: [
        { type: 'file', name: 'Bass Boost EQ.ffx', ext: 'ffx', size: '8 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Bass boost EQ settings for AE audio layers' },
        { type: 'file', name: 'Low Pass Filter.ffx', ext: 'ffx', size: '7 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Low pass filter for muffled underwater effect' },
        { type: 'file', name: 'Reverb Room.ffx', ext: 'ffx', size: '9 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Room reverb for spatial depth on audio' },
        { type: 'file', name: 'Audio Fade Beat.ffx', ext: 'ffx', size: '6 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Beat-synced audio fade expression preset' },
      ],
    },
    {
      type: 'folder',
      name: '_Utilities',
      folderDownloadUrl: '',
      children: [
        {
          type: 'folder',
          name: 'Important Websites',
          folderDownloadUrl: '',
          children: [
            { type: 'file', name: 'AMV Resources.txt', ext: 'txt', size: '2 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'List of essential AMV editing resource websites' },
            { type: 'file', name: 'Useful Plugins.txt', ext: 'txt', size: '1 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Must-have AE plugins and where to get them' },
            { type: 'file', name: 'Font Sites.txt', ext: 'txt', size: '1 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Best websites for free fonts for AMV text' },
          ],
        },
        {
          type: 'folder',
          name: 'Graph Values',
          folderDownloadUrl: '',
          children: [
            { type: 'file', name: 'Ease In Out Standard.txt', ext: 'txt', size: '1 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Standard ease in/out graph editor values for smooth motion' },
            { type: 'file', name: 'Snappy Bounce.txt', ext: 'txt', size: '1 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Snappy bounce curve values for energetic motion' },
            { type: 'file', name: 'Linear Hold.txt', ext: 'txt', size: '1 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Linear to hold values for beat-sync holds' },
            { type: 'file', name: 'Overshoot Spring.txt', ext: 'txt', size: '1 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Overshoot spring graph values for kinetic feel' },
          ],
        },
        { type: 'file', name: 'INSTALL INSTRUCTIONS.txt', ext: 'txt', size: '2 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'How to install .ffx presets in After Effects' },
        { type: 'file', name: 'PRESET CHANGELOG.txt', ext: 'txt', size: '3 KB', downloadUrl: 'https://drive.google.com/drive/folders/YOUR_FOLDER_ID', description: 'Version history and update notes' },
      ],
    },
  ],
};

/* ============================================================================
 * SECTION 4 · HELPERS (badges, file icons, recursive counts)
 * ========================================================================= */

export const getCategoryLabel = (cat: ProductCategory) => {
  switch (cat) {
    case 'preset': return 'Preset';
    case 'overlay': return 'Overlay';
    case 'sfx': return 'SFX';
    case 'project-file': return 'Project File';
  }
};

export const getCategoryColor = (cat: ProductCategory) => {
  switch (cat) {
    case 'preset': return 'bg-primary/20 text-primary border-primary/30';
    case 'overlay': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    case 'sfx': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'project-file': return 'bg-primary/20 text-primary border-primary/30';
  }
};

export function countFiles(folder: FSFolder): number {
  let count = 0;
  for (const child of folder.children) {
    if (child.type === 'file') count++;
    else count += countFiles(child);
  }
  return count;
}

export function countFolders(folder: FSFolder): number {
  let count = 0;
  for (const child of folder.children) {
    if (child.type === 'folder') count += 1 + countFolders(child);
  }
  return count;
}

export function getFileIcon(ext: string): string {
  switch (ext.toLowerCase()) {
    case 'ffx': return '⚙️';
    case 'aep': return '🎬';
    case 'mp4':
    case 'mov': return '🎥';
    case 'mp3':
    case 'wav': return '🎵';
    case 'txt': return '📄';
    case 'zip':
    case 'rar': return '📦';
    default: return '📄';
  }
}

/* ============================================================================
 * SECTION 5 · DOWNLOAD HELPERS (clipboard copy + direct browser download)
 * ========================================================================= */

async function copyToClipboard(url: string) {
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = url;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch {}
    document.body.removeChild(ta);
  }
}

/** Copy a single download link to the clipboard with a friendly toast. */
export async function copyDownloadLink(
  url: string | undefined | null,
  name?: string,
) {
  if (!url) {
    toast.error("Link not available yet", { duration: 2500 });
    return;
  }
  await copyToClipboard(url);
  toast.success("✨ Download link copied!", {
    description: name
      ? `${name} — paste it into a new tab to download.`
      : "Paste it into a new tab to download.",
    duration: 3000,
  });
}

/** Copy a folder GDrive link to the clipboard with a folder-specific toast. */
export async function copyFolderLink(
  url: string | undefined | null,
  folderName: string,
) {
  if (!url) {
    toast.error("Folder link coming soon", {
      description: `${folderName} — this folder hasn't been added yet, check back soon!`,
      duration: 3000,
    });
    return;
  }
  await copyToClipboard(url);
  toast.success("📁 Folder link copied!", {
    description: `${folderName} — paste it into a new tab to grab the whole folder.`,
    duration: 3500,
  });
}

/** Trigger an instant browser download for a file hosted in /public. */
export function directDownload(localPath: string, displayName?: string) {
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const cleanPath = localPath.replace(/^\/+/, "");
  const url = `${base}${cleanPath}`;
  const a = document.createElement("a");
  a.href = url;
  a.download = displayName || cleanPath.split("/").pop() || "download";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  toast.success("✨ Download started!", {
    description: displayName
      ? `${displayName} — check your downloads folder.`
      : "Check your downloads folder.",
    duration: 2800,
  });
}
