import * as Linking from 'expo-linking';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
export const storage = { getItem: AsyncStorage.getItem, setItem: AsyncStorage.setItem, removeItem: AsyncStorage.removeItem };
export const openExternalUrl = (url: string) => Linking.openURL(url);
export const platformName = Platform.OS;
// TODO(repo-upgrader): connect generated adapters at each call site listed in migration-decisions.json.
