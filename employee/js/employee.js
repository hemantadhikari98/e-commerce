window.onload = () =>{
    collapseFunc();
    dynamicRequestFunc();
}

//global variables
 let allCategoryData = [];
 let allBrandData = [];
 let allProductData = [];
 let dy_link = "";
 let thumb = "";
 let front = "";
 let back = "";
 let right = "";
 let left = "";
 let brand_logo = "";

//start toggler coding
const togglerFunc = () =>{
        let togglerBtn = document.querySelector(".toggler-btn");
        let sideNav = document.querySelector(".side-nav");
        let page = document.querySelector(".page");
    togglerBtn.onclick = () =>{
        let open = sideNav.classList.contains("side-nav-open");
        if(open){
            sideNav.classList.remove("side-nav-open");
            sideNav.classList.add("side-nav-close");
            page.classList.remove("page-open");
            page.classList.add("page-close");
        }else{
            sideNav.classList.add("side-nav-open");
            sideNav.classList.remove("side-nav-close");
            page.classList.add("page-open");
            page.classList.remove("page-close");
        }
    }
}

//start collapse coding
const collapseFunc = () =>{
    let collapseBtn = document.querySelectorAll(".collapse-btn");
    for(let collapse of collapseBtn){
        collapse.onclick = function(){
        const ul = this.nextElementSibling;
        ul.classList.toggle("show");
    }
    }
}

//start dynamic request coding
const dynamicRequestFunc = () =>{
    let activeEl = document.querySelector(".active");
    let activeLink = activeEl.getAttribute("access-link");
    dynamicAjaxFunc(activeLink);
   let allcollapseBtn = document.querySelectorAll(".collapse-item");
   for(let el of allcollapseBtn)
   {
    el.onclick = (e) =>{
        for(let el of allcollapseBtn)
        {
            el.classList.remove("active");
        }
        let link = e.target.getAttribute("access-link");
        dynamicAjaxFunc(link);
        el.classList.add("active");
    }
   }
}
const dynamicAjaxFunc = (link) =>{
    dy_link = link;
    let page = document.querySelector(".page");
    let ajax = new XMLHttpRequest();
    ajax.open("POST",link,true);
    ajax.send();

    //get response
    ajax.onload = () =>{
        let response = ajax.response;
        page.innerHTML = response;
        togglerFunc();
        if(link == "dynamic/cat_design.html")
        {
            createCategoryFunc();
        }
        else if(link == "dynamic/brand_design.html")
        {
            createBrandFunc();
        }
        else if(link == "dynamic/product_design.html")
        {
            createProductFunc();
        }
        else if(link == "dynamic/branding_design.html")
        {
            createBrandingFunc();
        }
        else if(link == "dynamic/headershowcase_design.html")
        {
            createHeaderShowcasefunc();
        }
        else if(link == "dynamic/categoryshowcase_design.html")
        {
            createCShowcase();
        }
        else if(link == "dynamic/deliveryarea_design.html")
        {
            setDeleveryAreaFunc();
        }
        else if(link == "dynamic/deliveryman_design.html")
        {
            createDeleveryManFunc();
        }
        else if(link == "dynamic/allorder_design.html")
        {
            allOrderDataFunc();
        }
        else if(link == "dynamic/alldeliver_design.html")
        {
            allDeleverDataFunc();
        }

    }
}

//start create category coding
const createCategoryFunc = () =>{
    /* if(localStorage.getItem("allCategoryData") != null)
    {
        allCategoryData = JSON.parse(localStorage.getItem("allCategoryData"));
    } */
    allCategoryData = getAllData("allCategoryData");
    let addFieldBtn = document.querySelector(".add-field-btn");
    let inputBoxEl = document.querySelector(".input-box");
    let categoryForm = document.querySelector(".category-form");
    //start add field coding
    addFieldBtn.onclick = () =>{
        inputBoxEl.innerHTML +=`<div>
            <i style="cursor:pointer" class="fa fa-trash del-btn mb-2 float-end"></i>
            <input type="text" required placeholder="Category" class="form-control mb-3">
        </div>`;
        let allDelBtn = inputBoxEl.querySelectorAll(".del-btn");
        for(let btn of allDelBtn)
        {
            btn.onclick = function()
        {
           this.parentElement.remove();    
        }
        }
            
    }
    //start add category coding
    categoryForm.onsubmit = (e) =>{
        e.preventDefault();
        let allInput = categoryForm.querySelectorAll("input");
        for(let input of allInput)
        {
            allCategoryData.push({
                category : input.value
            });
        }
        insertData("allCategoryData",JSON.stringify(allCategoryData));
        insertMsg();        
        readCategoryData();
        categoryForm.reset('');
    }
    readCategoryData();
}

 //read category data
