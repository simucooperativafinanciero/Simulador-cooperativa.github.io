function calcularValores() {
    const interesMensual = (document.getElementById('valorInteres').value)/100;
    const numeroPeriodos = document.getElementById('totalCuotas').value;
    var valorPrestamo1 = parseFloat(document.getElementById('valorPrestamo').value);
    
    // Validación de campos
    if (isNaN(valorPrestamo1) || isNaN(interesMensual) || isNaN(numeroPeriodos)) {
        alert("Por favor, ingresa valores numéricos válidos en todos los campos.");
        return;
    }
    
    // Actualizar tarjetas resumen
    document.getElementById('loan-amount').textContent = '$' + valorPrestamo1.toLocaleString("es-CO");
    document.getElementById('interest-rate').textContent = (interesMensual * 100) + '%';
    document.getElementById('loan-term').textContent = numeroPeriodos + ' meses';
    
    var fianza = (0.025/parseFloat(interesMensual)-1)* valorPrestamo1;
    const valorInicialPrestamo = valorPrestamo1;
    valorPrestamo1 = valorPrestamo1 + fianza;

    var rellenotabla = "";
    const cuotaMensual = calcularPago(interesMensual, numeroPeriodos, valorPrestamo1);
    
    // Actualizar cuota mensual en tarjeta
    document.getElementById('monthly-payment').textContent = '$' + (cuotaMensual + (1500 * valorInicialPrestamo)/1000000).toLocaleString("es-CO", {minimumFractionDigits: 2});

    var sumaTotalCuotas = 0;
    var sumaTotalIntereses = 0;
    for (let index = 0; index < numeroPeriodos; index++) {
        rellenotabla += "<tr>";
        rellenotabla += "<td>" + (index + 1) + "</td>";

        var interes = interesMensual * valorPrestamo1;
        sumaTotalIntereses = sumaTotalIntereses + interes;
        rellenotabla += "<td>$" + interes.toLocaleString("es-CO", {minimumFractionDigits: 2}) + "</td>";

        var capitalAmortizado = cuotaMensual - interes;
        rellenotabla += "<td>$" + capitalAmortizado.toLocaleString("es-CO", {minimumFractionDigits: 2}) + "</td>";

        var capitalVivo = valorPrestamo1 - capitalAmortizado;
        rellenotabla += "<td>$" + capitalVivo.toLocaleString("es-CO", {minimumFractionDigits: 2}) + "</td>";

        valorPrestamo1 = capitalVivo;
        
        var poliza_vida = ((1500 * valorInicialPrestamo)/1000000);
        
        rellenotabla += "<td>$" + poliza_vida.toLocaleString("es-CO", {minimumFractionDigits: 2}) + "</td>";
        rellenotabla += "<td>$" + (cuotaMensual + poliza_vida).toLocaleString("es-CO", {minimumFractionDigits: 2}) + "</td>";
        rellenotabla += "</tr>";
    }
    
    const tbody = document.getElementById("tablaARellenar");
    tbody.innerHTML = rellenotabla;
}

function calcularPago(tasa, nper, va) {
    const r = tasa;  
    const n = nper; 
    const pv = va;  

    const pago = (pv * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return pago;
}

// Actualizar tarjetas resumen mientras se escribe
document.getElementById('valorPrestamo').addEventListener('input', function() {
    const value = this.value ? parseFloat(this.value) : 0;
    document.getElementById('loan-amount').textContent = '$' + value.toLocaleString("es-CO");
});

document.getElementById('valorInteres').addEventListener('input', function() {
    const value = this.value ? parseFloat(this.value) : 0;
    document.getElementById('interest-rate').textContent = value + '%';
});

document.getElementById('totalCuotas').addEventListener('input', function() {
    const value = this.value ? this.value : 0;
    document.getElementById('loan-term').textContent = value + ' meses';
});