'use client';

import { Setting, useSettings } from '../stores/useSettings';
import DeleteUserButton from './DeleteUserButton';

export default function DeleteAccount() {
  const setting = useSettings((state) => state.setting);
  const updateSetting = useSettings((state) => state.update);

  return (
    <div className="w-full my-4">
      {setting === Setting.overview && (
        <button
          data-test-id="profile-page-delete-account-button"
          className="btn btn-error w-full"
          onClick={() => updateSetting(Setting.deleteAccount)}
        >
          Delete Account
        </button>
      )}
      {setting === Setting.deleteAccount && <DeleteUserButton />}
      {setting === Setting.deleteAccount && (
        <button
          className="btn btn-primary w-full mt-4"
          onClick={() => updateSetting(Setting.overview)}
        >
          Cancel
        </button>
      )}
    </div>
  );
}
