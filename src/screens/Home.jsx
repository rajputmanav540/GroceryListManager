import { StyleSheet, Text, View, Pressable } from 'react-native'
import React, { useState } from 'react'
import AllItems from './AllItems'
import CreateScreen from './CreateScreen'

const Home = () => {
  const [view, setview] = useState(0)
  const [data, setdata] = useState([
    { id: 1, name: "Rice", stock: 6, unit: "kg" },
    { id: 2, name: "Wheat", stock: 12, unit: "kg" },
    { id: 3, name: "Dal", stock: 2, unit: "kg" },
    { id: 4, name: "Sugar", stock: 10, unit: "kg" },
    { id: 5, name: "Masala", stock: 20, unit: "kg" },
  ]
  )
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home</Text>
      <View style={styles.buttonContainer}>
        <Pressable style={[styles.button, view === 0 ? { backgroundColor: "#A52A2A" } : null]} onPress={() => setview(0)}>
          <Text style={[styles.btnText, view === 0 ? { color: "white" } : null]}>All Items</Text>
        </Pressable>
        <Pressable style={[styles.button, view === 1 ? { backgroundColor: "#A52A2A" } : null]} onPress={() => setview(1)}>
          <Text style={[styles.btnText, view === 1 ? { color: "white" } : null]}>Low Stock</Text>
        </Pressable>
        <Pressable style={[styles.button, view === 2 ? { backgroundColor: "#A52A2A" } : null]} onPress={() => setview(2)}>
          <Text style={[styles.btnText, view === 2 ? { color: "white" } : null]}>Create</Text>
        </Pressable>

      </View>
      <View>
        {view === 0 && <AllItems data={data} />}
        {view === 1 && <AllItems data={data.filter((item) => item.stock < 20)} />}
        {view === 2 && <CreateScreen data={data} setdata={setdata} />}
      </View>
    </View>

  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    padding: "4%",
    backgroundColor: "white"
  },
  text: {
    fontSize: 24,
    fontWeight: "bold"
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 10

  },
  button: {
    borderWidth: 0.8,
    borderRadius: 50,
    flexDirection: "row",
    borderColor: "#A52A2A",
    paddingHorizontal: 10,
    paddingVertical: 3
  },
  btnText: {
    fontSize: 13,
    color: "brown"
  }
})