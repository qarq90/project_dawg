import {useEffect} from 'react';
import {create} from 'zustand';
import {fetchRawg} from '@/lib/rawg.js';

// Holds the game being viewed so its tabs share one request.
const useGameStore = create((set, get) => ({
	slug: null,
	details: null,
	failed: false,
	loadGame: async (slug) => {
		if (get().slug === slug && !get().failed) {
			return;
		}
		set({slug, details: null, failed: false});
		try {
			let details = await fetchRawg(`games/${slug}`);
			// Old names of a game answer with {redirect: true, slug: 'new-name'}.
			if (details.redirect) {
				details = await fetchRawg(`games/${details.slug}`);
			}
			// Ignore the response if another game was opened meanwhile.
			if (get().slug === slug) {
				set({details});
			}
		} catch (error) {
			console.error(error);
			if (get().slug === slug) {
				set({failed: true});
			}
		}
	},
}));

export function useGame(slug) {
	const {slug: loadedSlug, details, failed, loadGame} = useGameStore();

	useEffect(() => {
		loadGame(slug);
	}, [slug, loadGame]);

	const isCurrent = loadedSlug === slug;
	return {game: isCurrent ? details : null, failed: isCurrent && failed};
}
