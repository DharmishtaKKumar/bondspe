/* 
    File: investment-detail.js
    Description: investment detail card 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState } from 'react';
import { View, Text, Image } from 'react-native';
import { _formatToRupees } from '../../../Helper';

// manual import
import { Styles } from '../../../Theme';

export default function InvestmentDetailCard(props) {

    // uesState variable
    const [data, setData] = useState(props.data);
    const [type, setType] = useState(props.type);

    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={[Styles.width107, Styles.marginTop12]}>
                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey]}>
                    {props.label}
                </Text>
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    {
                        (props.symbol != null) &&
                        <View style={[Styles.paddingBottom4]}>
                            <Text style={[Styles.interSemiBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack]} >
                                {props.symbol} {''}
                            </Text>
                        </View>
                    }
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight22, (props.label == 'Avg returns' || props.isGreen) ? [Styles.colorGreen] : [Styles.colorBlack]]}>
                        {/* {props.value}{(props.label == 'Avg returns') && '%'} */}
                        {props.value}
                        {
                            (props.year) &&
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack]}>
                                ({props.year}<Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack]}>
                                    {(props.year) == 1 ? 'Y' : ' Yrs'})
                                </Text>
                            </Text>
                        }
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <View style={[Styles.borderRadius16, Styles.marginHorizontal16, Styles.padding16, Styles.backgroundCOlorTitanWhite, Styles.marginBottom24]}>
            <View style={[Styles.row, Styles.alignItemsCenter]}>

                <View style={[Styles.heightWidth48, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                    <Image source={{ uri: `${data.icon}` }}
                        resizeMode="contain"
                        style={[Styles.heightWidth34]} />
                </View>
                <View style={[Styles.paddingLeft12]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight18, Styles.colorBlack]}>
                        {data.name}
                    </Text>
                    {
                        (type == 1) ?
                            <Text style={[Styles.width236, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkishGrey]}>
                                {data.description}
                            </Text>
                            :
                            null
                    }
                </View>
            </View>

            {
                (props.type == 1) &&
                <View>
                    <View style={[Styles.row, { flexWrap: 'wrap', justifyContent: 'space-between' }]}>
                        {/* {
                            data.lumpsum_enabled == true &&
                            <Details label={'Min investment'}
                                symbol={'₹'}
                                value={_formatToRupees(data.min_investment.min_invest)} />
                        } */}
                        {
                            data.sip_enabled == true &&
                            <Details label={'Min SIP'}
                                symbol={'₹'}
                                value={_formatToRupees(data.min_investment.min_invest_sip)} />
                        }


                        {/* <Details label={`${data.returns.tenure_text} returns`}
                            value={`${data.returns.returns_percentage}%`}
                            // year={data.returns.tenure} 
                            /> */}

                        {/* <Details //label={`Avg returns`}
                            label= {`${data.returns.tenure_text} CAGR`}
                            //value={`${data.returns.returns_percentage}% (${data.returns.tenure_text})`}
                            value={`${data.returns.returns_percentage}%`}
                            isGreen= {true}
                        // year={data.returns.tenure} 
                        /> */}

                        {/* {
                            data.sip_enabled == true &&
                            <Details label={'Min SIP'}
                                symbol={'₹'}
                                value={_formatToRupees(data.min_investment.min_invest_sip)} />
                        } */}

                        {
                            data.lumpsum_enabled == true &&
                            <Details label={'Min investment'}
                                symbol={'₹'}
                                value={_formatToRupees(data.min_investment.min_invest)} />
                        }

                        {
                            <Details label={'Ideal for'}
                                // symbol={'₹'}
                                value={'10Y'} />
                        }

                        <View style={[Styles.width107, Styles.marginTop12]}>
                            <Image source={{ uri: `${data.risk_icon}` }}
                                style={[Styles.heightWidth48]}
                                resizeMode='contain' />
                        </View>
                    </View>
                </View>
            }
        </View>

    )
}