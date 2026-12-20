import * as SecureStorage from 'expo-secure-store';

const AccessTokenKey = 'access_token';
const RefreshTokenKey = 'refresh_token';
const SignupTokenKey = 'signup';

export async function saveTokens(accessToken: string, refreshToken: string) {
    await SecureStorage.setItemAsync(AccessTokenKey, accessToken);
    await SecureStorage.setItemAsync(RefreshTokenKey, refreshToken);
}

export async function saveSignupToken(token: string) {
    await SecureStorage.setItemAsync(SignupTokenKey, token);
}

export async function getSignupToken() {
    await SecureStorage.getItemAsync(SignupTokenKey);
}

export async function getAccessToken() {
    await SecureStorage.getItemAsync(AccessTokenKey);
}

export async function clearAccessToken() {
    await SecureStorage.deleteItemAsync(AccessTokenKey);
    await SecureStorage.deleteItemAsync(RefreshTokenKey);
}
