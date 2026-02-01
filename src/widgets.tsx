import React, { useState, useRef, forwardRef, useImperativeHandle, useEffect, useMemo } from 'react';
import { ColorValue, GestureResponderEvent, Image, ImageSourcePropType, ImageStyle, KeyboardTypeOptions, StyleSheet, Text, TextInput, TextStyle, TouchableOpacity, View, ViewStyle, ScrollView, SafeAreaView, Keyboard } from "react-native";
import theme, { COLORS, FONT_SIZES, RADIUS } from './theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { makeDisplayText } from './TypesAndInterfaces/config-sync/input-config-sync/inputField';



/**************************************************
 * These are reusable widgets for app consistency *
 **************************************************/

export const Flat_Button = (props:{text:string|JSX.Element, buttonStyle?:ViewStyle, textStyle?:TextStyle, onPress:((event: GestureResponderEvent) => void)}):JSX.Element => {

    const styles = StyleSheet.create({
        textStyle: {
          ...theme.text,
          fontWeight: '700',
          ...props.textStyle,
        },
        buttonStyle: {            
            minWidth: 150,
            margin: 5,
            padding: 7,
            backgroundColor: COLORS.accent,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
            ...props.buttonStyle,
          },
    });

    return ( <TouchableOpacity style={styles.buttonStyle} onPress={props.onPress}>
                 <Text allowFontScaling={false} style={styles.textStyle}>{props.text}</Text>
             </TouchableOpacity> );
}

export const CheckBox = (props:{ label?: string, labelStyle?: object, checkboxStyle?:ViewStyle, iconColor?: string, onChange: (value:boolean) => void, initialState?:boolean}):JSX.Element => {
    
    const [checked, setChecked] = useState<boolean>(props.initialState === undefined ? false : props.initialState);
    const onChange = () => {
        setChecked(!checked);
        props.onChange(!checked);
    }

    const styles = StyleSheet.create({
        checkBox: {
          ...props.checkboxStyle,
          width: 25,
          height: 25,
          borderWidth: 1,
          borderColor: COLORS.white,
          justifyContent: "center",
          alignItems: "center"
        },
        wrapperCheckBox: {
          flexDirection: "row",
          alignItems: "center",
        },
        labelCheck: {
          color: '#fff',
          marginLeft: 6,
          marginRight: 15
        }
      })
    
      return (
        <View style={styles.wrapperCheckBox}>
          <Text allowFontScaling={false} style={props.labelStyle ?? styles.labelCheck }>
            {props.label}
          </Text>
          <TouchableOpacity onPress={onChange} style={[
            styles.checkBox
          ]}>
            {
              checked ? <Ionicons name="checkmark-outline"
                color={COLORS.white}
                size={24}
              /> : null
            }
          </TouchableOpacity>

        </View>
      );
}

export const Raised_Button = (props:{text:string|JSX.Element, buttonStyle?:ViewStyle, textStyle?:TextStyle, onPress:((event: GestureResponderEvent) => void)}):JSX.Element => {  
    const styles = StyleSheet.create({
        textStyle: {
            ...theme.title,
            color: COLORS.white,
            ...props.textStyle,
        },
        buttonStyle: {
            minWidth: 300,
            backgroundColor: COLORS.primary,
            shadowColor: 'rgba(0,0,0, .4)', // IOS
            shadowOffset: { height: 1, width: 1 }, // IOS
            shadowOpacity: 1, // IOS
            shadowRadius: 1, //IOS
            elevation: 2, // Android
            borderRadius: RADIUS,
            ...props.buttonStyle,
          },
    });

    return ( <Flat_Button {...props} textStyle={styles.textStyle} buttonStyle={styles.buttonStyle}/> );    
}

export const Outline_Button = (props:{text:string|JSX.Element, buttonStyle?:ViewStyle, textStyle?:TextStyle, onPress:((event: GestureResponderEvent) => void)}):JSX.Element => {  
    const styles = StyleSheet.create({
        buttonStyle: {
            borderWidth: 1,
            borderColor: COLORS.accent,
            backgroundColor: COLORS.black,
            ...props.buttonStyle,
          },
    });

    return ( <Flat_Button {...props} buttonStyle={styles.buttonStyle}/> );    
}

//Not Header, Included in page scroll
export const Page_Title = (props:{title:string, containerStyle?:ViewStyle, textStyle?:TextStyle}):JSX.Element => {
    const styles = StyleSheet.create({
        containerStyle: {
            width: '100%',
            padding: theme.header.fontSize / 2,
            ...props.containerStyle
        },
        textStyle: {
            ...theme.header,
            textAlign: 'center',
            ...props.textStyle
        }
    });

    return ( <View style={styles.containerStyle}>
                <Text allowFontScaling={false} style={styles.textStyle}>{props.title}</Text>
            </View> );
}


