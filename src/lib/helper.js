export const MIN_PASSWORD_LENGTH = 8

export const emailRegex = /^[^\s@]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// severity: "success" | "info" | "warn" | "error"
export const showCustomToast = (severity, message, toastRef, life = 2000) => {
	toastRef.current?.show({severity, content: message, life})
}

// Splits a RAWG description into paragraphs. Some descriptions repeat the text
// in Spanish under an "Español" line; that part is left out.
export function toParagraphs(text) {
	const paragraphs = (text ?? '')
		.split(/\n+/)
		.map((paragraph) => paragraph.replace(/^#+\s*/, '').trim())
		.filter(Boolean);
	const spanish = paragraphs.findIndex((paragraph) => /^español:?$/i.test(paragraph));
	return spanish > 0 ? paragraphs.slice(0, spanish) : paragraphs;
}

// How many paragraphs to show before "Read more".
export function countPreviewParagraphs(paragraphs, minLength = 500) {
	let length = 0;
	const last = paragraphs.findIndex((paragraph) => (length += paragraph.length) >= minLength);
	return last === -1 ? paragraphs.length : last + 1;
}

const entities = {'&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' '};

// Strips HTML and shortens long text at the end of a sentence.
export function toPlainExcerpt(text, maxLength = 150) {
	if (typeof text !== 'string') {
		return '';
	}

	const plain = text
		.replace(/<[^>]*>/g, ' ')
		.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (entity) => entities[entity])
		.replace(/\s+/g, ' ')
		.trim();

	if (plain.length <= maxLength) {
		return plain;
	}

	// A full stop only ends a sentence when a space or the end follows ("2.5").
	const sentenceEnd = plain.slice(maxLength).search(/[.!?](\s|$)/);
	return sentenceEnd === -1 ? plain.slice(0, maxLength).trim() + '...' : plain.slice(0, maxLength + sentenceEnd + 1);
}

export function formatDate(inputDate) {
	if (!inputDate) {
		return '-';
	}
	// RAWG dates are plain days, so format in UTC to avoid shifting them.
	return new Date(inputDate).toLocaleDateString('en-US', {
		month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC'
	});
}

export function formatNumber(number) {
	return (number ?? 0).toLocaleString('en-US');
}

export const capitalize = (text = '') => text.charAt(0).toUpperCase() + text.slice(1);

export const initials = (name) => (name ?? '').slice(0, 2).toUpperCase();

// Local calendar day as YYYY-MM-DD. toISOString() would use the UTC day.
const toDay = (date) => [
	date.getFullYear(),
	String(date.getMonth() + 1).padStart(2, '0'),
	String(date.getDate()).padStart(2, '0'),
].join('-');

export const lastDays = (days, now = new Date()) =>
	`${toDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - days))},${toDay(now)}`;

export const pastYearDates = (now = new Date()) =>
	`${toDay(new Date(now.getFullYear() - 1, now.getMonth(), now.getDate()))},${toDay(now)}`;

export const lastYearDates = (now = new Date()) =>
	`${now.getFullYear() - 1}-01-01,${now.getFullYear() - 1}-12-31`;

export const getMonthDates = (month, year) => {
	const index = months.indexOf(month);
	// Day 0 of the next month is the last day of this one.
	return `${toDay(new Date(year, index, 1))},${toDay(new Date(year, index + 1, 0))}`;
};
