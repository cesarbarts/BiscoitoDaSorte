import React, { Component } from "react";
import { View, Text, SafeAreaView, Image, Button, StyleSheet, Alert,TextInput, TouchableOpacity } from "react-native";
// View somente para agrupar outras coisas
const frases = ["Grandes oportunidades estão à sua espera.",
  "Sua criatividade será reconhecida em breve.",
  "Você será surpreendido por boas notícias em breve.",
  "Siga seu coração, mas leve seu cérebro junto.",
  "A sorte virá quando menos esperar.",
  "Alguém está pensando em você com carinho.",
  "A resposta está dentro de você.",
  "Uma nova jornada começa com coragem.",
  "Seu esforço renderá frutos saborosos.",
  "Dê um passo atrás para avançar dois à frente.",
  "Sua intuição será seu melhor guia hoje.",
  "A paciência abre portas invisíveis.",
  "Confie no processo — o melhor ainda está por vir.",
  "Hoje é o dia para começar o que você tem adiado.",
  "Um elogio inesperado alegrará sua alma.",
  "O que parecia fim é apenas um novo começo.",
  "Seu sorriso tem mais poder do que imagina.",
  "Invista em gentileza: os lucros são imensos.",
  "Você está mais próximo do seu objetivo do que pensa.",
  "Boas energias o acompanharão esta semana.",
  "Seu talento é único — compartilhe sem medo."];

class App extends Component {

  

    constructor(props) {
        super(props);
        this.state = {
            frase: "",
            imgUrl: require("./src/biscoitoFechado.png")
        };
        this.gerarFrase = this.gerarFrase.bind(this)
    };

    

    gerarFrase() {

        let fraseTal = Math.round(Math.random()*(frases.length-1));

        this.setState({
            frase: "\"" + frases[fraseTal] + "\"",
            imgUrl: require("./src/biscoitoAberto.png")
        })
    }


   

    render(){
        return(
           <SafeAreaView style={estilos.fundoPadrao}>
            <Text>Gerador de frases motivacionais</Text>
            
            <Image  source={this.state.imgUrl} style={estilos.tamanhoImagem}></Image>
                    <Text style={estilos.estiloFrase}>{this.state.frase}</Text>
            <TouchableOpacity onPress={this.gerarFrase}>
                <View style={estilos.fundoBotao}>
                    <Text>Gerar frase</Text>
                </View>
            </TouchableOpacity>
           </SafeAreaView>
        )
    }
}


const estilos = StyleSheet.create({

    fundoPadrao:{
        backgroundColor: "lightgray",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    entradaDeTexto: {
        backgroundColor: "white",
        padding: 10
    },
    fundoBotao: {
        padding: 10,
        backgroundColor: "orange",
        width: 200,
        height: 50,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center"
    },
    tamanhoImagem: {
        width: 200,
        height: 200,
    },
    estiloFrase: {
        margin: 10, 
        fontStyle: "italic",
    }
})


export default App;