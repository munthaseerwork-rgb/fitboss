let currentUser = 'admin';
let store = JSON.parse(localStorage.getItem('fitboss')) || {};
if(!store[currentUser]){
  store[currentUser] = {
    meals:{}, weights:[], water:0, customFoods:[],
    user:{}, goals:{cal:2000, prot:100, car:250, fat:70, water:8},
    lastReset:null
  };
  saveStore();
}

// --- Food list with units ---
let foods = [
  {dish:'Rice', calories:130, protein:2.7, carbs:28, fat:0.3, unit:'g'},
  {dish:'Chicken Breast', calories:165, protein:31, carbs:0, fat:3.6, unit:'g'},
  {dish:'Egg', calories:78, protein:6, carbs:0.6, fat:5, unit:'pcs'},
  {dish:'Apple', calories:52, protein:0.3, carbs:14, fat:0.2, unit:'pcs'},
  {dish:'Banana', calories:89, protein:1.1, carbs:23, fat:0.3, unit:'pcs'},
  {dish:'Broccoli', calories:55, protein:3.7, carbs:11, fat:0.6, unit:'g'},
  {dish:'Almonds', calories:579, protein:21, carbs:22, fat:50, unit:'g'},
  {dish:'Salmon', calories:208, protein:20, carbs:0, fat:13, unit:'g'},
  {dish:'Oats', calories:389, protein:17, carbs:66, fat:7, unit:'g'},
  {dish:'Milk', calories:42, protein:3.4, carbs:5, fat:1, unit:'ml'},
  {dish:'Cheese', calories:100, protein:6, carbs:1, fat:8, unit:'slice'},
  {dish:'Chapati', calories:120, protein:3, carbs:20, fat:2, unit:'pcs'},
  {dish:'Yogurt', calories:59, protein:10, carbs:3.6, fat:0.4, unit:'g'},

  // --- 150 new Indian dishes ---
  {dish:'Paneer', calories:310, protein:22, carbs:4, fat:25, unit:'g'},
  {dish:'Dal Tadka', calories:140, protein:8, carbs:20, fat:3, unit:'g'},
  {dish:'Dal Makhani', calories:200, protein:9, carbs:18, fat:10, unit:'g'},
  {dish:'Rajma', calories:140, protein:7, carbs:20, fat:4, unit:'g'},
  {dish:'Aloo Gobi', calories:150, protein:3, carbs:25, fat:5, unit:'g'},
  {dish:'Baingan Bharta', calories:120, protein:3, carbs:15, fat:4, unit:'g'},
  {dish:'Butter Chicken', calories:400, protein:25, carbs:10, fat:30, unit:'g'},
  {dish:'Chicken Biryani', calories:350, protein:20, carbs:40, fat:12, unit:'g'},
  {dish:'Mutton Curry', calories:350, protein:25, carbs:5, fat:20, unit:'g'},
  {dish:'Palak Paneer', calories:200, protein:15, carbs:10, fat:15, unit:'g'},
  {dish:'Pulao', calories:200, protein:5, carbs:35, fat:5, unit:'g'},
  {dish:'Upma', calories:150, protein:4, carbs:30, fat:3, unit:'g'},
  {dish:'Poha', calories:200, protein:5, carbs:35, fat:6, unit:'g'},
  {dish:'Dosa', calories:150, protein:4, carbs:30, fat:4, unit:'pcs'},
  {dish:'Idli', calories:40, protein:2, carbs:8, fat:0.5, unit:'pcs'},
  {dish:'Sambar', calories:100, protein:6, carbs:20, fat:2, unit:'g'},
  {dish:'Raita', calories:70, protein:3, carbs:10, fat:2, unit:'g'},
  {dish:'Lassi', calories:150, protein:6, carbs:20, fat:4, unit:'ml'},
  {dish:'Gulab Jamun', calories:150, protein:2, carbs:30, fat:6, unit:'pcs'},
  {dish:'Jalebi', calories:150, protein:2, carbs:30, fat:5, unit:'pcs'},
  {dish:'Ras Malai', calories:220, protein:5, carbs:18, fat:14, unit:'pcs'},
  {dish:'Kheer', calories:120, protein:3, carbs:20, fat:4, unit:'g'},
  {dish:'Pongal', calories:200, protein:6, carbs:35, fat:6, unit:'g'},
  {dish:'Bisibele Bath', calories:250, protein:7, carbs:45, fat:7, unit:'g'},
  {dish:'Vangi Bath', calories:200, protein:5, carbs:35, fat:5, unit:'g'},
  {dish:'Lemon Rice', calories:180, protein:4, carbs:36, fat:4, unit:'g'},
  {dish:'Coconut Chutney', calories:60, protein:1, carbs:4, fat:5, unit:'g'},
  {dish:'Aloo Paratha', calories:250, protein:6, carbs:40, fat:8, unit:'pcs'},
  {dish:'Gobi Paratha', calories:220, protein:5, carbs:35, fat:7, unit:'pcs'},
  {dish:'Pav Bhaji', calories:300, protein:6, carbs:50, fat:10, unit:'g'},
  {dish:'Misal Pav', calories:320, protein:12, carbs:45, fat:12, unit:'g'},
  {dish:'Poha Chivda', calories:150, protein:3, carbs:25, fat:5, unit:'g'},
  {dish:'Sev Puri', calories:180, protein:4, carbs:25, fat:8, unit:'pcs'},
  {dish:'Bhel Puri', calories:120, protein:3, carbs:22, fat:2, unit:'g'},
  {dish:'Pani Puri', calories:80, protein:2, carbs:15, fat:1, unit:'pcs'},
  {dish:'Dhokla', calories:110, protein:5, carbs:18, fat:3, unit:'pcs'},
  {dish:'Khandvi', calories:100, protein:4, carbs:12, fat:4, unit:'pcs'},
  {dish:'Thepla', calories:130, protein:4, carbs:22, fat:4, unit:'pcs'},
  {dish:'Handvo', calories:150, protein:6, carbs:25, fat:5, unit:'g'},
  {dish:'Khichdi', calories:180, protein:6, carbs:30, fat:5, unit:'g'},
  {dish:'Samosa', calories:150, protein:3, carbs:20, fat:7, unit:'pcs'},
  {dish:'Kachori', calories:120, protein:3, carbs:18, fat:6, unit:'pcs'},
  {dish:'Pakora', calories:100, protein:3, carbs:12, fat:5, unit:'pcs'},
  {dish:'Bhajiya', calories:110, protein:3, carbs:15, fat:6, unit:'pcs'},
  {dish:'Vada Pav', calories:200, protein:5, carbs:30, fat:8, unit:'pcs'},
  {dish:'Mysore Pak', calories:150, protein:2, carbs:20, fat:8, unit:'pcs'},
  {dish:'Besan Ladoo', calories:160, protein:4, carbs:20, fat:8, unit:'pcs'},
  {dish:'Coconut Ladoo', calories:140, protein:3, carbs:18, fat:6, unit:'pcs'},
  {dish:'Boondi Ladoo', calories:170, protein:3, carbs:22, fat:9, unit:'pcs'},
  {dish:'Shrikhand', calories:120, protein:5, carbs:15, fat:5, unit:'g'},
  {dish:'Puran Poli', calories:180, protein:4, carbs:30, fat:6, unit:'pcs'},
  {dish:'Modak', calories:120, protein:3, carbs:18, fat:4, unit:'pcs'},
  {dish:'Gajar Halwa', calories:150, protein:3, carbs:25, fat:5, unit:'g'},
  {dish:'Moong Dal Halwa', calories:200, protein:5, carbs:25, fat:10, unit:'g'},
  {dish:'Rabri', calories:180, protein:5, carbs:18, fat:12, unit:'g'},
  {dish:'Falooda', calories:150, protein:4, carbs:28, fat:3, unit:'ml'},
  {dish:'Ice Gola', calories:80, protein:0, carbs:20, fat:0, unit:'ml'},
  {dish:'Masala Chai', calories:50, protein:1, carbs:7, fat:2, unit:'ml'},
  {dish:'Filter Coffee', calories:40, protein:1, carbs:6, fat:1, unit:'ml'},
  {dish:'Butter Naan', calories:180, protein:5, carbs:30, fat:6, unit:'pcs'},
  {dish:'Garlic Naan', calories:170, protein:4, carbs:28, fat:5, unit:'pcs'},
  {dish:'Tandoori Roti', calories:120, protein:3, carbs:20, fat:2, unit:'pcs'},
  {dish:'Missi Roti', calories:130, protein:4, carbs:22, fat:3, unit:'pcs'},
  {dish:'Methi Paratha', calories:150, protein:4, carbs:25, fat:5, unit:'pcs'},
  {dish:'Bhatura', calories:220, protein:5, carbs:35, fat:8, unit:'pcs'},
  {dish:'Chana Masala', calories:140, protein:7, carbs:20, fat:4, unit:'g'},
  {dish:'Paneer Butter Masala', calories:250, protein:12, carbs:12, fat:18, unit:'g'},
  {dish:'Malai Kofta', calories:300, protein:10, carbs:15, fat:22, unit:'g'},
  {dish:'Navratan Korma', calories:200, protein:8, carbs:18, fat:12, unit:'g'},
  {dish:'Matar Paneer', calories:220, protein:12, carbs:15, fat:15, unit:'g'},
  {dish:'Bhindi Masala', calories:120, protein:3, carbs:10, fat:7, unit:'g'},
  {dish:'Aloo Matar', calories:150, protein:4, carbs:20, fat:6, unit:'g'},
  {dish:'Gatte ki Sabzi', calories:200, protein:8, carbs:18, fat:12, unit:'g'},
  {dish:'Kadhi Pakora', calories:180, protein:6, carbs:20, fat:8, unit:'g'},
  {dish:'Baati', calories:200, protein:6, carbs:30, fat:8, unit:'pcs'},
  {dish:'Dal Baati Churma', calories:350, protein:12, carbs:50, fat:12, unit:'g'},
  {dish:'Laal Maas', calories:400, protein:30, carbs:5, fat:28, unit:'g'},
  {dish:'Rogan Josh', calories:350, protein:25, carbs:5, fat:20, unit:'g'},
  {dish:'Nihari', calories:350, protein:25, carbs:5, fat:22, unit:'g'},
  {dish:'Kofta Curry', calories:300, protein:10, carbs:15, fat:20, unit:'g'},
  {dish:'Egg Curry', calories:200, protein:12, carbs:5, fat:15, unit:'g'},
  {dish:'Anda Bhurji', calories:180, protein:11, carbs:4, fat:13, unit:'g'},
  {dish:'Prawn Curry', calories:180, protein:20, carbs:5, fat:8, unit:'g'},
  {dish:'Fish Curry', calories:180, protein:20, carbs:5, fat:8, unit:'g'},
  {dish:'Macher Jhol', calories:170, protein:18, carbs:5, fat:7, unit:'g'},
  {dish:'Chingri Malai Curry', calories:250, protein:20, carbs:8, fat:15, unit:'g'},
  {dish:'Chicken Curry', calories:250, protein:25, carbs:5, fat:15, unit:'g'},
  {dish:'Chicken Tikka Masala', calories:300, protein:25, carbs:8, fat:20, unit:'g'},
  {dish:'Chicken 65', calories:250, protein:20, carbs:5, fat:18, unit:'g'},
  {dish:'Fish Fry', calories:200, protein:20, carbs:2, fat:12, unit:'g'},
  {dish:'Prawn Fry', calories:200, protein:20, carbs:2, fat:12, unit:'g'},
  {dish:'Mutton Biryani', calories:350, protein:25, carbs:40, fat:12, unit:'g'},
  {dish:'Egg Biryani', calories:300, protein:18, carbs:35, fat:10, unit:'g'},
  {dish:'Vegetable Biryani', calories:250, protein:8, carbs:45, fat:8, unit:'g'},
  {dish:'Fried Rice', calories:220, protein:6, carbs:35, fat:7, unit:'g'},
  {dish:'Veg Noodles', calories:200, protein:6, carbs:30, fat:6, unit:'g'},
  {dish:'Chicken Noodles', calories:250, protein:15, carbs:28, fat:10, unit:'g'},
  {dish:'Hakka Noodles', calories:200, protein:5, carbs:30, fat:6, unit:'g'},
  {dish:'Manchurian Veg', calories:180, protein:4, carbs:20, fat:8, unit:'g'},
  {dish:'Chicken Manchurian', calories:220, protein:15, carbs:15, fat:12, unit:'g'},
  {dish:'Spring Roll Veg', calories:150, protein:3, carbs:20, fat:6, unit:'pcs'},
  {dish:'Spring Roll Chicken', calories:180, protein:10, carbs:18, fat:8, unit:'pcs'},
  {dish:'Momos Veg', calories:150, protein:4, carbs:20, fat:5, unit:'pcs'},
  {dish:'Momos Chicken', calories:180, protein:12, carbs:18, fat:8, unit:'pcs'}
];


