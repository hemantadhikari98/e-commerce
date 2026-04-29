window.onload = () =>{
    let username = localStorage.getItem("__au__");
    let allOrderData = getAllData("allOrderData");
    let allDeliverData = getAllData("allDeliverData");
    let allOrderList = document.querySelector(".all-order-list");
    let allDeliverList = document.querySelector(".all-deliver-list");
    showAllOrder(allOrderData,allOrderList,username);
    showAllDeliverOrder(allDeliverData,allDeliverList,username);
}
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
const showAllOrder = (allData,element,username) =>{
    let filterData = allData.filter((data)=>data.userInfo.email == username);
    element.innerHTML = "";
    filterData.forEach((data,index)=>{
        element.innerHTML +=`<tr>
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
             <td class="text-nowrap">${data.otp}</td>
            <td class="text-nowrap">
                <button index="${index}" class="btn cancel-btn ${data.isCancell ? "d-none" : ""} btn-primary">Cancel</button>
                <a href="http://localhost/e-commerce/pages/buy_product.html?product_id=${data.productId}" class="btn btn-danger">View</a>
            </td>
        </tr>`;
    });
    let allCancelBtn = element.querySelectorAll(".cancel-btn");
    for(let btn of allCancelBtn){
        btn.onclick = async () =>{
             let allOrderData = getAllData("allOrderData");
            let index = btn.getAttribute("index");
            let currentProduct = filterData[index];
            currentProduct["status"] = "Cancelled";
            currentProduct['isCancell'] = true;
            let userId = currentProduct.userInfo.email;
            let productId = currentProduct.productId;
            let isConfirm = await confirm();
            if(isConfirm){
                let currentIndex = allOrderData.findIndex((data)=>{
                    return data.userInfo.email == userId && data.productId == productId;
                });
                allOrderData[currentIndex] = currentProduct;
                insertData("allOrderData",JSON.stringify(allOrderData));
                swal("Order Canceled !","Successfully","seccess");
            }
        }
    }
}
const showAllDeliverOrder = (allData,element,username) =>{
    let filterData = allData.filter((data)=>data.userInfo.email == username);
    element.innerHTML = "";
    filterData.forEach((data,index)=>{
        element.innerHTML +=`<tr>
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
             <td class="text-nowrap">${data.otp}</td>
            <td class="text-nowrap">
                <a href="http://localhost/e-commerce/pages/buy_product.html?product_id=${data.productId}" class="btn btn-danger">View</a>
            </td>
        </tr>`;
    });
}