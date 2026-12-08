function capNhatLoiChao() {
    const gioHienTai = new Date().getHours();
    const theLoiChao = document.getElementById('loi-chao');

    if (gioHienTai < 12) {
        theLoiChao.textContent = 'Chào buổi sáng!';
    } else if (gioHienTai < 18) {
        theLoiChao.textContent = 'Chào buổi chiều!';
    } else {
        theLoiChao.textContent = 'Chào buổi tối!';
    }
}

function inToLich(ngay, thang, nam) {
    const doiTuongNgay = new Date(nam, thang - 1, ngay);
    if (
        doiTuongNgay.getFullYear() !== nam ||
        doiTuongNgay.getMonth() !== thang - 1 ||
        doiTuongNgay.getDate() !== ngay
    ) {
        alert('Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.');
        return;
    }

    const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(doiTuongNgay);
    const thuChuanHoa = dinhDangThu.charAt(0).toUpperCase() + dinhDangThu.slice(1);

    document.getElementById('hien-thi-nam').textContent = nam;
    document.getElementById('hien-thi-thang').textContent = 'Tháng ' + thang;
    document.getElementById('hien-thi-ngay').textContent = ngay;
    document.getElementById('hien-thi-thu').textContent = thuChuanHoa;
}

document.addEventListener('DOMContentLoaded', function () {
    capNhatLoiChao();

    const homNay = new Date();
    const ngayMacDinh = homNay.getDate();
    const thangMacDinh = homNay.getMonth() + 1;
    const namMacDinh = homNay.getFullYear();

    document.getElementById('input-ngay').value = ngayMacDinh;
    document.getElementById('input-thang').value = thangMacDinh;
    document.getElementById('input-nam').value = namMacDinh;
    inToLich(ngayMacDinh, thangMacDinh, namMacDinh);

    const formLich = document.getElementById('formlich');
    formLich.addEventListener('submit', function (event) {
        event.preventDefault();
        const ngay = parseInt(document.getElementById('input-ngay').value, 10);
        const thang = parseInt(document.getElementById('input-thang').value, 10);
        const nam = parseInt(document.getElementById('input-nam').value, 10);

        inToLich(ngay, thang, nam);
    });
});