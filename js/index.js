//carousel coding
const createCarouselFunc = () =>{
    let textAlign = "";
    let carouselInner = document.querySelector(".carousel-inner");
    const allHeaderShowcase = getAllData("allHeaderShowcase")
    if(allHeaderShowcase.length > 0){
       for(let data of allHeaderShowcase){
        if(data.h_align == "center"){
            textAlign = "text-start"
        }else{textAlign = "text-start"}
         carouselInner.innerHTML += `<div class="carousel-item">
        <img src="${data.titleImage}" class="d-block w-100">
        <div class="carousel-caption ${data.textAlign} h-100 d-flex" style="justify-content:${data.h_align};align-items:${data.v_align};">
            <div>
                <h1 style="color:${data.titleColor};font-size:${data.titleSize}">${data.titleText}</h1>
                <h4 style="color:${data.subTitleColor};font-size:${data.subTitleSize}">${data.subTitleText}</h4>
                <div>${data.button}</div>
            </div>
        </div>
     </div>`;
       }
            carouselInner.innerHTML += `<!-- Left and right controls/icons -->
        <button class="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
            <span class="carousel-control-prev-icon"></span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
            <span class="carousel-control-next-icon"></span>
        </button>`;
       document.querySelector(".carousel-item").classList.add("active");
    }
}
createCarouselFunc();

// show product coding
const showProduct = () =>{
    const allProductData = getAllData("allProductData");
    let productList = document.querySelector(".product-list");
    allProductData.forEach((product,index)=>{
        productList.innerHTML += `<div class="col-md-3 mb-5" align="center">
            <img src="${product.thumb}" class="w-100" alt="">
            <span class="fw-bold">${product.brand}</span>
            <br>
            <i class="fa fa-star text-warning"></i><i class="fa fa-star text-warning"></i><i class="fa-regular text-warning fa fa-star"></i><i class="fa-regular text-warning fa fa-star"></i><i class="fa-regular text-warning fa fa-star"></i>
            <br>
            <span class="fw-bold">${product.title}</span>
            <br>
            <span>
                <i class="fa fa-indian-rupee-sign"></i>
                ${product.price}
            </span>
            <br>
            <button index="${index}" class="btn btn-danger cart-btn mt-3"><i class="fa fa-shopping-cart"></i> Add To Cart</button>
            <a href="http://localhost/e-commerce/pages/buy_product.html?product_id=${index}" index="${index}" product-id="${index}" class="btn btn-primary mt-3"><i class="fa fa-shopping-bag"></i> Buy Now</a>
        </div>`;
    });
    addToCart();
}
showProduct();
// category showcase coding
const showCategory = () =>{
    const allShowcaseData = getAllData("allShowcaseData");
    let categoryList = document.querySelector(".category-list");
    let tLeftImg = "common/images/small (1).png";
    let tLeftLabel = "";
    let bLeftImg = "common/images/small (1).png";
    let bLeftLabel = "";
    let centerImg = "common/images/large.png";
    let centerLabel = "";
    let tRightImg = "common/images/small (1).png";
    let tRightLabel = "";
    let bRightImg = "common/images/small (1).png";
    let bRightLabel = "";
    let i;
    for(i=0;i<allShowcaseData.length;i++){
        if(allShowcaseData[i].direction == "top-left"){
            tLeftImg = allShowcaseData[i].image;
            tLeftLabel = allShowcaseData[i].label;
        }
        else if(allShowcaseData[i].direction == "bottom-left"){
            bLeftImg = allShowcaseData[i].image;
            bLeftLabel = allShowcaseData[i].label;
        }
        else if(allShowcaseData[i].direction == "center"){
            centerImg = allShowcaseData[i].image;
            centerLabel = allShowcaseData[i].label;
        }
        else if(allShowcaseData[i].direction == "top-right"){
            tRightImg = allShowcaseData[i].image;
            tRightLabel = allShowcaseData[i].label;
        }
        else if(allShowcaseData[i].direction == "bottom-right"){
            bRightImg = allShowcaseData[i].image;
            bRightLabel = allShowcaseData[i].label;
        }
    }
    categoryList.innerHTML += ` <div class="col-md-4">
        <div class="position-relative mb-3">
            <button class="btn bg-white border p-2" style="position: absolute; top: 50%; left: 50%; transform: translate(-75%,-50%);">${tLeftLabel}</button>
            <img src="${tLeftImg}" alt="">
        </div>
        <div class="position-relative mb-3">
            <button class="btn bg-white border p-2" style="position: absolute; top: 50%; left: 50%; transform: translate(-75%,-50%);">${bLeftLabel}</button>
            <img src="${bLeftImg}" alt="">
        </div>
    </div>
    <div class="col-md-4">
        <div class="position-relative mb-3">
            <button class="btn bg-white border p-2" style="position: absolute; top: 50%; left: 50%; transform: translate(-75%,-50%);">${centerLabel}</button>
            <img src="${centerImg}" alt="">
        </div>
    </div>
        <div class="col-md-4">
        <div class="position-relative mb-3">
            <button class="btn bg-white border p-2" style="position: absolute; top: 50%; left: 50%; transform: translate(-75%,-50%);">${tRightLabel}</button>
            <img src="${tRightImg}" alt="">
        </div>
        <div class="position-relative mb-3">
            <button class="btn bg-white border p-2" style="position: absolute; top: 50%; left: 50%; transform: translate(-75%,-50%);">${bRightLabel}</button>
            <img src="${bRightImg}" alt="">
        </div>
    </div>`;
}
showCategory();