const readCategoryData = () =>{
    let categoryListEl = document.querySelector(".category-list");
    categoryListEl.innerHTML = "";
    allCategoryData.forEach((data,index)=>{
        categoryListEl.innerHTML += `<tr index="${index}">
            <td>${index+1}</td>
            <td>${data.category}</td>
            <td>
                <button class="btn edit-btn btn-primary p-1 px-2"><i class="fa fa-edit"></i></button>
                <button class="btn save-btn d-none btn-primary p-1 px-2"><i class="fa fa-save"></i></button>
                <button class="btn del-btn btn-danger p-1 px-2"><i class="fa fa-trash"></i></button>
            </td>
        </tr>`;
    });
    //start delete category coding
    let allDelBtn = categoryListEl.querySelectorAll(".del-btn");
    for(let btn of allDelBtn)
    {
        btn.onclick = () =>{
            let parent = btn.parentElement.parentElement;
            let index = parent.getAttribute("index");
            allCategoryData.splice(index,1);
            deleteAndUpdateFunc("allCategoryData",JSON.stringify(allCategoryData),dy_link,"Deleted");
        }
    }
    //start category update coding
    let alleditBtn = categoryListEl.querySelectorAll(".edit-btn");
    for(let btn of alleditBtn)
    {
        btn.onclick = () =>{
            let parent = btn.parentElement.parentElement;
            let index = parent.getAttribute("index");
            let allTd = parent.querySelectorAll("TD");
            let saveBtn = parent.querySelector(".save-btn");
            allTd[1].contentEditable = true;
            allTd[1].focus();
            btn.classList.add("d-none");
            saveBtn.classList.remove("d-none");
            saveBtn.onclick = function(){
                let category = allTd[1].innerHTML;
                allCategoryData[index] = {
                    category: category
                }
                deleteAndUpdateFunc("allCategoryData",JSON.stringify(allCategoryData),dy_link,"Updated");
            } 
            
        }
    }
}
//start create brand coding
const createBrandFunc = () =>{
    allCategoryData = getAllData("allCategoryData");
    allBrandData = getAllData("allBrandData");
    let brandForm = document.querySelector(".brand-form");
    let catSelect = brandForm.querySelector("select");
    let inputBox = brandForm.querySelector(".input-box");
    let allBtn = brandForm.querySelectorAll("button");
    let catSelectList = document.querySelector(".cat-list-select");
    for(let data of allCategoryData)
    {
        catSelect.innerHTML += `<option>${data.category}</option>`;
        catSelectList.innerHTML += `<option>${data.category}</option>`; 
    }
    //add dynamic input coding
    allBtn[0].onclick = () =>{
        let inputEl = `<div><i class="fa fa-trash mb-2 del-btn float-end"></i><input type="text" class="form-control mb-3" placeholder="Brand"></div>`;
        inputBox.innerHTML += inputEl;
        //delete dynamic input element
        let allDelBtn = inputBox.querySelectorAll(".del-btn");
        for (let btn of allDelBtn)
        {
            btn.onclick = () =>{
                btn.parentElement.remove();
            }
        }
    }
    //add brand local storage
    brandForm.onsubmit = (e) =>{
        e.preventDefault();
        let allInput = brandForm.querySelectorAll("input");
        if(catSelect.value != "choose category")
        {
            for(let input of allInput)
            {
                allBrandData.push({
                    category: catSelect.value,
                    brand: input.value
                });
            }
            insertData("allBrandData",JSON.stringify(allBrandData));
            insertMsg();
            brandForm.reset('');
        }else{
            swal("Choose Category","please select category first !","warning");
        }
    }
    //get brand
    catSelectList.onchange = () =>{
        let id = 0;
        let filterBrand = [];
        if(catSelectList.value != "choose category")
        {
            for(let brand of allBrandData)
            {
                if(brand.category == catSelectList.value)
                {
                    brand["id"] = id;
                    filterBrand.push(brand);
                }
                id++;
            }
            readBrandFunc(filterBrand);
          /* let filterBrand = allBrandData.filter((data)=>{
            return data.category == catSelectList.value
          }); */
        }else{
            swal("Choose Category","please select category first !","warning");
        }
    }
}
//read brand coding
const readBrandFunc = (filterBrand) =>{
    let index = 0;
    let brandList = document.querySelector(".brand-list");
     brandList.innerHTML = '';
    for(let brand of filterBrand)
    {
        brandList.innerHTML +=`<tr id="${brand.id}" index="${index}">
            <td>${index+1}</td>
            <td>${brand.category}</td>
            <td>${brand.brand}</td>
            <td>
                <button class="btn edit-btn btn-primary p-1 px-2"><i class="fa fa-edit"></i></button>
                <button class="btn save-btn d-none btn-primary p-1 px-2"><i class="fa fa-save"></i></button>
                <button class="btn del-btn btn-danger p-1 px-2"><i class="fa fa-trash"></i></button>
            </td>
        </tr>`;
        index++;
    } 
    //start delete brand coding
    let allDelBtn = brandList.querySelectorAll(".del-btn");
    for(let btn of allDelBtn)
    {
        btn.onclick = ()=>{
            let parent = btn.parentElement.parentElement;
            let index = parent.getAttribute("index");
            let id = parent.getAttribute("id");
            allBrandData.splice(id,1);
            filterBrand.splice(index,1);
            deleteAndUpdateFunc("allBrandData",JSON.stringify(allBrandData),dy_link,"Deleted!",filterBrand);
        }
    }
    //start update brand coding
    let allEditBtn = brandList.querySelectorAll(".edit-btn");
    for(let btn of allEditBtn)
    {
        btn.onclick = () =>{
            let parent = btn.parentElement.parentElement;
            let id = parent.getAttribute("id");
            let index = parent.getAttribute("index");
            let allTd = parent.querySelectorAll("td");
            let saveBtn = parent.querySelector(".save-btn");
            allTd[2].contentEditable = true;
            allTd[2].focus();
            btn.classList.add("d-none");
            saveBtn.classList.remove("d-none");
            saveBtn.onclick = function(){
                let category = allTd[1].innerHTML;
                let brand = allTd[2].innerHTML;
                allBrandData[id] = {
                    category : category,
                    brand : brand
                }
                filterBrand[index] = {
                    category : category,
                    brand : brand,
                    id : id
                }
                deleteAndUpdateFunc("allBrandData",JSON.stringify(allBrandData),dy_link,"Updated",filterBrand);
            }
        }
    }
}
//start creat product coding
const createProductFunc = () =>{
    allCategoryData = getAllData("allCategoryData");
    allBrandData = getAllData("allBrandData");
    allProductData = getAllData("allProductData");
    let productForm = document.querySelector(".product-form");
    let allSelect = productForm.querySelectorAll("select");
    let allInput = productForm.querySelectorAll("input");
    let textAreaEl = productForm.querySelector("textarea");
    let cateListSelect = document.querySelector(".category-list-select");
    let brandListSelect = document.querySelector(".brand-list-select");
    
    //read category for form
    for(let category of allCategoryData)
    {
        allSelect[0].innerHTML +=`
        <option>${category.category}</option>
        `;
        cateListSelect.innerHTML +=`
        <option>${category.category}</option>
        `;
    }
    //read brand for form
    allSelect[0].onchange = () =>{
        allSelect[1].innerHTML = '<option value="choose brand">Choose Brand</option>';
       if(allSelect[0].value != "choose category")
       {
         let filterBrand = allBrandData.filter((brand)=>brand.category == allSelect[0].value);
        for(let brand of filterBrand)
        {
            allSelect[1].innerHTML +=`<option>${brand.brand}</option>`;
        }
       }else{swal("choose category !","Please select category first!","warning");}

    }
    //read brand for list
    cateListSelect.onchange = () =>{
    brandListSelect.innerHTML = '<option value="choose brand">Choose Brand</option>';
    if(cateListSelect.value != "choose category")
    {
        let filterBrand = allBrandData.filter((brand)=>brand.category == cateListSelect.value);
    for(let brand of filterBrand)
    {
        brandListSelect.innerHTML +=`<option>${brand.brand}</option>`;
    }
    }else{swal("Choose Category !","Please select category first!","warning");}
    }
    //read image bionary
    let fReader = new FileReader();
    //read thumb
    allInput[3].onchange = () =>{
        fReader.onload = (e) =>{
            thumb = e.target.result;
        }
        fReader.readAsDataURL(allInput[3].files[0]);
    }
     //read front
    allInput[4].onchange = () =>{
        fReader.onload = (e) =>{
            front = e.target.result;
        }
        fReader.readAsDataURL(allInput[4].files[0]);
    }
    //read thumb
    allInput[3].onchange = () =>{
        fReader.onload = (e) =>{
            thumb = e.target.result;
        }
        fReader.readAsDataURL(allInput[3].files[0]);
    }
     //read front
    allInput[4].onchange = () =>{
        fReader.onload = (e) =>{
            front = e.target.result;
        }
        fReader.readAsDataURL(allInput[4].files[0]);
    }
    //read back
    allInput[5].onchange = () =>{
        fReader.onload = (e) =>{
            back = e.target.result;
        }
        fReader.readAsDataURL(allInput[5].files[0]);
    }
     //read right
    allInput[6].onchange = () =>{
        fReader.onload = (e) =>{
            right = e.target.result;
        }
        fReader.readAsDataURL(allInput[6].files[0]);
    }
     //read left
    allInput[7].onchange = () =>{
        fReader.onload = (e) =>{
            left = e.target.result;
        }
        fReader.readAsDataURL(allInput[7].files[0]);
    }
    //create product coding
    productForm.onsubmit =(e) =>{
        e.preventDefault();
        if(allSelect[1].value != "choose brand")
        {
            allProductData.push({
                category : allSelect[0].value,
                brand : allSelect[1].value,
                title : allInput[0].value,
                descryption : textAreaEl.value,
                price : allInput[1].value,
                quantity : allInput[2].value,
                thumb : thumb != "" ? thumb : "../common/images/woman.jpg",
                front : front != "" ? front : "../common/images/woman.jpg",
                back : back != "" ? back : "../common/images/woman.jpg",
                right : right != "" ? right : "../common/images/woman.jpg",
                left : left != "" ? left : "../common/images/woman.jpg"
            });
            insertData(" allProductData",JSON.stringify(allProductData));
            swal("Data Inserted !","Check Product List!","success");
        }else{swal("Select Brand !","Please choose brand first!","warning");}
    }
    //read Product
    brandListSelect.onchange = function(){
        if(this.value != "choose brand")
        {
            let id= 0;
            let filterProduct = [];
            for(let product of allProductData)
            {
                if(product.category == cateListSelect.value && product.brand == this.value)
                {
                    product["id"] = id;
                    filterProduct.push(product);
                }
                id++;
            }
            readProductFunc(filterProduct);
        }else{swal("Select Brand !","Please choose brand first!","warning");}
    }
}
// read product coding
const readProductFunc = (filterProduct) =>{
    let productForm = document.querySelector(".product-form");
    let allBtn = productForm.querySelectorAll("button");
    let allSelect = productForm.querySelectorAll("select");
    let allInput = productForm.querySelectorAll("input");
    let textAreaEl = productForm.querySelector("textarea");
    let brandList = document.querySelector(".brand-list");
    let option = allSelect[1].querySelector("option");
    brandList.innerHTML = "";
    filterProduct.forEach((product,index)=>{
        brandList.innerHTML +=`
    <tr id="${product.id}" index="${index}">
        <td class="text-nowrap">${index+1}</td>
        <td class="text-nowrap">${product.category}</td>
        <td class="text-nowrap">${product.brand}</td>
        <td class="text-nowrap">${product.title}</td>
        <td class="text-nowrap">${product.descryption}</td>
        <td class="text-nowrap">${product.price}</td>
        <td class="text-nowrap">${product.quantity}</td>
        <td class="text-nowrap"><img src="${product.thumb}" width="50" alt=""></td>
        <td class="text-nowrap"><img src="${product.front}" width="50" alt=""></td>
        <td class="text-nowrap"><img src="${product.back}" width="50" alt=""></td>
        <td class="text-nowrap"><img src="${product.right}" width="50" alt=""></td>
        <td class="text-nowrap"><img src="${product.left}" width="50" alt=""></td>
        <td class="text-nowrap">
            <button class="btn edit-btn btn-primary p-1 mx-1">
                <i class="fa fa-edit"></i>
            </button>
            <button class="btn del-btn btn-danger p-1 mx-1">
                <i class="fa fa-trash"></i>
            </button>
        </td>
    </tr>`;
    });
    //start delete product coding
    let allDelBtn = brandList.querySelectorAll(".del-btn");
    for(let btn of allDelBtn)
    {
        btn.onclick = function(){
            let parent = btn.parentElement.parentElement;
            let id = parent.getAttribute("id");
            let index = parent.getAttribute("index");
            allProductData.splice(id,1);
            filterProduct.splice(index,1);
            deleteAndUpdateFunc("allProductData",JSON.stringify(allProductData),dy_link,"Deleted",filterProduct);
        }
    }
    //start update coding
    let allEditBtn = brandList.querySelectorAll(".edit-btn");
    for (let btn of allEditBtn)
    {
        btn.onclick = function(){
            let parent = btn.parentElement.parentElement;
            let id = parent.getAttribute("id");
            let index = parent.getAttribute("index");
            let allTd = parent.querySelectorAll("td");
            let allImg = parent.querySelectorAll("img");
            let category = allTd[1].innerHTML;
            let brand = allTd[2].innerHTML;
            let name = allTd[3].innerHTML;
            let descryption = allTd[4].innerHTML;
            let price = allTd[5].innerHTML;
            let qty = allTd[6].innerHTML;
            thumb = allImg[0].src;
            front = allImg[1].src;
            back = allImg[2].src;
            right = allImg[3].src;
            left = allImg[4].src;
            allSelect[0].value = category;
            allSelect[0].disabled = true;
            option.value = brand;
            option.innerHTML = brand;
            allSelect[1].disabled = true;
            allInput[0].value = name;
            textAreaEl.value = descryption;
            allInput[1].value = price;
            allInput[2].value = qty;
            allBtn[0].classList.add("d-none");
            allBtn[1].classList.remove("d-none");
            //request for update
            allBtn[1].onclick = async function(){
                allProductData[id] = {
                category : allSelect[0].value,
                brand : allSelect[1].value,
                title : allInput[0].value,
                descryption : textAreaEl.value,
                price : allInput[1].value,
                quantity : allInput[2].value,
                thumb : thumb != "" ? thumb : "../common/images/woman.jpg",
                front : front != "" ? front : "../common/images/woman.jpg",
                back : back != "" ? back : "../common/images/woman.jpg",
                right : right != "" ? right : "../common/images/woman.jpg",
                left : left != "" ? left : "../common/images/woman.jpg"
            }
            filterProduct[index] = {
                category : allSelect[0].value,
                brand : allSelect[1].value,
                title : allInput[0].value,
                descryption : textAreaEl.value,
                price : allInput[1].value,
                quantity : allInput[2].value,
                thumb : thumb != "" ? thumb : "../common/images/woman.jpg",
                front : front != "" ? front : "../common/images/woman.jpg",
                back : back != "" ? back : "../common/images/woman.jpg",
                right : right != "" ? right : "../common/images/woman.jpg",
                left : left != "" ? left : "../common/images/woman.jpg"
            }
           const isUpdated = await deleteAndUpdateFunc("allProductData",JSON.stringify(allProductData),dy_link,"Updated",filterProduct);
           if(isUpdated)
           {
             allBtn[0].classList.remove("d-none");
             allBtn[1].classList.add("d-none");
            productForm.reset('');
           }
            }
        }
    }
}

