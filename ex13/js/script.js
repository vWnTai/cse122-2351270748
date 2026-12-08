function layDuongDanAnhSo(chuSo) {
    return 'images/0' + chuSo + '.gif';
}


function capNhatLoiChao(gio) {
    const theLoiChao = document.getElementById('loi-chao');

    if (gio < 12) {
        theLoiChao.textContent = 'Chào buổi sáng!';
    } else if (gio < 18) {
        theLoiChao.textContent = 'Chào buổi chiều!';
    } else {
        theLoiChao.textContent = 'Chào buổi tối!';
    }
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    const gioChuc = Math.floor(gio / 10);
    const gioDonVi = gio % 10;

    const phutChuc = Math.floor(phut / 10);
    const phutDonVi = phut % 10;

    const giayChuc = Math.floor(giay / 10);
    const giayDonVi = giay % 10;

    document.getElementById('gio-chuc').src = layDuongDanAnhSo(gioChuc);
    document.getElementById('gio-donvi').src = layDuongDanAnhSo(gioDonVi);

    document.getElementById('phut-chuc').src = layDuongDanAnhSo(phutChuc);
    document.getElementById('phut-donvi').src = layDuongDanAnhSo(phutDonVi);

    document.getElementById('giay-chuc').src = layDuongDanAnhSo(giayChuc);
    document.getElementById('giay-donvi').src = layDuongDanAnhSo(giayDonVi);

    capNhatLoiChao(gio);
}

capNhat();

setInterval(capNhat, 1000);