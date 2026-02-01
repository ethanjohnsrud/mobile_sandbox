import React, { useState, useEffect } from "react";
import { View, TouchableOpacity, StyleSheet, Image, Text, GestureResponderEvent, ImageSourcePropType, ImageStyle, ViewStyle, ScrollView, NativeScrollEvent } from 'react-native';
import theme, { COLORS, FONT_SIZES } from "../../theme";
import { CircleListItem } from '../../TypesAndInterfaces/config-sync/api-type-sync/circle-types';
import { CheckBox, Outline_Button } from "../../widgets";
import { RecipientFormCircleListItem, RecipientStatusEnum } from "../../TypesAndInterfaces/config-sync/api-type-sync/recipient-types";
import { DisplayItemType } from "../../TypesAndInterfaces/config-sync/input-config-sync/search-config";

export const RequestorCircleImage = (props:{style?:ImageStyle, imageUri?:string, circleID?:number}):JSX.Element => {

    const DEFAULT_CIRCLE_ICON = require("../../../assets/circle-icon-blue.png");
    const [requestorImage, setRequestorImage] = useState<ImageSourcePropType>(DEFAULT_CIRCLE_ICON);

    const styles = StyleSheet.create({
        circleImage: {
            height: 100,
            maxWidth: 100,
            borderRadius: 15,
            alignSelf: "center",
            ...props.style,
            //flex: 1,
        },
    })

    return <Image source={ requestorImage} style={styles.circleImage} resizeMode="contain" onError={() => setRequestorImage(DEFAULT_CIRCLE_ICON)} />;
}

export const CircleTouchable = (props:{circleProps: CircleListItem, buttonText?:string, onButtonPress?:(id:number, item:CircleListItem) => void, onPress?:((id:number, item:CircleListItem) => void)}):JSX.Element => {
    const styles = StyleSheet.create({
        ...theme,
        container: {
            width: '100%',
            marginTop: 15
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: COLORS.white,
            borderRadius: 15,
            padding: 10,
        },
        circleImage: {
            height: 50,
            width: 50,
            borderRadius: 25,
            marginRight: 10,
        },
        circleNameText: {
            ...theme.title,
            flex: 1,
            fontSize: 20,
            textAlign: 'left',
        },
        actionButton: {
            backgroundColor: COLORS.white,
            borderRadius: 5,
            height: FONT_SIZES.L + 10,
            minWidth: 35
        },
    });

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => props.onPress && props.onPress(props.circleProps.circleID, props.circleProps)} >
                    <View style={styles.header}>
                        <RequestorCircleImage 
                            imageUri={props.circleProps.image}
                            circleID={props.circleProps.circleID}
                            style={styles.circleImage}
                        />
                        <Text allowFontScaling={false} style={styles.circleNameText}>{props.circleProps.name}</Text>
                        {(props.onButtonPress) &&
                            <Outline_Button
                                text={props.buttonText || ''}
                                textStyle={styles.accent}
                                buttonStyle={styles.actionButton}
                                onPress={() => props.onButtonPress && props.onButtonPress(props.circleProps.circleID, props.circleProps)}
                            />
                        }
                    </View>              
                </TouchableOpacity>
             </View>  
    );
}



export const CircleContact = (props:{ circleRecipientData:RecipientFormCircleListItem, onButtonPress?: (id: number, item: DisplayItemType) => void}):JSX.Element => {

    const [selected, setSelected] = useState<boolean>([RecipientStatusEnum.CONFIRMED, RecipientStatusEnum.UNCONFIRMED_ADD].includes(props.circleRecipientData.recipientStatus) ? true : false)
    const [unconfirmed, setUnconfirmed] = useState<boolean>([RecipientStatusEnum.UNCONFIRMED_ADD, RecipientStatusEnum.UNCONFIRMED_REMOVE].includes(props.circleRecipientData.recipientStatus) ? true : false)
    
    const handlePress = () => {
        
        if (selected) props.onButtonPress && props.onButtonPress(props.circleRecipientData.circleID, { ...props.circleRecipientData, selectionStatus: RecipientStatusEnum.NOT_SELECTED });
        else if (!selected) props.onButtonPress && props.onButtonPress(props.circleRecipientData.circleID, { ...props.circleRecipientData, selectionStatus: RecipientStatusEnum.SELECTED });

        setSelected(!selected)
        setUnconfirmed(!unconfirmed)
    }

    const styles = StyleSheet.create({
        container: {
            marginRight: 5,
            marginLeft: 25,
            marginVertical: 10
        },
        nameText: {
            ...theme.header,
            fontSize: 20,
        },
        bodyText: {
            ...theme.text,
            fontSize: FONT_SIZES.S + 2,
            color: COLORS.white
        },
        prayerRequestDataTopView: {
            marginTop: 2,
            flexDirection: "row",
        },
        middleData: {
            flexDirection: "column",
            marginLeft: 10,
            maxWidth: '65%'
        },
        prayerCountText: {
            ...theme.text,
            color: COLORS.white,
            textAlign: "center",
            fontSize: 15
        },
        prayerCountIncreaseText: {
            ...theme.text,
            color: COLORS.white,
            textAlign: "center",
            fontSize: 12
        },
        socialDataView: {
            backgroundColor: COLORS.primary,
            borderRadius: 5,
            //justifyContent: "center",
            position: "absolute",
            right: 2,
            bottom: 2,
            //alignSelf: "center",
            flexDirection: "row",
            width: 30
        },
        textStyle: {
            ...theme.text,
            fontWeight: '700',
            textAlign: "center"
        },
        shareButtonView:{
            borderWidth: 1,
            borderColor: COLORS.accent,
            width: 70,
            borderRadius: 5,
            //position: "absolute",
        },
        centerView: {
            position: "absolute",
            right: 10,
            justifyContent: "center",
            alignSelf: "center"
        }
    });

    return (
        <View style={styles.container}>
            <View style={styles.prayerRequestDataTopView}>
                <RequestorCircleImage style={{height: 40, width: 40}} imageUri={props.circleRecipientData.image} circleID={props.circleRecipientData.circleID}/>
                <View style={styles.middleData}>
                    <Text allowFontScaling={false} style={styles.nameText}>{props.circleRecipientData.name}</Text>
                </View>
                <View style={styles.centerView}>
                    <CheckBox 
                        onChange={handlePress}
                        checkboxStyle={ unconfirmed ? [RecipientStatusEnum.NOT_SELECTED, RecipientStatusEnum.UNCONFIRMED_ADD].includes(props.circleRecipientData.recipientStatus)  ? { backgroundColor: COLORS.accent} : {backgroundColor: COLORS.primary} : undefined}
                        initialState={selected}
                    />
                </View>
            </View>
        </View>
    )
}

