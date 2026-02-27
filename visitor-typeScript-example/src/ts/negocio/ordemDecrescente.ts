import elemento from "../interfaces/elemento";
import Visitante from "../interfaces/visitante";
import CalculoTres from "./calculotres";

export default class OrdemDecrescente implements Visitante{
    visitar(elemento: elemento): void {
        let calculo = elemento as CalculoTres
        let numeros: number[] = [calculo.n1, calculo.n2, calculo.n3]
        console.log(`Resultado da soma: ${numeros.sort().reverse()}`);
    }
}
//        let numero3 = entrada.receberNumero(`Por favor, digite o terceiro numero`)
/*
            case 5:
                calculo.aceitar(new MostrarMenor)
                break;
            case 6:
                calculo.aceitar(new MostrarMaior)
                break;
            case 7:
                calculo.aceitar(new OrdemCrescente)
                break;
            case 8:
                calculo.aceitar(new OrdemDecrescente)
                break;
*/

/*

 || opcoesTresNumeros.includes(opcao))*/