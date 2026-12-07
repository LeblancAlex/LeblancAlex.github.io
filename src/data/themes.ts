// Thèmes du site. Le premier est celui par défaut.
// Les couleurs sont définies dans src/styles/global.css ([data-theme='...']).
export const THEMES = [
	{ id: 'tokyo-night', label: 'Tokyo Night', swatch: ['#1a1b26', '#9ece6a', '#7aa2f7'] },
	{ id: 'dolomites', label: 'Dolomites', swatch: ['#0f1419', '#7fb3d5', '#6b9e47'] },
	{ id: 'helios', label: 'Helios', swatch: ['#070503', '#ffb938', '#f4c430'] },
	{ id: 'clair', label: 'Clair', swatch: ['#f8f7f2', '#2f7a4b', '#3b6bd6'] },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];
