/**
 * The people shown on the About page. Leave this list empty until each person has
 * agreed to appear and has confirmed every line. Nothing is shown for an empty list.
 * Facts only: no invented titles, degrees, years or employers.
 */
export interface TeamMember {
  name: string;
  role: string;
  /** One or two sentences the person has approved. */
  bio: string;
  /** Path under src/assets, such as 'assets/team/name.webp'. Optional. */
  photo?: { src: string; width: number; height: number };
  /** Public profile, such as LinkedIn. Optional. */
  profile?: { url: string; label: string };
}

export const TEAM: TeamMember[] = [];
