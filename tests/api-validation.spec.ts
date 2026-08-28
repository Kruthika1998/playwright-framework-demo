import { test, expect } from '@playwright/test';

interface UserResponse {
  id: unknown;
  name: unknown;
  email: unknown;
  roles: unknown;
}

function validateUserResponse(data: UserResponse): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // id exists and is numeric
  if (data.id === undefined || data.id === null) {
    errors.push('id is missing');
  } else if (typeof data.id !== 'number' || !Number.isFinite(data.id)) {
    errors.push('id must be numeric');
  }

  // name exists and is non-empty
  if (data.name === undefined || data.name === null) {
    errors.push('name is missing');
  } else if (typeof data.name !== 'string' || data.name.trim().length === 0) {
    errors.push('name must be a non-empty string');
  }

  // email exists and has valid format
  if (data.email === undefined || data.email === null) {
    errors.push('email is missing');
  } else if (typeof data.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('email must have a valid format');
  }

  // roles exists and contains at least one role
  if (data.roles === undefined || data.roles === null) {
    errors.push('roles is missing');
  } else if (!Array.isArray(data.roles) || data.roles.length === 0) {
    errors.push('roles must be an array with at least one role');
  }

  return { valid: errors.length === 0, errors };
}

const validPayload: UserResponse = {
  id: 101,
  name: 'Test',
  email: 'test@example.com',
  roles: ['ADMIN', 'USER'],
};

test.describe('API Response Validation', () => {

  test('should pass validation for a valid user payload', () => {
    const result = validateUserResponse(validPayload);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });

  test('id - should fail when id is missing', () => {
    const result = validateUserResponse({ ...validPayload, id: undefined });
    expect(result.errors).toContain('id is missing');
  });

  test('id - should fail when id is a string', () => {
    const result = validateUserResponse({ ...validPayload, id: '101' });
    expect(result.errors).toContain('id must be numeric');
  });

  test('name - should fail when name is missing', () => {
    const result = validateUserResponse({ ...validPayload, name: undefined });
    expect(result.errors).toContain('name is missing');
  });

  test('name - should fail when name is empty', () => {
    const result = validateUserResponse({ ...validPayload, name: '   ' });
    expect(result.errors).toContain('name must be a non-empty string');
  });

  test('email - should fail when email is missing', () => {
    const result = validateUserResponse({ ...validPayload, email: undefined });
    expect(result.errors).toContain('email is missing');
  });

  test('email - should fail when email format is invalid', () => {
    const result = validateUserResponse({ ...validPayload, email: 'not-an-email' });
    expect(result.errors).toContain('email must have a valid format');
  });

  test('roles - should fail when roles is missing', () => {
    const result = validateUserResponse({ ...validPayload, roles: undefined });
    expect(result.errors).toContain('roles is missing');
  });

  test('roles - should fail when roles array is empty', () => {
    const result = validateUserResponse({ ...validPayload, roles: [] });
    expect(result.errors).toContain('roles must be an array with at least one role');
  });

});
