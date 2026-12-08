import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/button';
import { signOut } from 'firebase/auth';
import { auth } from '../../../../firebaseConfig';
import { Text } from 'react-native';

export default function AccountScreen() {
    return (
        <SafeAreaView>
            <Text onPress={() => signOut(auth)}>Sign out</Text>
        </SafeAreaView>
    );
}
