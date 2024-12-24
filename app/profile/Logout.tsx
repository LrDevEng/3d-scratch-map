'use client';

import LogoutButton from '../(home)/(auth)/logout/LogoutButton';
import { Setting, useSettings } from '../stores/useSettings';

export default function Logout() {
  const setting = useSettings((state) => state.setting);

  return <div>{setting === Setting.overview && <LogoutButton />}</div>;
}
