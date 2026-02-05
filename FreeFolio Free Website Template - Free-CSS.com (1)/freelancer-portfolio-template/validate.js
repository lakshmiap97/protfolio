
function validateName(){

    var nameField = document.getElementById('contact-name').value;
    
    if(nameField.length == 0){
    
        nameError.innerHTML='Name is required';
    
        return false;
    
    }
    
    if(!nameField.match(/^[A-Za-z]\s{1}[A-Za-z]$/)){
        nameError.innerHTML='Write fullname';
        return false;
    }
        nameError.innerHTML='<i class="fa-solid fa-check"></i>';
        return true;
    
    }
    
    
    function validateEmail(){
    
    var emailField = document.getElementById('contact-email').value;
    
    if(emailField.length==0)
    {
        emailError.innerHTML="Email is required";
        return false;
    }
    
    if(!emailField.match(/^[A-Za-z\._\-0-9][@][A-Za-z][\.][a-z]{2,4}$/)){
    emailError.innerHTML="invalid email";
    return false;
    }else{
    emailError.innerHTML='<i class="fa-solid fa-check"></i>';
    return true;
    }
    }
    
    
    function validateSubject(){
    
    var subjField = document.getElementById('contact-subject').value;
    
    var required =8;
    
    var left = required- subjField.length;
    
    if(left > 0){
        subjError.innerHTML = left + 'more characters required';
    return false;
    }
        subjError.innerHTML ='<i class="fa-solid fa-check"></i>';
        return true;
    
    
    }
    
    function validateForm(event)
    {
    if(!validateName() || !validateSubject() || !validateEmail()||!validateMessage()){
      event.preventDefault()
      submitError.innerHTML="Please fix these error to sumbit ";
      return false;
    }
    
    }