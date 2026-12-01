import {
    test as base,
    expect
} from '@playwright/test';

import {
    loadCredentials
} from '../configs/environment.js';

import {
    login,
    createAuthStorageState
} from '../helpers/auth.js';

export const test = base.extend({

    authedPage: async (
        { browser, playwright, baseURL },
        use
    ) => {

        const apiContext =
            await playwright.request.newContext({
                baseURL,
            });

        let storageState;

        try {
            const auth = await login(
                apiContext,
                loadCredentials()
            );

            const apiState =
                await apiContext.storageState();

            storageState = createAuthStorageState(
                auth,
                apiState.cookies
            );

        } finally {
            await apiContext.dispose();
        }

        const context = await browser.newContext({
            baseURL,
            storageState,
        });

        try {
            const page = await context.newPage();

            await page.goto('/', {
                waitUntil: 'domcontentloaded',
            });

            await use(page);

        } finally {
            await context.close();
        }
    },
});

export { expect };