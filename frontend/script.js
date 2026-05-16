const balance = document.getElementById('balance');
const moneyPlus = document.getElementById('money-plus');
const moneyMinus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const type = document.getElementById('type');

let transactions =
JSON.parse(localStorage.getItem('transactions')) || [];

function addTransactionDOM(transaction,index){

  const sign =
  transaction.amount < 0 ? 'minus' : 'plus';

  const item = document.createElement('li');

  item.classList.add(sign);

  item.innerHTML = `
    <span>${transaction.text}</span>

    <div>
      ₹${Math.abs(transaction.amount)}

      <button
      class="delete-btn"
      onclick="removeTransaction(${index})">
      X
      </button>
    </div>
  `;

  list.appendChild(item);
}

function updateValues(){

  const amounts =
  transactions.map(transaction => transaction.amount);

  const total =
  amounts.reduce((acc,item)=>(acc+=item),0).toFixed(2);

  const income =
  amounts
  .filter(item => item > 0)
  .reduce((acc,item)=>(acc+=item),0)
  .toFixed(2);

  const expense =
  (
    amounts
    .filter(item => item < 0)
    .reduce((acc,item)=>(acc+=item),0) * -1
  ).toFixed(2);

  balance.innerText = `₹${total}`;
  moneyPlus.innerText = `₹${income}`;
  moneyMinus.innerText = `₹${expense}`;
}

function updateLocalStorage(){
  localStorage.setItem(
    'transactions',
    JSON.stringify(transactions)
  );
}

function init(){

  list.innerHTML = '';

  transactions.forEach(addTransactionDOM);

  updateValues();
}

function addTransaction(e){

  e.preventDefault();

  if(
    text.value.trim() === '' ||
    amount.value.trim() === ''
  ){
    alert('Please enter details');
  }else{

    let transactionAmount =
    +amount.value;

    if(type.value === 'expense'){
      transactionAmount =
      -Math.abs(transactionAmount);
    }

    const transaction = {
      text:text.value,
      amount:transactionAmount
    };

    transactions.push(transaction);

    init();
    updateLocalStorage();

    text.value = '';
    amount.value = '';
  }
}

function removeTransaction(index){

  transactions.splice(index,1);

  init();
  updateLocalStorage();
}

form.addEventListener('submit',addTransaction);

init();