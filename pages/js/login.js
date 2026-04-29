let loginForm = document.querySelector(".login-form");
let allInput = loginForm.querySelectorAll("input");

const allRegData = getAllData("allRegistrationData");
loginForm.onsubmit = (e) =>{
    e.preventDefault();
    let email = allRegData.filter((data)=>data.email == allInput[0].value);
    if(email != 0)
    {
        if(email[0].password == allInput[1].value)
        {
           if(email[0].type == "customer"){
                localStorage.setItem("__au__",allInput[0].value);
                setTimeout(() => {
                    window.location = "http://localhost/e-commerce/";
                }, 400);
           }else{
                localStorage.setItem("__au__",allInput[0].value);
                setTimeout(() => {
                    window.location = "http://localhost/e-commerce/pages/postman.html";
                }, 400);
           }
        }else{swal("Wrong Password !","Please forgot","warning");}
    }
    else{swal("Wrong Username !","Please Register","warning");}
}