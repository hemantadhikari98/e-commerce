// format date
const formatDate = (dateStr) =>{
    let date = new Date(dateStr);
    let dd = date.getDate();
    let mm = date.getMonth()+1;
    let yy = date.getFullYear();
    dd < 10 ? dd = "0"+dd : dd;
    mm < 10 ? mm = "0"+mm : mm;
    return dd+"-"+mm+"-"+yy+" "+date.toLocaleTimeString();
}
const showAllOrder = () =>{
    let allDeliverData = [];
    allDeliverData = getAllData("allDeliverData");
    let currentProduct;
    let allOrderData = getAllData("allOrderData");
    let deliverBtn = document.querySelector(".delever-btn");
    let otpEl = document.querySelector(".otp");
    let allOrderList = document.querySelector(".all-order-list");
    let filterData = allOrderData.filter((data)=>data.status == "Processing");
    allOrderList.innerHTML = "";
    filterData.forEach((data,index)=>{
        allOrderList.innerHTML +=`<tr>
            <td class="text-nowrap">${index+1}</td>
            <td class="text-nowrap">
            <img src="${data.productInfo.thumb}" width="30" class="rounded-circle">
            </td>
            <td class="text-nowrap">${data.productInfo.title}</td>
            <td class="text-nowrap">${data.qty}</td>
            <td class="text-nowrap">${data.finalPrice}</td>
            <td class="text-nowrap">${data.userInfo.address}</td>
            <td class="text-nowrap">${data.userInfo.state}</td>
            <td class="text-nowrap">${data.userInfo.country}</td>
            <td class="text-nowrap">${data.userInfo.pincode}</td>
            <td class="text-nowrap">${formatDate(data.purchaseDate)}</td>
            <td class="text-nowrap">${data.userInfo.fullname}</td>
            <td class="text-nowrap">${data.userInfo.email}</td>
            <td class="text-nowrap">${data.userInfo.mobile}</td>
            <td class="text-nowrap">
                <button class="btn btn-danger">${data.status}</button>
            </td>
            <td class="text-nowrap">
                <button data-bs-toggle="modal" data-bs-target="#otp-modal" index="${index}" class="btn btn-primary out-btn">Out</button>
            </td>
        </tr>`;
    });
    let allOutBtn = allOrderList.querySelectorAll(".out-btn");
    for(let btn of allOutBtn){
        btn.onclick = function(){
            let index = this.getAttribute("index");
            currentProduct = filterData[index];
           
        }
    }
    //deliver product to customer
    deliverBtn.onclick = () =>{
        let otp = otpEl.value;
        if(currentProduct.otp == otp){
            currentProduct["status"] = "Delivered";
            let productId = currentProduct.productId;
            let email = currentProduct.userInfo.email;
            let id = allOrderData.findIndex((data)=>{
                return data.productId == productId && data.userInfo.email == email;
            });
            allDeliverData.push(currentProduct);
            insertData("allDeliverData",JSON.stringify(allDeliverData));
            allOrderData.splice(id,1);
            insertData("allOrderData",JSON.stringify(allOrderData));
            swal("Successfull !","Your Product is Delevered.","success");
            showAllOrder();     
        }else{
            swal("Wrong OTP!","Please Check OTP.","warning");
        }
    }
}
showAllOrder();