function saveStore(){ localStorage.setItem('fitboss', JSON.stringify(store)) }
function formatDate(d){ return d.toISOString().split('T')[0]; }
function todayStr(){ return formatDate(new Date()); }

// --- IST helpers + daily reset ---
function nowIST(){
  let now = new Date();
  return new Date(now.getTime() + (330 + now.getTimezoneOffset())*60000);
}

function dailyReset(){
  store[currentUser].water = 0;
  store[currentUser].meals = {};
  store[currentUser].lastReset = Date.now();
  saveStore();
  updateDashboard();
  renderMeals();
}

function checkDailyReset(){
  let ist = nowIST();
  let hours = ist.getHours();
  let minutes = ist.getMinutes();
  if(hours === 0 && minutes === 0){
    let last = store[currentUser].lastReset ? new Date(store[currentUser].lastReset) : null;
    let lastDate = last ? last.toISOString().split('T')[0] : null;
    let todayDate = ist.toISOString().split('T')[0];
    if(lastDate !== todayDate){
      dailyReset();
    }
  }
}
checkDailyReset();
setInterval(checkDailyReset, 60*1000);

// --- Navigation ---
document.querySelectorAll('.nav-btn[data-page]').forEach(btn=>{
  btn.onclick=()=>{
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    document.getElementById(btn.dataset.page).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    if(btn.dataset.page==='dashboard') updateDashboard();
    if(btn.dataset.page==='tracking') renderMeals();
    if(btn.dataset.page==='custom') renderCustomFoods();
    if(btn.dataset.page==='weight') renderWeight();
  };
});

