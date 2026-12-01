import { baseURL } from '../configs/environment.js';

export async function login(request, credentials) {
    const response = await request.post(
        '/api/v1/auth/login',
        {
            data: credentials,
            timeout: 15_000,
        }
    );

    try {
        if (!response.ok()) {
            throw new Error(
                `Ошибка авторизации: ${response.status()}`
            );
        }

        const auth = await response.json();

        if (!auth.user || !auth.token) {
            throw new Error(
                'API не вернул данные пользователя или токен'
            );
        }

        return auth;

    } finally {
        await response.dispose();
    }
}

export function createAuthStorageState(
    { user, token },
    cookies = []
) {
    return {
        cookies,

        origins: [
            {
                origin: new URL(baseURL).origin,

                localStorage: [
                    {
                        name: 'auth-storage',
                        value: JSON.stringify({
                            state: { user, token },
                            version: 0,
                        }),
                    },
                    {
                        name: 'auth_user',
                        value: JSON.stringify(user),
                    },
                    {
                        name: 'auth_token',
                        value: token,
                    },
                ],
            },
        ],
    };
}