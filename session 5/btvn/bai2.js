let danhSachTraMuon = [];
let quantity;

do{
    quantity = Number(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn: "));
    if(quantity < 0 || !Number.isInteger(quantity)){
        alert("Lỗi! Nhập lại số cuốn sách bị trả muộn.");
    }
}while(quantity < 0 || !Number.isInteger(quantity));
for(let i = 0; i < quantity; i++){
    let nameBook = prompt(` Nhập tên cuốn sách thứ ${i + 1}`)
    danhSachTraMuon.push(nameBook);
}

tongSach = 0;
for(let i = 0; i < danhSachTraMuon.length; i++){
    tongSach++;
}
console.log(`Tổng số sách bị trả muộn: ${tongSach}`);

console.log("Danh sách sách bị trả muộn: ");
for(let i = 0; i < danhSachTraMuon.length; i++){
    console.log(`${i + 1}.${danhSachTraMuon[i]}`);
}

let sachTenDai = 0;
for(let i = 0; i < danhSachTraMuon.length; i++){
    if(danhSachTraMuon[i].length > 20){
        sachTenDai++;
    }
}
console.log(`Số lượng sách có tên dài hơn 20 ký tự: ${sachTenDai}`);
