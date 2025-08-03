import { StyleSheet, Text, View, TextInput, Pressable, FlatList } from 'react-native'
import React, { useState } from 'react'

const CreateScreen = ({ data , setdata}) => {

    const [itemName, setitemName] = useState('')
    const [stockAmt, setStockAmt] = useState('')
    const [isEdit, setisEdit] = useState(false)
    const [editItemId, seteditItemId] = useState(null)

    const handlerAddItem = () => {
        const newItem = {
            id: Date.now(),
            name: itemName,
            stock: stockAmt
        }
        setdata([...data, newItem])
        setitemName('')
        setStockAmt('')
        setisEdit(false)


    }

    const deleteItemHandler = (id) => {
        setdata(data.filter((item)=> item.id !== id))


    }
    const editItem = (item) =>{
        setisEdit(true)
        setitemName(item.name)
        seteditItemId(item.id)
    }

    const updateItemhandler = () => {
        setdata(data.map((item) => 
        item.id === editItemId ? { ...item, name: itemName, stock: stockAmt } : item
    ));
    setitemName('');
    setStockAmt('');
    setisEdit(false);
    seteditItemId(null);
    }

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Enter item name.. "
                placeholderTextColor="#999"
                style={styles.input}
                value={itemName}
                onChangeText={(item) => setitemName(item)}

            />
            <TextInput
                placeholder="Enter stock amount.. "
                placeholderTextColor="#999"
                style={styles.input}
                value={stockAmt}
                onChangeText={(item) => setStockAmt(item)}

            />
            <Pressable style={styles.button} onPress={() => isEdit? updateItemhandler() : handlerAddItem()}>
                <Text style={styles.btnText}>{isEdit? 'Edit Item in Stock' : 'Add the item in stock'}</Text>
            </Pressable>

            <View style={{ marginTop: 10 }}>
                <Text style={styles.headingText}>All items in stock</Text>

                <FlatList
                    data={data}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={[styles.itemContainer, { backgroundColor: item.stock < 20 ? "#ffcccc" : "#d7f6bfff" }]}>
                            <Text style={styles.itemText}>{item.name}</Text>
                            
                            <View style={{flexDirection:"row",gap:20}}>
                                <Text style={styles.itemText}>{item.stock}</Text>
                                <Pressable onPress={() => editItem(item)}>
                                    <Text style={styles.itemText}>Edit</Text>

                                </Pressable>
                                <Pressable onPress={() => deleteItemHandler(item.id)}>
                                    <Text style={styles.itemText}>Delete</Text>
                                </Pressable>
                            </View>
                        </View>

                    )}
                    contentContainerStyle={{ gap: 10 }}
                />

            </View>


        </View>
    )
}

export default CreateScreen

const styles = StyleSheet.create({
    container: {
        paddingVertical: "4%",
        gap: 10
    },
    input: {
        borderWidth: 0.9,
        borderColor: "brown",
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 8
    },
    button: {
        backgroundColor: '#cabfeeff',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'

    },
    btnText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 15
    },
    headingContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 15,
        paddingVertical: 10
    },
    headingText: {
        fontSize: 16,
        fontWeight: "500",
        marginVertical: 10
    },
    itemContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 7
    },
    itemText: {
        fontSize: 14
    }
})