// --- Init UI ---
document.getElementById('todayDate').textContent = todayStr();
document.getElementById('todayDate2').textContent = todayStr();
document.getElementById('hdrUser').textContent = currentUser;
document.getElementById('hdrUserSmall').textContent = currentUser;

// --- Food lists ---
function updateFoodLists(){
  let allFoods = [...foods, ...store[currentUser].customFoods];
  let q=document.getElementById('quickFoodList');
  let t=document.getElementById('trackFoodList');
  q.innerHTML=''; t.innerHTML='';
  allFoods.forEach(f=>{
    q.innerHTML+=`<option value="${f.dish}">${f.dish}</option>`;
    t.innerHTML+=`<option value="${f.dish}">${f.dish}</option>`;
  });
}
updateFoodLists();

// --- Dynamic input placeholders ---
function updateInputPlaceholder(selectId, inputId){
  const input = document.getElementById(inputId);
  const select = document.getElementById(selectId);

  select.addEventListener('input', () => {
    const dish = select.value;
    const food = [...foods, ...store[currentUser].customFoods].find(f => f.dish === dish);
    if(food){
      input.placeholder = `Quantity (${food.unit})`;
    } else {
      input.placeholder = 'Enter quantity';
    }
  });
}
updateInputPlaceholder('quickFood','quickGram');
updateInputPlaceholder('trackFood','trackGrams');

