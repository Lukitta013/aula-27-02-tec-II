import elemento from "../interfaces/elemento";
import Visitante from "../interfaces/visitante";
import CalculoTres from "./calculotres";

export default class MostrarMenor implements Visitante{
    visitar(elemento: elemento): void {
        let calculo = elemento as CalculoTres
        let numeros: number[] = [calculo.n1, calculo.n2, calculo.n3]
        let menor = Math.min(calculo.n1, calculo.n2, calculo.n3)
        console.log(`Resultado da soma: ${menor}`);
    }
}
