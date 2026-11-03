import type { StoryLinkStyle } from './homeStory';

export type ProjectStatus = 'live' | 'wip' | 'planned';

export type ProjectSummarySegment =
  | { type: 'text'; value: string }
  | { type: 'link'; label: string; style?: StoryLinkStyle };

export type ProjectEntry = {
  id: string;
  title: string;
  summary: ProjectSummarySegment[];
  status: ProjectStatus;
  playUrl?: string;
  /** @deprecated Main CTA is the playful summary link. */
  playLabel?: string;
  githubUrl?: string;
  imageSrc?: string;
  /** Full itch.io iframe src (embed or embed-upload) */
  itchEmbedSrc?: string;
  /** Native itch embed size — drives responsive aspect-ratio. Defaults 640×380. */
  itchEmbedWidth?: number;
  itchEmbedHeight?: number;
};

export type ProjectSection = {
  id: string;
  title: string;
  intro?: string;
  projects: ProjectEntry[];
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: 'Live',
  wip: 'In progress',
  planned: 'Planned',
};

export const projectSections: ProjectSection[] = [
  {
    id: 'apps',
    title: 'Apps',
    intro: 'Small tools and explorers I\'ve shipped to the web.',
    projects: [
      {
        id: 'herb-profit-tracker',
        title: 'Herb Run Tracker',
        summary: [
          { type: 'text', value: 'An ' },
          { type: 'link', label: 'OSRS herb run profit tracker', style: 'teal' },
          {
            type: 'text',
            value:
              ' — log runs, see per-run profit and cumulative totals, all stored in the browser.',
          },
        ],
        status: 'live',
        playUrl: 'https://herb-run-tracker.netlify.app/',
        githubUrl: 'https://github.com/Piancavallo/herb-profit-tracker',
      },
      {
        id: 'trail-atlas-api',
        title: 'Trail Atlas',
        summary: [
          { type: 'text', value: 'A React + TypeScript app for exploring ' },
          { type: 'link', label: 'U.S. National Parks', style: 'sky' },
          {
            type: 'text',
            value: ' via the NPS API — routing, React Query, and API-ready architecture.',
          },
        ],
        status: 'wip',
        playUrl: 'https://trail-atlas.netlify.app/',
        imageSrc: '/images/NPS_API.jpg',
      },
    ],
  },
  {
    id: 'games',
    title: 'Games',
    intro: 'Small Unity experiments. More coming once I push a few repos to GitHub.',
    projects: [
      {
        id: 'tank-drivers-ed',
        title: "Tank Driver's Ed",
        summary: [
          { type: 'text', value: 'A ' },
          { type: 'link', label: 'Unity vehicle prototype', style: 'gold' },
          {
            type: 'text',
            value: ' that taught user controls, collision physics, and camera control.',
          },
        ],
        status: 'live',
        playUrl: 'https://piancavallo.itch.io/unity-vehicle-demo',
        imageSrc: '/images/Unity Tank driving thumbnail.jpg',
        itchEmbedSrc: 'https://itch.io/embed-upload/17504485?color=333333',
        itchEmbedWidth: 980,
        itchEmbedHeight: 640,
      },
      {
        id: 'soccer',
        title: 'Soccer',
        summary: [
          { type: 'text', value: 'Another ' },
          { type: 'link', label: 'Unity keepaway prototype', style: 'coral' },
          { type: 'text', value: ' — try to stop the balls from going in your net.' },
        ],
        status: 'live',
        playUrl: 'https://piancavallo.itch.io/soccer',
        imageSrc: '/images/Soccer.jpg',
        itchEmbedSrc: 'https://itch.io/embed-upload/17506451?color=333333',
        itchEmbedWidth: 980,
        itchEmbedHeight: 640,
      },
      {
        id: 'dodge-the-creeps',
        title: 'Dodge the Creeps!',
        summary: [
          { type: 'text', value: 'A short ' },
          { type: 'link', label: 'Godot survival game', style: 'berry' },
          { type: 'text', value: ' — dodge the creeps and survive.' },
        ],
        status: 'live',
        playUrl: 'https://piancavallo.itch.io/dodge-the-creeps',
        imageSrc: '/images/dodge-the-creeps.jpg',
        itchEmbedSrc: 'https://itch.io/embed-upload/17956928?color=333333',
        itchEmbedWidth: 640,
        itchEmbedHeight: 380,
      },
    ],
  },
];
