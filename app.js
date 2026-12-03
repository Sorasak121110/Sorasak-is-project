const cars = [
    {
        name: "Ferrari SF90 Stradale",
        brand: "Ferrari",
        price: 42000000,
        year: 2025,
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Lamborghini Aventador",
        brand: "Lamborghini",
        price: 38000000,
        year: 2024,
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "McLaren 720S",
        brand: "McLaren",
        price: 25000000,
        year: 2024,
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Porsche 911 GT3",
        brand: "Porsche",
        price: 22000000,
        year: 2025,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Ferrari F8 Tributo",
        brand: "Ferrari",
        price: 28000000,
        year: 2024,
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=85"
    },
    {
        name: "Lamborghini Huracan",
        brand: "Lamborghini",
        price: 19000000,
        year: 2023,
        image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=85"
    }
];

const carGrid = document.getElementById("carGrid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const sortPrice = document.getElementById("sortPrice");

function formatPrice(price) {
    return price.toLocaleString("th-TH") + " บาท";
}

function displayCars() {
    let filteredCars = [...cars];

    const search = searchInput.value.toLowerCase();
    const brand = brandFilter.value;
    const sort = sortPrice.value;

    // ระบบค้นหารถยนต์
    filteredCars = filteredCars.filter(car =>
        car.name.toLowerCase().includes(search) ||
        car.brand.toLowerCase().includes(search)
    );

    // ระบบกรองยี่ห้อ
    if (brand !== "all") {
        filteredCars = filteredCars.filter(
            car => car.brand === brand
        );
    }

    // ระบบเรียงราคา
    if (sort === "low") {
        filteredCars.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filteredCars.sort((a, b) => b.price - a.price);
    }

    carGrid.innerHTML = "";

    if (filteredCars.length === 0) {
        carGrid.innerHTML =
            "<p>ไม่พบรถยนต์ที่คุณค้นหา</p>";
        return;
    }

    filteredCars.forEach(car => {
        const card = document.createElement("div");
        card.className = "car-card";

        card.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <div class="car-info">
                <h3>${car.name}</h3>
                <p>แบรนด์: ${car.brand}</p>
                <p>ปีผลิต: ${car.year}</p>
                <p class="price">${formatPrice(car.price)}</p>
                <button type="button">สอบถามรายละเอียด</button>
            </div>
        `;

        card.querySelector("button").addEventListener("click", () => {
            alert(
                "รถยนต์: " + car.name +
                "\nราคา: " + formatPrice(car.price) +
                "\nกรุณาติดต่อ VENOM AUTO เพื่อสอบถามรายละเอียดเพิ่มเติม"
            );
        });

        carGrid.appendChild(card);
    });
}

// เรียกใช้งานระบบต่าง ๆ
searchInput.addEventListener("input", displayCars);
brandFilter.addEventListener("change", displayCars);
sortPrice.addEventListener("change", displayCars);

// แสดงรถยนต์เมื่อเปิดเว็บไซต์
displayCars();
