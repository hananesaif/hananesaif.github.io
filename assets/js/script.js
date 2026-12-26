// Validation Bootstrap - Annexe A
(() => {
  'use strict'
  const forms = document.querySelectorAll('.needs-validation')
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault(); event.stopPropagation();
      } else {
        event.preventDefault();
        // Alerte succès
        let alertBox = form.querySelector('.alert-success');
        if(!alertBox){
          alertBox = document.createElement('div');
          alertBox.className='alert alert-success mt-3';
          alertBox.textContent='Envoi réussi ! Merci.';
          form.appendChild(alertBox);
        }
        alertBox.style.display='block';
        // BONUS +1 : Ajouter commentaire en haut de liste
        if(form.id==='form-avis'){
          const nom=document.getElementById('avis-nom').value;
          const msg=document.getElementById('avis-msg').value;
          const note=document.getElementById('avis-note').value;
          const div=document.createElement('div');
          div.className='card mb-2';
          div.innerHTML=`<div class="card-body"><h6>${nom} - ${note}/5 ⭐</h6><p>${msg}</p></div>`;
          document.getElementById('liste-avis').prepend(div);
          form.reset();
        }
        if(form.id==='form-connexion'){
          document.getElementById('msg-connexion').style.display='block';
        }
      }
      form.classList.add('was-validated')
    }, false)
  })
})();