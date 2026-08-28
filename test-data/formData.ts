export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  dateOfBirth: { day: string; month: string; year: string };
  subjects: string[];
  hobbies: Array<'Sports' | 'Reading' | 'Music'>;
  currentAddress: string;
  state: string;
  city: string;
}

export const validFormData: FormData = {
  firstName: 'John',
  lastName: 'Smith',
  email: 'john.smith@example.com',
  gender: 'Male',
  mobile: '9876543210',
  dateOfBirth: { day: '15', month: 'January', year: '1990' },
  subjects: ['Maths', 'English'],
  hobbies: ['Sports', 'Reading'],
  currentAddress: '123 Test Street, Test City',
  state: 'NCR',
  city: 'Delhi',
};

export const validFormDataMinimal: FormData = {
  firstName: 'Jane',
  lastName: 'Doe',
  email: '',
  gender: 'Female',
  mobile: '9123456780',
  dateOfBirth: { day: '01', month: 'March', year: '1995' },
  subjects: [],
  hobbies: [],
  currentAddress: '',
  state: '',
  city: '',
};

export const allHobbiesData: FormData = {
  ...validFormData,
  hobbies: ['Sports', 'Reading', 'Music'],
};

export const invalidEmailData: FormData = {
  ...validFormData,
  email: 'invalid-email-format',
};

export const invalidMobileData: FormData = {
  ...validFormData,
  mobile: '12345',
};
