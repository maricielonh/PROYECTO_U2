document.addEventListener('DOMContentLoaded', function () {

 const form = document.querySelector('form');

    form.addEventListener('submit', function (e) { 
         e.preventDefault(); // Previene el envío hasta que todos los campos sean válidos

        let valid = true;

        // Email
        const email = document.getElementById('inputEmail4');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            alert('Ingresa un correo electrónico válido.');
            email.focus();
            valid = false;
            return;
        }
        const password = document.getElementById('inputPassword4');
            if (password.value.trim().length < 6) {
                alert('La contraseña debe tener al menos 6 caracteres.');
                password.focus();
                valid = false;
                return;
            }
            // Teléfono
            const phone = document.getElementById('inputPhone');
            const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
            if (!phoneRegex.test(phone.value.trim())) {
                alert('Ingresa un número de teléfono válido (Ej: 123-456-7890).');
                phone.focus();
                valid = false;
                return;
            }

            // Cumpleaños
            const birthday = document.getElementById('inputBirthday');
            if (!birthday.value) {
                alert('Selecciona una fecha de cumpleaños.');
                birthday.focus();
                valid = false;
                return;
            }

            // Ciudad
            const city = document.getElementById('inputCity');
            if (city.value.trim() === '') {
                alert('Ingresa una ciudad.');
                city.focus();
                valid = false;
                return;
            }

            // Género
            const gender = document.getElementById('inputState');
            if (!['Masculine', 'Feminine'].includes(gender.value)) {
                alert('Selecciona un género válido.');
                gender.focus();
                valid = false;
                return;
            }

            // Edad
            const age = document.getElementById('inputZip');
            const ageValue = parseInt(age.value.trim());
            if (isNaN(ageValue) || ageValue <= 0 || ageValue > 120) {
                alert('Ingresa una edad válida entre 1 y 120.');
                age.focus();
                valid = false;
                return;
            }

            // Aceptar condiciones
            const conditions = document.getElementById('gridCheck');
            if (!conditions.checked) {
                alert('Debes aceptar las condiciones.');
                conditions.focus();
                valid = false;
                return;
            }

            // Si todo está bien, se puede enviar
            if (valid) {
                alert('Formulario enviado correctamente.');
                form.submit();
            }




     })
         



 })

   


