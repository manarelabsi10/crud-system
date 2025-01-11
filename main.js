var productNameInput = document.getElementById("name");
var productPriceInput = document.getElementById("price");
var productCategoryInput = document.getElementById("category");
var productImageInput = document.getElementById("img");
var productDescInput = document.getElementById("desc");
var addProductBtn = document.getElementById("addBtn");
var UpdateProductBtn = document.getElementById("updateBtn");

var allProduct = [];

if(localStorage.getItem("all product") != null){
    allProduct = JSON.parse(localStorage.getItem("all product"));
    display()
    
}

/******* Validation Experation On Inputs (REJex) *******/
function validName(){
    var regex = /^[A-Z][a-z]{3,9}[0-9]{0,3}$/
    if(regex.test(productNameInput.value) == true){
        productNameInput.classList.add("is-valid");
        productNameInput.classList.remove("is-invalid");
        document.getElementById("alertName").classList.replace("d-block" , "d-none");
        return true
    }
    productNameInput.classList.add("is-invalid");
    productNameInput.classList.remove("is-valid");
    document.getElementById("alertName").classList.replace("d-none" , "d-block");
    
    return false
}

function validPrice(){
    var regex = /^\d{1,10}(\.\d{1,2})?$/
    if(regex.test(productPriceInput.value) == true){
        productPriceInput.classList.add("is-valid");
        productPriceInput.classList.remove("is-invalid");
        document.getElementById("alertPrice").classList.replace("d-block" , "d-none");
        return true
    }
    productPriceInput.classList.add("is-invalid");
    productPriceInput.classList.remove("is-valid");
    document.getElementById("alertPrice").classList.replace("d-none" , "d-block");
    return false
}

function validCategory(){
    var regex = /^(tv|screen|electronics|phone)$/i;
    if(regex.test(productCategoryInput.value) == true){
        productCategoryInput.classList.add("is-valid");
        productCategoryInput.classList.remove("is-invalid");
        document.getElementById("alertcategory").classList.replace("d-block" , "d-none");
        return true
    }
    productCategoryInput.classList.add("is-invalid");
    productCategoryInput.classList.remove("is-valid");
    document.getElementById("alertcategory").classList.replace("d-none" , "d-block");
    return false
}

function validDescription(){
    var regex = /^.{4,}$/im;
    if(regex.test(productDescInput.value) == true){
        productDescInput.classList.add("is-valid");
        productDescInput.classList.remove("is-invalid");
        document.getElementById("alertDesc").classList.replace("d-block" , "d-none");
        return true
    }
    productDescInput.classList.add("is-invalid");
    productDescInput.classList.remove("is-valid");
    document.getElementById("alertDesc").classList.replace("d-none" , "d-block");
    return false
}

function validImage(){
    var regex = /^.{1,}\.(jpg|png|svg|jpeg|avif)$/;
    if(regex.test(productImageInput.value) == true){
        productImageInput.classList.add("is-valid");
        productImageInput.classList.remove("is-invalid");
        document.getElementById("alertImg").classList.replace("d-block" , "d-none");
        return true
    }
    productImageInput.classList.add("is-invalid");
    productImageInput.classList.remove("is-valid");
    document.getElementById("alertImg").classList.replace("d-none" , "d-block");
    return false
}

/******* Add Function *******/
function addProduct(){
    if(validName() && validPrice() && validCategory() && validDescription() && validImage()){
        var product={
            name:productNameInput.value,
            price:productPriceInput.value,
            category:productCategoryInput.value,
            img:productImageInput.files[0]?.name,
            desc:productDescInput.value
        }
        
        
        
        allProduct.push(product);
        
        localStorage.setItem("all product" ,JSON.stringify(allProduct));
        
        clearInput();
        display();

    }


}

/******* Clear Input Function *******/
function clearInput() {
    productNameInput.value = "";
    productPriceInput.value = "";
    productCategoryInput.value = "";
    productImageInput.value = "";
    productDescInput.value = "";

    productNameInput.classList.remove("is-valid");
    productPriceInput.classList.remove("is-valid");
    productCategoryInput.classList.remove("is-valid");
    productImageInput.classList.remove("is-valid");
    productDescInput.classList.remove("is-valid");
}

/******* Display Product in table Function *******/
function display() {
    var cartona = "" ;
    for(var i = 0 ; i < allProduct.length ; i++){
        cartona +=  `
                <tr>
                    <td>${i+1}</td>
                    <td><img src="./images/${allProduct[i].img}" alt="image-product" style="width: 70px;"></td>
                    <td>${allProduct[i].name}</td>
                    <td>${allProduct[i].price}</td>
                    <td>${allProduct[i].category}</td>
                    <td>${allProduct[i].desc}</td>
                    <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button></td>
                    <td><button onclick="preUpdate(${i})" class="btn btn-warning">UpDate</button></td>
                </tr>`
    }
    document.getElementById("tbody").innerHTML = cartona;
}

/******* Delect Product Function *******/
function deleteProduct(index){
    allProduct.splice(index , 1);
    localStorage.setItem("all product" ,JSON.stringify(allProduct));
    display()
}

/******* Search Function *******/
function searchByName(term){
    var cartona = "" ;
    for (var i=0 ; i<allProduct.length ; i++){
        if(allProduct[i].name.toLowerCase().includes(term.toLowerCase().trim())){
            cartona +=  `
            <tr>
                <td>${i+1}</td>
                <td><img src="./images/${allProduct[i].img}"  alt="image-product" style="width: 70px;"></td>
                <td>${allProduct[i].name}</td>
                <td>${allProduct[i].price}</td>
                <td>${allProduct[i].category}</td>
                <td>${allProduct[i].desc}</td>
                <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button></td>
                <td><button onclick="preUpdate(${i})" class="btn btn-warning">UpDate</button></td>
            </tr>`
        }
    }
    document.getElementById("tbody").innerHTML = cartona;

    
}


/******* UpData Function *******/
var main;
function preUpdate(index){
    productNameInput.value = allProduct[index].name;
    productPriceInput.value = allProduct[index].price;
    productCategoryInput.value = allProduct[index].category;
    productDescInput.value = allProduct[index].desc;

    addProductBtn.classList.replace("d-block" , "d-none");
    UpdateProductBtn.classList.replace("d-none" , "d-block");

    main = index;
}

function updateProduct(){
    var product={
        name:productNameInput.value,
        price:productPriceInput.value,
        category:productCategoryInput.value,
        img:"images/image8.jpg",
        desc:productDescInput.value
    }
    allProduct.splice(main , 1 , product);
    localStorage.setItem("all product" ,JSON.stringify(allProduct));
    clearInput();
    display();

    addProductBtn.classList.replace( "d-none" , "d-block");
    UpdateProductBtn.classList.replace("d-block" , "d-none");
}