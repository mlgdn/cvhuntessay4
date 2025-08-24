// JS pour gérer les formulaires et validations simples
document.querySelectorAll('input[maxlength="19"]').forEach(input => {
    input.addEventListener('input', () => {
        let value = input.value.replace(/\D/g, '');
        input.value = value.replace(/(.{4})/g, '$1 ').trim();
    });
});