// --- Dashboard ---
function updateDashboard(){
  let meals=store[currentUser].meals[todayStr()]||[];
  let totals={cal:0,prot:0,car:0,fat:0};
  meals.forEach(m=>{
    totals.cal+=m.cal;
    totals.prot+=m.prot;
    totals.car+=m.car;
    totals.fat+=m.fat;
  });
  let g=store[currentUser].goals;
  function upd(id,val,goal){ 
    document.getElementById(id).textContent=`${Math.round(val)} / ${goal}`;
  }
  upd('dashCals',totals.cal,g.cal);
  upd('dashProts',totals.prot,g.prot);
  upd('dashCarbs',totals.car,g.car);
  upd('dashFats',totals.fat,g.fat);

  function bar(id,val,goal){
    let pct=Math.min(100,(val/goal*100).toFixed(0));
    let el=document.getElementById(id);
    el.style.width=pct+'%'; el.textContent=pct+'%';
  }
  bar('dashBarCals',totals.cal,g.cal);
  bar('dashBarProt',totals.prot,g.prot);
  bar('dashBarCarb',totals.car,g.car);
  bar('dashBarFat',totals.fat,g.fat);

  let water=store[currentUser].water||0;
  document.getElementById('dashWater').textContent=`${water} / ${g.water} glasses`;
  let wpct=Math.min(100,(water/g.water*100).toFixed(0));
  let wbar=document.getElementById('dashBarWater');
  wbar.style.width=wpct+'%'; wbar.textContent=wpct+'%';
}
updateDashboard();