//create branding details coding
const createBrandingFunc = () =>{
    let brandingForm = document.querySelector(".branding-form");
    let allInput = brandingForm.querySelectorAll("input");
    let lengthCountTextArea = brandingForm.querySelectorAll(".textarea");
    let allTextArea = brandingForm.querySelectorAll("textarea");
    let allBtn = brandingForm.querySelectorAll("button");
    let editBrandBtn = document.querySelector(".edit-branding-btn");

    //count textarea length
    for(let textarea of lengthCountTextArea)
    {
        textarea.oninput = () =>{
            let parent = textarea.parentElement;
            let span = parent.querySelector("span");
            let length = textarea.value.length;
            span.innerHTML = length;
        }
    }
    allInput[1].onchange = () =>{
        let fReader = new FileReader();
        fReader.onload = (e) =>{
            brand_logo = e.target.result;
        }
        fReader.readAsDataURL(allInput[1].files[0]);
    }
    //store branding details
    brandingForm.onsubmit = (e) =>{
        e.preventDefault();
        insertBrandingFunc();
        readBrandingFunc();
    }
    //reading branding data
const readBrandingFunc = () =>{
        let branding = getAllData("allBrandingData");
    if(branding.length > 0)
    {
        //brand created
        editBrandBtn.classList.remove("d-none");
        allInput[0].value = branding[0].b_name;
        brand_logo = branding[0].b_logo;
        allInput[2].value = branding[0].b_domain;
        allInput[3].value = branding[0].b_email;
        allInput[4].value = branding[0].b_facebook;
        allInput[5].value = branding[0].b_twiter;
        allInput[6].value = branding[0].b_whatsaap;
        allInput[7].value = branding[0].b_instagram;
        allInput[8].value = branding[0].b_mobile;
        allTextArea[0].value = branding[0].b_address;
        allTextArea[1].value = branding[0].b_about;
        allTextArea[2].value = branding[0].b_privacy;
        allTextArea[3].value = branding[0].b_cookie;
        allTextArea[4].value = branding[0].b_terms;
        for(let input of allInput)
        {
            input.disabled = true;
        }
        for(let textarea of allTextArea)
        {
            textarea.disabled = true;
        }
        allBtn[0].classList.add("d-none");
        allBtn[1].classList.remove("d-none");
        editBrandBtn.onclick = () =>{
            for(let input of allInput)
        {
            input.disabled = false;
        }
        for(let textarea of allTextArea)
        {
            textarea.disabled = false;
        }
        allBtn[1].disabled = false;
        }
        allBtn[1].disabled = true;
    }
    
}
    readBrandingFunc();

const insertBrandingFunc = () =>{
            let allBrandingData = [];
            allBrandingData.push({
            b_name : allInput[0].value,
            b_logo :  brand_logo,
            b_domain : allInput[2].value,
            b_email : allInput[3].value,
            b_facebook : allInput[4].value,
            b_twiter : allInput[5].value,
            b_whatsaap : allInput[6].value,
            b_instagram : allInput[7].value,
            b_mobile : allInput[8].value,
            b_address : allTextArea[0].value,
            b_about : allTextArea[1].value,
            b_privacy : allTextArea[2].value,
            b_cookie : allTextArea[3].value,
            b_terms : allTextArea[4].value,
        });
        insertData('allBrandingData',JSON.stringify(allBrandingData));
        swal("Data Inserted!","Check Branding Details !","success");
    }
}
//create header showcase coding
const createHeaderShowcasefunc = () =>{
    let url = "";
    let allHeaderShowcase = [];
    allHeaderShowcase = getAllData("allHeaderShowcase");
    let showcaseForm = document.querySelector(".showcase-form");
    let allInputEl = showcaseForm.querySelectorAll("input");
    let textareaEl = showcaseForm.querySelector("textarea");
    let maxLengthEl = showcaseForm.querySelectorAll(".max-length");
    let addShowcaseBtn = showcaseForm.querySelector(".add-showcase-btn");
    let showcasePreview = document.querySelector(".showcase-preview");
    let titleBox = showcasePreview.querySelector(".title-box");
    let titleButtonBox = showcasePreview.querySelector(".title-button");
    let textColorEl = showcasePreview.querySelector(".text-color");
    let textSizeEl = showcasePreview.querySelector(".text-size");
    let btnTextEl = showcasePreview.querySelector(".btn-text");
    let btnUrlEl = showcasePreview.querySelector(".btn-url");
    let btnSizeEl = showcasePreview.querySelector(".btn-size");
    let btnBgColorEl = showcasePreview.querySelector(".btn-bg-color");
    let btnTextColorEl = showcasePreview.querySelector(".btn-text-color");
    let addBtn = showcasePreview.querySelector(".add-btn");
    let targetEl = showcasePreview.querySelectorAll(".target");
    let allAlignment = showcasePreview.querySelectorAll(".alignment");
    // updating text title and subtitle
    allInputEl[1].oninput = () =>{
        maxLengthEl[0].innerHTML = "&nbsp"+allInputEl[1].value.length;
        targetEl[0].innerHTML = allInputEl[1].value;
    }
    textareaEl.oninput = () =>{
        maxLengthEl[1].innerHTML = "&nbsp"+textareaEl.value.length;
        targetEl[1].innerHTML = textareaEl.value;
    }
    // selecting title and subtitle for color and size
    for(let target of targetEl)
    {
        target.onclick = () =>{
            for(let el of targetEl){el.style.border = "inherit";}
            target.style.border = "5px solid red";
            textColorEl.oninput = () =>{target.style.color = textColorEl.value;}
            textSizeEl.oninput = () =>{target.style.fontSize = textSizeEl.value+"%";}
        }
        target.ondblclick = () =>{target.style.border = "inherit";}    
    }
    //adding buttons
    addBtn.onclick = () =>{
        let btnLength = titleButtonBox.querySelectorAll("button");
        if(btnLength.length < 2){
            if(btnTextEl.value != ""){
                let button = document.createElement("button");
            button.className = "btn mx-2 mt-2";
            button.style.background = btnBgColorEl.value;
            let a = document.createElement("a");
            a.innerHTML = btnTextEl.value;
            a.style.color = btnTextColorEl.value;
            a.style.fontSize = btnSizeEl.value;
            a.style.textDecoration = "none";
            a.href = btnUrlEl.value;
            button.append(a);
            titleButtonBox.append(button);
            }else{swal("Must Select Text & Color","Please type text & choose color","warning") }
        }else{swal("Not Allowed !","Only two buttons are allowed !","warning")}
    }
    // upload image
    allInputEl[0].onchange = () =>{
        let fReader = new FileReader();
        fReader.readAsDataURL(allInputEl[0].files[0]);
        let file = allInputEl[0].files[0];
        if(file.size < 200000){
            fReader.onload = (e) =>{
                url = e.target.result;
                let image = new Image();
                image.src = url;
                image.onload = () =>{
                    let o_height = image.height;
                    let O_width = image.width;
                    if(O_width == 1920 && o_height == 680){
                        image.style.width = "100%";
                        image.style.position = "absolute";
                        image.style.top = "0";
                        image.style.left = "0";
                        showcasePreview.append(image);
                    }else{swal(" Not Allowed !","Please upload Only 1920x680px.","warning")}
                }
            }
        }else{swal("Allowed Only 200 Kb. !","Please upload less than 200 kb.","warning")}
    }
    //aignment
    for(let el of allAlignment){
        el.onclick = function(){
            let alignPosition = this.getAttribute("align-position");
            let alignValue = this.getAttribute("align-value");
            if(alignPosition == "h")
            {
                showcasePreview.style.justifyContent = alignValue;
            }
            else if(alignPosition == "v")
            {
                showcasePreview.style.alignItems = alignValue;
            }
        }
    }
    //add showcase in local storage
    addShowcaseBtn.onclick = (e) =>{
        e.preventDefault();
        // manage title code
        let titleSize = "";
        let titleColor = "";
        targetEl[0].style.fontSize == "" ? titleSize = "300%" :  titleSize = targetEl[0].style.fontSize;
        targetEl[0].style.color == "" ? titleColor = "black" :  titleColor = targetEl[0].style.color;
        // manage subtitle code
        let subTitleSize = "";
        let subTitleColor = "";
        targetEl[1].style.fontSize == "" ? subTitleSize = "200%" :  subTitleSize = targetEl[0].style.fontSize;
        targetEl[1].style.color == "" ? subTitleColor = "black" :  subTitleColor = targetEl[0].style.color;
        // manage alignment code
        let h_align = "";
        let v_align = "";
        showcasePreview.style.justifyContent == "" ? h_align = "flex-start" :  h_align = showcasePreview.style.justifyContent;
        showcasePreview.style.alignItems == "" ? v_align = "flex-start" :  v_align = showcasePreview.style.alignItems;
        if(allHeaderShowcase.length < 4){
          allHeaderShowcase.push({
            titleSize : titleSize,
            titleColor : titleColor,
            subTitleSize : subTitleSize,
            subTitleColor : subTitleColor,
            titleText : targetEl[0].innerHTML,
            subTitleText : targetEl[1].innerHTML,
            h_align : h_align,
            v_align : v_align,
            titleImage : url == "" ? "common/images/dommy.jpg" : url,
            button : titleButtonBox.innerHTML.trim()
          }); 
        insertData("allHeaderShowcase",JSON.stringify(allHeaderShowcase))
        swal("Data Inserted !","Slider is Added.","success");
        }else{swal("Not Allowed !","Allowed Only three sliders.","warning")}
    }
}
// create showcase category coding
const createCShowcase = () =>{
    let allShowcaseData = [];
    allShowcaseData = getAllData("allShowcaseData");
    let url = "";
    let showcaseCategory = document.querySelector(".showcase-category");
    //reading showcase from local storage
    if(allShowcaseData.length > 0){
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
            showcaseCategory.innerHTML = ` <div class="col-md-4">
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm d-none p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" value="${tLeftLabel}" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="top-left">Set</button>
            </div>
            <img src="${tLeftImg}" alt="not found">
        </div>
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm d-none p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" value="${bLeftLabel}" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="bottom-left">Set</button>
            </div>
            <img src="${bLeftImg}" alt="not found">
        </div>
    </div>
    <div class="col-md-4">
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm d-none p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" value="${centerLabel}" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="center">Set</button>
            </div>
            <img src="${centerImg}" alt="not found">
        </div>
    </div>
    <div class="col-md-4">
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm d-none p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" value="${tRightLabel}" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="top-right">Set</button>
            </div>
            <img src="${tRightImg}" alt="not found">
        </div>
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm d-none p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" value="${bRightLabel}" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="bottom-right">Set</button>
            </div>
            <img src="${bRightImg}" alt="not found">
        </div>
    </div>`;
    }else{
        showcaseCategory.innerHTML = ` <div class="col-md-4">
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="top-left">Set</button>
            </div>
            <img src="../common/images/small (1).png" alt="">
        </div>
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="bottom-left">Set</button>
            </div>
            <img src="../common/images/small (1).png" alt="">
        </div>
    </div>
    <div class="col-md-4">
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="center">Set</button>
            </div>
            <img src="../common/images/large.png" alt="">
        </div>
    </div>
    <div class="col-md-4">
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="top-right">Set</button>
            </div>
            <img src="../common/images/small (1).png" alt="">
        </div>
        <div class="position-relative mb-3">
            <div class="d-flex shadow-sm p-1" style="position: absolute; top: 0; left: 0; width: 90% !important;">
                <button class="btn btn-dark">
                    <i class="fa fa-upload"></i>
                    <input type="file" class="form-control upload-btn" style="width: 50px; height: 50px; position: absolute; left: 0; top: 0; opacity: 0;">
                </button>
                <input type="text" class="form-control mx-2">
                <button class="btn btn-dark set-btn" img-dir="bottom-right">Set</button>
            </div>
            <img src="../common/images/small (1).png" alt="">
        </div>
    </div>`;
    }
    let allUploadBtn = showcaseCategory.querySelectorAll(".upload-btn");
    let allImgTag = showcaseCategory.querySelectorAll("img");
    //dynamic reading category photo
    for(let upload of allUploadBtn){
        upload.onchange = () =>{
            let parent = upload.parentElement.parentElement.parentElement;
            let imgTag = parent.querySelector("img");
            let setBtn = parent.querySelector(".set-btn");
            let inputEl = parent.querySelectorAll("input")[1];
            let d_pic_width = imgTag.naturalWidth;
            let d_pic_height = imgTag.naturalHeight;
            let fReader = new FileReader();
            fReader.onload = (e) =>{
                url = e.target.result;
                let image = new Image();
                image.src = url;
                image.onload = () =>{
                    let O_width = image.width;
                    let o_height = image.height;
                    if(O_width == d_pic_width && o_height == d_pic_height)
                    {
                        imgTag.src = url;
                        setBtn.onclick = function(){
                            let imgdir = this.getAttribute("img-dir");
                            if(inputEl.value != ""){
                                let direction = allShowcaseData.find((data)=>data.direction == imgdir);
                                if(direction == undefined){
                                    allShowcaseData.push({
                                        image : url,
                                        direction :imgdir,
                                        label : inputEl.value.trim()
                                    });
                                    insertData("allShowcaseData",JSON.stringify(allShowcaseData));
                                    swal("Data Inserted !","Successfully.","success");
                                }else{
                                    let indexNo = allShowcaseData.findIndex((data)=>data.direction == imgdir);
                                    allShowcaseData[indexNo] = {
                                        image : url,
                                        direction :imgdir,
                                        label : inputEl.value.trim()
                                    }
                                    insertData("allShowcaseData",JSON.stringify(allShowcaseData));
                                    swal("Data Inserted !","Successfully.","success");
                                }
                                setBtn.parentElement.classList.add("d-none");
                            }else{swal("Input field is empty !","Please Fill the field !","warning")}
                        }
                    }else{swal(`Please Upload ${d_pic_width}x${d_pic_height}`,"Please Upload Perfect image Size.","warning") }
                }
            }
            fReader.readAsDataURL(upload.files[0]);
        }
    }
    //control upload element
    for(let img of allImgTag){
        img.ondblclick = () =>{
            let parent = img.parentElement;
            let element = parent.querySelector(".shadow-sm");
            element.classList.toggle("d-none");
        }
    }
} 

