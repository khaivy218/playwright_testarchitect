import { User } from '../types/user.type';

export function generateUser(): User {
    const timestamp = Date.now();
    const chars = `abcdefghijklmnopqrstuvwxyz`;
    const randomPart: string = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join(``);

    return {
        username: `${randomPart}${timestamp}`,
        password: `123456`,
    };
}

export const LOGINUSER: User = {
    username: `vyoindmp@sharklasers.com`,
    password: `123456`,

}



