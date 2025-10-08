import React from "react";
import { Text, View, Image, TextInput, Button } from "react-native";
import { style } from "./styles";
import Logo from "../../assets/logo.png";

export default function Login() {
  return (
    <View style={style.container}>
      <View style={style.boxTop}>
        <Image source={Logo} style={style.logo} resizeMode="contain" />
        <Text style={style.text}>Bem-vindo!</Text>
      </View>

      <View style={style.boxMid}>
        <Text style={style.titleInput}>Login</Text>
        <View style={style.boxInput} />
        <TextInput style={style.input} placeholder="Seu login" />

        <Text style={style.titleInput}>Senha</Text>
        <View style={style.boxInput} />
        <TextInput
          style={style.input}
          placeholder="Sua senha"
          secureTextEntry
        />
      </View>

      <View style={style.boxBottom}>
        <Button title="ENTRAR" onPress={() => {}} />
      </View>
    </View>
  );
}
