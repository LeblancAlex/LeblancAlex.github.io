// Effets partagés par toutes les pages. Réinitialisés après chaque navigation (ClientRouter).

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let observer: IntersectionObserver | undefined;

/** Prépare les titres [data-typed] : le dernier mot sera tapé quand le titre apparaît. */
function prepareTyped(el: HTMLElement) {
	if (el.dataset.typedReady) return;
	el.dataset.typedReady = 'true';
	const full = el.textContent?.trim() ?? '';
	const cut = Math.max(0, full.lastIndexOf(' ') + 1);
	const head = full.slice(0, cut);
	const tail = full.slice(cut);
	el.dataset.tail = tail;
	el.innerHTML = '';
	const sr = document.createElement('span');
	sr.className = 'sr-only';
	sr.textContent = full;
	const visual = document.createElement('span');
	visual.setAttribute('aria-hidden', 'true');
	visual.append(head);
	const typed = document.createElement('span');
	typed.className = 'typed-text';
	const caret = document.createElement('span');
	caret.className = 'typed-caret';
	visual.append(typed, caret);
	el.append(sr, visual);
}

function typeOut(el: HTMLElement) {
	const typed = el.querySelector<HTMLElement>('.typed-text');
	const caret = el.querySelector<HTMLElement>('.typed-caret');
	const tail = el.dataset.tail ?? '';
	if (!typed || !caret || el.dataset.typedDone) return;
	el.dataset.typedDone = 'true';
	let i = 0;
	const step = () => {
		typed.textContent = tail.slice(0, ++i);
		if (i < tail.length) setTimeout(step, 55 + Math.random() * 60);
		else caret.classList.add('is-done');
	};
	setTimeout(step, 250);
}

/** Compteur animé de 0 jusqu'à data-count. */
function countUp(el: HTMLElement) {
	if (el.dataset.counted) return;
	el.dataset.counted = 'true';
	const target = Number(el.dataset.count);
	if (!Number.isFinite(target)) return;
	const duration = 1100;
	const start = performance.now();
	const tick = (now: number) => {
		const t = Math.min(1, (now - start) / duration);
		el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
		if (t < 1) requestAnimationFrame(tick);
	};
	requestAnimationFrame(tick);
}

function onVisible(el: HTMLElement) {
	el.classList.add('is-visible');
	if (el.matches('[data-typed]')) typeOut(el);
	el.querySelectorAll<HTMLElement>('[data-typed]').forEach(typeOut);
	if (el.matches('[data-count]')) countUp(el);
	el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
	// Une fois apparu, l'élément retrouve ses propres transitions (survol, etc.).
	setTimeout(() => el.classList.remove('reveal', 'is-visible'), 1200);
}

function setup() {
	observer?.disconnect();

	// Décalage automatique pour les enfants d'un conteneur [data-stagger].
	document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
		Array.from(group.children).forEach((child, i) => {
			const el = child as HTMLElement;
			el.classList.add('reveal');
			if (!el.style.getPropertyValue('--i')) el.style.setProperty('--i', String(i % 6));
		});
	});

	const reduced = reducedMotion();
	const typed = document.querySelectorAll<HTMLElement>('[data-typed]');
	if (!reduced) typed.forEach(prepareTyped);

	if (!reduced) {
		document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
			if (!el.dataset.counted) el.textContent = '0';
		});
	}

	const targets = new Set<HTMLElement>([
		...document.querySelectorAll<HTMLElement>('.reveal'),
		...(reduced ? [] : typed),
		...document.querySelectorAll<HTMLElement>('[data-count]'),
	]);

	if (reduced || !('IntersectionObserver' in window)) {
		targets.forEach((el) => el.classList.remove('reveal'));
		return;
	}

	observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				observer?.unobserve(entry.target);
				onVisible(entry.target as HTMLElement);
			}
		},
		{ rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
	);
	targets.forEach((el) => observer!.observe(el));
}

document.addEventListener('astro:page-load', setup);
