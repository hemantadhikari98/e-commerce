const signupForm = document.querySelector(".signup-form");
const allInput = signupForm.querySelectorAll("input");
const textarea = signupForm.querySelector("textarea");
let allRegistrationData = [];
allRegistrationData = getAllData('allRegistrationData');
signupForm.onsubmit = (e) =>{
    e.preventDefault();
    let checkEmail = allRegistrationData.filter((data)=>data.email == allInput[1].value);
    if(checkEmail.length == 0)
    {
        allRegistrationData.push({
            fullname : allInput[0].value,
            email : allInput[1].value,
            password : allInput[2].value,
            mobile : allInput[3].value,
            state : allInput[4].value,
            country : allInput[5].value,
            pincode : allInput[6].value,
            address : textarea.value,
            type : "customer"
        });
        insertData("allRegistrationData",JSON.stringify(allRegistrationData));
        swal("Data inserted !","Please Login","success"); 
    }
    else{swal("User already exists !","please Login !","warning")}
}