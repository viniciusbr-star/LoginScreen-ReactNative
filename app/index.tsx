import { Stack } from "expo-router";
import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const LoginScreen = () => {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={Styles.body}>
        <View style={Styles.container}>
          <Text style={Styles.title}>Login</Text>
          <View style={Styles.inputGroup}>
            <Text style={Styles.label}>Usuário:</Text>
            <TextInput style={Styles.input} placeholder="Digite seu usuário" />
          </View>
          <View style={Styles.inputGroup}>
            <Text style={Styles.label}>Senha:</Text>
            <TextInput
              style={Styles.input}
              placeholder="Digite sua Senha"
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={Styles.button}>
            <Text style={Styles.buttonText}>Entrar</Text>
          </TouchableOpacity>

          <Text style={Styles.forgotPassword}>Esqueci minha Senha</Text>
        </View>
      </View>
    </>
  );
};

const Styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: "lightgrey",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: 300,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "black",
  },

  inputGroup: {
    marginBottom: 15,
    width: "100%",
  },

  label: {
    textAlign: "left",
    marginBottom: 5,
    color: "#555",
    width: "100%",
  },

  input: {
    width: "100%",
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    backgroundColor: "white",
    color: "#333",
  },

  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: 12,
    borderRadius: 4,
    alignItems: "center",
    width: "100%",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  forgotPassword: {
    marginTop: 15,
    color: "#007bff",
    textDecorationLine: "none",
  },
});

export default LoginScreen;
