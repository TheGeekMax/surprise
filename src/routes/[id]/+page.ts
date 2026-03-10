import type { PageLoad } from './$types';

const values: Record<string, string> = {
	'2': 'i',
	'3': 'n',
	'5': 's',
	'7': 'p',
	'11': 'i',
	'13': 'r',
	'17': 'e'
};

export const load: PageLoad = ({ params }) => {
	return {
		result: values[params.id] ?? 'skill issue'
	};
};