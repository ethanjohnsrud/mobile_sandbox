import React, { useEffect, useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import theme, { COLORS, FONT_SIZES } from '../theme';
import { ContentListItem } from '../TypesAndInterfaces/config-sync/api-type-sync/content-types';
import SearchList from '../Widgets/SearchList/SearchList';
import { SearchListKey, SearchListValue } from '../Widgets/SearchList/searchList-types';
import { PartnerListItem, ProfileListItem } from '../TypesAndInterfaces/config-sync/api-type-sync/profile-types';
import { AnnouncementListItem, CircleAnnouncementListItem, CircleListItem } from '../TypesAndInterfaces/config-sync/api-type-sync/circle-types';
import { PrayerRequestCommentListItem, PrayerRequestListItem } from '../TypesAndInterfaces/config-sync/api-type-sync/prayer-request-types';
import { Flat_Button, ProfileImage } from '../widgets';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ListItemTypesEnum } from '../TypesAndInterfaces/config-sync/input-config-sync/search-config';
import dashboardData from './dashboard-data';


/**************************
 * DASHBOARD DISPLAY PAGE *
 **************************/
const DashboardDisplay = ():JSX.Element => {
    const announcementList:AnnouncementListItem[] = dashboardData.announcementList;
    const contactList:ProfileListItem[] = dashboardData.contactList;
    const circleAnnouncementList:CircleAnnouncementListItem[] = dashboardData.circleAnnouncementList;
    const partnerPendingUserList:PartnerListItem[] = dashboardData.newPartnerList;
    const partnerList:PartnerListItem[] = dashboardData.partnerList;
    const circleInviteList:CircleListItem[] = dashboardData.circleInviteList;
    const circleEventList:CircleListItem[] = dashboardData.circleEventList;
    const newPrayerRequestList:PrayerRequestListItem[] = dashboardData.newPrayerRequestList;
    const highlightedCommentList:PrayerRequestCommentListItem[] = dashboardData.prayerRequestCommentList;
    const recommendedContentList:ContentListItem[] = dashboardData.recommendedContentList;


    return (
        <SafeAreaView style={styles.pageContainer} >
            <SearchList
                key='dashboard-page'
                name='dashboard-page'
                additionalHeaderRows={[
                    <View style={styles.headerContainer} >
                        <ProfileImage
                            style={styles.headerIcon}
                            onPress={() => {}}
                        />
                        <Ionicons
                                name={'settings-outline'}
                                color={COLORS.accent}
                                size={styles.headerIcon.height} 
                                style={styles.headerIcon}
                                onPress={() => {}}
                        />
                    </View>
                ]}

                showMultiListFilter={false}

                displayMap = { new Map([
                    [
                        new SearchListKey({ displayTitle: "Notifications" }),
                        [...announcementList].map((announcement) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.ANNOUNCEMENT,
                                displayItem: announcement
                            })
                        )
                    ],
                    [
                        new SearchListKey({ displayTitle: "Contacts" }),
                        [...contactList].map((profile) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.PROFILE_CONTACT,
                                displayItem: profile
                            })
                        )
                    ],
                    [
                        new SearchListKey({ displayTitle: "New Partner Requests" }),
                        [...partnerPendingUserList].map((partner) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.PARTNER,
                                displayItem: partner,
                                primaryButtonText: "View Contract",
                                onPrimaryButtonCallback: (identifier: number, item) => console.log('Contract Display')
                            })
                        )
                    ],
                    [
                        new SearchListKey({ displayTitle: "Partners" }),
                        [...partnerList].map((partner) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.PARTNER,
                                displayItem: partner,
                                primaryButtonText: "Leave Partnership",
                                onPrimaryButtonCallback: (identifier: number, item) => console.log('Contract Display')
                            })
                        )
                    ],
                    [
                        new SearchListKey({ displayTitle: "Circle Invites" }),
                        [...circleInviteList].map((circle) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.CIRCLE,
                                displayItem: circle,
                                onPress: (identifier, circleItem) =>
                                    console.log("Circle Invite Accepted")
                            })
                        )
                    ],
                    [
                        new SearchListKey({ displayTitle: "Circle Announcements" }),
                        [...circleAnnouncementList].map((announcement) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.CIRCLE_ANNOUNCEMENT,
                                displayItem: announcement
                            })
                        )
                    ],
                    [
                        new SearchListKey({ displayTitle: "Circle Events" }),
                        [...circleEventList].map((eventItem) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.CIRCLE_EVENT,
                                displayItem: eventItem
                            })
                        )
                    ],
                    [
                        new SearchListKey({ displayTitle: "New Prayer Requests" }),
                        [...newPrayerRequestList].map((prayerRequest) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.PRAYER_REQUEST,
                                displayItem: prayerRequest,
                                onPress: (identifier, item) =>
                                    console.log("Navigate to Prayer Request Display Page")
                            })
                        )
                    ],
                    [
                        new SearchListKey({ displayTitle: "Highlighted Comments" }),
                        [...highlightedCommentList].map((comment) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.PRAYER_REQUEST_COMMENT,
                                displayItem: comment,
                                onPress: (identifier, item) =>
                                    console.log("Navigate to Prayer Request Display Page")
                            })
                        )
                    ],
                    [
                        new SearchListKey({ displayTitle: "Recommended" }),
                        [...recommendedContentList].map((content) =>
                            new SearchListValue({
                                displayType: ListItemTypesEnum.CONTENT_ARCHIVE,
                                displayItem: content
                            })
                        )
                    ]
                ])}
                footerItems={[
                    <Flat_Button
                        text='View More'
                        onPress={() => {
                            console.log('Navigate to Content Page');
                        }}
                    />
                ]}
            />
        </SafeAreaView>
    );
};
    

export default DashboardDisplay;


const styles = StyleSheet.create({
    ...theme,
    pageContainer: {
        backgroundColor: COLORS.black,
        flex: 1,
    },
    headerContainer: {        
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        width: '100%',
        paddingHorizontal: 5,
        paddingVertical: 0,
    },
    headerIcon: {
        height: FONT_SIZES.XL,
        width: FONT_SIZES.XL,
    }
});
