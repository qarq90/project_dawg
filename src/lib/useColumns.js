import {useSyncExternalStore} from 'react'

const subscribe = (onChange) => {
	window.addEventListener('resize', onChange)
	return () => window.removeEventListener('resize', onChange)
}

const countColumns = () => {
	const width = window.innerWidth
	if (width <= 900) return 2
	if (width <= 1200) return 3
	return 4
}

// Splits items over as many card columns as fit the screen, keeping their
// order from left to right.
export function useColumns(items) {
	const count = useSyncExternalStore(subscribe, countColumns, () => 4)
	return Array.from({length: count}, (_, column) =>
		items.filter((_, index) => index % count === column)
	)
}
