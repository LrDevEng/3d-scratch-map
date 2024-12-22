'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { type User } from '../../migrations/00000-createTableUsers';
import type { UserResponseBodyUpdate } from '../api/users/route';
import CloseButton from '../components/CloseButton';
import EditButton from '../components/EditButton';
import SaveButton from '../components/SaveButton';

type Props = {
  user: User;
};

export default function UserInfo({ user }: Props) {
  const [edit, setEdit] = useState(false);
  const [email, setEmail] = useState(user.email);
  const [givenName, setGivenName] = useState(user.givenName);
  const [familyName, setFamilyName] = useState(user.familyName);
  const router = useRouter();

  if (edit) {
    return (
      <div className="flex items-center">
        <form
          className="flex items-center"
          onSubmit={async (event) => {
            event.preventDefault();

            const response = await fetch('api/users', {
              method: 'PATCH',
              body: JSON.stringify({
                email,
                givenName,
                familyName,
              }),
            });

            const data: UserResponseBodyUpdate = await response.json();

            if ('error' in data) {
              toast.error('Error: Could not update user info.');
            } else {
              toast.success('Success: User info updated.');
            }
            setEdit(false);
            router.refresh();
          }}
        >
          <table>
            <tbody>
              <tr>
                <td className="pt-4">Email:</td>
                <td className="pl-8 pt-4">
                  <input
                    placeholder="Email"
                    value={email}
                    onChange={(event) => setEmail(event.currentTarget.value)}
                    required
                  />
                </td>
              </tr>
              <tr>
                <td className="pt-4">Name:</td>
                <td className="pl-8 pt-4">
                  <input
                    placeholder="Name"
                    value={givenName}
                    onChange={(event) =>
                      setGivenName(event.currentTarget.value)
                    }
                    required
                  />
                </td>
              </tr>
              <tr>
                <td className="pt-4">Surname:</td>
                <td className="pl-8 pt-4">
                  <input
                    placeholder="Surname"
                    value={familyName}
                    onChange={(event) =>
                      setFamilyName(event.currentTarget.value)
                    }
                    required
                  />
                </td>
              </tr>
            </tbody>
          </table>
          <div className="ml-4 flex flex-col justify-center">
            <SaveButton />
            <CloseButton
              onClick={(event) => {
                event.preventDefault();
                setEmail(user.email);
                setGivenName(user.givenName);
                setFamilyName(user.familyName);
                setEdit(false);
              }}
            />
          </div>
        </form>
      </div>
    );
  } else {
    return (
      <div className="flex items-center">
        <table>
          <tbody>
            <tr>
              <td className="pt-4">Email:</td>
              <td className="pl-8 pt-4">{user.email}</td>
            </tr>
            <tr>
              <td className="pt-4">Name:</td>
              <td className="pl-8 pt-4">{user.givenName}</td>
            </tr>
            <tr>
              <td className="pt-4">Surname:</td>
              <td className="pl-8 pt-4">{user.familyName}</td>
            </tr>
          </tbody>
        </table>
        <div className="ml-4">
          <EditButton onClick={() => setEdit(true)} />
        </div>
      </div>
    );
  }
}