// start create delevery area coding
function setDeleveryAreaFunc(){
    let allDeleveryData = [];
    if(localStorage.getItem("allDeleveryData") != null)
    {
        allDeleveryData = JSON.parse(localStorage.getItem("allDeleveryData"));
    }
    var i,j,k;
    var country_el = document.querySelector("#country");
    var state_el = document.querySelector("#state");
    var code_el = document.querySelector(".code");
    var pincode_el = document.querySelector(".pincode");
    var deleveryForm = document.querySelector(".delevery-form");
    var city_el = document.querySelector("#city");
    const ajax = new XMLHttpRequest();
    ajax.open("POST","country.json",true);
    ajax.send();

    ajax.onload = function(){
        const data = JSON.parse(this.response);
        for(i=0;i<data.length;i++){
            var option = `<option>${data[i].name}</option>`;
            country_el.innerHTML += option;
        }

        country_el.onchange = function(){
            for(i=0;i<data.length;i++)
            {
                if(this.value == "choose country")
                {
                    code_el.innerHTML = "+xx";
                    state_el.innerHTML = "<option>choose country</option>";
                }
                else if(this.value == data[i].name)
                {
                    state_el.innerHTML = "";
                    code_el.innerHTML = data[i].phone_code;
                    for(j=0;j<data[i].states.length;j++)
                    {
                        var option = `<option>${data[i].states[j].name}</option>`;
                        state_el.innerHTML += option;
                    }
                }
            }
        }

        state_el.onchange = function(){
            for(i=0;i<data.length;i++)
            {
                for(j=0;j<data[i].states.length;j++)
                {
                    if(this.value == "choose state")
                    {
                        city_el.innerHTML = "<option>choose city</option>";
                    }
                    else if(this.value == data[i].states[j].name)
                    {
                        city_el.innerHTML = "";
                        for(k=0;k<data[i].states[j].cities.length;k++)
                        {
                            var option = `<option>${data[i].states[j].cities[k].name}</option>`;
                            city_el.innerHTML += option;
                        }
                    }
                }
            }
        }

        city_el.onchange = () =>{
            let city = city_el.value;
            let ajax = new XMLHttpRequest();
            ajax.open("GET","https://api.postalpincode.in/postoffice/"+city,true);
            ajax.send();

            // get response
            ajax.onload = function()
            {
                let response = JSON.parse(ajax.response);
                console.log(response);
                let length = response[0].PostOffice.length-1;
                pincode_el.value = response[0].PostOffice[length].Pincode;
            }
        }
    }

    deleveryForm.onsubmit = function(e){
        e.preventDefault();
        let allSelect = deleveryForm.querySelectorAll("select");
        let allInput = deleveryForm.querySelectorAll("input");
        allDeleveryData.push({
            conutry : allSelect[0].value,
            state : allSelect[1].value, 
            city : allSelect[2].value,
            payment_mode : allSelect[3].value,
            pincode : allInput[0].value,
            mobile : allInput[1].value,
            days : allInput[2].value
        });
        insertData("allDeleveryData",JSON.stringify(allDeleveryData));
        swal("Delevery Area Added","Check table","success");
    }
}
//start set delivery man coding
const createDeleveryManFunc = () =>{
    const signupForm = document.querySelector(".signup-form");
    const allInput = signupForm.querySelectorAll("input");
    const textarea = signupForm.querySelectorAll("textarea");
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
            type : "postman"
        });
        insertData("allRegistrationData",JSON.stringify(allRegistrationData));
        swal("Data inserted !","Please Login","success"); 
    }
    else{swal("User already exists !","please Login !","warning")}
}
}
// Manage order coding
const allOrderDataFunc = () =>{
    showAllOrder();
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
const showAllOrder = () =>{
    let allOrderData = getAllData("allOrderData");
    let allOrderList = document.querySelector(".all-order-list");
    allOrderList.innerHTML = "";
    allOrderData.forEach((data,index)=>{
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
            <td class="text-nowrap">${data.otp}</td>
            <td class="text-nowrap">
                <button class="btn ${data.status == "Processing" ? "btn-primary" : "btn-danger"}">${data.status}</button>
            </td>
            <td class="text-nowrap">
                <button index="${index}" class="btn ${data.status == "Processing" ? "disabled" : "btn-primary"} dispatch-btn">Dispatch</button>
                <button index="${index}" class="btn ${data.isCancell ? "" : "d-none"} btn-warning del-btn">Delete</button>
            </td>
        </tr>`;
    });
    let allDispatchBtn = allOrderList.querySelectorAll(".dispatch-btn");
    for(let btn of allDispatchBtn){
        btn.onclick = function(){
            let index = this.getAttribute("index");
            let currentProduct = allOrderData[index];
            currentProduct["status"] = "Processing";
            allOrderData[index] = currentProduct;
            insertData("allOrderData",JSON.stringify(allOrderData));
            swal("Order Dispatched !","Please Check The Table","success");
            showAllOrder();
        }
    }
    //delete cancel product
    let allDelBtn = allOrderList.querySelectorAll(".del-btn");
    for(let btn of allDelBtn){
        btn.onclick = async () =>{
            let index = btn.getAttribute("index");
            let isConfirm = await confirm();
            if(isConfirm){
                allOrderData.splice(index,1);
                insertData("allOrderData",JSON.stringify(allOrderData));
                swal("Product Deleted !","Successfully","success");
                showAllOrder();
            }
        }
    }
}
// manage all deliver data
const allDeleverDataFunc = () =>{
   showAllDeliver();   
}
const showAllDeliver = () =>{
    let allDeliverData = getAllData("allDeliverData");
    let allDeliverList = document.querySelector(".all-deliver-list");
    allDeliverData.innerHTML = "";
    allDeliverData.forEach((data,index)=>{

        allDeliverList.innerHTML +=`<tr>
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
            <td class="text-nowrap">${data.otp}</td>
            <td class="text-nowrap">
                <button class="btn ${data.status == "Processing" ? "btn-primary" : "btn-danger"}">${data.status}</button>
            </td>
        </tr>`;
    });
}