import React, { useState, useEffect } from "react";
import { View, TouchableOpacity, StyleSheet, Image, Text, GestureResponderEvent, ImageSourcePropType, ImageStyle, ViewStyle, ScrollView, NativeScrollEvent } from 'react-native';
import theme, { COLORS, FONT_SIZES } from "../../theme";
import { CircleEventListItem } from '../../TypesAndInterfaces/config-sync/api-type-sync/circle-types';
import { DisplayItemType } from "../../TypesAndInterfaces/config-sync/input-config-sync/search-config";


export const EventTouchable = (props:{circleEvent:CircleEventListItem, onPress?:(id: number, item: DisplayItemType) => void}):JSX.Element => {
    const styles = StyleSheet.create({
        header: {
            width: 200,
            height: 150,
            borderRadius: 5,
            backgroundColor: COLORS.grayDark,
            justifyContent: "center"
        },
        container: {    
            justifyContent: "center",
            alignItems: "center"
        },
        opacity: {
            width: 200,
            height: 150,
            borderRadius: 15,
            marginHorizontal: 5,
        },
        titleText: {
            ...theme.primary,
            color: COLORS.primary,
            alignSelf: "center",
            //lineHeight: 15,
            fontWeight: "800",
        },
        descriptionText: {
            ...theme.text,
            color: COLORS.white,
            alignSelf: "center",
            alignItems: "center",
            justifyContent:"center",
            textAlign: "center",
            fontSize: FONT_SIZES.S,
        },
        timeText: {
            ...theme.text,
            color: COLORS.white,
            alignSelf: "center",
            fontSize: 8,
            //lineHeight: 15
            marginBottom: 12,
        },
        eventImage: {
            height: 100,
            width: 190,
            borderRadius: 5,
            alignSelf: "center",
        },
        floating: {
            position: "absolute",
            alignSelf: "center",
            justifyContent: "center",
            backgroundColor: COLORS.grayDark+'ce',
            borderRadius: 10,
            top: 62,
            width: 145,
            height: 48,
        },
        descriptionView: {
            alignItems: "center",
            alignSelf: "center",
            justifyContent: "center",
            flex: 1,
            width: 185
        }
    })
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => props.onPress && props.onPress(props.circleEvent.eventID, props.circleEvent)}
                style={styles.opacity}

            >
                <View style={styles.header}>
                    <Image source={{uri: props.circleEvent.image}} style={styles.eventImage} resizeMode="contain"/>
                    <View style={styles.floating}>
                        <Text allowFontScaling={false} style={styles.titleText}>{props.circleEvent.name}</Text>
                        <Text allowFontScaling={false} style={styles.timeText}>{new Date(props.circleEvent.startDate).toDateString()}</Text>
                    </View>
                    <View style={styles.descriptionView}>
                        <Text allowFontScaling={false} style={styles.descriptionText}>{props.circleEvent.description}</Text>
                    </View>
                    

                </View>

            </TouchableOpacity>
        </View>
    );
}
