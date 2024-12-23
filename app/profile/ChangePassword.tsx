'use client';

import { useState } from 'react';
import { Setting, useSettings } from '../stores/useSettings';

export default function ChangePassword() {
  const setting = useSettings((state) => state.setting);
  const updateSetting = useSettings((state) => state.update);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');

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
        <form>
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
                data-test-id="landing-page-form-password-repeat"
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
                data-test-id="landing-page-form-password-repeat"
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
                data-test-id="landing-page-form-password-repeat"
              />
            </div>
            <button className="btn btn-primary w-full mt-4">Save</button>
            <button
              className="btn btn-primary w-full mt-4"
              onClick={(event) => {
                event.preventDefault();
                setCurrentPassword('');
                setNewPassword('');
                setPasswordRepeat('');
                updateSetting(Setting.overview);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
