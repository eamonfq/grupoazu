import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

export async function openURL(url: string) {
  await WebBrowser.openBrowserAsync(url);
}

export async function openExternalURL(url: string) {
  await Linking.openURL(url);
}

export function callPhone(phone: string) {
  Linking.openURL(`tel:${phone}`);
}
