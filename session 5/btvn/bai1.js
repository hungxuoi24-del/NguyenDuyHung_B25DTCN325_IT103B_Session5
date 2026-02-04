let danhSachSachTra = [];
let quantity;
do{
    quantity = Number(prompt("Bạn muốn trả bao nhiêu cuốn sách: "));
    if(quantity < 0 || !Number.isInteger(quantity)){
        alert("Lỗi! vui lòng nhập lại số lượng sách muốn trả: ");
    }
}while(quantity < 0 || !Number.isInteger(quantity));

for(let i = 0; i < quantity; i++){
    let nameBook = prompt(`Nhập tên sách thứ ${i+1}: `)
    danhSachSachTra.push(nameBook);
}
let tongSach = 0;
for(let i = 0; i < danhSachSachTra.length; i++){
    tongSach++;
}
console.log(`Tổng số sách đã được trả: ${tongSach}`);

for(let i = 0; i < danhSachSachTra.length; i++){
    console.log(`${i+1}. ${danhSachSachTra[i]}`);
}