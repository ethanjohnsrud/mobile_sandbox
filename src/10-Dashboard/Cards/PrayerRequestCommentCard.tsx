import React, { useEffect, useLayoutEffect, useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Image } from "react-native";
import { PrayerRequestCommentListItem, PrayerRequestListItem } from "../../TypesAndInterfaces/config-sync/api-type-sync/prayer-request-types";
import { PrayerRequestTagEnum } from "../../TypesAndInterfaces/config-sync/input-config-sync/prayer-request-field-config";
import theme, { COLORS, FONT_SIZES } from "../../theme";
import { RequestorProfileImage } from "./ProfileCard";
import Ionicons from "react-native-vector-icons/Ionicons";



export const PrayerRequestComment = (props:{commentProp:PrayerRequestCommentListItem, callback?:((id:number, item:PrayerRequestCommentListItem) => void), visible?:boolean}):JSX.Element => {
    const userID = 1;
    const [isLiked, setIsLiked] = useState(props.commentProp.isLikedByRecipient);


    const onLikePress = async () => {
        if (!isLiked) {
            setIsLiked(true);
            return true;
        }
        else {
            setIsLiked(false);
            return false;
        }   
    }

    const onDeletePress = async () => {
       return true;
    }

    const styles = StyleSheet.create({
        container: {
            justifyContent: "flex-start",
            left: 15,
            marginVertical: 6,
            color: props.visible ? 'purple' : undefined
        },
        nameText: {
            ...theme.header,
            fontSize: 12,
        },
        bodyText: {
            ...theme.text,
            fontSize: FONT_SIZES.S + 2,
            flex: 1,
            maxWidth: "85%"
        },
        prayerRequestDataTopView: {
            marginTop: 2,
            flexDirection: "row",
        },
        middleData: {
            flexDirection: "column",
            marginLeft: 10,
            flexGrow: 1
        },
        likeCountText: {
            ...theme.text,
            color: COLORS.white,
            textAlign: "center",
            fontSize: 15,
            marginHorizontal: 2
        },
        socialDataView: {
            borderWidth: 1,
            borderColor: COLORS.accent,
            borderRadius: 5,
            alignItems: "center",
            justifyContent: "center",
            left: 1,
            flexDirection: "row",
            padding: 3,
            alignSelf: "flex-start"
        },
        commentDataView: {
            justifyContent: "flex-start",
            marginTop: 5
        },
        verticalData: {
            flexDirection: "column",
            marginRight: 26,
            justifyContent: "center",
            alignItems: "center",
            marginLeft: -50
        },
    });

    return (
        <View style={styles.container}>
            <View style={styles.prayerRequestDataTopView}>
                <RequestorProfileImage style={{height: 30, width: 30}} imageUri={props.commentProp.commenterProfile.image}/>
                <View style={styles.middleData}>
                    <Text allowFontScaling={false} style={styles.nameText}>{props.commentProp.commenterProfile.displayName}</Text>
                    <Text allowFontScaling={false} style={styles.bodyText}>{props.commentProp.message}</Text>
                </View>
                <View style={styles.verticalData}>
                    <View style={styles.commentDataView}>
                        <TouchableOpacity onPress={onLikePress}>
                            <View style={styles.socialDataView}>
                                <Ionicons 
                                    name="thumbs-up-outline"
                                    color={COLORS.white}
                                    size={15}
                                />
                                    <Text allowFontScaling={false} style={styles.likeCountText}>{props.commentProp.commenterProfile.userID !== userID ? isLiked ? 1 : 0 : props.commentProp.likeCount}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    { props.commentProp.commenterProfile.userID == userID && 
                        <View style={styles.commentDataView}>
                            <TouchableOpacity onPress={onDeletePress}>
                                <View style={styles.socialDataView}>
                                    <Ionicons 
                                        name="trash-outline"
                                        color={COLORS.white}
                                    />
                                </View>
                            </TouchableOpacity>
                        </View>
                    }
                </View>
                
            </View>
            
        </View>
        
    )
}