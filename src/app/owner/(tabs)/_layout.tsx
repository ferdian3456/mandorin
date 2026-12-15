import {
    AccountIcon,
    FindForemanIcon,
    HomeIcon,
    MessageIcon,
} from '@/components/navbaricons';
import { Tabs } from 'expo-router';
import { PlatformPressable } from 'expo-router/react-navigation';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                sceneStyle: {
                    backgroundColor: '#FAFAF9',
                },
                tabBarActiveTintColor: '#E4572E',
                tabBarInactiveTintColor: '#000000',
                // disable ripple abu-abu bawaan Android saat mehunya dipencet
                tabBarButton: (props) => (
                    <PlatformPressable
                        {...props}
                        android_ripple={{ color: 'transparent' }}
                    />
                ),
            }}
        >
            <Tabs.Screen
                name='home'
                options={{
                    title: 'Beranda',
                    tabBarIcon: ({ focused, color }) => (
                        <HomeIcon focused={focused} color={color} />
                    ),
                }}
            ></Tabs.Screen>
            <Tabs.Screen
                name='find-foreman'
                options={{
                    title: 'Cari Mandor',
                    tabBarIcon: ({ focused, color }) => (
                        <FindForemanIcon focused={focused} color={color} />
                    ),
                }}
            ></Tabs.Screen>
            <Tabs.Screen
                name='message'
                options={{
                    title: 'Pesan',
                    tabBarIcon: ({ focused, color }) => (
                        <MessageIcon focused={focused} color={color} />
                    ),
                }}
            ></Tabs.Screen>
            <Tabs.Screen
                name='account'
                options={{
                    title: 'Akun',
                    tabBarIcon: ({ focused, color }) => (
                        <AccountIcon focused={focused} color={color} />
                    ),
                }}
            ></Tabs.Screen>
        </Tabs>
    );
}
