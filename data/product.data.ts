

export function normalizePrice(price: string): number {
    return Number(price.replace(/[^0-9.]/g, '').replace(/,/g, ''));
}


