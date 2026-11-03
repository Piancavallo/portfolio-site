export type StoryLinkStyle =
  | 'rose'
  | 'teal'
  | 'gold'
  | 'berry'
  | 'sky'
  | 'lime'
  | 'coral';

export type StoryEffect = 'satellite' | 'spider';

export type StorySegment =
  | { type: 'text'; value: string }
  | {
      type: 'link';
      label: string;
      href: string;
      external?: boolean;
      style?: StoryLinkStyle;
    }
  | {
      type: 'email';
      style?: StoryLinkStyle;
    }
  | {
      type: 'effect';
      label: string;
      effect: StoryEffect;
      style?: StoryLinkStyle;
    };

export type HomeStory = {
  nameLead: string;
  name: string;
  /** Swap to a cutout PNG at /images/conner-cutout.png when ready */
  portraitSrc: string;
  portraitAlt: string;
  sentences: StorySegment[][];
};

export const homeStory: HomeStory = {
  nameLead: 'This is',
  name: 'Conner Myers',
  portraitSrc: '/images/MeWhenge.png',
  portraitAlt: 'Conner Myers',
  sentences: [
    [
      { type: 'text', value: 'Conner has lived in lots of places.' },
    ],
    [
      { type: 'text', value: 'He made a ' },
      { type: 'link', label: 'timeline', href: '/map', style: 'sky' },
      { type: 'text', value: ' with pictures of the places he\'s lived.' },
    ],
    [
      { type: 'text', value: "When Conner's not moving, he likes to " },
      { type: 'link', label: 'garden', href: '/garden', style: 'lime' },
      { type: 'text', value: ' and ' },
      { type: 'link', label: 'read', href: '/reading', style: 'berry' },
      { type: 'text', value: ' and game.' },
    ],
    [
      { type: 'text', value: "He also codes " },
      { type: 'link', label: 'things', href: '/projects', style: 'teal' },
      {type: 'text', value: ', like this website you\'re seeing. ' }
    ],
    [
      { type: 'text', value: 'In 2017, Conner enlisted in the ' },
      { type: 'link', label: 'Air Force', href: 'https://www.af.mil/', style: 'sky', external: true },
      { type: 'text', value: '.' },
    ],
    [
      { type: 'text', value: 'He helped miltary ' },
      { type: 'effect', label: 'satellites', effect: 'satellite', style: 'gold' },
      { type: 'text', value: " not crash into each other."},
    ],
    [
      { type: 'text', value: 'After four years, Conner moved back home to Kansas to help his mother recover from a stroke.' },
    ],
    [
      { type: 'text', value: 'Eventually, Conner moved to Arkansas and worked on a ' },
      { type: 'link', label: 'farm ', href: '/farm', style: 'coral' },
      { type: 'text', value: '.' },
    ],
    // [
    //   { type: 'text', value: 'There Conner lived in a barn with lots of ' },
    //   { type: 'effect', label: 'spider', effect: 'spider', style: 'rose' },
    //   { type: 'text', value: ' roommates.' },
    // ],
    [
      { type: 'text', value: "And on that farm he made great friends and memories, and even met his partner, Emily." },
    ],
    [
      { type: 'text', value: "Conner and Emily now live together on Maryland's eastern shore." },
    ],
    [
      { type: 'text', value: 'In 2026, Conner earned a degree in computer science and cybersecurity.' },
    ],
    [
      { type: 'text', value: 'Conner is still searching for a job as of November 2026.' },
    ],
    [
      { type: 'text', value: 'If you have a job, please consider reaching out to Conner.' },
    ],
    [
      { type: 'text', value: 'He has a more detailed ' },
      {
        type: 'link',
        label: 'résumé',
        href: '/Conner_Myers_Resume.pdf',
        external: true,
        style: 'berry',
      },
      { type: 'text', value: ", if you\'re into that sort of thing." },
    ],
    [
      { type: 'text', value: 'Conner also has an email: ' },
      { type: 'email', style: 'teal' },
    ],
    [
      { type: 'text', value: 'To be continued... (maybe)' },
    ],
  ],
};
