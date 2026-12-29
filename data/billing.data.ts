import { Billing } from "../types/billing.type";

const FIRST_NAME = 'John';
const LAST_NAME = 'Way';

export const BILLING: Billing = {
  firstName: `${FIRST_NAME}`,
  lastName: `${LAST_NAME}`,
  fullName: `${FIRST_NAME} ${LAST_NAME}`,
  address: '253 Hoang Van Thu',
  city: 'Ho Chi Minh',
  country: 'Vietnam',
  zipcode: '07000',
  phoneNumber: '+17652399008',
  email: 'acb@yopmail.com',
} 