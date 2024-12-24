import bcrypt from 'bcrypt';
import { NextResponse } from 'next/server';
import {
  getUserWithPasswordHash,
  updateUserPassword,
} from '../../../database/users';
import { userSchemaUpdatePassword } from '../../../migrations/00000-createTableUsers';
import { checkAuthentication } from '../../../util/auth';
import { type UserResponseBodyUpdate } from '../users/route';

export async function PATCH(
  request: Request,
): Promise<NextResponse<UserResponseBodyUpdate>> {
  // 1. Get the password data from the request
  const body = await request.json();

  // 2. Validate passwords with zod
  const result = userSchemaUpdatePassword.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      {
        error: `Request does not contain user password info: ${result.error.message}`,
      },
      {
        status: 400,
      },
    );
  }

  // 3. Get the token and user from the session cookie
  const { sessionTokenCookie } = await checkAuthentication(undefined);

  // 4. Get current user with password hash
  const userWithPasswordHash = await getUserWithPasswordHash(
    sessionTokenCookie.value,
  );

  if (!userWithPasswordHash) {
    return NextResponse.json(
      {
        error: `Invalid user session.`,
      },
      {
        status: 400,
      },
    );
  }

  // 5. Validate current password
  const isPasswordValid = await bcrypt.compare(
    result.data.currentPassword,
    userWithPasswordHash.passwordHash,
  );

  if (!isPasswordValid) {
    return NextResponse.json(
      { error: 'Current password invalid.' },
      {
        status: 400,
      },
    );
  }

  // 6. Hash the new password
  const newPasswordHash = await bcrypt.hash(result.data.newPassword, 12);

  // 7. Update user password
  const updatedUser = await updateUserPassword(
    sessionTokenCookie.value,
    newPasswordHash,
  );

  // 8. If the password update fails, return an error
  if (!updatedUser) {
    return NextResponse.json(
      { error: 'Could not update user password.' },
      {
        status: 400,
      },
    );
  }

  // 9. Return the updated user
  return NextResponse.json({ user: updatedUser });
}
