import { cache } from 'react';
import { type User } from '../migrations/00000-createTableUsers';
import { type Session } from '../migrations/00001-createTableSessions';
import { sql } from './connect';

export type UserWithPasswordHash = User & {
  passwordHash: string;
};

export const getUser = cache(async (sessionToken: Session['token']) => {
  const [user] = await sql<User[]>`
    SELECT
      users.id,
      users.email,
      users.given_name,
      users.family_name,
      users.image_url
    FROM
      users
      INNER JOIN sessions ON (
        sessions.user_id = users.id
        AND sessions.expiry_timestamp > now()
      )
    WHERE
      sessions.token = ${sessionToken}
  `;

  return user;
});

export const getUserWithPasswordHash = cache(
  async (sessionToken: Session['token']) => {
    const [user] = await sql<UserWithPasswordHash[]>`
      SELECT
        users.id,
        users.email,
        users.given_name,
        users.family_name,
        users.image_url,
        users.password_hash
      FROM
        users
        JOIN sessions ON sessions.user_id = users.id
      WHERE
        sessions.token = ${sessionToken}
        AND sessions.expiry_timestamp > now()
    `;

    return user;
  },
);

export const updateUser = cache(
  async (
    sessionToken: Session['token'],
    userId: User['id'],
    imageUrl: User['imageUrl'],
  ) => {
    const [user] = await sql<User[]>`
      UPDATE users
      SET
        image_url = ${imageUrl}
      FROM
        sessions
      WHERE
        sessions.token = ${sessionToken}
        AND sessions.expiry_timestamp > now()
        AND users.id = ${userId}
      RETURNING
        users.id,
        users.email,
        users.given_name,
        users.family_name,
        users.image_url
    `;

    return user;
  },
);

export const updateUserInfo = cache(
  async (
    sessionToken: Session['token'],
    updatedUser: Omit<User, 'imageUrl'>,
  ) => {
    const [user] = await sql<User[]>`
      UPDATE users
      SET
        email = ${updatedUser.email},
        given_name = ${updatedUser.givenName},
        family_name = ${updatedUser.familyName}
      FROM
        sessions
      WHERE
        sessions.token = ${sessionToken}
        AND sessions.expiry_timestamp > now()
        AND users.id = ${updatedUser.id}
      RETURNING
        users.id,
        users.email,
        users.given_name,
        users.family_name,
        users.image_url
    `;

    return user;
  },
);

export const updateUserPassword = cache(
  async (
    sessionToken: Session['token'],
    passwordHash: UserWithPasswordHash['passwordHash'],
  ) => {
    const [user] = await sql<User[]>`
      UPDATE users
      SET
        password_hash = ${passwordHash}
      FROM
        sessions
      WHERE
        sessions.token = ${sessionToken}
        AND sessions.expiry_timestamp > now()
        AND users.id = (
          SELECT
            user_id
          FROM
            sessions
          WHERE
            token = ${sessionToken}
        )
      RETURNING
        users.id,
        users.email,
        users.given_name,
        users.family_name,
        users.image_url
    `;

    return user;
  },
);

export const searchUsersInsecure = cache(async (searchTerm: string) => {
  const users = await sql<Omit<User, 'familyName'>[]>`
    SELECT
      users.id,
      users.email,
      users.given_name,
      users.image_url
    FROM
      users
    WHERE
      users.email = ${searchTerm}
  `;

  return users;
});

export const getUserInsecure = cache(async (email: User['email']) => {
  const [user] = await sql<User[]>`
    SELECT
      id,
      email,
      given_name,
      family_name,
      image_url
    FROM
      users
    WHERE
      email = ${email}
  `;

  return user;
});

export const getUserByIdInsecure = cache(async (userId: User['id']) => {
  const [user] = await sql<Omit<User, 'familyName'>[]>`
    SELECT
      users.id,
      users.email,
      users.given_name,
      users.image_url
    FROM
      users
    WHERE
      users.id = ${userId}
  `;

  return user;
});

export const getUserWithPasswordHashInsecure = cache(
  async (email: User['email']) => {
    const [user] = await sql<UserWithPasswordHash[]>`
      SELECT
        *
      FROM
        users
      WHERE
        email = ${email}
    `;

    return user;
  },
);

export const createUserInsecure = cache(
  async (
    email: User['email'],
    givenName: User['givenName'],
    familyName: User['familyName'],
    passwordHash: UserWithPasswordHash['passwordHash'],
  ) => {
    const [user] = await sql<User[]>`
      INSERT INTO
        users (
          email,
          given_name,
          family_name,
          password_hash
        )
      VALUES
        (
          ${email},
          ${givenName},
          ${familyName},
          ${passwordHash}
        )
      RETURNING
        users.id,
        users.email,
        users.given_name,
        users.family_name,
        users.image_url
    `;

    return user;
  },
);

export const deleteUser = cache(async (sessionToken: Session['token']) => {
  const [user] = await sql<User[]>`
    DELETE FROM users USING sessions
    WHERE
      users.id IN (
        SELECT
          u.id
        FROM
          sessions s
          JOIN users u ON s.user_id = u.id
        WHERE
          s.token = ${sessionToken}
          AND s.expiry_timestamp > now()
      )
    RETURNING
      users.id,
      users.email,
      users.given_name,
      users.family_name,
      users.image_url
  `;

  return user;
});
