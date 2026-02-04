let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

let choice;
do{
    prompt(`===QUẢN LÝ THƯ VIỆN 4.0 ===
        1. Xem danh sách
        2. Thêm sách
        3. Mượn sách (Xóa)
        4. Cập nhật tên sách
        5. Sắp xếp A-Z
        0. Thoát
        Nhập lựa chọn của bạn:`
    )
    switch(choice){
        case "1":
            alert(`Danh sách hiện có trong kho: ${books.length} cuốn`)
            for(let i = 0; i < books.length; i++){
                alert(`${i + 1}. ${books[i]}`);
            }
            break;
            
        case "2":
            let newBook = prompt("Nhập tên sách mới: ");
            if(newBook){
                books.push(newBook);
                alert("Đã thêm thành công");
            }
            break;

        case "3":
            let nameBook = prompt("Nhập tên sách muốn mượn: ");
            if(!books.includes(nameBook)){
                alert("Không có sách này trong kho.");
            }else{
                let index = books.indexOf(nameBook);
                books.splice(index, 1);
                alert(`Đã cho mượn sách ${nameBook}`);
            }
            break;

        case "4":
            let oldBook = prompt("Nhập tên sách cần sửa: ");
            if(!books.includes(oldBook)){
                alert("Không tìm thấy sách!");
            }else{
                let index = books.indexOf(oldBook);
                let newName = prompt("Nhập tên sách mới: ");
                books[index] = newName;
                alert("Cập nhập thành công.");
            }
            break;

        case "5":
            books.sort();
            alert("Đã sắp xếp lại danh danh theo thứ tự bảng chữ cái");
            break;

        case "0":
            alert("Thoát chương trình.")
            break;
            
        default:
            alert("Lựa chọn không hợp lệ!")
    }
}while(choice !== "0");