import "@/global.css"
import { Link } from "expo-router";
import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import {styled} from "nativewind";

 
const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5" >
      <Text className="text-xl font-bold text-[#ff0389]">
        Priyanshi - You can go now .
      </Text>
      {/* <ActivityIndicator size="large" color="#" /> */}
      <Link href="/onboarding" className="mt-4 rounded bg-primary text-white p-4" > Go to Onboarding</Link>
      <Link href="/(auth)/signIn" className="mt-4 rounded bg-primary text-white p-4" > Go to Sign In</Link>
      <Link href="/(auth)/signUp" className="mt-4 rounded bg-primary text-white p-4" > Go to Sign Up</Link>

      <Link href="/subscriptions/spotify" className="mt-4 rounded bg-[#0dab20] text-white p-4" >Spotify Subscriptions</Link>

      <Link href={{
        pathname: "/subscriptions/[id]",
        params: { id: "claude" },
      }} 
       className="mt-4 rounded bg-[#fb3535] text-white p-4" > Claude Max Subscription</Link>



    </SafeAreaView>
  );
}