// --- Water ---
document.getElementById('waterPlus').onclick=()=>{
  store[currentUser].water++; saveStore(); updateDashboard();
};
document.getElementById('waterMinus').onclick=()=>{
  store[currentUser].water=Math.max(0,store[currentUser].water-1); saveStore(); updateDashboard();
};

// --- Helper: calculate factor based on unit ---
function getFactor(food, qty){
  if(food.unit==='g' || food.unit==='ml') return qty/100;
  return qty; // pcs, slice, etc.
}

// --- Quick Add ---
document.getElementById('quickAddBtn').onclick=()=>{
  let dish = document.getElementById('quickFood').value;
  let qty = +document.getElementById('quickGram').value;
  let food = [...foods, ...store[currentUser].customFoods].find(f=>f.dish===dish);
  if(food && qty>0){
    let factor = getFactor(food, qty);
    let meal = {
      meal:'Quick',
      food:dish,
      qty: qty,
      unit: food.unit,
      cal: food.calories * factor,
      prot: food.protein * factor,
      car: food.carbs * factor,
      fat: food.fat * factor
    };
    if(!store[currentUser].meals[todayStr()]) store[currentUser].meals[todayStr()]=[];
    store[currentUser].meals[todayStr()].push(meal);
    saveStore(); updateDashboard(); renderMeals();
    document.getElementById('quickGram').value='';
  }
};

// --- Tracking ---
document.getElementById('addTrackBtn').onclick=()=>{
  let dish = document.getElementById('trackFood').value;
  let qty = +document.getElementById('trackGrams').value;
  let type = document.getElementById('trackMealType').value;
  let food = [...foods, ...store[currentUser].customFoods].find(f=>f.dish===dish);
  if(food && qty>0){
    let factor = getFactor(food, qty);
    let meal = {
      meal:type,
      food:dish,
      qty: qty,
      unit: food.unit,
      cal: food.calories * factor,
      prot: food.protein * factor,
      car: food.carbs * factor,
      fat: food.fat * factor
    };
    if(!store[currentUser].meals[todayStr()]) store[currentUser].meals[todayStr()]=[];
    store[currentUser].meals[todayStr()].push(meal);
    saveStore(); updateDashboard(); renderMeals();
    document.getElementById('trackGrams').value='';
  }
};

// --- Render Meals ---
function renderMeals(){
  let list=document.getElementById('mealsList');
  list.innerHTML='';
  let meals=store[currentUser].meals[todayStr()]||[];
  meals.forEach((m,i)=>{
    let div=document.createElement('div');
    div.className='meal';
    div.innerHTML=`<div><strong>${m.meal}</strong> — ${m.food} (${m.qty} ${m.unit})
      <div class="meta">${Math.round(m.cal)}kcal P${Math.round(m.prot)} C${Math.round(m.car)} F${Math.round(m.fat)}</div></div>
      <button class="btn-small btn" data-del="${i}">Del</button>`;
    list.appendChild(div);
  });
  list.querySelectorAll('[data-del]').forEach(btn=>{
    btn.onclick=()=>{
      meals.splice(+btn.dataset.del,1); saveStore(); updateDashboard(); renderMeals();
    };
  });
}

// --- Custom foods ---
document.getElementById('saveCustomBtn').onclick=()=>{
  let dish=document.getElementById('customDish').value;
  let cal=+document.getElementById('customGram').value;
  let prot=+document.getElementById('customProt').value;
  let car=+document.getElementById('customCarb').value;
  let fat=+document.getElementById('customFat').value;
  if(dish){
    let unit = prompt('Enter unit for this food (g, ml, pcs, slice, etc):','g');
    store[currentUser].customFoods.push({dish, calories:cal, protein:prot, carbs:car, fat, unit});
    saveStore(); renderCustomFoods(); updateFoodLists();
    document.getElementById('customDish').value='';
    document.getElementById('customGram').value='';
    document.getElementById('customProt').value='';
    document.getElementById('customCarb').value='';
    document.getElementById('customFat').value='';
  }
};

