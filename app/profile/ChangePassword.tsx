'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import type { UserResponseBodyUpdate } from '../api/users/route';
import ErrorMessage from '../components/ErrorMessage';
import { Setting, useSettings } from '../stores/useSettings';

export default function ChangePassword() {
  const setting = useSettings((state) => state.setting);
  const updateSetting = useSettings((state) => state.update);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');
  const [errors, setErrors] = useState<{ message: string }[]>([]);

  return (
    <div className="w-full mt-4">
      {setting === Setting.overview && (
        <button
          className="btn btn-warning w-full"
          onClick={() => updateSetting(Setting.changePassword)}
        >
          Change Password
        </button>
      )}
      {setting === Setting.changePassword && (
        <form
          onSubmit={async (event) => {
            event.preventDefault();

            if (newPassword !== passwordRepeat) {
              setErrors([{ message: 'New passwords must match.' }]);
              return;
            }

            const response = await fetch('api/password', {
              method: 'PATCH',
              body: JSON.stringify({
                currentPassword,
                newPassword,
              }),
            });

            const data: UserResponseBodyUpdate = await response.json();

            if ('error' in data) {
              setErrors([{ message: data.error }]);
              return;
            }

            setErrors([]);
            setCurrentPassword('');
            setNewPassword('');
            setPasswordRepeat('');
            updateSetting(Setting.overview);
            toast.success('Success: Password updated.');
          }}
        >
          <div className="flex flex-col">
            <div className="input input-bordered flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-4 w-4 opacity-70"
              >
                <path
                  fillRule="evenodd"
                  d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                  clipRule="evenodd"
                />
              </svg>
              <input
                type="password"
                className="grow"
                placeholder="Current password"
                value={currentPassword}
                onChange={(event) =>
                  setCurrentPassword(event.currentTarget.value)
                }
                required
              />
            </div>

            <div className="input input-bordered mt-4 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-4 w-4 opacity-70"
              >
                <path
                  fillRule="evenodd"
                  d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                  clipRule="evenodd"
                />
              </svg>
              <input
                type="password"
                className="grow"
                placeholder="New password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.currentTarget.value)}
                required
              />
            </div>

            <div className="input input-bordered mt-4 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-4 w-4 opacity-70"
              >
                <path
                  fillRule="evenodd"
                  d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                  clipRule="evenodd"
                />
              </svg>
              <input
                type="password"
                className="grow"
                placeholder="Repeat new password"
                value={passwordRepeat}
                onChange={(event) =>
                  setPasswordRepeat(event.currentTarget.value)
                }
                required
              />
            </div>
            <button className="btn btn-primary w-full mt-4">Save</button>
            <button
              className="btn btn-primary w-full mt-4"
              onClick={(event) => {
                event.preventDefault();
                setErrors([]);
                setCurrentPassword('');
                setNewPassword('');
                setPasswordRepeat('');
                updateSetting(Setting.overview);
              }}
            >
              Cancel
            </button>
          </div>

          {/* Display error messages */}
          <div className="mt-8">
            {errors.map((error) => (
              <div key={`error-${error.message}`}>
                <ErrorMessage>{error.message.toLowerCase()}</ErrorMessage>
              </div>
            ))}
          </div>
        </form>
      )}
    </div>
  );
}