/* Horizontal Multi Tab Selector */
export const Tab_Selector = (props:{optionList:string[], defaultIndex:number|undefined, onSelect:(name:string, index:number) => void, onDeselect?:() => void, containerStyle?:ViewStyle, textStyle?:TextStyle }) => {

    const [selectedIndex, setSelectedIndex] = useState<number|undefined>(props.defaultIndex);

    const styles = StyleSheet.create({
        filterContainer: {
            flexDirection: 'row',
            padding: 0,
            borderWidth: 1,
            borderColor: COLORS.grayDark,
            borderRadius: (props.textStyle?.fontSize ?? theme.text.fontSize) / 2,
            overflow: 'hidden',

            ...props.containerStyle,
          },
          filterSelected: {
            paddingVertical: 1,
            paddingHorizontal: 10,
            backgroundColor: (props.textStyle?.color) ? props.textStyle.color : COLORS.accent,
          },
          filterNotSelected: {
            paddingVertical: 1,
            paddingHorizontal: 10,
            color: COLORS.grayDark
          },
          divider: {
            width: 1,
            backgroundColor: COLORS.grayDark,
            marginVertical: 5,
          },
          text: {
            ...theme.text,
            ...props.textStyle,
            color: (props.textStyle?.color === COLORS.white) ? COLORS.accent : COLORS.white
          }
        });

    return (
        <View style={styles.filterContainer}>
            {[...props.optionList].map((item:string, index:number) => (
                <React.Fragment key={`${item}-${index}`}>
                    <TouchableOpacity onPress={() => {
                        if(selectedIndex !== index) {
                            setSelectedIndex(index);
                            props.onSelect(item, index);
                        } else if(props.onDeselect) {
                            setSelectedIndex(undefined);
                            props.onDeselect();
                        }
                        }} >
                        <Text allowFontScaling={false} style={(index === selectedIndex) ? [styles.text, styles.filterSelected] 
                            : [styles.text, styles.filterNotSelected] }>{makeDisplayText(item)}</Text>
                    </TouchableOpacity>
                    {index < props.optionList.length - 1 && <View style={styles.divider} />}
                </React.Fragment>                        
            ))}
        </View>
    );
}


export const Icon_Button = (props:{source:ImageSourcePropType, imageStyle:ImageStyle, onPress:((event: GestureResponderEvent) => void)}):JSX.Element => {
    return ( <TouchableOpacity onPress={props.onPress}>
                 <Image source={props.source} style={props.imageStyle} />
             </TouchableOpacity> );
}


export const ProfileImage = (props:{style?:ImageStyle, onPress?:() => void}):JSX.Element => {
    const DEFAULT_PROFILE_ICON = require("../assets/profile-icon-blue.png");

    const [requestorImage, setRequestorImage] = useState<ImageSourcePropType>(DEFAULT_PROFILE_ICON);

    const styles = StyleSheet.create({
        profileImage: {
            height: 100,
            width: 100,
            borderRadius: 15,
            alignSelf: "center",
            ...props.style
        },
    })


    return (
        <TouchableOpacity onPress={() => props.onPress && props.onPress()}>
            <Image source={requestorImage} style={styles.profileImage}></Image>
        </TouchableOpacity>
    );
}

