/*
    File: invested-sip.js
    Description: invested sip card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, memo, useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { _amountInWords } from "../../../Helper";

export default memo(OrderCardV2);
function OrderCardV2(props) {

    //navigation 
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    //handle order detail navigation
    const _handleNavigation = () => {
        navigation.navigate('orderDetail', {
            data: data,
            is_switch_fund: false
        })
    }

    // Inline Component - tag
    const Tag = (tag) => {
        return (
            <View style={[Styles.paddingHorizontal8, Styles.borderRadius16, { backgroundColor: '#E9E9EB' }, Styles.marginRight4, Styles.marginBottom4]}>
                <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight18, { color: '#7A7C88' }]}>
                    {tag?.label}
                </Text>
            </View>
        )
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.marginHorizontal16, Styles.marginBottom8, Styles.row, Styles.alignItemsFlexStart, Styles.borderRadius16, Styles.padding8, Styles.backgroundColorSmokeWhite]}
            onPress={() => _handleNavigation()}>

            <View style={[Styles.heightWidth32, Styles.borderRadius8, Styles.backgroundColorWhite, Styles.center]}>
                {
                    (data?.icon != null) &&
                    <Image source={{ uri: data.icon }}
                        resizeMode={'contain'}
                        style={[Styles.heightWidth32, Styles.borderRadius8]} />
                }
            </View>

            <View style={[Styles.marginLeft8, Styles.flexOne]}>
                <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>
                    <Text style={[Styles.fontSize10, Styles.poppinsRegular, Styles.lineHeight14, Styles.colorBlack, { width: '70%' }]}>
                        {data?.name}
                    </Text>
                    <Text style={[Styles.fontSize10, Styles.interSemiBold, Styles.lineHeight14, Styles.colorBlack, Styles.textAlignRight]}>
                        ₹{_amountInWords(data?.amount)}
                    </Text>
                </View>

                <View style={[Styles.flexOne, Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween, Styles.marginTop6]}>
                    <View style={[Styles.flexOne, Styles.rowCenter, Styles.flexWrap]}>
                        {
                            (data?.tags || [])?.map((item, index)=> {
                                const count= `+${data?.tags?.length -2}`;
                                if (index > 1) return (<Tag label={count}/>);
                                return(
                                     <Tag label={item} />
                                )
                            })
                        }

                        {/* {
                            (data?.basket_order == true) && false && <Tag label={'Basket'} />
                        } */}
                    </View>

                    {/* date and status */}
                    <View style={[Styles.rowCenter]}>
                        <Text style={[Styles.fontSize8, Styles.interMedium, Styles.lineHeight12, { color: '#44475B' }]}>
                            {data?.order_date}
                        </Text>
                        <Text style={[Styles.fontSize10, Styles.interRegular, Styles.lineHeight14, { color: data?.order_status == 'Failed' ? '#A52306' : '#006048' }, Styles.marginLeft4]}>
                            {data?.order_status}
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}