const btn = document.getElementById('button');
const sectionAll = document.querySelectorAll('section[id]');
const inputName = document.querySelector('#nombre');
const inputEmail = document.querySelector('#email');
const flagsElement = document.getElementById('flags');
const textsToChange = document.querySelectorAll('[data-section]');
const cvButton = document.querySelector('.cv_button').parentElement; // Obtener el enlace padre del botón

/* ===== Loader =====*/
window.addEventListener('load', () => {
    const contenedorLoader = document.querySelector('.container--loader');
    contenedorLoader.style.opacity = 0;
    contenedorLoader.style.visibility = 'hidden';
})

/*===== Header =====*/
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('abajo', window.scrollY > 0);
});

/*===== Boton Menu =====*/
btn.addEventListener('click', function() {
    if (this.classList.contains('active')) {
        this.classList.remove('active');
        this.classList.add('not-active');
        document.querySelector('.nav_menu').classList.remove('active');
        document.querySelector('.nav_menu').classList.add('not-active');
    }
    else {
        this.classList.add('active');
        this.classList.remove('not-active');
        document.querySelector('.nav_menu').classList.remove('not-active');
        document.querySelector('.nav_menu').classList.add('active');
    }
});

/*===== Cambio de idioma =====*/
const changeLanguage = async language => {
    const requestJson = await fetch(`./languages/${language}.json`);
    const texts = await requestJson.json();

    // Cambiar la URL del CV según el idioma seleccionado
    if (language === 'es') {
        cvButton.href = './assets/files/cv-lenin-barrera-es.pdf';
    } else if (language === 'en') {
        cvButton.href = './assets/files/cv-lenin-barrera-en.pdf';
    }

    for(const textToChange of textsToChange) {
        const section = textToChange.dataset.section;
        const value = textToChange.dataset.value;

        textToChange.innerHTML = texts[section][value];
    }
}

// Guardar el idioma seleccionado en localStorage
const saveLanguage = (language) => {
    localStorage.setItem('selectedLanguage', language);
}

// Cargar el idioma guardado al iniciar la página
const loadLanguage = () => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
        changeLanguage(savedLanguage);
    }
}

// Cargar idioma guardado cuando la página se carga
document.addEventListener('DOMContentLoaded', () => {
    loadLanguage();
});

flagsElement.addEventListener('click', (e) => {
    if (e.target.parentElement.dataset.language) {
        const language = e.target.parentElement.dataset.language;
        changeLanguage(language);
        saveLanguage(language);
    }
})

/*===== class active por secciones =====*/
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sectionAll.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY < sectionTop + sectionHeight) {
            document.querySelector('nav a[href*=' + sectionId + ']').classList.add('active');
        }
        else {
            document.querySelector('nav a[href*=' + sectionId + ']').classList.remove('active');
        }
    });
});

/*===== Boton y función ir arriba =====*/
window.onscroll = function() {
    if (document.documentElement.scrollTop > 100) {
        document.querySelector('.go-top-container').classList.add('show');
    }
    else {
        document.querySelector('.go-top-container').classList.remove('show');
    }
}

document.querySelector('.go-top-container').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/*===== Formulario de contacto =====*/
const form = document.getElementById('form');
const btnEnviar = document.getElementById('btn-enviar');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const asunto = document.getElementById('asunto').value;
        const mensaje = document.getElementById('mensaje').value;
        
        if (!nombre || !email || !asunto || !mensaje) {
            alert('Por favor, completa todos los campos');
            return;
        }
        
        // Cambiar botón a estado enviando
        btnEnviar.textContent = 'Enviando...';
        btnEnviar.disabled = true;
        
        // Simular envío (aquí puedes implementar tu lógica de envío real)
        setTimeout(() => {
            // Resetear formulario
            form.reset();
            
            // Mostrar mensaje de éxito
            const successMsg = document.createElement('div');
            successMsg.classList.add('success-message');
            
            // Obtener el idioma actual para mostrar el mensaje apropiado
            const currentLanguage = localStorage.getItem('selectedLanguage') || 'es';
            if (currentLanguage === 'es') {
                successMsg.textContent = 'Mensaje enviado exitosamente. Me pondré en contacto contigo pronto.';
            } else {
                successMsg.textContent = 'Message sent successfully. I will contact you soon.';
            }
            
            successMsg.style.backgroundColor = '#776254';
            successMsg.style.color = 'white';
            successMsg.style.padding = '1rem';
            successMsg.style.marginTop = '1rem';
            successMsg.style.borderRadius = '1rem';
            
            // Insertar mensaje antes del botón
            form.insertBefore(successMsg, document.querySelector('.btn_form--contacto'));
            
            // Restaurar botón
            btnEnviar.textContent = currentLanguage === 'es' ? 'Enviar' : 'Send';
            btnEnviar.disabled = false;
            
            // Eliminar mensaje después de 5 segundos
            setTimeout(() => {
                successMsg.remove();
            }, 5000);
        }, 2000);
    });
}

/*===== Animación de texto de typing =====*/
document.addEventListener('DOMContentLoaded', function() {
    const textElements = document.querySelectorAll('.text-type');
    
    textElements.forEach(element => {
        const text = element.textContent;
        element.setAttribute('data-text', text);
    });
});

/*===== Inicialización de animación AOS =====*/
// Esto se hace en el HTML, pero aquí podríamos añadir configuraciones personalizadas