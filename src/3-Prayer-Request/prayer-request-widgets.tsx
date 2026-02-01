import React, { useEffect, useLayoutEffect, useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Image } from "react-native";
import { PrayerRequestCommentListItem, PrayerRequestListItem } from "../TypesAndInterfaces/config-sync/api-type-sync/prayer-request-types";
import { PrayerRequestTagEnum } from "../TypesAndInterfaces/config-sync/input-config-sync/prayer-request-field-config";
import theme, { COLORS, FONT_SIZES } from "../theme";
import { RequestorProfileImage } from "../1-Profile/profile-widgets";
import Ionicons from "react-native-vector-icons/Ionicons";


export const PrayerRequestTouchable = (props:{prayerRequestProp:PrayerRequestListItem, onPress?:((id:number, item:PrayerRequestListItem) => void), callback?:(() => void)}):JSX.Element => {
    const PRAYER_ICON = require('../../assets/prayer-icon-blue.png');
    const userID:number = 1;
   
    const [prayerCount, setPrayerCount] = useState<number>(props.prayerRequestProp.prayerCount);
    const [isNew, setIsNew] = useState<boolean>(false);
    const [isEdited, setIsEdited] = useState<boolean>(false);

    //Sandbox Mock Initialization
    useEffect(() => {
        const initialize = () => {
            if(props.prayerRequestProp.requestorProfile.userID === userID) {
                setIsNew(false);
                setIsEdited(false);
                return;
            }

            const randomValue = Math.random();
            if(randomValue < 0.33) {
                setIsNew(true);
                setIsEdited(false);
            } else if(randomValue < 0.66) {
                setIsNew(false);
                setIsEdited(true);
            } else {
                setIsNew(false);
                setIsEdited(false);
            }
        };
        initialize();
    }, [props.prayerRequestProp]);


    const renderTags = ():JSX.Element[] => {
        const textProps:JSX.Element[] = [];
        (props.prayerRequestProp.tagList || []).forEach((tag:PrayerRequestTagEnum, index:number) => {
            textProps.push(<Text allowFontScaling={false} style={styles.tagsText} key={tag + "|" + index}>{tag}</Text>);
            textProps.push(<Text allowFontScaling={false} style={styles.tagsText} key={index + "|" + tag}>{" | "}</Text>);
        })

        textProps.pop();

        return textProps;
    }

    const onPrayedPress = async () => {
        return true;
    }

    
    const styles = StyleSheet.create({
        prayerRequestListCard: {
            borderRadius: 5,
            backgroundColor: COLORS.grayDark,
            width: '100%',
            maxHeight: 200,
            minHeight: 55,
            marginTop: 15,
        },
        topicText: {
            ...theme.header,
            fontSize: 28,
            maxWidth: '90%'
        },
        listItemFooter: {
            flexDirection: "row", 
            justifyContent: "space-between", 
            width: '100%'
        },
        prayerRequestDataColumn: {
            flexDirection: "row",
            marginLeft: 6,
        },
        prayerRequestDataRowLeft: {
            flexDirection: "column",
        },
        prayerRequestDataRowRight: {
            top: 1
        },
        socialDataView: {
            borderWidth: 1,
            borderColor: COLORS.accent,
            borderRadius: 5,
            alignItems: "center",
            flexDirection: "row",
            paddingRight: 3,
        },
        socialDataColumn: {
            flexDirection: "column"
        },
        prayerCountText: {
            ...theme.text,
            color: COLORS.white,
            textAlign: "center",
            fontSize: 15,
            marginLeft: 2
        },
        tagsView: {
            backgroundColor: COLORS.grayDark,
            paddingBottom: 5,
            flexDirection: "row",
        },
        tagsText: {
            ...theme.text,
            fontSize: 12
        },
        profileImageStyle : {
            position: 'absolute',
            height: 30, 
            width: 30, 
            top: 1,
            right: 1
        }
    });

    return (
        <View style={styles.prayerRequestListCard}>
            <TouchableOpacity onPress={() => props.onPress && props.onPress(props.prayerRequestProp.prayerRequestID, props.prayerRequestProp)}>
                <View style={styles.prayerRequestDataColumn}>
                    <View style={styles.prayerRequestDataRowLeft}>
                    { 
                        isNew &&  <>
                            <View style={{borderWidth: 1, borderRadius: 15, borderColor: COLORS.accent, width: 40, marginBottom: -2, marginTop: 6}}>
                                <Text allowFontScaling={false} style={{...theme.detailText, color: COLORS.accent, textAlign: 'center'}}>New</Text>
                            </View>
                        </>
                    }

                    { 
                        isEdited &&  <>
                            <View style={{borderWidth: 1, borderRadius: 15, borderColor: COLORS.white, width: 40, marginBottom: -2, marginTop: 6}}>
                                <Text allowFontScaling={false} style={{...theme.detailText, color: COLORS.white, textAlign: 'center'}}>Edited</Text>
                            </View>
                        </>
                    }
                    <RequestorProfileImage imageUri={props.prayerRequestProp.requestorProfile.image} userID={props.prayerRequestProp.requestorProfile.userID} style={styles.profileImageStyle }/>
                        <Text allowFontScaling={false} numberOfLines={1} ellipsizeMode='tail' style={styles.topicText}>{props.prayerRequestProp.topic}</Text>
                        <View style={styles.listItemFooter}>
                            <View style={styles.tagsView}>
                                {renderTags()}
                            </View>
                            <View style={{flexDirection: "column"}}>
                                <TouchableOpacity onPress={onPrayedPress}>
                                    <View style={styles.socialDataView}>
                                        <Image source={PRAYER_ICON} style={{height: 15, width: 15}} />
                                        <Text allowFontScaling={false} style={styles.prayerCountText}>{ props.prayerRequestProp.requestorProfile.userID !== userID ? prayerCount : props.prayerRequestProp.prayerCount}</Text>
                                    </View>
                                </TouchableOpacity>
                            </View>
                            
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
}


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