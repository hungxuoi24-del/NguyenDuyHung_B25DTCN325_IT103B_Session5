let booksld = [];
let booksName = [];
let inventoryQuantity = [];

let quantity;
do{
    quantity = Number(prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?"));
    if(quantity < 0 || !Number.isInteger(quantity)){
        alert("Lỗi! Nhập lại những loại sách cần kiểm tra bổ sung.");
    }
}while(quantity < 0 || !Number.isInteger(quantity));

for(let i = 0; i < quantity; i++){
    let maSach;
    do{
        maSach = prompt(`Nhập mã sách ${i + 1}:`);
        if(maSach === null || maSach.trim() === ""){
            alert("Mã sách không được để trống!")
        }
    }while(maSach === null || maSach.trim() === "");

    let tenSach;
    do{
        tenSach = prompt(`Nhập tên sách ${i + 1}:`);
        if(tenSach === null || tenSach.trim() === ""){
            alert("Tên sách không được để trống!")
        }
    }while(tenSach === null || tenSach.trim() === "");

    let soLuongTon;
    do{
        soLuongTon = Number(prompt(`Số lượng tồn kho hiện tại ${i + 1}:`));
        if(soLuongTon < 0 || !Number.isInteger(soLuongTon)){
            alert("Lỗi! nhập lại số lượng sách tồn kho.");
        }
    }while(soLuongTon < 0 || !Number.isInteger(soLuongTon));

    booksld.push(maSach);
    booksName.push(tenSach);
    inventoryQuantity.push(soLuongTon);
}

let sachBoSung = 0
for(let i = 0; i < inventoryQuantity.length; i++){
    if(inventoryQuantity[i] <= 5){
        sachBoSung++;
    }
}

let sachHetHang = 0;
for(let i = 0; i < inventoryQuantity.length; i++){
    if(inventoryQuantity[i] === 0){
        sachHetHang++
    }
}

console.log(`Tổng số loại sách đang kiểm tra: ${booksName.length}`)
for(let i = 0; i < booksld.length; i++){
    console.log(`Mã sách: ${booksld[i]} - Tên: ${booksName[i]} - Còn: ${inventoryQuantity[i]} bản`)
}
console.log(`Số sách còn tồn kho <= 5 bản: ${sachBoSung} loại`);
console.log(`Các mã sách đã hết hàng: ${sachHetHang} `);
