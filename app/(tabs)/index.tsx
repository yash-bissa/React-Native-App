import "@/global.css"
import { Link } from "expo-router";
import { ActivityIndicator, Image, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import {styled} from "nativewind";
import images from "@/constants/images";
import { HOME_BALANCE, HOME_SUBSCRIPTIONS, HOME_USER, UPCOMING_SUBSCRIPTIONS } from "@/constants/data";
import { icons } from "@/constants/icons";
import dayjs from 'dayjs';
import ListHeading from "@/components/ListHeading";
import UpcomingSubscriptionsCard from "@/components/UpcomingSubscriptionsCard";
import SubscriptionCard from "@/components/SubscriptionCard";
import { FlatList } from "react-native";
import { useState } from "react";
 
const SafeAreaView = styled(RNSafeAreaView);

export default function App() {

  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<string>(null);

  return (
    <SafeAreaView className="flex-1 bg-background p-5" >

        <FlatList 

          ListHeaderComponent={()=> (
            <>
              <View className="home-header">
        <View className="home-user">
          <Image source={images.avatar} className="home-avatar" />
          <Text className="home-user-name">{HOME_USER.name}</Text>
        </View>

        <Image source={icons.add} className="home-add-icon" />

      </View>

      <View className="home-balance-card" >
        <Text className="home-balance-label">Balance</Text>

        <View className="home-balance-row">
          <Text className="home-balance-amount">
            ${HOME_BALANCE.amount}
          </Text>
          <Text className="home-balance-date">
            {dayjs(HOME_BALANCE.nextRenewalDate).format('MM/DD')}
          </Text>
        </View>
      </View>

      <View className="mb-5">
        <ListHeading title="Upcoming" />
        {/* <UpcomingSubscriptionsCard data={UPCOMING_SUBSCRIPTIONS[0]} /> */}
        <FlatList 
          data={UPCOMING_SUBSCRIPTIONS} 
          renderItem={({item})=>(
            <UpcomingSubscriptionsCard {...item} />
          )} 
          keyExtractor={(item)=> item.id} 
          horizontal
          showsHorizontalScrollIndicator={false}
          //just for empty components
          ListEmptyComponent={<Text>No Upcoming-Subscriptions</Text>}
          />
      </View>

      <ListHeading title="All Subscriptions" />
            </>
          )}

        data={HOME_SUBSCRIPTIONS} 
        keyExtractor={(item)=> item.id}
        renderItem={({item}) => (
          <SubscriptionCard 
          {...item} 
          expanded={expandedSubscriptionId === item.id}
          onPress={() => setExpandedSubscriptionId((currentId)=> (currentId === item.id ? null : item.id)) }
           />
        ) }
        extraData={expandedSubscriptionId}
        ItemSeparatorComponent={()=> <View className="h-4"/>}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text className="home-empty-state">No subscriptions yet</Text>}

        contentContainerClassName="pb-20"
        />  

        {/* <SubscriptionCard 
        {...HOME_SUBSCRIPTIONS[0]}
        expanded={expandedSubscriptionId == HOME_SUBSCRIPTIONS[0].id } 
        onPress={()=> setExpandedSubscriptionId((currentId)=> (currentId == HOME_SUBSCRIPTIONS[0].id ? null : HOME_SUBSCRIPTIONS[0].id))}
        /> */}
      

    </SafeAreaView>
  );
}