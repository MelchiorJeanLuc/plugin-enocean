document.addEventListener('DOMContentLoaded', () => {
    const colors = {
        digit: {
            'Noir': 0, 'Marron': 1, 'Rouge': 2, 'Orange': 3, 'Jaune': 4,
            'Vert': 5, 'Bleu': 6, 'Violet': 7, 'Gris': 8, 'Blanc': 9
        },
        multiplier: {
            'Noir': 1, 'Marron': 10, 'Rouge': 100, 'Orange': 1000, 'Jaune': 10000,
            'Vert': 100000, 'Bleu': 1000000, 'Violet': 10000000, 'Gris': 100000000,
            'Blanc': 1000000000, 'Or': 0.1, 'Argent': 0.01
        },
        tolerance: {
            'Marron': '± 1%', 'Rouge': '± 2%', 'Vert': '± 0.5%', 'Bleu': '± 0.25%',
            'Violet': '± 0.1%', 'Gris': '± 0.05%', 'Or': '± 5%', 'Argent': '± 10%'
        }
    };

    const band1 = document.getElementById('band1');
    const band2 = document.getElementById('band2');
    const band3 = document.getElementById('band3');
    const band4 = document.getElementById('band4');
    const calculateBtn = document.getElementById('calculateBtn');
    const resistanceValue = document.getElementById('resistanceValue');

    function populateSelect(select, options) {
        for (const color in options) {
            const option = document.createElement('option');
            option.value = color;
            option.textContent = color;
            select.appendChild(option);
        }
    }

    populateSelect(band1, colors.digit);
    populateSelect(band2, colors.digit);
    populateSelect(band3, colors.multiplier);
    populateSelect(band4, colors.tolerance);

    calculateBtn.addEventListener('click', () => {
        const b1Value = colors.digit[band1.value];
        const b2Value = colors.digit[band2.value];
        const multiplier = colors.multiplier[band3.value];
        const tolerance = colors.tolerance[band4.value];

        const resistance = (b1Value * 10 + b2Value) * multiplier;

        let displayValue;
        if (resistance >= 1000000000) {
            displayValue = (resistance / 1000000000) + ' GΩ';
        } else if (resistance >= 1000000) {
            displayValue = (resistance / 1000000) + ' MΩ';
        } else if (resistance >= 1000) {
            displayValue = (resistance / 1000) + ' kΩ';
        } else {
            displayValue = resistance + ' Ω';
        }

        resistanceValue.textContent = `${displayValue}, Tolérance ${tolerance}`;
    });
});
