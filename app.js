const units = {
    length: {m: 1, km: 1000, cm: 0.01, mm: 0.001, inch: 0.0254, ft: 0.3048, yd: 0.9144, mile: 1609.34},
    weight: {kg: 1, g: 0.001, mg: 0.000001, lb: 0.453592, oz: 0.0283495},
    temperature: ["C", "F", "K"],
    volume: {liter: 1, ml: 0.001, gallon: 3.78541, quart: 0.946353, pint: 0.473176, cup: 0.24},
    speed: { "m/s": 1, "km/h": 0.277778, mph: 0.44704, knot: 0.514444 },
    area: {m2: 1, cm2: 0.0001, mm2: 0.000001, km2: 1e6, ft2: 0.092903, yd2: 0.836127, acre: 4046.86, hectare: 10000 }
};

const categorySelect = document.getElementById('category');
const fromUnitSelect = document.getElementById('fromUnit');
const toUnitSelect = document.getElementById('toUnit');


function updateUnits() {
    const category = categorySelect.value;
    fromUnitSelect.innerHTML="";
    toUnitSelect.innerHTML="";
    if (category === "temperature") {
        units.temperature.forEach(unit => {
          
            fromUnitSelect.innerHTML += `  <option value="${unit}">${unit}</option>`
            toUnitSelect.innerHTML += `  <option value="${unit}">${unit}</option>`
        })


    }else{
        Object.keys(units[category]).forEach(unit => {
            fromUnitSelect.innerHTML += `  <option value="${unit}">${unit}</option>`
            toUnitSelect.innerHTML += `  <option value="${unit}">${unit}</option>`
  
        })
    }
}

categorySelect.addEventListener('change',updateUnits);
window.onload= updateUnits;


function convert(){
    const category = categorySelect.value;
    let value = parseFloat(document.getElementById("inputValue").value);
    const from = fromUnitSelect.value;
    const to = toUnitSelect.value;

    let result;

    if (category === "temperature") {
        if (from===to) result = value;
        else if(from === 'C' && to === 'F') result = (value * 9/5)+32;
        else if(from === 'C' && to === 'K') result = value + 273.15;
        else if(from === 'F' && to === 'C') result = (value -32)*5/9;
        else if(from === 'F' && to === 'K') result = (value - 32)*5/9 + 273.15;
        else if(from === 'K' && to === 'C') result  = value - 273.15;
        else if(from === 'K' && to === 'F') result = value - 273.15 *9/5 + 32;
    }else{
        result = value * units[category][from]/ units[category][to];
    }

    document.getElementById('result').innerHTML = `${value} ${from} = ${result} ${to}`
}