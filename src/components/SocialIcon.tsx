import type { SocialPlatform } from '../types/portfolio';

interface SocialIconProps {
  platform: SocialPlatform;
  size?: number;
}

/**
 * Clean geometric monochrome SVG brand marks tuned to match
 * the dark Nocturne Studio stroke weight and proportions.
 */
export function SocialIcon({ platform, size = 18 }: SocialIconProps) {
  switch (platform) {
    case 'instagram':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'tiktok':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 3.5v10.75a3.75 3.75 0 1 1-3.25-3.71" />
          <path d="M14 3.5c.6 2.8 2.45 4.65 5.25 5" />
        </svg>
      );

    case 'youtube':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.25" y="4.75" width="19.5" height="14.5" rx="4.2" />
          <polygon
            points="10.25,9.25 15.75,12 10.25,14.75"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
  }
}
