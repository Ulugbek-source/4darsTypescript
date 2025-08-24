"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function getAll(api) {
    return __awaiter(this, void 0, void 0, function* () {
        const res = yield fetch(api);
        const data = yield res.json();
        return data;
    });
}
let elProductList = document.querySelector('.list');
let elCategoryList = document.querySelector('.category-list');
if (elProductList && elCategoryList) {
    elProductList.innerHTML = 'Loading...';
    elCategoryList.innerHTML = 'Loading...';
}
getAll('https://dummyjson.com/products?limit=100').then(res => getProducts(res));
getAll('https://dummyjson.com/products/categories').then(res => getCategoryProducts(res));
function getProducts(list) {
    if (elProductList)
        elProductList.innerHTML = ``;
    list.products.map((item) => {
        let elItem = document.createElement('li');
        elItem.innerHTML = `
      <div class="w-[350px] rounded-md overflow-hidden bg-amber-200">
        <img class='mb-2' src=${item.images[0]} alt="Product image" width='350' height='200'/>
        <div class='p-2'>
          <h2 class='font-bold text-[22px] mb-[5px]'>${item.title}</h2>
          <p class='font-medium line-clamp-2 mb-[5px]'>${item.description}</p>
          <div class='flex items-center justify-between'>
            <strong>${item.category}</strong>
            <strong>${item.price}</strong>
          </div>
        </div>
      </div>
    `;
        elProductList === null || elProductList === void 0 ? void 0 : elProductList.appendChild(elItem);
    });
}
function getCategoryProducts(list) {
    if (elCategoryList)
        elCategoryList.innerHTML = '';
    list.map((item) => {
        let elButton = document.createElement('button');
        elButton.textContent = item.name;
        elButton.classList =
            'p-2 rounded-md bg-amber-200 text-white duration-300 hover:scale-[1.1] font-semibold cursor-pointer';
        elCategoryList === null || elCategoryList === void 0 ? void 0 : elCategoryList.appendChild(elButton);
        elButton.addEventListener('click', () => {
            if (elProductList)
                elProductList.innerHTML = 'Loading...';
            getAll(`https://dummyjson.com/products/category/${item.slug}`).then(res => getProducts(res));
        });
    });
}
