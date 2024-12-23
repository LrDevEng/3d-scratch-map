import { create } from 'zustand';

export enum Setting {
  overview = 'overview',
  changePassword = 'changePassword',
  deleteAccount = 'deleteAccount',
}

interface SettingsState {
  setting: Setting;
  update: (setting: Setting) => void;
}

export const useSettings = create<SettingsState>((set) => ({
  setting: Setting.overview,
  update: (setting) => set(() => ({ setting: setting })),
}));
