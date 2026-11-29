const $ = id => document.getElementById(id);
const hotelList = [
 {name:'上海和平饭店',city:'上海',price:680,stock:5,desc:'位于南京东路与外滩交会处的历史酒店。',tags:['外滩','江景','历史建筑','停车'],img:'./images/hotel-0.jpg'},
 {name:'杭州西子湖四季酒店',city:'杭州',price:468,stock:3,desc:'坐落在西湖畔的园林式酒店，设有室内泳池和健身中心。',tags:['西湖','园林','泳池','健身'],img:'./images/hotel-1.jpg'},
 {name:'四川锦江宾馆',city:'成都',price:298,stock:5,desc:'位于成都人民南路的历史宾馆，靠近锦江。',tags:['人民南路','锦江','历史建筑'],img:'./images/hotel-2.jpg'},
 {name:'上海外滩英迪格酒店',city:'上海',price:720,stock:11,desc:'紧邻外滩，黄浦江边夜景很棒',tags:["高端型","江景","近景区"],img:'./images/shanghai2.jpg'},
 {name:'上海全季人民广场店',city:'上海',price:350,stock:24,desc:'市中心出行方便，简约干净',tags:["舒适型","市中心","高性价比"],img:'./images/shanghai3.jpg'},
 {name:'杭州西湖国宾馆',city:'杭州',price:1180,stock:6,desc:'西湖园内，环境清幽私密',tags:["奢华型","园林景观","安静宜居"],img:'./images/hangzhou2.jpg'},
 {name:'杭州亚朵西湖店',city:'杭州',price:380,stock:19,desc:'离西湖不远，适合短途游玩',tags:["舒适型","近西湖","休闲度假"],img:'./images/hangzhou3.jpg'},
 {name:'成都太古里博舍酒店',city:'成都',price:950,stock:7,desc:'太古里内，古风庭院设计',tags:["高端型","市中心","庭院风格"],img:'./images/chengdu2.jpg'},
 {name:'成都春熙路如家精选',city:'成都',price:260,stock:28,desc:'春熙路商圈，平价出行首选',tags:["经济型","市中心","高性价比"],img:'./images/chengdu3.jpg'}
];
const hotels = hotelList.map((hotel,id)=>({...hotel,id}));
const profiles = [
 ['位于南京东路与外滩交会处的历史酒店。','酒店官网列有室内停车，停车费用及车位以酒店确认为准','上海和平饭店','上海市黄浦区南京东路20号'],
 ['坐落在西湖畔的园林式酒店，设有室内泳池和健身中心。','是否免费停车请向酒店确认','杭州西子湖四季酒店','杭州市西湖区灵隐路5号'],
 ['位于成都人民南路的历史宾馆，靠近锦江。','是否免费停车请向酒店确认','四川锦江宾馆','成都市锦江区人民南路二段80号']
];
const photos = [
 ['Peace_Hotel_Shanghai.JPG','Shoestring · 公有领域'],
 ['Four_Seasons_Hotel_Hangzhou_West_Lake_20201001.jpg','Nat4Eben · CC BY-SA 4.0'],
 ['Jinjiang_Hotel_(9964491864).jpg','Gary Lee Todd · CC0 1.0']
];
function roomsFor(hotel) {
 const twinStock = hotel.id % 3 === 1 ? 0 : 2;
 return [
  {name:'舒适大床房', price:hotel.price, area:24+hotel.id, stock:hotel.stock-twinStock, facilities:'1 张大床 · Wi-Fi · 空调 · 独立卫浴'},
  {name:hotel.tags.includes('家庭')?'家庭双床房':'高级双床房', price:hotel.price+120, area:34+hotel.id, stock:twinStock, facilities:'2 张床 · Wi-Fi · 空调 · 独立卫浴 · 书桌'}
 ];
}
function showDetails(hotel, budget) {
 const [intro, parking, landmark, address] = profiles[hotel.id] || [hotel.desc,'请向酒店确认',hotel.name,''];
 $('detailTitle').textContent = hotel.name;
 const [filename, credit] = photos[hotel.id] || [];
 $('hotelPhoto').hidden = false;
 $('hotelPhoto').onerror = () => { $('hotelPhoto').hidden = true; };
 $('hotelPhoto').src = hotel.img;
 $('hotelPhoto').alt = hotel.name+'实拍';
 $('photoCredit').hidden = !filename;
 $('photoCredit').href = 'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(filename);
 $('photoLicense').hidden = hotel.id !== 1;
 $('photoCredit').textContent = '酒店实拍 · '+credit+' · 图片来源';
 $('intro').textContent = intro;
 $('parking').textContent = '停车 · ' + parking;
 $('amenities').textContent = '酒店设施与特色 · ' + hotel.tags.join(' · ');
 $('address').textContent = address ? '酒店地址 · '+landmark+' · '+address : '酒店位置 · '+hotel.city+' · '+landmark;
 $('directions').href = 'https://uri.amap.com/search?keyword='+encodeURIComponent(landmark+' '+address);
 $('roomList').replaceChildren(...roomsFor(hotel).map(room => {
  const row = document.createElement('article');
  row.className = 'room';
  for (const [tag,value] of [['h3',room.name],['p',room.area+' m² · '+room.facilities],['strong','¥'+room.price+' / 晚'],['p',room.stock?'模拟可订 '+room.stock+' 间':'模拟售罄']]) {
   const item = document.createElement(tag);
   item.textContent = value;
   row.append(item);
  }
  const action = document.createElement('button');
  action.disabled = !room.stock || Boolean(budget && room.price>budget);
  action.textContent = !room.stock?'已订满':action.disabled?'超出预算':'预订此房型';
  action.onclick = () => book(hotel, room);
  row.append(action);
  return row;
 }));
 $('details').showModal();
}
$('closeDetails').onclick = () => $('details').close();

