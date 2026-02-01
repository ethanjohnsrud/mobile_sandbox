import React, { useState, useEffect } from "react";
import { View, TouchableOpacity, StyleSheet, Image, Text, GestureResponderEvent, ImageSourcePropType, ImageStyle, ViewStyle, ScrollView, NativeScrollEvent } from 'react-native';
import theme, { COLORS, FONT_SIZES } from "../../theme";
import { CircleListItem, CircleAnnouncementListItem, CircleEventListItem, AnnouncementListItem } from '../../TypesAndInterfaces/config-sync/api-type-sync/circle-types';
import formatRelativeDate from "../../utilities/dateFormat";
import { RequestorCircleImage } from "./CircleCard";


export const AnnouncementTouchable = (props:{announcement:AnnouncementListItem, shortDate?:boolean, onPress?:(id:number, announcementItem:AnnouncementListItem) => void, style?:ViewStyle}):JSX.Element => {
    const styles = StyleSheet.create({
        container: {           
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
 
            flex: 1,
            width: '100%',
            backgroundColor: COLORS.primary,
            borderRadius: 15,
            padding: 5,
            margin: 5,

            ...props.style,
        },
        headerContainer: {
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'baseline',
        },
        circleImage: {
            height: theme.primary.fontSize + 5,
            maxWidth: theme.primary.fontSize + 5,
            margin: 0,
            flex: 1,
        },
        date: {
            ...theme.primary,
            color: COLORS.white,
            fontWeight: '700'
        },
        bodyText: {
            flex: 1,

            ...theme.text,
            fontSize: FONT_SIZES.M,
            textAlign: 'center',
        }
    });

    return (
        <TouchableOpacity onPress={() => props.onPress && props.onPress(props.announcement.announcementID, props.announcement)}>
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <Text allowFontScaling={false} style={styles.date}>{formatRelativeDate(props.announcement.startDate || '', undefined, {shortForm: (props.shortDate === true), includeHours:true })}</Text>
                </View>
                <Text allowFontScaling={false} style={styles.bodyText} ellipsizeMode='tail' >{props.announcement.message}</Text>
            </View>
        </TouchableOpacity>
    );
}


export const CircleAnnouncementTouchable = (props:{announcement:CircleAnnouncementListItem, showCircleImage?:boolean, shortDate?:boolean, onPress?:(id:number, announcementItem:CircleAnnouncementListItem) => void, style?:ViewStyle}):JSX.Element => {
    const styles = StyleSheet.create({
        container: {           
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
 
            flex: 1,
            width: '100%',
            backgroundColor: COLORS.primary,
            borderRadius: 15,
            padding: 5,
            margin: 5,

            ...props.style,
        },
        headerContainer: {
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'baseline',
        },
        circleImage: {
            height: theme.primary.fontSize + 5,
            maxWidth: theme.primary.fontSize + 5,
            margin: 0,
            flex: 1,
        },
        date: {
            ...theme.primary,
            color: COLORS.white,
            fontWeight: '700'
        },
        bodyText: {
            flex: 1,

            ...theme.text,
            fontSize: FONT_SIZES.M,
            textAlign: 'center',
        }
    });

    return (
        <TouchableOpacity onPress={() => props.onPress && props.onPress(props.announcement.announcementID, props.announcement)}>
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    {props.showCircleImage &&
                        <RequestorCircleImage circleID={props.announcement.circleID} style={styles.circleImage} />}
                    <Text allowFontScaling={false} style={styles.date}>{formatRelativeDate(props.announcement.startDate || '', undefined, {shortForm: (props.shortDate === true), includeHours:true })}</Text>
                </View>
                <Text allowFontScaling={false} style={styles.bodyText} ellipsizeMode='tail' >{props.announcement.message}</Text>
            </View>
        </TouchableOpacity>
    );
}
