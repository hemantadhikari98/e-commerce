setTimeout(()=>{
     dynamicNavbarFunc();
    createFooterFunc();
},500);
//get all branding data
const brandingData = getAllData("allBrandingData");
const regData = getAllData("allRegistrationData");
// creating dynamic navbar
const dynamicNavbarFunc = () =>{
    let allCategory = getAllData("allCategoryData");
    let dynamicBox = document.querySelector(".dynamic-box");
    let brandLogo = document.querySelector(".brand-logo");
    for(let category of allCategory)
    {
    dynamicBox.innerHTML += ` 
    <li class="nav-item"><a href="#" class="nav-link text-dark fw-bold">${category.category}</a></li>`;
    }
    dynamicBox.innerHTML += `<div class="btn-group">
            <a href="http://localhost/e-commerce/pages/cart.html" class="btn">
                <i class="fa fa-shopping-cart"></i>
                <div style="position: absolute; top: -10px; left: 20px; width: 25px; height: 25px; border-radius: 50%; background-color: red; color: white;">
                    <span class="cart-count">0</span>
                </div>
            </a>
            <button class="btn">
                <i class="fa fa-search"></i>
            </button>
            <div class="dropdown">
                <button class="btn dropdown-toggle" data-bs-toggle="dropdown">
                <i class="fa fa-user"></i>
            </button>
            <ul class="dropdown-menu menu-box"></ul>
            </div>
        </div>`;
    brandLogo.src = brandingData[0].b_logo;

    //control dropdown menu
    let menuBox = document.querySelector(".menu-box");    
    if(localStorage.getItem("__au__") != null)
    {
        let email = localStorage.getItem("__au__");
        let currentData = regData.filter((data)=>data.email == email);
        menuBox.innerHTML = `
        <li><a href="http://localhost/e-commerce/pages/user-dashboard.html" class="dropdow-item"><i class="fa fa-user"></i>${currentData[0].fullname}</a></li>
        <li><a href="#" class="dropdown-item logout-btn"><i class="fa-solid fa-right-from-bracket"></i>Loguot</a></li>
        `;
        let logoutBtn = document.querySelector(".logout-btn");
        logoutBtn.onclick = (e) =>{
            e.preventDefault();
            localStorage.removeItem("__au__");
            setTimeout(()=>{window.location = "http://localhost/e-commerce/";},400);
        }
    }else{
        menuBox.innerHTML = `
        <li><a href="http://localhost/e-commerce/pages/signup.html" class="dropdow-item"><i class="fa fa-user"></i>Sign Up</a></li>
        <li><a href="http://localhost/e-commerce/pages/login.html" class="dropdow-item"><i class="fa-solid fa-right-to-bracket"></i>Login</a></li>
        `;
    }
    countCart();
}
const createFooterFunc = () =>{
    let allCategory = getAllData("allCategoryData");
    let footerCategoryBox = document.querySelector(".footer-category-box");
    let socialMediaBox = document.querySelector(".social-media-box");
    let allATag = socialMediaBox.querySelectorAll("a");
    let venuBox = document.querySelector(".venu-box");
    let allPTag = venuBox.querySelectorAll("p");
    for(let category of allCategory)
    {
    footerCategoryBox.innerHTML += ` 
    <li class="nav-item"><a href="#" class="nav-link fw-bold">${category.category}</a></li>`;
    }
    //social media link update
    allATag[0].href = brandingData[0].b_facebook; 
    allATag[1].href = brandingData[0].b_twitter; 
    allATag[2].href = brandingData[0].b_whasapp; 
    allATag[3].href = brandingData[0].b_instagram;
    //venu updating
    allPTag[0].innerHTML +=  brandingData[0].b_address;
    allPTag[1].innerHTML +=  brandingData[0].b_email;
    allPTag[2].innerHTML +=  brandingData[0].b_mobile;
    allPTag[3].innerHTML +=  brandingData[0].b_domain;
}
const dynamicRequest = (element,pageRequest) =>{
    const ajax = new XMLHttpRequest();
    ajax.open ("post",pageRequest,true);
    ajax.send();
    //get response
    ajax.onload = () =>{
        element.innerHTML = ajax.response;
    }
}
//add to cart coding
const addToCart = () =>{
    let allCartProductData = [];
    allCartProductData = getAllData("allCartProductData");
    let allProductData = getAllData("allProductData");
    let allCartBtn = document.querySelectorAll(".cart-btn");
    for(let btn of allCartBtn){
        btn.onclick = () =>{
            if(localStorage.getItem("__au__") != null){
                let username = localStorage.getItem("__au__");
                let index = btn.getAttribute("index");
                let cartProduct = allProductData[index];
                cartProduct["product_id"] = index;
                cartProduct["username"] = username;
                let checkProduct = allCartProductData.find((data)=>{
                    return data.product_id == index && data.username == username;
                }); 
                if(checkProduct == undefined){
                    allCartProductData.push(cartProduct);
                    insertData("allCartProductData",JSON.stringify(allCartProductData));
                    swal("Cart Added !","Please check your cart","success");
                    countCart();
                }else{swal("Already in cart !","Please check your cart","warning")}
            }else{window.location = "http://localhost/e-commerce/pages/login.html"}
        }
    }
}
const countCart = () =>{
    let cartCountEl = document.querySelector(".cart-count");
    let allCartProductData = getAllData("allCartProductData");
    if(localStorage.getItem("__au__") != null){
        let username = localStorage.getItem("__au__");
        let filterCart = allCartProductData.filter((data)=>data.username == username);
        cartCountEl.innerHTML = filterCart.length;
    }
}
