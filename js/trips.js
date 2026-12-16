const trips = [
  {city:'춘천',area:'강원',title:'의암호 물길 산책',price:55000,image:'lake',seats:6,headline:'호숫가를 걷는\n느긋한 하루'},
  {city:'강릉',area:'강원',title:'바다 산책',price:59000,image:'coast',seats:8,headline:'파도 소리를 따라\n강릉 바닷길'},
  {city:'전주',area:'전북',title:'한옥마을 나들이',price:49000,image:'village',seats:4,headline:'한옥 처마 아래\n골목을 거닐다'}
];
const region = document.querySelector('#region');
const params = new URLSearchParams(location.search);
const home = !!document.querySelector('.banner');
const assetRoot = home ? './assets/' : '../assets/';
const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
const date = document.querySelector('[name=date]');
date.min = today;
const people = document.querySelector('#people');
for (let i=1; i<=8; i++) people.add(new Option(i+'명',i));
for (const trip of trips) region.add(new Option(trip.city,trip.city));
if (!home) {
  if (trips.some(t=>t.city===params.get('region'))) region.value=params.get('region');
  if (/^[1-8]$/.test(params.get('people'))) people.value=params.get('people');
  if (params.get('date')>=today) date.value=params.get('date');
  document.querySelector('.filters').addEventListener('change',renderTrips);
} else {
  const dialog=document.querySelector('dialog');
  document.querySelector('.login').onclick=()=>dialog.showModal();
  let current=0;
  function show(index) {
    current=(index+trips.length)%trips.length;
    const t=trips[current];
    document.querySelector('.banner img').src=assetRoot+t.image+'.svg';
    document.querySelector('#place').textContent=t.area+' '+t.city+'　·　당일 여행';
    document.querySelector('h1').textContent=t.headline;
    document.querySelector('#explore').href='./html/trips.html?region='+t.city;
    document.querySelector('#page').textContent='0'+(current+1)+' / 03';
  }
  document.querySelectorAll('.controls button').forEach((button,i)=>{
    button.onclick=()=>show(current+(i?1:-1));
  });
  show(0);
}
function renderTrips() {
  const list=document.querySelector('.trips');
  list.replaceChildren();
  for (const t of trips) {
    if (!home && ((region.value!=='전체' && region.value!==t.city) || t.seats<Number(people.value))) continue;
    const card=document.createElement(home?'a':'article');
    if(home) card.href='./html/trips.html?region='+t.city;
    const picture=document.createElement('img');
    picture.src=assetRoot+t.image+'.svg';
    picture.alt='';
    const meta=document.createElement('small');
    meta.textContent=t.area+' '+t.city+' · '+(!home && date.value ? date.value+' · ' : '')+'당일 여행';
    const heading=document.createElement(home?'h3':'h2');
    heading.textContent=t.city+' '+t.title;
    const price=document.createElement('strong');
    price.textContent=t.price.toLocaleString('ko-KR')+'원 / 1인';
    card.append(picture,meta,heading,price);
    if(!home) {
      const summary=document.createElement('p');
      summary.textContent='잔여 '+t.seats+'석 · '+people.value+'명 총 '+(t.price*people.value).toLocaleString('ko-KR')+'원';
      card.append(summary);
    }
    list.append(card);
  }
  if(!list.children.length) list.textContent='인원에 맞는 여행이 없습니다. 지역이나 인원을 변경해 주세요.';
}
renderTrips();
