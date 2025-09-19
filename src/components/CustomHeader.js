import { useNavigation } from "@react-navigation/native"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Ionicons from "react-native-vector-icons/Ionicons"

const CustomHeader = ({ title }) => {
  const navigation = useNavigation()

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.header}>
        
        {/* Left Section: Profile (opens drawer) + Title */}
        <View style={styles.leftSection}>
          <TouchableOpacity onPress={() => navigation.toggleDrawer()} style={styles.menuBtn}>
            <Ionicons name="person-circle-outline" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerText}>{title}</Text>
        </View>

        {/* Right Section: Search */}
        <TouchableOpacity 
          onPress={() => navigation.navigate("Search")} 
          style={styles.searchBtn}
        >
          <Ionicons name="search-outline" size={24} color="#fff" />
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  )
}
export default CustomHeader

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#146E8F',
  },
  header: {
    height: 60,
    backgroundColor: '#146E8F',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuBtn: {
    marginRight: 10,
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  searchBtn: {
    padding: 5,
  }
})
