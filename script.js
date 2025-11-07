document.getElementById('calculate').addEventListener('click', function() {
    const number = parseFloat(document.getElementById('number').value);
    const percent = parseFloat(document.getElementById('percent').value);
    const resultDiv = document.getElementById('result');

    if (isNaN(number) || isNaN(percent)) {
        resultDiv.innerHTML = "❗ Iltimos, ikkala maydonni ham to‘ldiring!";
        resultDiv.classList.remove('glow');
        return;
    }

    const result = (number * percent) / 100;

    resultDiv.innerHTML = `<strong>${percent}%</strong> of <strong>${number}</strong> = <strong>${result}</strong>`;

    resultDiv.classList.add('glow');
    setTimeout(() => {
        resultDiv.classList.remove('glow');
    }, 1000);
});
