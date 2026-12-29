import { test as base } from '@playwright/test';
import { generateUser, LOGINUSER } from '../data/user.data';
import { User } from '../types/user.type';
import { Billing } from '../types/billing.type';
import { BILLING } from '../data/billing.data';

type DataFixture = {
  registerUser: User;
  loginUser: User
  billing: Billing;
};

export const test = base.extend<DataFixture>({

  registerUser: async ({ }, use) => {

    const registerUser: User = generateUser();

    await use(registerUser);
  },

  loginUser: async ({ }, use) => {

    const loginUser: User = LOGINUSER;

    await use(loginUser);
  },

  billing: async ({ }, use) => {

    const billing: Billing = BILLING;

    await use(billing);
  }
});