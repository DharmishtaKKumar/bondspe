/*
 *   File : chips.js
 *   Author URI : https://evoqins.com
 *   Description : chip component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, {useState, useEffect, useRef} from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';

//manual imports
import { Styles, CONSTANTS } from '../../../Theme';

export default function ChipList(props) {

    //useRef variable
    const flatListRef = useRef();

    //useState variable
    const [data, setData] = useState(props.data);
    const [selectedId, setSelectedId] = useState(null);

     // callback - selected item 
    useEffect(() => {
        if (selectedId != props.selected) {
            setSelectedId(props.selected);
        }
    },[props.selected]);

    // Handle - on select item
    const _onPressItem = (item) => {
        setSelectedId(item.id);
        props.onSelectItem(item);
    };

    return (
        <>
             {
                (props.label) &&
                    <View style= {[Styles.marginBottom6]}>
                        <Text style= {[Styles.poppinsRegular, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight20]}>
                            {props.label}
                        </Text>
                    </View>
            }

            <View style={[Styles.row, [props.containerStyle && props.containerStyle]]}>
                <FlatList data={data}
                    bounces={false}
                    horizontal={true}
                    overScrollMode={'never'}
                    ref={flatListRef}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item, i) => `key-${i}`}
                    decelerationRate={0.8}
                    contentContainerStyle={[(data.length === 1) ? [Styles.alignItemsCenter, Styles.paddingHorizontal8] : [Styles.paddingHorizontal12] ]}
                    snapToAlignment={'center'}
                    renderItem={({ item, index }) => (
                        <View key={index}>
                            <TouchableOpacity
                                activeOpacity={CONSTANTS.activeOpacity}
                                style={[ Styles.height32, Styles.paddingHorizontal10, Styles.center, Styles.borderRadius16, {minWidth: CONSTANTS.Width54},  
                                        [(selectedId === item.id) ? Styles.backgroundColorLightViolet : Styles.backgroundColorDarkGrey], 
                                        (index < data.length - 1) && Styles.marginRight8
                                    ]}
                                onPress={() => _onPressItem(item)}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, (selectedId === item.id) ? Styles.colorBlue : Styles.colorDarkishGrey]}>
                                    {item.name}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )} />
            </View>
        </>
    );
}