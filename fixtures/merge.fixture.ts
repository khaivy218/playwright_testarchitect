import { mergeTests, expect } from '@playwright/test';
import { test as pageFixture } from './page.fixture';
import { test as dataFixture } from './data.fixture';
import { test as actionFixture } from './action.fixture';


export const test = mergeTests (pageFixture, dataFixture, actionFixture);
export { expect }