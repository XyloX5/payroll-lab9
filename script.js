const form = document.getElementById("payrollForm");
const tbody = document.getElementById("payrollTbody");
const msg = document.getElementById("msg");

const empName = document.getElementById("empName");
const hours = document.getElementById("hours");
const rate = document.getElementById("rate");
const tax = document.getElementById("tax");
const otherDed = document.getElementById("otherDed");

const sumEmployees = document.getElementById("sumEmployees");
const sumGross = document.getElementById("sumGross");
const sumDed = document.getElementById("sumDed");
const sumNet = document.getElementById("sumNet");

const resetBtn = document.getElementById("resetBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

let payroll = [];
let editIndex = null;

function peso(n){
  return "₱" + n.toFixed(2);
}

function compute(p){
  const gross = p.hours * p.rate;
  const taxDed = gross * (p.tax / 100);
  const totalDed = taxDed + p.otherDed;
  const net = gross - totalDed;

  return {gross, taxDed, totalDed, net};
}

function renderTable(){
  tbody.innerHTML = "";

  for(let i = 0; i < payroll.length; i++){
    const p = payroll[i];
    const result = compute(p);

    tbody.innerHTML += `
      <tr>
        <td>${i+1}</td>
        <td>${p.name}</td>
        <td>${p.hours}</td>
        <td>${peso(p.rate)}</td>
        <td>${peso(result.gross)}</td>
        <td>${peso(result.taxDed)}</td>
        <td>${peso(p.otherDed)}</td>
        <td>${peso(result.net)}</td>
        <td>
          <button onclick="editRecord(${i})">Edit</button>
          <button onclick="deleteRecord(${i})">Delete</button>
        </td>
      </tr>
    `;
  }

  updateSummary();
}

function updateSummary(){
  let totalGross = 0;
  let totalDed = 0;
  let totalNet = 0;

  for(let i = 0; i < payroll.length; i++){
    const result = compute(payroll[i]);
    totalGross += result.gross;
    totalDed += result.totalDed;
    totalNet += result.net;
  }

  sumEmployees.textContent = payroll.length;
  sumGross.textContent = peso(totalGross);
  sumDed.textContent = peso(totalDed);
  sumNet.textContent = peso(totalNet);
}

form.addEventListener("submit", function(e){
  e.preventDefault();

  const data = {
    name: empName.value.trim(),
    hours: parseFloat(hours.value),
    rate: parseFloat(rate.value),
    tax: parseFloat(tax.value),
    otherDed: parseFloat(otherDed.value)
  };

  if(!data.name || data.hours <= 0 || data.rate <= 0){
    msg.textContent = "Please enter valid data.";
    return;
  }

  if(editIndex === null){
    payroll.push(data);
    msg.textContent = "Payroll added.";
  }else{
    payroll[editIndex] = data;
    msg.textContent = "Payroll updated.";
    editIndex = null;
  }

  form.reset();
  tax.value = 10;
  otherDed.value = 0;

  renderTable();
});

function editRecord(index){
  const p = payroll[index];

  empName.value = p.name;
  hours.value = p.hours;
  rate.value = p.rate;
  tax.value = p.tax;
  otherDed.value = p.otherDed;

  editIndex = index;
  msg.textContent = "Editing record...";
}

function deleteRecord(index){
  payroll.splice(index,1);
  renderTable();
  msg.textContent = "Record deleted.";
}

resetBtn.addEventListener("click", function(){
  form.reset();
  tax.value = 10;
  otherDed.value = 0;
  editIndex = null;
  msg.textContent = "Form cleared.";
});

clearAllBtn.addEventListener("click", function(){
  if(confirm("Clear all records?")){
    payroll = [];
    renderTable();
    msg.textContent = "All records cleared.";
  }
});
