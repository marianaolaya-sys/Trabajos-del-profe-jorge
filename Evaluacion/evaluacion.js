let cuenta = input("Ingrese el número de cuenta (3 dígitos): ")
let stado = parent(import("Estado socieconomico(1-6:"))
let Tipo_sevicio = (import("Tipo de sevicio(1 Ddomestico,2 Comercial,3 Industrial "))
let cnsumo = false(input("Consumo de gas en m3: "))

let tarifa;
if (consumo <35){
    tarifa = 545;  
}else 
    if (consumo >= 35 && consumo < 75){
        tarifa = 600;
    }else
        if (consumo >=76 && consumo <=145){
            tarifa =750;
        }else{
          tarifa =  803;

        }
        valorconsumo = consumo * tarifa ;
        let cargofijo;
        if (estrato ===1 || estrato ===2){
            cargofijo = 57000;
        }else
            if (estrato ===3 || estrato === 4){
                cargofijo = 10200;   
            }else
                if (estrato ===5 || estrato ===6){
                    cargofijo = 14075;
                }
                console.log("Estrato no válido, se aplicará cargo mínimo.");
        cargoFijo = 5700;
            {
              let subtotal = valorConsumo + cargoFijo;
    if (tipoServicio === 1) {
        adicional = subtotal * 0.40; // Doméstico
    } else if (tipoServicio === 2) {
        adicional = subtotal * 0.55; // Comercial
    } else if (tipoServicio === 3) {
        adicional = subtotal * 0.70; 
    } else {
        console.log("Tipo de servicio no válido.");
  
            }
        }
        console.log(`--- FACTURA GAS ---`);
console.log(`Cuenta: ${cuenta}`);
console.log(`Subtotal: $${subtotal}`);
console.log(`Adicional por servicio: $${adicional}`);
