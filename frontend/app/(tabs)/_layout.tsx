import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Modal, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useState } from "react";

export default function TabLayout() {
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <>
            <Tabs
                screenOptions={{
                    headerShown: true,
                    headerTitleStyle: {
                        fontWeight: "700",
                        fontSize: 23,
                        color: "#FFFFFF",
                    },
                    headerStyle: {
                        backgroundColor: "#1E3A8A",
                    },
                    
                    tabBarActiveTintColor: "#3F94F5",
                    tabBarInactiveTintColor: "#9a9ea5",
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: "600"
                    },
                }}
            >
                <Tabs.Screen
                    name="index"
                    options={{
                        title: "Home",
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="home-outline" color={color} size={size} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="salidas"
                    options={{
                        title: "Salidas",
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="arrow-up-circle-outline" color={color} size={size} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="add"
                    options={{
                        tabBarButton: () => (
                            <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.plusButton}>
                                <View style={styles.plusCircle}>
                                    <Ionicons name="add" color="#FFFFFF" size={28} />
                                </View>
                            </TouchableOpacity>
                        ),
                    }}
                />
                <Tabs.Screen
                    name="entradas"
                    options={{
                        title: "Entradas",
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="arrow-down-circle-outline" color={color} size={size} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="usuario"
                    options={{
                        title: "Usuario",
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="person-outline" color={color} size={size} />
                        ),
                    }}
                />
            </Tabs>

            <Modal
                visible={modalVisible}
                transparent
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={() => setModalVisible(false)}
                />
                <View style={styles.bottomSheet}>
                    <View style={styles.handle} />
                    <Text style={styles.sheetTitle}>Añadir</Text>

                    <TouchableOpacity style={styles.option} onPress={() => setModalVisible(false)}>
                        <Ionicons name="person-add-outline" color="#3F94F5" size={22} />
                        <Text style={styles.optionText}>Nueva salida</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.option} onPress={() => setModalVisible(false)}>
                        <Ionicons name="calendar-outline" color="#3F94F5" size={22} />
                        <Text style={styles.optionText}>Préstamo de toalla</Text>
                    </TouchableOpacity>
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    plusButton: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    plusCircle: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: "#1E3A8A",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
    },
    bottomSheet: {
        backgroundColor: "#1e293b",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 24,
        paddingBottom: 40,
    },
    handle: {
        width: 40,
        height: 4,
        backgroundColor: "#475569",
        borderRadius: 2,
        alignSelf: "center",
        marginBottom: 20,
    },
    sheetTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 20,
    },
    option: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#334155",
        gap: 14,
    },
    optionText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "500",
    },
});