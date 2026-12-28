export const PRICE_RANGES = {
	UNDER_500: {
		label: "Under £500",
		test: (price: number) => price / 100 < 500,
	},
	RANGE_500_1000: {
		label: "£500 - £1,000",
		test: (price: number) => price / 100 >= 500 && price / 100 <= 1000,
	},
	RANGE_1000_2500: {
		label: "£1,000 - £2,500",
		test: (price: number) => price / 100 >= 1000 && price / 100 <= 2500,
	},
	RANGE_2500_5000: {
		label: "£2,500 - £5,000",
		test: (price: number) => price / 100 >= 2500 && price / 100 <= 5000,
	},
	OVER_5000: {
		label: "Over £5,000",
		test: (price: number) => price / 100 > 5000,
	},
} as const;

export function getPriceRangeByLabel(label: string) {
	return Object.values(PRICE_RANGES).find((range) => range.label === label);
}

export const PRICE_RANGE_LABELS = Object.values(PRICE_RANGES).map(
	(range) => range.label,
);