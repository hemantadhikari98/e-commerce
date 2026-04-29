if(localStorage.getItem("__au__") != null){
    let allOrderData = [];
    allOrderData = getAllData("allOrderData");
    let email = localStorage.getItem("__au__");
    let relationBox = document.querySelector(".relation-box");
    let detailsBox = document.querySelector(".details-box");
    let imgBox = document.querySelector(".img-box");
    let url = location.href;
    let id = url.split("=")[1];
    let allProductData = getAllData("allProductData");
    let currentProduct = allProductData[id];
    let allRegistrationData = getAllData("allRegistrationData");
    let allDeleveryData = getAllData("allDeleveryData");
    let userInfo = allRegistrationData.find((data)=>data.email == email);
    relationBox.innerHTML = `
    <a href="#"></a> ${currentProduct.category}
    <a href="#"></a> >> ${currentProduct.brand} 
    <a href="#"></a> >> ${currentProduct.title}`;
    imgBox.innerHTML = `
    <div class="w-25">
    <img src="${currentProduct.front}" class="border s-img mb-3" width="100" height="100">
    <img src="${currentProduct.back}" class="border s-img mb-3" width="100" height="100">
    <img src="${currentProduct.right}" class="border s-img mb-3" width="100" height="100">
    <img src="${currentProduct.left}" class="border s-img mb-3" width="100" height="100">
    </div>
    <div class="w-75 d-flex justify-contrnt-center align-items-center">
    <img src="${currentProduct.thumb}" class="border p-img mb-3" width="80%">
    </div>
    `;
    detailsBox.innerHTML = `
    <div>
    <h4 class="text-capitalize p-0 m-0">${currentProduct.title}</h4>
    <p class="text-uppercase p-0 m-0">${currentProduct.brand}</p>
    <p class="fw-bold p-0 m-0"><i class="fa fa-rupee"></i>&nbsp;${currentProduct.price}</p>
    <h5>Description <br> ${currentProduct.descryption}</h5>
    <h5>Quantity <br><div class="d-flex align-center"> <input type="number" min="1" value="1" class="w-25 qty form-control">&nbsp;&nbsp;<span class="qty-msg"></span></div></h5>
    <br>
    <div class="pay-mode">
    <h5>Payment Mode <br>
     <input type="radio" value="online" name="pay-mode">&nbsp;<span>Online</span>&nbsp;&nbsp;
     <input type="radio" value="cod" name="pay-mode">&nbsp;<span>Cash On Delivery</span>
     </h5><br>
    </div>
     <button class="btn cart-btn btn-danger"><i class="fa fa-shopping-cart"></i>Add To Cart</button>
     <button class="btn buy-btn btn-primary"><i class="fa fa-shopping-bag"></i>Buy Now</button><br><br>
     <h5>Check Product Availibility <br>
     <input type="number" class="pincode form-control"></h5><br>
     <div class="d-flex justify-content-between align-items-center">
     <h5 class="area-msg"></h5>
     <button class="btn check-btn float-end btn-primary">Check Area</button>
     </div>
    </div>
    `;
    let buyBtn = detailsBox.querySelector(".buy-btn");
    let payMode = detailsBox.querySelector(".pay-mode");
    let allInput = payMode.querySelectorAll("input");
    let checkMsg = detailsBox.querySelector(".area-msg");
    let checkBtn = detailsBox.querySelector(".check-btn");
    let pincodeEl = detailsBox.querySelector(".pincode");
    let qtyEl = detailsBox.querySelector(".qty");
    let qtyMsg = detailsBox.querySelector(".qty-msg");
    let allSImg = imgBox.querySelectorAll(".s-img");
    let pImg = imgBox.querySelector(".p-img");
    //check delevery area
    let checkArea = allDeleveryData.find((data)=>{
        return data.pincode == userInfo.pincode;
    });
    if(checkArea == undefined)
    {
        payMode.classList.add("d-none");
        buyBtn.innerHTML = "Oops! Delivery Not Available In This Area.";
        buyBtn.disabled = true,
        buyBtn.className = "btn btn-danger text-white"
    }
    else
    {
        if(checkArea.payment_mode == "All")
        {
        payMode.classList.remove("d-none");
        }
        else
        {
            allInput[1].classList.add("d-none");
            allInput[1].nextElementSibling.classList.add("d-none");
        }
    }
    // check area by pincode
    checkBtn.onclick = () =>{
        let pincode = pincodeEl.value;
        let checkPin = allDeleveryData.find((data)=>data.pincode == pincode);
        if(checkPin == undefined){
            checkMsg.innerHTML = "Oops! Delivery Not Available In This Area.";
                checkMsg.className = "text-danger"
        }else{checkMsg.innerHTML = checkPin.days;
            checkMsg.className = "text-success"
        }
    }
    //preview images
    for(let img of allSImg){
        img.onclick = function(){
            let src = this.src;
            pImg.src = src;
            pImg.className = "p-img animate__animated animate__zoomIn";
            setTimeout(() => {
                pImg.className = "p-img"; 
            }, 500);
        }
    }
    //place order coding
    buyBtn.onclick = () =>{
        let value;
        let otp = Math.floor(Math.random()*456135)
        let finalPrice = qtyEl.value*currentProduct.price;
        let updatedQty = currentProduct.quantity-qtyEl.value;
        for(let input of allInput){
            if(input.checked){
                value = input.value;
            }
        }if(value !=undefined){
            if(value == "cod"){
                currentProduct["quantity"] = updatedQty;
                allProductData[id] = currentProduct;
                allOrderData.unshift({
                    productInfo : currentProduct,
                    userInfo : userInfo,
                    qty : qtyEl.value,
                    finalPrice : finalPrice,
                    paymentmode : value,
                    otp : otp,
                    purchaseDate : new Date(),
                    productId : id,
                    status : "Order Placed",
                    isCancell :false
                });
                insertData("allOrderData",JSON.stringify(allOrderData));
                insertData("allProductData",JSON.stringify(allProductData));
                swal("Order Placed!","Check Your Profile","success")
            }
            else{swal("Online Not Accepted!","Please Choose Offline.","warning");}
        }
        else{swal("Select Mode","Please Select Payment Mode.","warning");}
    }
    //check product quantity
    qtyEl.oninput = function(){
        if(this.value > currentProduct.quantity){
            swal("Out of Stock !","Please Decrease Quantity","warning");
            this.value = currentProduct.quantity;
        }
    }
    if(currentProduct.quantity == 0){
        buyBtn.innerHTML = "Out if stock";
        buyBtn.className = "btn-danger btn disabled";
        buyBtn.disabled = true;
    }else if(currentProduct.quantity <= 5){
        qtyMsg.innerHTML = `Left Only ${currentProduct.quantity} pieces`;
        qtyMsg.className = "text-success";
    }

}else{window.location = "http://localhost/e-commerce/pages/login.html"}