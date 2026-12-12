const wonders = [
    {
        id: 1,
        name: 'Vịnh Hạ Long',
        description: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
        image: 'images/1-vinh-ha-long.jpg'
    },
    {
        id: 2,
        name: 'Hang Sơn Đoòng',
        description: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
        image: 'images/2-son-doong.jpg'
    },
    {
        id: 3,
        name: 'Thác Bản Giốc',
        description: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
        image: 'images/3-thac-ban-gioc.jpg'
    },
    {
        id: 4,
        name: 'Fansipan',
        description: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
        image: 'images/4-fansipan.jpg'
    },
    {
        id: 5,
        name: 'Đồng bằng sông Cửu Long',
        description: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
        image: 'images/5-mekong.jpg'
    },
    {
        id: 6,
        name: 'Động Phong Nha',
        description: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
        image: 'images/6-phong-nha.jpg'
    }
];

function renderWonders() {
    const gridEl = document.getElementById('wonders-list');

    const htmlContent = wonders.map(function (item) {
        return `
            <article class="wonder-card">
                <img src="${item.image}" alt="${item.name}">
                <div class="card-body">
                    <h2>${item.id}. ${item.name}</h2>
                    <p>${item.description}</p>
                </div>
            </article>
        `;
    }).join('');

    gridEl.innerHTML = htmlContent;
}
document.addEventListener('DOMContentLoaded', renderWonders);