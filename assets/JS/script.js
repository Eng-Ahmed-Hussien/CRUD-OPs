// ================== Selectors ==================
const title = document.querySelector('#title');
const price = document.querySelector('#price');
const taxes = document.querySelector('#taxes');
const ads = document.querySelector('#ads');
const discount = document.querySelector('#discount');
const total = document.querySelector('#total');
const count = document.querySelector('#count');
const category = document.querySelector('#category');
const submit = document.querySelector('#submit');
const tbody = document.querySelector('#tbody');
const deleteAllContainer = document.querySelector('#deleteAll');
const searchInput = document.querySelector('#search');

let mood = 'Create'; // Create / Update
let moodSearch = 'title'; // title / category
let tmpIndex; // for update

// ================== Get Total ==================
const getTotal = () => {
  if (price.value) {
    const result =
      (+price.value || 0) +
      (+taxes.value || 0) +
      (+ads.value || 0) -
      (+discount.value || 0);

    total.textContent = `Total: ${result}`;
    total.classList.replace('bg-warning', 'bg-danger');
    total.classList.add('text-white', 'fw-bold');
  } else {
    total.textContent = 'Total: 0';
    total.classList.replace('bg-danger', 'bg-warning');
  }
};

// ================== LocalStorage ==================
let data = JSON.parse(localStorage.getItem('product')) || [];

// ================== Create / Update ==================
submit.addEventListener('click', () => {
  const product = {
    title: title.value.trim().toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    count: count.value,
    total: total.textContent.replace('Total: ', ''),
    category: category.value.trim().toLowerCase(),
  };

  if (title.value.trim()) {
    if (mood === 'Create') {
      if (product.count > 1) {
        for (let i = 0; i < product.count; i++) data.push(product);
      } else {
        data.push(product);
      }
    } else {
      data[tmpIndex] = product;
      mood = 'Create';
      submit.innerHTML = `<i class="fas fa-plus-circle"></i> Create`;
      count.classList.remove('d-none');
    }
    saveData();
    clearInputs();
    showData();
  }
});

// ================== Clear Inputs ==================
const clearInputs = () => {
  [title, price, taxes, ads, discount, count, category].forEach(
    (input) => (input.value = '')
  );
  getTotal();
};

// ================== Save to LocalStorage ==================
const saveData = () => localStorage.setItem('product', JSON.stringify(data));

// ================== Show Data ==================
function showData(filteredData = data) {
  let table = '';
  for (let i = 0; i < filteredData.length; i++) {
    table += productRow(filteredData[i], i);
  }
  tbody.innerHTML = table;

  // Show delete all button
  if (filteredData.length > 0) {
    deleteAllContainer.innerHTML = `
      <button class="btn btn-danger w-100" onclick="deleteAll()">
        <i class="fas fa-trash"></i> Delete All (${filteredData.length})
      </button>
    `;
  } else {
    deleteAllContainer.innerHTML = '';
  }
}

showData();

// ================== Delete One ==================
const deleteProduct = (i) => {
  data.splice(i, 1);
  saveData();
  showData();
};

// ================== Delete All ==================
const deleteAll = () => {
  data = [];
  localStorage.removeItem('product');
  showData();
};

// ================== Update ==================
const updateData = (i) => {
  const item = data[i];
  title.value = item.title;
  price.value = item.price;
  taxes.value = item.taxes;
  ads.value = item.ads;
  discount.value = item.discount;
  category.value = item.category;

  getTotal();
  count.classList.add('d-none');
  submit.innerHTML = `<i class="fas fa-sync-alt"></i> Update`;
  mood = 'Update';
  tmpIndex = i;

  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// ================== Search Mode ==================
const getSearch = (id) => {
  moodSearch = id === 'searchTitle' ? 'title' : 'category';
  searchInput.placeholder = `Search by ${moodSearch}...`;
  searchInput.focus();
  searchInput.value = '';
  showData();
};

// ================== Search Data ==================
const searchData = (value) => {
  const filtered = data.filter((item) =>
    item[moodSearch].toLowerCase().includes(value.toLowerCase())
  );

  showData(filtered);
};

// ================== Product Row Template ==================
function productRow(item, i) {
  return `
    <tr>
      <td>${i + 1}</td>
      <td class="text-capitalize">${item.title}</td>
      <td>${item.price}</td>
      <td>${item.taxes}</td>
      <td>${item.ads}</td>
      <td>${item.discount}</td>
      <td class="fw-bold text-success">${item.total}</td>
      <td>${item.count || 1}</td>
      <td class="text-capitalize">${item.category}</td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="updateData(${i})" title="Edit">
          <i class="fas fa-edit"></i>
        </button>
      </td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="deleteProduct(${i})" title="Delete">
          <i class="fas fa-trash-alt"></i>
        </button>
      </td>
    </tr>
  `;
}
