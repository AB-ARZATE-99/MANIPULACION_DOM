const formBtn = document.getElementById('formBtn');
const clearBtn = document.getElementById('clearBtn');
const alertDiv = document.getElementById('feedbackAlert');
const miFormulario = document.getElementById('miFormulario');

formBtn.addEventListener('click', () => {
    const name = document.getElementById('nameIpt').value;
    const email = document.getElementById('emailIpt').value;
    const age = document.getElementById('ageIpt').value;

    let errores = [];

    const nameRegex = /^[A-Za-z]{3,}$/;
    if (!nameRegex.test(name)) errores.push("Nombre: al menos 3 letras.");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) errores.push("Email: formato no válido.");

    if (age <= 0 || age === "") errores.push("Edad: debe ser un número mayor a 0.");

    if (errores.length > 0) {
        alertDiv.style.display = 'block';
        alertDiv.innerHTML = errores.join('<br>');
    } else {
        alertDiv.style.display = 'none';
        alert("¡Todo se ve bien, datos procesados!");
    }
}); 


clearBtn.addEventListener('click', () => {
    miFormulario.reset();
    alertDiv.style.display = 'none';
});