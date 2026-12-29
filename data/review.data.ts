
export function createReview(): string {
    const chars = `abcdefghijklmnopqrstuvwxyz`;
    const review: string = Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join(``);
    return review;
}
