// Starter types (do not change)
type Role = 'intern' | 'mentor' | 'admin';

export type User = {
    id: string;
    email: string;
    role: Role;
};

export type Result<T> = {ok: true; value: T} | {ok: false; error: string};

// [1] Implement
export function parseUserConfig(input: string): Result<User> {
    let data: unknown;
    try {
        data = JSON.parse(input);
    } catch {
        return {ok: false, error: 'Invalid JSON'};
    }

    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
        return {ok: false, error: 'Invalid User Shape'};
    }

    const obj = data as Record<string, unknown>;
    const id = obj['id'];
    const email = obj['email'];
    const role = obj['role'];

    if (
        typeof id !== 'string' ||
        typeof email !== 'string' ||
        typeof role !== 'string' ||
        (role !== 'intern' && role !== 'mentor' && role !== 'admin')
    ) {
        return {ok: false, error: 'Invalid User Shape'};
    }

    return {ok: true, value: {id, email, role}};
}

// [2] Parse list of users
// Implement
export function parseUsersConfig(input: string): Result<User[]> {
    let data: unknown;
    try {
        data = JSON.parse(input);
    } catch {
        return {ok: false, error: 'Invalid JSON'};
    }

    if (!Array.isArray(data)) {
        return {ok: false, error: 'Invalid Users shape'};
    }

    const out: User[] = [];
    for (let i = 0; i < data.length; i++) {
        const el = data[i];

        if (typeof el !== 'object' || el === null || Array.isArray(el)) {
            return {ok: false, error: 'Invalid Users shape'};
        }

        const obj = el as Record<string, unknown>;
        const id = obj['id'];
        const email = obj['email'];
        const role = obj['role'];

        if (
            typeof id !== 'string' ||
            typeof email !== 'string' ||
            typeof role !== 'string' ||
            (role !== 'intern' && role !== 'mentor' && role !== 'admin')
        ) {
            return {ok: false, error: 'Invalid User Shape'};
        }

        out.push({id, email, role});
    }
    return {ok: true, value: out};
}

// Sample input (for testing)
const inputs = [
    `{"id":"u1","email":"a@b.com","role":"intern"}`,
    `{"id":"u2","email":"a@b.com","role":"boss"}`,
    `{"id":123,"email":"a@b.com","role":"intern"}`,
];

// for the first function
console.log('parseUserConfig function: ');
for (const s of inputs) {
    console.log('parseUserConfig: ', s);
    console.log(parseUserConfig(s));
}

const listInputs = [
    `[{"id":"u1","email":"a@b.com","role":"intern"}]`,
    `{"id":"u1","email":"a@b.com","role":"intern"}`,
    `[{"id":"u1","email":"a@b.com","role":"boss"}]`,
];

// for the second function
console.log('parseUsersConfig function: ');
for (const s of listInputs) {
    console.log('parseUserConfig: ', s);
    console.log(parseUserConfig(s));
}

// [3] Better error messages (advanced)
// Improve errors so they are more specific than "Invalid User shape".
// Examples:
// "Missing field: id"
// "Invalid type for id (expected string)"
// "Invalid role (expected intern|mentor|admin)"

// What to submit:
// * exercise.ts with your implementations
// * A short console.log demo that shows outputs for the sample inputs
