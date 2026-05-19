import { faker } from '@faker-js/faker';

export const generateUser = () => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  username: faker.internet.userName(),
  email: faker.internet.email(),
  phone: faker.phone.number(),
  password: faker.internet.password({ length: 12 })
});

export const generateEmployee = () => ({
  firstName: faker.person.firstName(),
  middleName: faker.person.middleName(),
  lastName: faker.person.lastName(),
  employeeId: faker.string.numeric(6),
  jobTitle: faker.person.jobTitle(),
  department: faker.commerce.department(),
  location: faker.location.city(),
  email: faker.internet.email(),
  phone: faker.phone.number()
});

export const generateLeaveRequest = () => ({
  leaveType: faker.helpers.arrayElement(['Annual', 'Sick', 'Personal', 'Maternity']),
  fromDate: faker.date.future().toISOString().split('T')[0],
  toDate: faker.date.future().toISOString().split('T')[0],
  comment: faker.lorem.sentence()
});

export const randomString = (length = 8) => faker.string.alphanumeric(length);

export const randomEmail = () => faker.internet.email();
