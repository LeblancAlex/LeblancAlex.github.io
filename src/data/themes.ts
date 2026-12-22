// Thèmes du site. Le premier est celui par défaut.
// Les couleurs sont définies dans src/styles/global.css ([data-theme='...']).
export const THEMES = [
	{ id: 'helios', label: 'Helios', swatch: ['#070503', '#ffb938', '#f4c430'] },
	{ id: 'dolomites', label: 'Dolomites', swatch: ['#f9fbfc', '#3e6b2a', '#7fb3d5'] },
	{ id: 'tokyo-night', label: 'Tokyo Night', swatch: ['#1a1b26', '#9ece6a', '#7aa2f7'] },
	{ id: 'phare', label: 'Phare', swatch: ['#14213d', '#fca311', '#e5e5e5'] },
	{ id: 'sous-bois', label: 'Sous-bois', swatch: ['#283618', '#dda15e', '#fefae0'] },
	{ id: 'ardoise', label: 'Ardoise', swatch: ['#0d1321', '#748cab', '#f0ebd8'] },
	{ id: 'coquelicot', label: 'Coquelicot', swatch: ['#fdf0d5', '#c1121f', '#003049'] },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];