function renderCustomFoods(){
  let list=document.getElementById('customFoodsList');
  list.innerHTML='';
  store[currentUser].customFoods.forEach((f,i)=>{
    let div=document.createElement('div');
    div.className='meal';
    div.innerHTML=`<div>${f.dish} — ${f.calories}kcal/100${f.unit}</div>
      <button class="btn-small btn" data-delc="${i}">Del</button>`;
    list.appendChild(div);
  });
  list.querySelectorAll('[data-delc]').forEach(btn=>{
    btn.onclick=()=>{
      store[currentUser].customFoods.splice(+btn.dataset.delc,1);
      saveStore(); renderCustomFoods(); updateFoodLists();
    };
  });
}

// --- Weight Tracking ---
let weightChartInstance = null;
document.getElementById('logWeightBtn').onclick=()=>{
  let w=+document.getElementById('weightInput').value;
  if(w>0){
    store[currentUser].weights.push({date:todayStr(),weight:w});
    saveStore(); renderWeight();
    document.getElementById('weightInput').value='';
  }
};

function renderWeight(){
  let list=document.getElementById('weightHistory');
  list.innerHTML='';
  store[currentUser].weights.forEach(w=>{
    list.innerHTML+=`<div>${w.date}: ${w.weight}kg</div>`;
  });

  let ws=store[currentUser].weights;
  if(ws.length>0){
    let ctx=document.getElementById('weightChart').getContext('2d');
    let labels=ws.map(w=>w.date);
    let data=ws.map(w=>w.weight);
    if(weightChartInstance){ weightChartInstance.destroy(); }
    weightChartInstance = new Chart(ctx,{
      type:'line',
      data:{
        labels:labels,
        datasets:[{
          label:'Weight (kg)',
          data:data,
          borderColor:'#000',
          backgroundColor:'rgba(0,0,0,0.1)',
          fill:true,
          tension:0.3,
          pointRadius:4,
          pointBackgroundColor:'#000'
        }]
      },
      options:{
        responsive:true,
        maintainAspectRatio:false,
        plugins:{ legend:{ display:false }},
        scales:{
          x:{ title:{ display:true, text:'Date' }},
          y:{ title:{ display:true, text:'Weight (kg)' }, beginAtZero:false }
        }
      }
    });
  }
}

// --- History ---
document.getElementById('showHistoryBtn').onclick=()=>{ renderHistory(document.getElementById('historyDate').value); };
document.getElementById('renderAllHistoryBtn').onclick=()=>{ 
  let list=document.getElementById('historyContent');
  list.innerHTML='';
  for(let d in store[currentUser].meals) renderHistory(d,true);
};
function renderHistory(d, append){
  let list=document.getElementById('historyContent');
  if(!append) list.innerHTML='';
  let meals=store[currentUser].meals[d]||[];
  if(meals.length===0){list.innerHTML+='<div>No data for '+d+'</div>';return;}
  let div=document.createElement('div');
  div.className='card';
  div.innerHTML=`<h3>${d}</h3>`;
  meals.forEach(m=>{
    div.innerHTML+=`<div>${m.meal} — ${m.food} ${m.qty} ${m.unit} (${Math.round(m.cal)}kcal)</div>`;
  });
  list.appendChild(div);
}

// --- User info ---
document.getElementById('saveUserBtn').onclick=()=>{
  store[currentUser].user={
    name:document.getElementById('ui_name').value,
    mobile:document.getElementById('ui_mobile').value,
    gender:document.getElementById('ui_gender').value,
    pref:document.getElementById('ui_pref').value,
    weight:+document.getElementById('ui_weight').value,
    height:+document.getElementById('ui_height').value
  };
  store[currentUser].goals={
    cal:+document.getElementById('goal_cal').value||2000,
    prot:+document.getElementById('goal_prot').value||100,
    car:+document.getElementById('goal_car').value||250,
    fat:+document.getElementById('goal_fat').value||70,
    water:+document.getElementById('goal_water').value||8
  };
  saveStore(); alert('Saved!');
};
document.getElementById('resetUserBtn').onclick=()=>{
  store[currentUser].user={}; saveStore(); alert('Reset');
};