export const BackButton = (props:{callback?:(() => void), navigation?:undefined, buttonView?:ViewStyle}):JSX.Element => {
    const styles = StyleSheet.create({
        backButton: {
            justifyContent: "center",
            alignItems: "center",
            height: 55,
            width: 55,
            borderRadius: 15,
          },
          backButtonView: {
            position: "absolute",
            top: 1,
            left: 1,
            ...props.buttonView
          },
    })

    return (
        <SafeAreaView style={styles.backButtonView}>
            <TouchableOpacity
                onPress={() => {
                    if(props.navigation) console.log('Navigate Backwards');
                    else if(props.callback) props.callback();
                }}
            >
                <View style={styles.backButton}>
                <Ionicons 
                    name="return-up-back-outline"
                    color={COLORS.white}
                    size={30}
                />
                </View>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export const EditButton = (props:{callback?:(() => void), navigation?:undefined, buttonView?:ViewStyle}) => {
    const styles = StyleSheet.create({
        editButtonView: {
            position: "absolute",
            top: 1,
            right: 1,
            ...props.buttonView
        },
        editButton: {
            justifyContent: "center",
            alignItems: "center",
            height: 55,
            width: 55,
            borderRadius: 15,
        }
    })
    
    return (
        <SafeAreaView style={styles.editButtonView}>
            <TouchableOpacity 
                onPress={() => { 
                    if(props.navigation) console.log('Navigate Backwards');
                    else if(props.callback) props.callback();
                }}
            >
                <View style={styles.editButton}>
                    <Ionicons 
                        name="pencil-outline"
                        color={COLORS.white}
                        size={30}
                    />
                </View>
            </TouchableOpacity>

        </SafeAreaView>
    )
}

export const XButton = (props:{callback?:(() => void), navigation?:undefined, buttonView?:ViewStyle}):JSX.Element => {
    const styles = StyleSheet.create({
        xButton: {
            justifyContent: "center",
            alignItems: "center",
            height: 55,
            width: 55,
            borderRadius: 15,
          },
          xButtonView: {
            position: "absolute",
            top: 1,
            left: 1,
            ...props.buttonView
          },
    })

    return (
        <SafeAreaView style={styles.xButtonView}>
            <TouchableOpacity
                onPress={() => {
                    if(props.navigation) console.log('Navigate Backwards');
                    else if(props.callback) props.callback();
                }}
            >
                <View style={styles.xButton}>
                <Ionicons 
                    name="close-outline"
                    color={COLORS.white}
                    size={30}
                />
                </View>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export const DeleteButton = (props:{callback:(() => void),  buttonView?:ViewStyle}):JSX.Element => {
    const styles = StyleSheet.create({
        deleteButton: {
            justifyContent: "center",
            alignItems: "center",
            height: 55,
            width: 55,
            borderRadius: 15,
          },
          deleteButtonView: {
            position: "absolute",
            top: 1,
            right: 1,
            ...props.buttonView
          },
    })

    return (
        <SafeAreaView style={styles.deleteButtonView}>
            <TouchableOpacity
                onPress={() => props.callback()}
            >
                <View style={styles.deleteButton}>
                <Ionicons 
                    name="trash-outline"
                    color={COLORS.white}
                    size={30}
                />
                </View>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export const FolderButton = (props:{callback?:(() => void), buttonView?:ViewStyle}):JSX.Element => {
    const styles = StyleSheet.create({
        folderButton: {
            justifyContent: "center",
            alignItems: "center",
            height: 55,
            width: 55,
            borderRadius: 15,
          },
          folderButtonView: {
            position: "absolute",
            top: 1,
            right: 1,
            ...props.buttonView
          },
    })

    return (
        <SafeAreaView style={styles.folderButtonView}>
            <TouchableOpacity
                onPress={() => {
                    props.callback && props.callback()
                }}
            >
                <View style={styles.folderButton}>
                <Ionicons 
                    name="folder-outline"
                    color={COLORS.accent}
                    size={30}
                />
                </View>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export const Filler = (props:{fillerStyle?:ViewStyle}):JSX.Element => {

    const styles = StyleSheet.create({
        fillerView: {
            height: 90,
            ...props.fillerStyle
        }
    })

    return (
        <SafeAreaView style={styles.fillerView} />
    )
} 

export const Confirmation = (props:{callback:(() => void), onCancel:(() => void), promptText:string, buttonText:string}):JSX.Element => {
    const styles = StyleSheet.create({
        deleteView: {
            backgroundColor: COLORS.black,
            height: '40%',
            marginTop: 'auto',
        },
        confirmDeleteText: {
            ...theme.title,
            alignSelf: "center",
            textAlign: "center",
            maxWidth: '90%'
        },
        buttons: {
            maxWidth: '70%',
            alignItems: "center",
            justifyContent: "center",
            alignSelf: "center"
        },    
        sign_in_button: {
            marginVertical: 28,
        },
    })
    
    return (
        <SafeAreaView style={styles.deleteView}>
            <Text allowFontScaling={false} style={styles.confirmDeleteText}>Are you sure you want to {props.promptText}?</Text>
            <View style={styles.buttons}>
                <Raised_Button buttonStyle={styles.sign_in_button}
                    text={props.buttonText}
                    onPress={() => props.callback()}
                />
                <Outline_Button 
                    text="Cancel"
                    onPress={() => props.onCancel()}
                />
            </View>
        </SafeAreaView>
    )
}

export const ProcessingFiller = (props:{callback:((args?:any) => void)}) => {
    const styles = StyleSheet.create({
        default: {
            backgroundColor: COLORS.black,
            flex: 1
        },
        text: {
            ...theme.title,
            fontSize: 32,
            textAlign: "center"
        }
    })

    return (
        <SafeAreaView style={styles.default}>
            <Text style={styles.text}>Please wait</Text>
            <BackButton callback={props.callback} />
        </SafeAreaView>
    )
}

export const IconCounter = (props:{initialCount:number, iconImage?:ImageSourcePropType, ionsIconsName?:string, postURL?:string, style?:ImageStyle}):JSX.Element => {
    const [count, setCount] = useState<number>(props.initialCount || 0);

    const onPress = async () => {
            setCount(current => current + 1);
    };

    const styles = StyleSheet.create({
          likeContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',

            paddingHorizontal: 5,
            height: theme.text.fontSize + 10,

            borderColor: COLORS.accent,
            borderWidth: 1,
            borderRadius: RADIUS,
        },
        likeCountText: {
            ...theme.text,
            color: COLORS.white,
            paddingHorizontal: 3,
        },
    })

    return (
        <TouchableOpacity onPress={onPress}>
        <View style={styles.likeContainer}>
            {props.iconImage ?
                <Image source={props.iconImage} style={{height: theme.text.fontSize, width: theme.text.fontSize}} />
                : <Ionicons 
                    name={props.ionsIconsName || 'thumbs-up-outline'}
                    color={COLORS.white}
                    size={theme.text.fontSize}
                />
            }
            {(count > 0) && <Text allowFontScaling={false} style={styles.likeCountText}>{count}</Text>}
        </View>
      </TouchableOpacity>
    )
}
