import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const styles = StyleSheet.create({
    parent: {
        alignItems:'center',
        backgroundColor: 'lightyellow',
        borderColor: 'lightblue',
        borderWidth: 5

    },
    head: {
        marginTop: 15,
        fontSize: 22,
        fontFamily: 'georgia',
        justifyContent: 'center',
        alignItems:'center',
        backgroundColor: 'powderblue',

    },
    child: {
        fontSize: 17,
        color: 'grey',
        fontFamily: 'Georgia',
        justifyContent: 'center',
        alignItems:'center',
        marginTop: 10

    },
    image: {
        width: '100%',
        height: 350,
        borderRadius: 16,
        marginTop: 8,
        resizeMode: 'cover'
    },
});

// Pass in necessary parameters
const Boat = ({name,description,poster}) => {
    return (
        <View style={styles.parent}>
            {/* Add/Change codes below to display required data */}
            <Text style={styles.head}>
                <FontAwesome6 name="sailboat" size={24} color="black" /> {name}

            </Text>
            <Text style={styles.child}>{description}</Text>
            <Image source={poster}
                   style={styles.image}
            />
        </View>
    );
};

export default Boat;