let model;
const nights = () => (Date.parse($('end').value)-Date.parse($('start').value))/86400000;
let selectedRoom;
function updateBooking() {
 const count = (Date.parse($('bookingEnd').value)-Date.parse($('bookingStart').value))/86400000;
 const {hotel,room} = selectedRoom;
 $('bookingInfo').textContent = hotel.name+' · '+room.name+' · '+(count>0
  ? $('bookingStart').value+' 至 '+$('bookingEnd').value+' · '+count+' 晚 · 模拟总价 ¥'+room.price*count
  : '请选择有效的入住和退房日期。');
 $('confirm').disabled = !(count>0);
 $('bookingStatus').textContent = '';
}
function book(hotel, room) {
 selectedRoom = {hotel,room};
 $('bookingStart').value = $('start').value;
 $('bookingEnd').value = $('end').value;
 updateBooking();
 $('booking').showModal();
}
$('bookingStart').oninput = $('bookingEnd').oninput = updateBooking;
$('confirm').onclick = () => {
 $('bookingStatus').textContent = '模拟预订成功';
 $('confirm').disabled = true;
};
$('closeBooking').onclick = () => $('booking').close();
$('settings').onclick = () => $('config').showModal();
$('closeSettings').onclick = () => $('config').close();
$('model').onsubmit = event => {
 event.preventDefault();
 const endpoint = $('endpoint').value.trim();
 const real = $('mode').value==='worker';
 if (real && !/^https:\/\//i.test(endpoint)) {
  $('configStatus').textContent = '请填写完整的 HTTPS Worker 地址。';
  return;
 }
 model = real ? endpoint : undefined;
 $('configStatus').textContent = '';
 $('settings').textContent = real ? '模式：真实大模型' : '模式：AI 模拟';
 $('config').close();
};
let shown;
function show(list,status,reasons = new Map(),budget = 0,scores = new Map()) {
 shown = {list,status,reasons,budget,scores};
 const order = $('sortOrder').value;
 if (order==='asc' || order==='desc') list = [...list].sort((a,b)=>(a.price-b.price)*(order==='asc'?1:-1));
 $('status').textContent = status;
 $('cards').replaceChildren(...list.map(hotel => {
  const card = document.createElement('article');
  card.className = 'card';
  const photo = document.createElement('img');
  photo.className = 'card-photo';
  photo.src = hotel.img;
  photo.alt = hotel.name+'实拍';
  photo.loading = 'lazy';
  photo.onerror = () => { photo.hidden = true; };
  card.append(photo);
  for (const [tag,value] of [['small',hotel.city+' · 房价演示'],['h3',hotel.name],
    ['p',hotel.tags.slice(0,3).join(' · ')],['strong','模拟价 ¥'+hotel.price+' / 晚起'],
    ...(profiles[hotel.id] ? [] : [['p',hotel.desc]]),
    ['p','模拟剩余 '+(profiles[hotel.id] ? roomsFor(hotel).filter(r=>!budget || r.price<=budget).reduce((sum,r)=>sum+r.stock,0) : hotel.stock)+' 间'],['p',reasons.get(hotel.id) || '可对照预算和设施选择这家酒店。']]) {
   const item = document.createElement(tag);
   if (!profiles[hotel.id] && value===hotel.tags.slice(0,3).join(' · ')) {
    for (const tag of hotel.tags) {
     const badge = document.createElement('span');
     badge.className = 'hotel-tag';
     badge.textContent = tag;
     item.append(badge);
    }
   } else {
    item.textContent = value;
   }
   card.append(item);
  }
  const stock = document.createElement('small');
  stock.className = hotel.stock<=5 ? 'stock-critical' : hotel.stock<=10 ? 'stock-low' : '';
  stock.textContent = hotel.stock<=5 ? '库存紧俏' : hotel.stock<=10 ? '仅剩少量' : '';
  if (stock.textContent) card.append(stock);
  const score = document.createElement('p');
  score.className = 'match-score';
  score.textContent = '匹配得分 '+(scores.get(hotel.id) ?? '—')+' / 100';
  card.append(score);
  const actions = document.createElement('div');
  actions.className = 'card-actions';
  const bookNow = document.createElement('button');
  bookNow.className = 'primary';
  bookNow.textContent = '立即预订';
  bookNow.disabled = hotel.stock<=0;
  bookNow.onclick = () => book(hotel,roomsFor(hotel)[0]);
  const button = document.createElement('button');
  button.textContent = '查看详情与房型';
  button.onclick = () => showDetails(hotel,budget);
  actions.append(button,bookNow);
  card.append(actions);
  return card;
 }));
}
function parseLocal(text) {
 const amount = text.match(/(?:每晚|预算|不超过|最多|上限|至少|不低于|最低)[^0-9]{0,12}(\d{1,6})(?!\d)/)
  || text.match(/(\d{1,6})\s*元\s*(?:以内|以下|\/晚)/);
 const dates = text.match(/\b\d{4}-\d{2}-\d{2}\b/g) || [];
 const concepts = [...new Set([...hotels.flatMap(hotel=>hotel.tags),'西湖','外滩','江景','园林','泳池','健身','停车','历史建筑','锦江','人民南路','早餐','家庭','安静','地铁'])];
 return {
  city: hotels.find(h => text.includes(h.city))?.city || '',
  budget: Number(amount?.[1] || 0),
  budgetDirection: amount && (/^(?:\s*元)?\s*(?:以上|起|及以上)/.test(text.slice(amount.index+amount[0].length)) || /(?:至少|不低于|最低)\s*\d/.test(text)) ? 'min' : 'max',
  checkin: dates[0], checkout: dates[1],
  preferences: concepts.filter(tag => text.includes(tag) || (tag==='高性价比' && /性价比高|划算/.test(text)) || (tag === '停车' && /自驾|开车/.test(text)))
 };
}
async function parseWorker(endpoint, text, form) {
 const response = await fetch(endpoint, {
  method:'POST', signal:AbortSignal.timeout(15000), headers:{'Content-Type':'application/json'},
  body:JSON.stringify({text, form, hotels:hotels.map(({id,city,name,price,tags})=>({id,city,name,price,tags}))})
 });
 if (!response.ok) throw Error('Worker HTTP '+response.status);
 const result = await response.json();
 if (!result || !Array.isArray(result.preferences)) throw Error('Worker 响应格式无效');
 return result;
}
$('search').onsubmit = async event => {
 event.preventDefault();
 const button = event.submitter;
 button.disabled = true;
 $('resetQuery').disabled = true;
 for (const example of $('examples').children) example.disabled = true;
 $('analysis').hidden = false;
 $('analysis').setAttribute('aria-busy','true');
 $('analysisMode').textContent = '大模型正在解析你的出行需求…';
 $('analysisFields').hidden = true;
 show([], '正在准备推荐结果…');
 const text = $('request').value.trim();
 const form = {city:$('city').value,budget:Number($('budget').value),budgetDirection:$('budgetDirection').value,checkin:$('start').value,checkout:$('end').value};
 const local = parseLocal(text);
 let parsed = local;
 let source = 'AI 模拟解析 · 本地演示';
 try {
  if (model) {
   try { parsed = await parseWorker(model,text,form); source = '真实大模型解析 · Worker'; }
   catch { source = 'Worker 暂不可用 · 已切回 AI 模拟解析'; }
  } else {
   await new Promise(resolve => setTimeout(resolve,380));
  }
  const city = (typeof parsed.city === 'string' && parsed.city.trim().slice(0,30)) || local.city || form.city;
  const budget = local.budget || (Number.isFinite(parsed.budget) && parsed.budget>0 && parsed.budget<=999999 && parsed.budget) || form.budget;
  const budgetDirection = local.budget ? local.budgetDirection : (parsed.budgetDirection || form.budgetDirection);
  const preferences = [...new Set([...parsed.preferences,...local.preferences].filter(p=>typeof p==='string' && p.trim()).map(p=>p.trim().slice(0,24)))].slice(0,8);
  const supported = hotels.some(h=>h.city===city);
  $('city').value = supported ? city : '';
  $('budget').value = budget || '';
  $('budgetDirection').value = budgetDirection==='min'?'min':'max';
  $('scoreDimensions').textContent = '硬约束通过得 60 分（城市、预算及入住日期）；软偏好按命中比例计 40 分，未指定偏好计满分。';
  for (const [field,input] of [['checkin','start'],['checkout','end']]) {
   if (typeof parsed[field]==='string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed[field])) $(input).value=parsed[field];
  }
  $('analysisMode').textContent = source;
  $('parsedCity').textContent = city || '不限城市';
  $('parsedBudget').textContent = budget ? (budgetDirection==='min'?'至少 ':'不超过 ')+'¥'+budget+' / 晚' : '不限预算';
  $('parsedPreferences').textContent = preferences.join('、') || '未指定';
  $('analysisFields').hidden = false;
  if (($('start').value || $('end').value) && !(nights()>0)) {
   $('parsedReason').textContent = '需求已识别，请补全日期并确认退房晚于入住。';
   show([],'日期硬约束未满足。请补全入住、退房日期，退房须晚于入住。');
   return;
  }
  const list = hotels.filter(h=>(!city || h.city===city) && h.stock>0 &&
   (!budget || (budgetDirection==='min' ? h.price>=budget : h.price<=budget)));
  const aliases = {'西湖':['近西湖'],'安静':['安静宜居'],'园林':['园林景观'],'高性价比':['高性价比']};
  const matches = h => preferences.filter(pref=>h.tags.some(tag=>tag===pref || (Object.hasOwn(aliases,pref) && aliases[pref].includes(tag))));
  const scores = new Map(list.map(h=>[h.id,60+Math.round(40*(preferences.length ? matches(h).length/preferences.length : 1))]));
  const supplied = new Map();
  if (Array.isArray(parsed.recommendations)) {
   for (const row of parsed.recommendations) if (Number.isInteger(row?.id) && typeof row.reason==='string' && row.reason.trim() && !supplied.has(row.id)) supplied.set(row.id,row.reason.trim().slice(0,160));
  }
  const order = [...supplied.keys()];
  const priority = h => supplied.has(h.id) ? order.indexOf(h.id) : order.length;
  list.sort((a,b)=>scores.get(b.id)-scores.get(a.id) || priority(a)-priority(b) || a.price-b.price);
  const reasons = new Map(list.map(h=>[h.id,supplied.get(h.id) || (matches(h).length ? '符合偏好：'+matches(h).join('、')+'。' : '符合硬约束，可作为备选。')]));
  $('parsedReason').textContent = list.length ? list[0].name+' · '+reasons.get(list[0].id) : '当前样本中没有同时满足这些条件的酒店。';
  const noPreferenceMatch = preferences.length && list.length && list.every(h=>!matches(h).length);
  show(list,list.length ? (noPreferenceMatch ? '暂无酒店匹配你的软偏好，以下备选均符合硬约束。' : '找到 '+list.length+' 家酒店 · 价格和库存为模拟数据') :
   city && !supported ? '当前示例覆盖上海、杭州和成都。换一个城市试试。' :
   '硬约束下没有可选酒店。请调整城市或预算范围。',reasons,budgetDirection==='min'?0:budget,scores);
 } finally {
  button.disabled = false;
  $('resetQuery').disabled = false;
  for (const example of $('examples').children) example.disabled = false;
  $('analysis').setAttribute('aria-busy','false');
 }
};
function restoreHotels() {
 $('search').reset();
 $('sortOrder').value = 'match';
 $('analysis').hidden = true;
 $('analysisFields').hidden = true;
 for (const id of ['analysisMode','parsedCity','parsedBudget','parsedPreferences','parsedReason','scoreDimensions']) $(id).textContent = '';
 show(hotels,'输入一句住宿需求，查看 AI 解析与推荐。');
}
$('resetQuery').onclick = restoreHotels;
$('sortOrder').onchange = () => show(shown.list,shown.status,shown.reasons,shown.budget,shown.scores);
for (const example of $('examples').children) {
 example.onclick = () => {
  $('city').value = '';
  $('budget').value = '';
  $('budgetDirection').value = 'max';
  $('request').value = example.textContent;
  $('search').requestSubmit($('query'));
 };
}
restoreHotels();

