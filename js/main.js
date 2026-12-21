const firebaseConfig = {
      apiKey: "AIzaSyAXwjdZmy6Ij62RVyKww9UUalgUynyBqaA",
      authDomain: "mingle-bullet-journal.firebaseapp.com",
      projectId: "mingle-bullet-journal",
      storageBucket: "mingle-bullet-journal.firebasestorage.app",
      messagingSenderId: "975275683110",
      appId: "1:975275683110:web:638400c7bdcdc0cd6f25e7",
      measurementId: "G-5TGYM6V8LQ"
    };

    // 대한민국 법정 공휴일 & 대체휴일 DB
    const KR_HOLIDAYS = {
      "01-01": "신정",
      "03-01": "삼일절",
      "05-05": "어린이날",
      "06-06": "현충일",
      "08-15": "광복절",
      "10-03": "개천절",
      "10-09": "한글날",
      "12-25": "크리스마스",
      "2026-02-16": "설날연휴",
      "2026-02-17": "설날",
      "2026-02-18": "설날연휴",
      "2026-05-24": "부처님오신날",
      "2026-05-25": "대체휴일",
      "2026-09-24": "추석연휴",
      "2026-09-25": "추석",
      "2026-09-26": "추석연휴",
      "2026-10-05": "대체휴일"
    };

    // 7대 우선순위 약속/일정 카테고리 정의
    const EVENT_CATEGORIES = [
      { key: 'family', label: '가족모임', icon: '🏠', bg: 'bg-amber-100 text-amber-900 border-amber-300' },
      { key: 'pet', label: '반려케어', icon: '🐾', bg: 'bg-stone-200 text-stone-800 border-stone-300' },
      { key: 'friend', label: '친구모임', icon: '☕', bg: 'bg-orange-100 text-orange-900 border-orange-300' },
      { key: 'bookclub', label: '독서모임', icon: '📖', bg: 'bg-indigo-100 text-indigo-900 border-indigo-300' },
      { key: 'vacation', label: '휴가여행', icon: '✈️', bg: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
      { key: 'work', label: '업무외근', icon: '💼', bg: 'bg-sky-100 text-sky-900 border-sky-300' },
      { key: 'etc', label: '기타약속', icon: '⭐', bg: 'bg-rose-100 text-rose-900 border-rose-300' }
    ];

const CATEGORY_STYLES = {
  routine: 'border-amber-300 bg-amber-100 text-amber-900 font-bold',
  meal: 'border-orange-300 bg-orange-100 text-orange-900 font-bold',
  focus: 'border-emerald-300 bg-emerald-100 text-emerald-900 font-bold',
  hobby: 'border-rose-300 bg-rose-100 text-rose-900 font-bold',
  bookclub: 'border-indigo-300 bg-indigo-100 text-indigo-900 font-bold',
  selfcare: 'border-[#dac9ba] bg-[#f0e6dd] text-[#5c493c] font-bold',
  workout: 'border-sky-300 bg-sky-100 text-sky-900 font-bold',
  custom: 'border-stone-300 bg-stone-200 text-stone-800 font-bold',
  event: 'border-rose-300 bg-rose-100 text-rose-900 font-bold',
  dog: 'border-amber-400 bg-amber-100 text-amber-950 font-bold',
  cat: 'border-purple-300 bg-purple-100 text-purple-900 font-bold',
  etc: 'border-stone-300 bg-stone-100 text-stone-800 font-bold'
};

const TIMELINE_MARKER_STYLES = {
  routine: 'border-l-4 border-amber-400 bg-amber-50/90 text-amber-950',
  meal: 'border-l-4 border-orange-400 bg-orange-50/90 text-orange-950',
  focus: 'border-l-4 border-emerald-400 bg-emerald-50/90 text-emerald-950',
  hobby: 'border-l-4 border-rose-400 bg-rose-50/90 text-rose-950',
  bookclub: 'border-l-4 border-indigo-400 bg-indigo-50/90 text-indigo-950',
  selfcare: 'border-l-4 border-[#b89b82] bg-[#fdf9f5] text-[#5c493c]',
  workout: 'border-l-4 border-sky-400 bg-sky-50/90 text-sky-950',
  custom: 'border-l-4 border-stone-400 bg-stone-100 text-stone-800',
  event: 'border-l-4 border-rose-400 bg-rose-50/90 text-rose-950',
  dog: 'border-l-4 border-amber-400 bg-amber-50/90 text-amber-950',
  cat: 'border-l-4 border-purple-400 bg-purple-50/90 text-purple-950',
  etc: 'border-l-4 border-stone-400 bg-stone-50/90 text-stone-900'
};

const SUB_CATEGORIES = {
  routine: { title: '☀ 일상 세부 항목', items: ['기상', '출근준비', '샤워', '목욕', '취침준비', '정리'] },
  focus: { title: '💻 집중/일 세부 항목', items: ['출근', '업무', '회의', '공부', '퇴근'] },
  meal: { title: '🥗 식사 세부 항목', items: ['아침', '점심', '저녁', '간식', '커피', '외식'] },
  hobby: { title: '🎨 취미 세부 항목', items: ['뜨개', '독서', '그림', '쇼핑'] },
  selfcare: { title: '🌿 자기관리 세부 항목', items: ['일기', '명상', '스트레칭', '스킨케어'] },
  workout: { title: '🏃 운동 세부 항목', items: ['산책', '러닝', '홈트', '헬스'] },
  event: { title: '🎉 이벤트 세부 항목', items: ['약속', '생일', '외출', '모임', '파티'] },
  dog: { title: '🐶 멍멍 세부 항목', items: ['산책', '사료', '간식', '놀아주기', '배변/케어', '병원'] },
  cat: { title: '🐱 냥냥 세부 항목', items: ['사료', '간식', '사냥놀이', '화장실청소', '빗질', '병원'] },
  etc: { title: '💭 기타 세부 항목', items: ['자유기록', '돌발', '정리', '기타'] }
};

    const MOOD_META = {
      happy: { icon: '🥰', label: '최고', bg: 'bg-amber-100 border-amber-300 text-amber-900' },
      calm: { icon: '🌿', label: '평온', bg: 'bg-emerald-100 border-emerald-300 text-emerald-900' },
      soso: { icon: '⛅', label: '보통', bg: 'bg-sky-100 border-sky-300 text-sky-900' },
      tired: { icon: '🌧️', label: '지침', bg: 'bg-stone-200 border-stone-300 text-stone-700' },
      proud: { icon: '✨', label: '뿌듯', bg: 'bg-rose-100 border-rose-300 text-rose-900' },
      gloomy: { icon: '💧', label: '우울', bg: 'bg-indigo-100 border-indigo-300 text-indigo-900' },
      sad: { icon: '😢', label: '슬픔', bg: 'bg-blue-100 border-blue-300 text-blue-900' },
      sick: { icon: '🩹', label: '아픔', bg: 'bg-red-100 border-red-300 text-red-900' }
    };

    // 은은한 모노톤 SVG 연필 수정 아이콘 생성기
    const EDIT_SVG_ICON = `
      <svg class="w-3 h-3 text-stone-400 hover:text-stone-700 fill-none stroke-current stroke-2 inline-block shrink-0 transition-colors" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 20h9"/>
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    `;

    const now = new Date();
    const REAL_TODAY_STR = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    let currentDate = localStorage.getItem('mingle_last_view_date') || REAL_TODAY_STR;


    let calYear = new Date().getFullYear();
    let calMonth = new Date().getMonth();
    let moodYear = new Date().getFullYear();
    let moodMonth = new Date().getMonth();
    let habitYear = new Date().getFullYear();
    let habitMonth = new Date().getMonth();
    let routineYear = new Date().getFullYear();
    let routineMonth = new Date().getMonth();
    let healthYear = new Date().getFullYear();
    let healthMonth = new Date().getMonth();

    let timetableViewMode = 'grid';
    let habitViewMode = 'week';
    let anniversaryFilterMode = '30';
    let eventFilterMode = '30';
    let ticketFilterMode = '30';

    let selectedCalEventCategory = 'family';
    let calEventRepeatDays = [];
    let selectedTicketType = 'bus';
    let activePlaceInputId = 'ticketDepartPlace';
    let editingEventId = null;
    let editingTicketId = null;
    let manualTimeTarget = { text: '독서', cat: 'hobby' };

    let db = null;
    let activeHourStr = null;
    let activeBlockIdx = null;
    let selectedDurationMinutes = 10;
    let currentSelectedCategoryKey = null;

    let selectedWeeklyDays = [];
    let knitTimerStartTime = null;
    let bookTimerStartTime = null;
    let routineModalTarget = 'morning';

    let unsubscribeDay = null;
    let unsubscribeTasks = null;
    let unsubscribeBooks = null;
    let unsubscribeKnits = null;
    let unsubscribeHabits = null;
    let unsubscribeRoutines = null;
    let unsubscribeCalEvents = null;
    let unsubscribeTickets = null;
    let unsubscribeRoutineDef = null;

    window.addEventListener('DOMContentLoaded', () => {
  // 이전 접속 탭 안전 복원
  setTimeout(() => {
    try {
      const saved = localStorage.getItem('mingle_active_tab');
      if (saved && typeof switchTab === 'function') {
        switchTab(saved);
      }
    } catch (e) {}
  }, 100);
      initFirebase();
      document.getElementById('currentDateInput').value = currentDate;
      updateDateLabel();
      initTimetableGrid();
      initCalEventCategoryButtons();
      renderFavPlaceChips();
      renderOotdChips();
      
      subscribeDayData(currentDate);
      subscribeTodayTasks(currentDate);
      subscribeArchives();
      subscribeHabitData();
      subscribeRoutineMaster();
      subscribeCalendarEvents();
      subscribeTicketData();
      subscribeRoutineDefinitions();
      subscribeAccountBookSettings();
      subscribeAnniversaries();
      subscribeClosetData();
      subscribeNotesData();

      renderMealSection();
      renderDailySupplements();
      renderCalendar();
      renderAnniversaries();
      renderUpcomingEvents();
      renderMoodTracker();
      renderRoutineProgressTracker();
      renderHealthTracker();
      calculateDDays();

      // 이전 접속 날짜 및 활성 탭 복원
  const savedDate = localStorage.getItem('mingle_active_date');
  if (savedDate && typeof loadDayData === 'function') {
    currentDate = savedDate;
    const dateInput = document.getElementById('currentDateInput');
    if (dateInput) dateInput.value = currentDate;
    if (typeof updateDateLabel === 'function') updateDateLabel();
    loadDayData(currentDate);
  }

  // 서랍 화면 초기화 및 이전 접속 탭 복원
  if (typeof backToDrawerHub === 'function') backToDrawerHub();
  const savedTab = localStorage.getItem('mingle_active_tab') || 'day';
  switchTab(savedTab);
    });

    function initFirebase() {
      try {
        if (!firebase.apps.length) {
          firebase.initializeApp(firebaseConfig);
        }
        db = firebase.firestore();
        document.getElementById('syncStatus').innerText = '☁️ 동기화됨';
        document.getElementById('syncStatus').className = 'text-[10px] text-emerald-600 font-bold';
      } catch (e) {
        console.error("Firebase 초기화 에러:", e);
        document.getElementById('syncStatus').innerText = '⚠️ 동기화오류';
        document.getElementById('syncStatus').className = 'text-[10px] text-rose-500 font-medium';
      }
    }

    function switchTab(tab, subAction) {
  if (!tab) tab = 'day';
  try {
    localStorage.setItem('mingle_active_tab', tab);
  } catch(e) {}

  ['day', 'calendar', 'tracker', 'drawer'].forEach(t => {
    const view = document.getElementById(`view-${t}`);
    const nav = document.getElementById(`nav-${t}`);
    if (view) view.classList.add('hidden');
    if (nav) nav.className = 'text-stone-400 hover:text-stone-600 py-1 flex flex-col items-center gap-0.5';
  });

  const activeView = document.getElementById(`view-${tab}`);
  const activeNav = document.getElementById(`nav-${tab}`);
  if (activeView) activeView.classList.remove('hidden');
  if (activeNav) activeNav.className = 'text-stone-800 py-1 flex flex-col items-center gap-0.5';

  if (tab === 'tracker') {
    if (typeof renderHabits === 'function') renderHabits();
    if (typeof renderMoodTracker === 'function') renderMoodTracker();
    if (typeof renderRoutineProgressTracker === 'function') renderRoutineProgressTracker();
    if (typeof renderHealthTracker === 'function') renderHealthTracker();
  } else if (tab === 'calendar') {
    if (typeof renderCalendar === 'function') renderCalendar();
    if (typeof renderUpcomingEvents === 'function') renderUpcomingEvents();
    if (typeof renderTicketList === 'function') renderTicketList();
    if (typeof renderAnniversaries === 'function') renderAnniversaries();
  } else if (tab === 'drawer') {
    // 서랍 로비로 들어갈 때는 가계부 display를 확실하게 none으로 숨김
    const bMod = document.getElementById('drawerBudgetModule');
    if (bMod) bMod.style.display = 'none';
    if (typeof backToDrawerHub === 'function') backToDrawerHub();
  }
}

// 📦 서랍 세부 모듈 열기 & 새로고침 기억
function openDrawerModule(modName) {
  try {
    sessionStorage.setItem('mingle_drawer_subtab', modName);
  } catch(e) {}
}

// 📦 서랍 로비로 돌아갈 때 서브탭 기억 초기화
const origBackToDrawerHub = typeof backToDrawerHub === 'function' ? backToDrawerHub : null;
backToDrawerHub = function() {
  try { sessionStorage.removeItem('mingle_drawer_subtab'); } catch(e) {}
  if (origBackToDrawerHub) origBackToDrawerHub();
};

function setHobbySubTab(type) {
      if (type === 'book') {
        document.getElementById('hobbyBookModule').classList.remove('hidden');
        document.getElementById('hobbyKnitModule').classList.add('hidden');
        document.getElementById('hobbySubTabBook').className = 'flex-1 py-2 rounded-xl text-xs font-bold bg-amber-100 text-amber-900 shadow-xs transition-all';
        document.getElementById('hobbySubTabKnit').className = 'flex-1 py-2 rounded-xl text-xs font-medium text-stone-500 transition-all';
        renderBookShelf();
      } else {
        document.getElementById('hobbyBookModule').classList.add('hidden');
        document.getElementById('hobbyKnitModule').classList.remove('hidden');
        document.getElementById('hobbySubTabKnit').className = 'flex-1 py-2 rounded-xl text-xs font-bold bg-rose-100 text-rose-900 shadow-xs transition-all';
        document.getElementById('hobbySubTabBook').className = 'flex-1 py-2 rounded-xl text-xs font-medium text-stone-500 transition-all';
        renderKnittingShowroom();
      }
    }

    function onDateChanged(val) {
      currentDate = val;
      updateDateLabel();
      subscribeDayData(currentDate);
      subscribeTodayTasks(currentDate);
      renderDayHabitList();
      renderDayRoutineTodos();
      calculateDDays();
      updateTodaySpecialBanner();
    }

    function changeDate(delta) {
      const parts = currentDate.split('-');
      const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10) + delta);
      const mStr = (d.getMonth() + 1) < 10 ? `0${d.getMonth() + 1}` : `${d.getMonth() + 1}`;
      const dStr = d.getDate() < 10 ? `0${d.getDate()}` : `${d.getDate()}`;
      currentDate = `${d.getFullYear()}-${mStr}-${dStr}`;
            localStorage.setItem('mingle_last_view_date', currentDate);

      document.getElementById('currentDateInput').value = currentDate;
      updateDateLabel();
      subscribeDayData(currentDate);
      subscribeTodayTasks(currentDate);
      renderDayHabitList();
      renderDayRoutineTodos();
      calculateDDays();
      updateTodaySpecialBanner();
    }

    function jumpToRealToday() {
  const now = new Date();
  const realToday = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  currentDate = realToday;
      localStorage.setItem('mingle_last_view_date', currentDate);

  const dateInput = document.getElementById('currentDateInput');
  if (dateInput) dateInput.value = currentDate;
  
  if (typeof updateDateLabel === 'function') updateDateLabel();
  if (typeof subscribeDayData === 'function') subscribeDayData(currentDate);
  if (typeof subscribeTodayTasks === 'function') subscribeTodayTasks(currentDate);
  if (typeof renderDayHabitList === 'function') renderDayHabitList();
  if (typeof renderDayRoutineTodos === 'function') renderDayRoutineTodos();
  if (typeof calculateDDays === 'function') calculateDDays();
  if (typeof updateTodaySpecialBanner === 'function') updateTodaySpecialBanner();
}


    function updateDateLabel() {
      const parts = currentDate.split('-');
      const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
      
      document.getElementById('currentYearMonthLabel').innerText = `${d.getFullYear()}. ${(d.getMonth() + 1) < 10 ? '0' + (d.getMonth() + 1) : (d.getMonth() + 1)}`;
      document.getElementById('currentDateLabel').innerText = `${d.getMonth() + 1}월 ${d.getDate()}일 ${days[d.getDay()]}`;

      const btn = document.getElementById('todayJumpBtn');
      if (btn) {
        if (currentDate !== REAL_TODAY_STR) btn.classList.remove('hidden');
        else btn.classList.add('hidden');
      }
    }

    function downloadDateCard() {
      const parts = currentDate.split('-');
      const monthNum = parseInt(parts[1], 10);
      const dayNum = parseInt(parts[2], 10);
      const text = `${monthNum}월 ${dayNum}일`;

      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 1080, 1080);
      ctx.fillStyle = '#000000';
      ctx.font = '900 170px Pretendard, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 540, 540);

      const link = document.createElement('a');
      link.download = `date_card_${currentDate}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }

    // 오늘의 할 일 (스크롤 박멸 오가닉 높이 & 텍스트 터치 수정)
    function subscribeTodayTasks(dateStr) {
      if (unsubscribeTasks) unsubscribeTasks();
      migrateUnfinishedTasks(dateStr);
      renderTodayTasks(getTodayTasksLocal(dateStr));

      if (!db) return;
      unsubscribeTasks = db.collection('today_tasks').doc(dateStr)
        .onSnapshot((doc) => {
          if (doc.exists) {
            const tasks = doc.data().tasks || [];
            saveTodayTasksLocal(dateStr, tasks);
            renderTodayTasks(tasks);
          }
        }, err => console.error(err));
    }

    function migrateUnfinishedTasks(todayStr) {
      const all = JSON.parse(localStorage.getItem('mingle_today_tasks') || '{}');
      if (all[todayStr] && all[todayStr].length > 0) return;

      const parts = todayStr.split('-');
      const prevD = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10) - 1);
      const pmStr = (prevD.getMonth() + 1) < 10 ? `0${prevD.getMonth() + 1}` : `${prevD.getMonth() + 1}`;
      const pdStr = prevD.getDate() < 10 ? `0${prevD.getDate()}` : `${prevD.getDate()}`;
      const prevDateStr = `${prevD.getFullYear()}-${pmStr}-${pdStr}`;

      const prevTasks = all[prevDateStr] || [];
      const unfinished = prevTasks.filter(t => !t.done);

      if (unfinished.length > 0) {
        const migrated = unfinished.map(t => ({ ...t, id: Date.now() + Math.random(), isMigrated: true }));
        all[todayStr] = migrated;
        localStorage.setItem('mingle_today_tasks', JSON.stringify(all));
        if (db) db.collection('today_tasks').doc(todayStr).set({ tasks: migrated }).catch(console.error);
      }
    }

    function getTodayTasksLocal(dateStr) {
      const all = JSON.parse(localStorage.getItem('mingle_today_tasks') || '{}');
      return all[dateStr] || [];
    }

    function saveTodayTasksLocal(dateStr, tasks) {
      const all = JSON.parse(localStorage.getItem('mingle_today_tasks') || '{}');
      all[dateStr] = tasks;
      localStorage.setItem('mingle_today_tasks', JSON.stringify(all));
    }

    function saveTodayTasks(tasks) {
      saveTodayTasksLocal(currentDate, tasks);
      renderTodayTasks(tasks);
      if (db) db.collection('today_tasks').doc(currentDate).set({ tasks }).catch(console.error);
    }

    function addTodayTask() {
      const input = document.getElementById('newTodayTaskInput');
      const text = input.value.trim();
      if (!text) return;
      const tasks = getTodayTasksLocal(currentDate);
      tasks.push({ text, done: false, id: Date.now() });
      input.value = '';
      saveTodayTasks(tasks);
    }

    function toggleTodayTask(idx) {
      const tasks = getTodayTasksLocal(currentDate);
      if (tasks[idx]) {
        tasks[idx].done = !tasks[idx].done;
        saveTodayTasks(tasks);
      }
    }

    function editTodayTask(idx) {
      const tasks = getTodayTasksLocal(currentDate);
      if (!tasks[idx]) return;
      const newText = prompt("할 일 내용을 수정해주세요:", tasks[idx].text);
      if (newText === null || !newText.trim()) return;
      tasks[idx].text = newText.trim();
      saveTodayTasks(tasks);
    }

    function deleteTodayTask(idx) {
      const tasks = getTodayTasksLocal(currentDate);
      tasks.splice(idx, 1);
      saveTodayTasks(tasks);
    }

    function renderTodayTasks(tasks) {
      const list = document.getElementById('todayTaskList');
      document.getElementById('todayTaskCount').innerText = `${tasks.length}건`;
      if (tasks.length === 0) {
        list.innerHTML = `<p class="text-[11px] text-stone-300 py-2 text-center">오늘만의 특별한 일정이 있나요? ✍️</p>`;
        return;
      }
      list.innerHTML = tasks.map((t, idx) => `
        <div class="flex items-center justify-between p-1.5 rounded-lg bg-stone-50 border border-stone-100 text-xs">
          <div class="flex items-center gap-2 flex-1 min-w-0 pr-1">
            <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTodayTask(${idx})" class="rounded text-amber-500 cursor-pointer">
            <span onclick="editTodayTask(${idx})" class="${t.done ? 'line-through text-stone-300' : 'text-stone-700 font-medium'} truncate cursor-pointer hover:underline" title="클릭하여 내용 수정">
              ${t.isMigrated ? '<span class="text-amber-600 font-bold mr-0.5" title="어제 이월된 할 일">&gt;</span>' : ''}${t.text}
            </span>
          </div>
          <button onclick="deleteTodayTask(${idx})" class="text-stone-300 hover:text-stone-500 px-1 text-xs shrink-0">✕</button>
        </div>
      `).join('');
    }

    // 타임테이블
    function setTimetableView(mode) {
      timetableViewMode = mode;
      if (mode === 'grid') {
        document.getElementById('timetableGridView').classList.remove('hidden');
        document.getElementById('timetableTimelineView').classList.add('hidden');
        document.getElementById('viewBtnGrid').className = 'px-2 py-1 rounded-lg font-bold bg-white text-stone-800 shadow-xs';
        document.getElementById('viewBtnCard').className = 'px-2 py-1 rounded-lg font-medium text-stone-500';
      } else {
        document.getElementById('timetableGridView').classList.add('hidden');
        document.getElementById('timetableTimelineView').classList.remove('hidden');
        document.getElementById('viewBtnCard').className = 'px-2 py-1 rounded-lg font-bold bg-white text-stone-800 shadow-xs';
        document.getElementById('viewBtnGrid').className = 'px-2 py-1 rounded-lg font-medium text-stone-500';
        renderVerticalTimeline();
      }
    }

    function initTimetableGrid() {
      const container = document.getElementById('gridRowsContainer');
      container.innerHTML = '';
      for (let h = 7; h <= 24; h++) {
        const hourStr = h < 10 ? `0${h}` : `${h}`;
        const row = document.createElement('div');
        row.className = 'grid grid-cols-7 gap-1 items-center';
        row.innerHTML = `<span class="text-[10px] font-mono font-bold text-stone-400 text-center">${hourStr}</span>` +
          [0, 1, 2, 3, 4, 5].map(b => `
            <button id="cell_${hourStr}_${b}" onclick="openCategoryModal('${hourStr}', ${b})" class="grid-cell rounded-md border border-stone-200 bg-stone-50 hover:border-amber-400 text-[9px] flex items-center justify-center p-0.5 truncate text-stone-600 font-medium"></button>
          `).join('');
        container.appendChild(row);
      }
    }

    function setSessionDuration(mins) {
      selectedDurationMinutes = mins;
      [10, 20, 30, 40, 50, 60].forEach(m => {
        const btn = document.getElementById(`dur_${m}`);
        if (btn) {
          if (m === mins) {
            btn.className = 'py-1 rounded-lg border border-amber-300 bg-amber-100 text-amber-900 font-bold';
          } else {
            btn.className = 'py-1 rounded-lg border border-stone-200 bg-stone-50 text-stone-600';
          }
        }
      });
    }

    function openCategoryModal(hourStr, blockIdx) {
      activeHourStr = hourStr;
      activeBlockIdx = blockIdx;
      setSessionDuration(10);
      const min = blockIdx * 10;
      const timeStr = `${hourStr}:${min === 0 ? '00' : min}`;
      document.getElementById('categoryModalTimeTitle').innerText = `${timeStr} 일정 등록`;
      showMainCategories();
      document.getElementById('categoryModal').classList.remove('hidden');
    }

    function showMainCategories() {
      document.getElementById('categoryStep1').classList.remove('hidden');
      document.getElementById('categoryStep2').classList.add('hidden');
      document.getElementById('categoryBackBtn').classList.add('hidden');
      currentSelectedCategoryKey = null;
    }

    function openSubCategory(categoryKey) {
      currentSelectedCategoryKey = categoryKey;
      const conf = SUB_CATEGORIES[categoryKey];
      if (!conf) return;

      document.getElementById('categoryStep1').classList.add('hidden');
      document.getElementById('categoryStep2').classList.remove('hidden');
      document.getElementById('categoryBackBtn').classList.remove('hidden');
      document.getElementById('subCategoryHeader').innerText = conf.title;
      document.getElementById('categoryCustomInput').value = '';

      const btnContainer = document.getElementById('subCategoryButtons');
      const style = CATEGORY_STYLES[categoryKey];

      btnContainer.innerHTML = conf.items.map(item => `
        <button onclick="selectDirect('${item}', '${categoryKey}')" class="p-2.5 rounded-xl border ${style} hover:opacity-85 text-center text-xs truncate transition-all">
          ${item}
        </button>
      `).join('');
    }

    function selectDirect(text, categoryKey) {
      if (activeHourStr !== null && activeBlockIdx !== null) {
        const blocksCount = Math.max(1, Math.round(selectedDurationMinutes / 10));
        let startH = parseInt(activeHourStr, 10);
        let startB = activeBlockIdx;

        for (let i = 0; i < blocksCount; i++) {
          let currH = startH + Math.floor((startB + i) / 6);
          let currB = (startB + i) % 6;
          if (currH > 24) break;
          const hStr = currH < 10 ? `0${currH}` : `${currH}`;
          setBlockData(hStr, currB, text, categoryKey);
        }

        saveDayData();
        closeCategoryModal();
        if (timetableViewMode === 'timeline') renderVerticalTimeline();
      }
    }

    function selectCustomSubInput() {
      const val = document.getElementById('categoryCustomInput').value.trim();
      if (!val) return;
      selectDirect(val, currentSelectedCategoryKey || 'custom');
    }

    function closeCategoryModal() {
      document.getElementById('categoryModal').classList.add('hidden');
    }

    function clearCurrentBlock() {
      if (activeHourStr !== null && activeBlockIdx !== null) {
        setBlockData(activeHourStr, activeBlockIdx, '', '');
        saveDayData();
        closeCategoryModal();
        if (timetableViewMode === 'timeline') renderVerticalTimeline();
      }
    }

    function setBlockData(hourStr, blockIdx, text, category = 'custom') {
      const cell = document.getElementById(`cell_${hourStr}_${blockIdx}`);
      if (!cell) return;
      if (text) {
        cell.innerText = text;
        cell.dataset.category = category;
        const style = CATEGORY_STYLES[category] || CATEGORY_STYLES.custom;
        cell.className = `grid-cell rounded-md border ${style} text-[9px] flex items-center justify-center p-0.5 truncate`;
      } else {
        cell.innerText = '';
        cell.dataset.category = '';
        cell.className = 'grid-cell rounded-md border border-stone-200 bg-stone-50 hover:border-amber-400 text-[9px] flex items-center justify-center p-0.5 truncate text-stone-600 font-medium';
      }
    }

    // 버티컬 타임라인 뷰
    function renderVerticalTimeline() {
      const container = document.getElementById('timetableTimelineView');
      const dayData = getDayDataLocal(currentDate);
      const blocks = dayData.timetable || {};
      
      const mergedList = [];
      let currentSession = null;

      for (let h = 7; h <= 24; h++) {
        const hStr = h < 10 ? `0${h}` : `${h}`;
        for (let b = 0; b < 6; b++) {
          const key = `${hStr}_${b}`;
          const val = blocks[key];
          const text = typeof val === 'object' ? val.text : val;
          const cat = typeof val === 'object' ? val.category : 'custom';

          if (text) {
            if (currentSession && currentSession.text === text && currentSession.cat === cat) {
              currentSession.endH = hStr;
              currentSession.endB = b;
              currentSession.duration += 10;
            } else {
              if (currentSession) mergedList.push(currentSession);
              currentSession = {
                text,
                cat,
                startH: hStr,
                startB: b,
                endH: hStr,
                endB: b,
                duration: 10
              };
            }
          } else {
            if (currentSession) {
              mergedList.push(currentSession);
              currentSession = null;
            }
          }
        }
      }
      if (currentSession) mergedList.push(currentSession);

      if (mergedList.length === 0) {
        container.innerHTML = `<div class="p-8 text-center text-xs text-stone-400 border border-dashed border-stone-200 rounded-2xl">아직 기록된 일정이 없어요. 모눈 뷰에서 톡 눌러 등록해보세요 ⏱️</div>`;
        return;
      }

      container.innerHTML = `
        <div class="relative pl-6 space-y-2 border-l-2 border-dashed border-stone-200 ml-3 py-1">
          ${mergedList.map(s => {
            const startMin = s.startB * 10;
            let endB_next = s.endB + 1;
            let endH_num = parseInt(s.endH, 10);
            if (endB_next >= 6) {
              endB_next = 0;
              endH_num++;
            }
            const endH_str = endH_num < 10 ? `0${endH_num}` : `${endH_num}`;
            const endMin = endB_next * 10;

            const timeLabel = `${s.startH}:${startMin === 0 ? '00' : startMin} ~ ${endH_str}:${endMin === 0 ? '00' : endMin}`;
            const markerStyle = TIMELINE_MARKER_STYLES[s.cat] || TIMELINE_MARKER_STYLES.custom;

            return `
              <div class="relative group">
                <div class="absolute -left-[31px] top-2 w-2.5 h-2.5 rounded-full bg-white border-2 border-amber-400"></div>
                <div class="p-2.5 rounded-xl border border-stone-200/70 ${markerStyle} shadow-2xs flex items-center justify-between transition-all cursor-pointer hover:opacity-90">
                  <div onclick="editTimelineSession('${s.startH}', ${s.startB}, ${s.duration}, '${s.text.replace(/'/g, "\\'")}', '${s.cat}')" class="min-w-0 pr-2 flex-1" title="클릭하여 내용 수정">
                    <div class="flex items-center gap-1.5">
                      <span class="font-mono text-[10px] text-stone-500 font-semibold">${timeLabel}</span>
                      <span class="text-[9px] bg-white/80 px-1.5 py-0.2 rounded-full font-bold text-stone-600 border border-stone-200/60">${s.duration}분</span>
                    </div>
                    <div class="font-bold text-xs mt-0.5 tracking-tight flex items-center gap-1">
                      <span>${s.text}</span>
                      ${EDIT_SVG_ICON}
                    </div>
                  </div>
                  <button onclick="clearSessionBlocks('${s.startH}', ${s.startB}, ${s.duration})" title="이 덩어리 삭제" class="text-stone-300 hover:text-stone-600 text-xs px-1 shrink-0">✕</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function editTimelineSession(startH, startB, duration, currentText, cat) {
      const newText = prompt("일정 내용을 수정해주세요:", currentText);
      if (newText === null || !newText.trim()) return;
      const blocksCount = Math.round(duration / 10);
      let sH = parseInt(startH, 10);
      let sB = startB;

      for (let i = 0; i < blocksCount; i++) {
        let currH = sH + Math.floor((sB + i) / 6);
        let currB = (sB + i) % 6;
        if (currH > 24) break;
        const hStr = currH < 10 ? `0${currH}` : `${currH}`;
        setBlockData(hStr, currB, newText.trim(), cat);
      }
      saveDayData();
      renderVerticalTimeline();
    }

    function clearSessionBlocks(startH, startB, duration) {
      const blocksCount = Math.round(duration / 10);
      let sH = parseInt(startH, 10);
      let sB = startB;

      for (let i = 0; i < blocksCount; i++) {
        let currH = sH + Math.floor((sB + i) / 6);
        let currB = (sB + i) % 6;
        if (currH > 24) break;
        const hStr = currH < 10 ? `0${currH}` : `${currH}`;
        setBlockData(hStr, currB, '', '');
      }
      saveDayData();
      renderVerticalTimeline();
    }

    // 동적 루틴 & 카테고리 완전 관리
    const DEFAULT_ROUTINES = {
      categories: {
        morning: ['🌤️ 기상·비움', '⚖️ 바디·건강', '🎒 외출·출근'],
        evening: ['🧹 정리·바디', '🌿 반려·어항', '🧶 마무리']
      },
      morning: [
        { id: 'm1', cat: '🌤️ 기상·비움', name: '화장실', autoTime: false, autoCat: 'routine', paused: false },
        { id: 'm2', cat: '🌤️ 기상·비움', name: '미온수 한 잔', autoTime: false, autoCat: 'routine', paused: false },
        { id: 'm3', cat: '⚖️ 바디·건강', name: '체중체크', autoTime: false, autoCat: 'routine', paused: false },
        { id: 'm4', cat: '⚖️ 바디·건강', name: '비타민', autoTime: false, autoCat: 'routine', paused: false },
        { id: 'm5', cat: '⚖️ 바디·건강', name: '아침식사', autoTime: true, autoCat: 'meal', paused: false },
        { id: 'm6', cat: '🎒 외출·출근', name: '이부자리 정리', autoTime: false, autoCat: 'routine', paused: false },
        { id: 'm7', cat: '🎒 외출·출근', name: '출근준비', autoTime: true, autoCat: 'routine', paused: false }
      ],
      evening: [
        { id: 'e1', cat: '🧹 정리·바디', name: '정리', autoTime: true, autoCat: 'routine', paused: false },
        { id: 'e2', cat: '🧹 정리·바디', name: '설거지', autoTime: true, autoCat: 'routine', paused: false },
        { id: 'e3', cat: '🧹 정리·바디', name: '샤워', autoTime: true, autoCat: 'routine', paused: false },
        { id: 'e4', cat: '🧹 정리·바디', name: '스킨케어', autoTime: true, autoCat: 'selfcare', paused: false },
        { id: 'e5', cat: '🌿 반려·어항', name: '냥냥타임', autoTime: true, autoCat: 'routine', paused: false, isCatTime: true },
        { id: 'e6', cat: '🌿 반려·어항', name: '어항', autoTime: true, autoCat: 'routine', paused: false },
        { id: 'e7', cat: '🌿 반려·어항', name: '화분', autoTime: true, autoCat: 'routine', paused: false },
        { id: 'e8', cat: '🧶 마무리', name: '독서', autoTime: true, autoCat: 'hobby', paused: false },
        { id: 'e9', cat: '🧶 마무리', name: '뜨개', autoTime: true, autoCat: 'hobby', paused: false },
        { id: 'e10', cat: '🧶 마무리', name: '일기', autoTime: true, autoCat: 'selfcare', paused: false }
      ]
    };

    function subscribeRoutineDefinitions() {
      renderDynamicRoutines();
      if (!db) return;
      if (unsubscribeRoutineDef) unsubscribeRoutineDef();
      unsubscribeRoutineDef = db.collection('routine_definitions').doc('master')
        .onSnapshot(doc => {
          if (doc.exists) {
            localStorage.setItem('mingle_routine_defs', JSON.stringify(doc.data()));
            renderDynamicRoutines();
          }
        }, err => console.error(err));
    }

    function getRoutineDefs() {
      const defs = JSON.parse(localStorage.getItem('mingle_routine_defs') || JSON.stringify(DEFAULT_ROUTINES));
      if (!defs.categories) {
        defs.categories = DEFAULT_ROUTINES.categories;
      }
      return defs;
    }

    function saveRoutineDefs(defs) {
      localStorage.setItem('mingle_routine_defs', JSON.stringify(defs));
      renderDynamicRoutines();
      if (db) db.collection('routine_definitions').doc('master').set(defs).catch(console.error);
    }

    // 휴식 모드 토글 (🍃 휴식)
    function toggleRoutineRest(type) {
      const dayData = getDayDataLocal(currentDate);
      if (!dayData.routineRest) dayData.routineRest = {};
      dayData.routineRest[type] = !dayData.routineRest[type];
      saveDayDataLocal(currentDate, dayData);
      renderDynamicRoutines();
      if (db) db.collection('diary_days').doc(currentDate).set(dayData).catch(console.error);
      renderRoutineProgressTracker();
      renderCalendar();
    }

    function autoFillTimetableNow(text, category = 'routine') {
      const now = new Date();
      let h = now.getHours();
      if (h < 7) h = 7;
      if (h > 24) h = 24;
      const hStr = h < 10 ? `0${h}` : `${h}`;
      const b = Math.floor(now.getMinutes() / 10);
      setBlockData(hStr, b, text, category);
      saveDayData();
      if (timetableViewMode === 'timeline') renderVerticalTimeline();
    }

    function toggleDynamicRoutineCheck(type, itemId, autoTime, autoCat, itemName) {
      const dayData = (window.currentDayData && window.currentDayData.date === currentDate)
        ? window.currentDayData
        : getDayDataLocal(currentDate);
      if (!dayData.dynamicRoutineChecks) dayData.dynamicRoutineChecks = {};
      const nextVal = !dayData.dynamicRoutineChecks[itemId];
      dayData.dynamicRoutineChecks[itemId] = nextVal;

      // 💡 1. 체크 상태를 먼저 안전하게 메모리와 로컬에 확정 저장!
      saveDayDataLocal(currentDate, dayData);
      window.currentDayData = dayData;

      // 💡 2. 그 다음 타임테이블 자동 등록 실행 (덮어쓰기 영구 박멸)
      if (nextVal && autoTime) {
        autoFillTimetableNow(itemName, autoCat);
      } else {
        if (db) db.collection('diary_days').doc(currentDate).set(dayData, { merge: true }).catch(console.error);
      }

      renderDynamicRoutines();
      renderRoutineProgressTracker();
      renderCalendar();
    }

    function toggleCatCareTag(tag) {
      const dayData = (window.currentDayData && window.currentDayData.date === currentDate)
        ? window.currentDayData
        : getDayDataLocal(currentDate);
      if (!dayData.catCareTags) dayData.catCareTags = {};
      dayData.catCareTags[tag] = !dayData.catCareTags[tag];
      saveDayDataLocal(currentDate, dayData);
      window.currentDayData = dayData;
      renderDynamicRoutines();
      if (db) db.collection('diary_days').doc(currentDate).set(dayData, { merge: true }).catch(console.error);
    }

    function completeAllMorningRoutines() {
      const defs = getRoutineDefs();
      const morningActive = defs.morning.filter(i => !i.paused);
      const dayData = (window.currentDayData && window.currentDayData.date === currentDate)
        ? window.currentDayData
        : getDayDataLocal(currentDate);
      if (!dayData.dynamicRoutineChecks) dayData.dynamicRoutineChecks = {};

      morningActive.forEach(i => {
        dayData.dynamicRoutineChecks[i.id] = true;
      });

      // 💡 먼저 체크 상태 확정 저장
      saveDayDataLocal(currentDate, dayData);
      window.currentDayData = dayData;

      autoFillTimetableNow('아침루틴', 'routine');
      renderDynamicRoutines();
      renderRoutineProgressTracker();
      renderCalendar();
    }

    function toggleBookClubMode() {
      const isClub = document.getElementById('bookClubToggle')?.checked;
      const defs = getRoutineDefs();
      let clubItem = defs.evening.find(i => i.id === 'club_special');
      if (isClub) {
        if (!clubItem) {
          defs.evening.push({ id: 'club_special', cat: '🧶 마무리', name: '달보드레(독서모임)', autoTime: false, autoCat: 'bookclub', paused: false });
          saveRoutineDefs(defs);
        } else {
          clubItem.paused = false;
          clubItem.autoTime = false; // 💡 타임테이블 자동 등록 해제!
          saveRoutineDefs(defs);
        }
      } else {
        if (clubItem) {
          clubItem.paused = true;
          saveRoutineDefs(defs);
        }
      }
    }

    function renderDynamicRoutines() {
      const defs = getRoutineDefs();
      const dayData = getDayDataLocal(currentDate);
      const checks = dayData.dynamicRoutineChecks || {};
      const catTags = dayData.catCareTags || {};
      const rest = dayData.routineRest || {};

      // 아침 루틴
      const mWrapper = document.getElementById('morningRoutineContentWrapper');
      const mRestBtn = document.getElementById('morningRestBtn');
      if (mRestBtn) {
        mRestBtn.className = rest.morning 
          ? 'text-[10px] bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold px-2 py-0.5 rounded-lg whitespace-nowrap'
          : 'text-[10px] bg-stone-100 hover:bg-stone-200 text-stone-600 border border-stone-200 font-bold px-2 py-0.5 rounded-lg whitespace-nowrap';
      }

      if (rest.morning) {
        document.getElementById('morningProgressBadge').innerText = '휴식 🍃';
        mWrapper.innerHTML = `
          <div class="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl text-center text-emerald-900 text-xs font-semibold">
            ☕ 오늘은 아침 루틴 없이 편안히 쉬어가는 날이에요! (통계 제외)
          </div>
        `;
      } else {
        const activeMorning = defs.morning.filter(i => !i.paused);
        const categories = defs.categories?.morning || [...new Set(activeMorning.map(i => i.cat))];
        let doneCount = activeMorning.filter(i => checks[i.id]).length;
        let pct = activeMorning.length > 0 ? Math.round((doneCount / activeMorning.length) * 100) : 0;
        document.getElementById('morningProgressBadge').innerText = `${pct}%`;

        mWrapper.innerHTML = `
          <div class="space-y-2 text-xs">
            ${categories.map(cat => {
              const items = activeMorning.filter(i => i.cat === cat);
              if (items.length === 0) return '';
              return `
                <div class="p-2 bg-stone-50 rounded-xl border border-stone-100 flex flex-wrap items-center justify-between gap-1">
                  <span class="text-[11px] font-bold text-stone-600">${cat}</span>
                  <div class="flex items-center gap-2 flex-wrap">
                    ${items.map(i => `
                      <label class="flex items-center gap-1 cursor-pointer whitespace-nowrap">
                        <input type="checkbox" ${checks[i.id] ? 'checked' : ''} onchange="toggleDynamicRoutineCheck('morning', '${i.id}', ${i.autoTime}, '${i.autoCat}', '${i.name}')" class="rounded text-amber-500">
                        <span class="text-[11px] ${checks[i.id] ? 'line-through text-stone-300' : 'text-stone-700'}">${i.name}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      // 저녁 루틴
      const eWrapper = document.getElementById('eveningRoutineContentWrapper');
      const eRestBtn = document.getElementById('eveningRestBtn');
      if (eRestBtn) {
        eRestBtn.className = rest.evening 
          ? 'text-[10px] bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold px-2 py-0.5 rounded-lg whitespace-nowrap'
          : 'text-[10px] bg-stone-100 hover:bg-stone-200 text-stone-600 border border-stone-200 font-bold px-2 py-0.5 rounded-lg whitespace-nowrap';
      }

      if (rest.evening) {
        document.getElementById('eveningProgressBadge').innerText = '휴식 🍃';
        eWrapper.innerHTML = `
          <div class="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl text-center text-emerald-900 text-xs font-semibold">
            🛋️ 오늘은 저녁 루틴 없이 푹 쉬는 힐링 데이예요! (통계 제외)
          </div>
        `;
      } else {
        const activeEvening = defs.evening.filter(i => !i.paused);
        const categories = defs.categories?.evening || [...new Set(activeEvening.map(i => i.cat))];
        let doneCount = activeEvening.filter(i => checks[i.id]).length;
        let pct = activeEvening.length > 0 ? Math.round((doneCount / activeEvening.length) * 100) : 0;
        document.getElementById('eveningProgressBadge').innerText = `${pct}%`;

        eWrapper.innerHTML = `
          <div class="space-y-2 text-xs">
            ${categories.map(cat => {
              const items = activeEvening.filter(i => i.cat === cat);
              if (items.length === 0) return '';
              return `
                <div class="p-2 bg-stone-50 rounded-xl border border-stone-100 flex flex-wrap items-center justify-between gap-1">
                  <span class="text-[11px] font-bold text-stone-600">${cat}</span>
                  <div class="flex items-center gap-2 flex-wrap">
                    ${items.map(i => `
                      <div class="flex items-center gap-1">
                        <label class="flex items-center gap-1 cursor-pointer whitespace-nowrap">
                          <input type="checkbox" ${checks[i.id] ? 'checked' : ''} onchange="toggleDynamicRoutineCheck('evening', '${i.id}', ${i.autoTime}, '${i.autoCat}', '${i.name}')" class="rounded text-indigo-500">
                          <span class="text-[11px] ${checks[i.id] ? 'line-through text-stone-300' : 'text-stone-700'}">${i.name}</span>
                        </label>
                        ${i.isCatTime ? `
                          <div class="inline-flex gap-0.5 ml-1 text-[9px]">
                            <button onclick="toggleCatCareTag('brush')" class="px-1 py-0.2 rounded border ${catTags.brush ? 'bg-amber-200 border-amber-300 font-bold' : 'bg-white border-stone-200 text-stone-400'}">빗질</button>
                            <button onclick="toggleCatCareTag('treat')" class="px-1 py-0.2 rounded border ${catTags.treat ? 'bg-amber-200 border-amber-300 font-bold' : 'bg-white border-stone-200 text-stone-400'}">간식</button>
                            <button onclick="toggleCatCareTag('play')" class="px-1 py-0.2 rounded border ${catTags.play ? 'bg-amber-200 border-amber-300 font-bold' : 'bg-white border-stone-200 text-stone-400'}">사냥</button>
                          </div>
                        ` : ''}
                      </div>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }
    }

    // 루틴 설정 팝업 & 카테고리 관리
    function openRoutineCustomModal(type) {
      routineModalTarget = type;
      document.getElementById('routineModalHeaderTitle').innerText = 
        type === 'morning' ? '☀️ 아침 루틴 설정' : '🌙 저녁 루틴 설정';
      document.getElementById('categoryManagerArea').classList.add('hidden');
      updateRoutineCustomCatSelect();
      renderRoutineModalItems();
      document.getElementById('routineCustomModal').classList.remove('hidden');
    }

    function closeRoutineCustomModal() {
      document.getElementById('routineCustomModal').classList.add('hidden');
    }

    function updateRoutineCustomCatSelect() {
      const catSelect = document.getElementById('newRoutineCustomCat');
      const defs = getRoutineDefs();
      const cats = defs.categories?.[routineModalTarget] || [];
      catSelect.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
    }

    function toggleCategoryManagerSection() {
      const area = document.getElementById('categoryManagerArea');
      const isHidden = area.classList.toggle('hidden');
      if (!isHidden) renderCategoryManagerList();
    }

    function renderCategoryManagerList() {
      const container = document.getElementById('categoryManagerList');
      const defs = getRoutineDefs();
      const cats = defs.categories?.[routineModalTarget] || [];

      container.innerHTML = cats.map((cat, idx) => `
        <div class="flex items-center justify-between p-1 rounded bg-white border border-amber-200 text-xs">
          <span onclick="editCategoryName(${idx})" class="font-bold text-amber-950 truncate cursor-pointer hover:underline flex items-center gap-1" title="클릭하여 수정">
            <span>${cat}</span> ${EDIT_SVG_ICON}
          </span>
          <div class="flex items-center gap-1 shrink-0">
            <button onclick="moveCategoryOrder(${idx}, -1)" class="text-stone-400 hover:text-stone-700 text-[10px] px-0.5">▲</button>
            <button onclick="moveCategoryOrder(${idx}, 1)" class="text-stone-400 hover:text-stone-700 text-[10px] px-0.5">▼</button>
            <button onclick="deleteCategory(${idx})" class="text-stone-300 hover:text-rose-500 text-xs px-1">✕</button>
          </div>
        </div>
      `).join('');
    }

    function promptAddNewCategory() {
      const name = prompt("새로운 카테고리(그룹) 이름을 입력해주세요:\n(예: 🧘 폼롤러·요가, 🐾 집사케어)");
      if (!name || !name.trim()) return;
      const defs = getRoutineDefs();
      if (!defs.categories) defs.categories = { morning: [], evening: [] };
      if (!defs.categories[routineModalTarget]) defs.categories[routineModalTarget] = [];
      defs.categories[routineModalTarget].push(name.trim());
      saveRoutineDefs(defs);
      updateRoutineCustomCatSelect();
      renderCategoryManagerList();
    }

    function editCategoryName(idx) {
      const defs = getRoutineDefs();
      const oldName = defs.categories[routineModalTarget][idx];
      const newName = prompt("카테고리 이름을 수정해주세요:", oldName);
      if (!newName || !newName.trim()) return;

      defs.categories[routineModalTarget][idx] = newName.trim();
      defs[routineModalTarget].forEach(item => {
        if (item.cat === oldName) item.cat = newName.trim();
      });

      saveRoutineDefs(defs);
      updateRoutineCustomCatSelect();
      renderCategoryManagerList();
      renderRoutineModalItems();
    }

    function moveCategoryOrder(idx, delta) {
      const defs = getRoutineDefs();
      const list = defs.categories[routineModalTarget];
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      const temp = list[idx];
      list[idx] = list[targetIdx];
      list[targetIdx] = temp;
      saveRoutineDefs(defs);
      updateRoutineCustomCatSelect();
      renderCategoryManagerList();
    }

    function deleteCategory(idx) {
      if (!confirm("이 카테고리를 삭제할까요?\n소속된 루틴 항목들은 기본 카테고리로 유지됩니다.")) return;
      const defs = getRoutineDefs();
      defs.categories[routineModalTarget].splice(idx, 1);
      saveRoutineDefs(defs);
      updateRoutineCustomCatSelect();
      renderCategoryManagerList();
    }

    function renderRoutineModalItems() {
      const container = document.getElementById('routineModalItemList');
      const defs = getRoutineDefs();
      const list = defs[routineModalTarget] || [];

      container.innerHTML = list.map((item, idx) => `
        <div class="p-2 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-1.5">
          <div class="flex-1 min-w-0 flex items-center gap-1">
            <span class="text-[9px] bg-stone-200 text-stone-600 px-1 py-0.2 rounded font-bold shrink-0">${item.cat}</span>
            <span onclick="editRoutineItemName('${item.id}')" class="text-xs font-semibold ${item.paused ? 'line-through text-stone-400' : 'text-stone-800'} cursor-pointer hover:text-amber-800 truncate flex items-center gap-1" title="클릭하여 이름 수정">
              <span>${item.name}</span> ${EDIT_SVG_ICON}
            </span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button onclick="moveRoutineItemOrder('${item.id}', -1)" title="위로" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5">▲</button>
            <button onclick="moveRoutineItemOrder('${item.id}', 1)" title="아래로" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5">▼</button>
            <button onclick="togglePauseRoutineItem('${item.id}')" title="숨김/재개" class="p-1 rounded bg-white border border-stone-200 hover:bg-stone-100 inline-flex items-center">
              <svg class="w-2.5 h-2.5 ${item.paused ? 'text-stone-300' : 'text-stone-600'} fill-current" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>
            </button>
            <button onclick="deleteRoutineItem('${item.id}')" class="text-stone-300 hover:text-rose-500 text-xs px-1">✕</button>
          </div>
        </div>
      `).join('');
    }

    function moveRoutineItemOrder(id, delta) {
      const defs = getRoutineDefs();
      const list = defs[routineModalTarget];
      const idx = list.findIndex(i => i.id === id);
      if (idx === -1) return;
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      const temp = list[idx];
      list[idx] = list[targetIdx];
      list[targetIdx] = temp;
      saveRoutineDefs(defs);
      renderRoutineModalItems();
    }

    function addNewCustomRoutineItem() {
      const input = document.getElementById('newRoutineCustomName');
      const name = input.value.trim();
      if (!name) return;
      const cat = document.getElementById('newRoutineCustomCat').value;
      const defs = getRoutineDefs();

      defs[routineModalTarget].push({
        id: 'c_' + Date.now(),
        cat,
        name,
        autoTime: true,
        autoCat: 'routine',
        paused: false
      });

      input.value = '';
      saveRoutineDefs(defs);
      renderRoutineModalItems();
    }

    function editRoutineItemName(id) {
      const defs = getRoutineDefs();
      const target = defs[routineModalTarget].find(i => i.id === id);
      if (!target) return;
      const newName = prompt("루틴 이름을 수정해주세요:", target.name);
      if (!newName || !newName.trim()) return;
      target.name = newName.trim();
      saveRoutineDefs(defs);
      renderRoutineModalItems();
    }

    function togglePauseRoutineItem(id) {
      const defs = getRoutineDefs();
      const target = defs[routineModalTarget].find(i => i.id === id);
      if (target) {
        target.paused = !target.paused;
        saveRoutineDefs(defs);
        renderRoutineModalItems();
      }
    }

    function deleteRoutineItem(id) {
      if (!confirm("정말 이 루틴을 완전히 삭제할까요?")) return;
      const defs = getRoutineDefs();
      defs[routineModalTarget] = defs[routineModalTarget].filter(i => i.id !== id);
      saveRoutineDefs(defs);
      renderRoutineModalItems();
    }

// 1. 공통 식후 컨디션 옵션 목록
const MEAL_CONDITIONS = [
  { value: "", text: "식후 컨디션" },
  { value: "good", text: "🌿 속편함" },
  { value: "satisfied", text: "😋 기분좋은 포만감" },
  { value: "full", text: "🤰 과식/배부름" },
  { value: "hungry", text: "🥣 허기짐/부족" },
  { value: "tired", text: "🥱 식곤증" },
  { value: "heavy", text: "🪨 더부룩/소화불량" }
];

// 식단 및 간식 섹션 구조 정의
const MEAL_SECTIONS = [
  {
    type: 'meal',
    id: 1,
    title: '☀️ 아침',
    hasFastSugar: true,
    checkboxes: [{ id: 'mealVege_1', label: '🥗채단탄', fn: 'saveDayData()' }]
  },
  {
    type: 'snack',
    key: 'am',
    title: '🥐 오전간식',
    placeholder: '간식 메뉴 및 메모를 자유롭게 적어보세요...'
  },
  {
    type: 'meal',
    id: 2,
    title: '🍚 점심',
    hasFastSugar: false,
    checkboxes: [
      { id: 'mealAcv_2', label: '🍏애사비', fn: 'onMealAcvChange()' },
      { id: 'mealVege_2', label: '🥗채단탄', fn: 'saveDayData()' },
      { id: 'mealWalk_2', label: '🏃운동', fn: 'saveDayData()' }
    ]
  },
  {
    type: 'snack',
    key: 'pm',
    title: '🍪 오후간식',
    placeholder: '오후 간식 메뉴 및 음료 메모...'
  },
  {
    type: 'meal',
    id: 3,
    title: '🍲 저녁',
    hasFastSugar: false,
    checkboxes: [
      { id: 'mealAcv_3', label: '🍏애사비', fn: 'onMealAcvChange()' },
      { id: 'mealVege_3', label: '🥗채단탄', fn: 'saveDayData()' },
      { id: 'mealWalk_3', label: '🏃운동', fn: 'saveDayData()' }
    ]
  },
  {
    type: 'snack',
    key: 'night',
    title: '🌙 밤간식',
    placeholder: '밤간식 메뉴 및 메모를 자유롭게 적어보세요...'
  }
];

// 3. 식단 & 간식 동적 렌더링 함수
function renderMealSection() {
  const container = document.getElementById('mealScheduleContainer');
  if (!container) return;

  const condOptionsHtml = MEAL_CONDITIONS
    .map(c => `<option value="${c.value}">${c.text}</option>`)
    .join('');

  container.innerHTML = MEAL_SECTIONS.map(item => {
    if (item.type === 'meal') {
      const chkHtml = item.checkboxes.map(chk => 
        `<label class="flex items-center gap-0.5 whitespace-nowrap cursor-pointer">
          <input type="checkbox" id="${chk.id}" onchange="${chk.fn}">${chk.label}
        </label>`
      ).join('');

      return `
        <div class="p-2.5 rounded-xl bg-warm-50 border border-stone-200 space-y-1.5">
          <div class="flex items-center justify-between">
            <span class="font-bold text-stone-700">${item.title}</span>
            <div class="flex items-center gap-1">
              <input type="text" id="mealTime_${item.id}" placeholder="00:00" maxlength="5" onkeyup="formatTimeInput(this)" onchange="saveDayData()" class="w-14 text-center text-[10px] bg-white border border-stone-200 rounded px-1 py-0.5 focus:outline-none">
              ${item.hasFastSugar ? `<input type="number" id="sugarFast" placeholder="공복" onchange="saveDayData()" class="w-12 text-[10px] bg-white border border-stone-200 rounded px-1 text-center">` : ''}
              <input type="number" id="sugarPost_${item.id}" placeholder="식후" onchange="saveDayData()" class="w-12 text-[10px] bg-white border border-stone-200 rounded px-1 text-center">
            </div>
          </div>
          <input type="text" id="mealMenu_${item.id}" placeholder="식단 메뉴..." onchange="saveDayData()" class="w-full bg-white border border-stone-200 rounded-lg p-1.5 text-xs">
          <div class="flex items-center justify-between text-[11px]">
            <div class="flex items-center gap-1.5">${chkHtml}</div>
            <select id="mealCond_${item.id}" onchange="saveDayData()" class="bg-white border border-stone-200 rounded text-[10px] px-1 py-0.5 text-stone-600 focus:outline-none">
              ${condOptionsHtml}
            </select>
          </div>
          <div id="supplementsList_${item.id}" class="pt-1.5 border-t border-stone-200/50 space-y-1 mt-1 empty:hidden"></div>
        </div>
      `;
    } else {
      return `
        <div class="p-2.5 rounded-xl bg-[#faf7f2] border border-[#ebe4da] space-y-1.5 text-xs">
          <div class="flex items-center justify-between">
            <span class="font-bold text-amber-900 text-[11px] flex items-center gap-1">${item.title}</span>
            <input type="text" id="snackTime_${item.key}" placeholder="00:00" maxlength="5" onkeyup="formatTimeInput(this)" onchange="saveDayData()" class="w-14 text-center text-[10px] bg-white border border-stone-200 rounded px-1 py-0.5 focus:outline-none">
          </div>
          <input type="text" id="snackMenu_${item.key}" placeholder="${item.placeholder}" onchange="saveDayData()" class="w-full bg-white border border-stone-200 rounded px-2.5 py-1.5 text-[11px] placeholder:text-stone-300 focus:outline-none">
        </div>
      `;
    }
  }).join('');
}

    // 식단 🍏 애사비 ↔ 상단 드링크 트래커 스마트 자동연동
    function onMealAcvChange() {
      const acv2 = document.getElementById('mealAcv_2')?.checked || false;
      const acv3 = document.getElementById('mealAcv_3')?.checked || false;
      const count = (acv2 ? 1 : 0) + (acv3 ? 1 : 0);

      const dayData = (window.currentDayData && window.currentDayData.date === currentDate)
        ? window.currentDayData
        : getDayDataLocal(currentDate);
      dayData.acvCount = count;
      if (!dayData.health) dayData.health = {};
      if (!dayData.health.meals) dayData.health.meals = [{}, {}, {}];
      if (dayData.health.meals[1]) dayData.health.meals[1].acv = acv2;
      if (dayData.health.meals[2]) dayData.health.meals[2].acv = acv3;

      saveDayDataLocal(currentDate, dayData);
      window.currentDayData = dayData;
      renderDrinkTracker(dayData);
      saveDayData();
    }

    function renderDrinkTracker(data) {
      data = data || {};
      const waterEl = document.getElementById('drinkWaterDrops');
      const acvEl = document.getElementById('drinkAcvDrops');
      const coffeeEl = document.getElementById('drinkCoffeeDrops');
      if (!waterEl) return;

      const waterCount = data.waterCount || 0;
      const acvCount = data.acvCount || 0;
      const coffeeCount = data.coffeeCount || 0;

      // 💧 물방울 6개
      waterEl.innerHTML = [1, 2, 3, 4, 5, 6].map(i => `
        <span onclick="toggleDrinkItem('waterCount', ${i})" class="transition-transform hover:scale-125 ${i <= waterCount ? 'opacity-100' : 'opacity-25 grayscale'}">💧</span>
      `).join('');

      // 🍏 애사비 2개
      if (acvEl) {
        acvEl.innerHTML = [1, 2].map(i => `
          <span onclick="toggleDrinkItem('acvCount', ${i})" class="transition-transform hover:scale-125 ${i <= acvCount ? 'opacity-100' : 'opacity-25 grayscale'}">🍏</span>
        `).join('');
      }

      // ☕ 커피 1개
      if (coffeeEl) {
        coffeeEl.innerHTML = `
          <span onclick="toggleDrinkItem('coffeeCount', 1)" class="transition-transform hover:scale-125 ${coffeeCount >= 1 ? 'opacity-100' : 'opacity-25 grayscale'}">☕</span>
        `;
      }
    }

    function toggleDrinkItem(key, idx) {
      const dayData = (window.currentDayData && window.currentDayData.date === currentDate)
        ? window.currentDayData
        : getDayDataLocal(currentDate);
      let curr = dayData[key] || 0;
      let next = curr === idx ? idx - 1 : idx;
      dayData[key] = next;

      if (key === 'acvCount') {
        const isAcv1 = next >= 1;
        const isAcv2 = next >= 2;
        if (document.getElementById('mealAcv_2')) document.getElementById('mealAcv_2').checked = isAcv1;
        if (document.getElementById('mealAcv_3')) document.getElementById('mealAcv_3').checked = isAcv2;
        if (!dayData.health) dayData.health = {};
        if (!dayData.health.meals) dayData.health.meals = [{}, {}, {}];
        if (dayData.health.meals[1]) dayData.health.meals[1].acv = isAcv1;
        if (dayData.health.meals[2]) dayData.health.meals[2].acv = isAcv2;
      }

      saveDayDataLocal(currentDate, dayData);
      window.currentDayData = dayData;
      renderDrinkTracker(dayData);
      saveDayData();
    }

    // 독서 & 뜨개 시간 소급 & 수동 입력
    function resetKnitRow() {
      if (confirm("뜨개 단수를 0단으로 리셋할까요?")) {
        document.getElementById('knitRowCount').innerText = "0";
        saveDayData();
      }
    }

    function toggleKnitTimer() {
      const btn = document.getElementById('knitTimerBtn');
      if (!knitTimerStartTime) {
        knitTimerStartTime = new Date();
        btn.innerText = "종료 ⏹";
        btn.className = "text-[10px] bg-rose-700 hover:bg-rose-800 text-white font-bold py-1.5 rounded-lg shadow-2xs animate-pulse";
      } else {
        const endTime = new Date();
        const diffMins = Math.round((endTime - knitTimerStartTime) / (1000 * 60));
        knitTimerStartTime = null;
        btn.innerText = "시작 ▶";
        btn.className = "text-[10px] bg-rose-500 hover:bg-rose-600 text-white font-bold py-1.5 rounded-lg shadow-2xs";

        if (diffMins > 0) {
          quickAddMinutes("뜨개", "hobby", diffMins);
        }
      }
    }

    function toggleBookTimer() {
      const btn = document.getElementById('bookTimerBtn');
      if (!bookTimerStartTime) {
        bookTimerStartTime = new Date();
        btn.innerText = "종료 ⏹";
        btn.className = "text-[10px] bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-1.5 rounded-lg shadow-2xs animate-pulse";
      } else {
        const endTime = new Date();
        const diffMins = Math.round((endTime - bookTimerStartTime) / (1000 * 60));
        bookTimerStartTime = null;
        btn.innerText = "시작 ▶";
        btn.className = "text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 rounded-lg shadow-2xs";

        if (diffMins > 0) {
          quickAddMinutes("독서", "hobby", diffMins);
        }
      }
    }

    function quickAddMinutes(text, category, mins) {
      const now = new Date();
      let h = now.getHours();
      if (h < 7) h = 7;
      if (h > 24) h = 24;
      const b = Math.floor(now.getMinutes() / 10);
      const blocksCount = Math.max(1, Math.round(mins / 10));

      for (let i = 0; i < blocksCount; i++) {
        let currH = h + Math.floor((b + i) / 6);
        let currB = (b + i) % 6;
        if (currH > 24) break;
        const hStr = currH < 10 ? `0${currH}` : `${currH}`;
        setBlockData(hStr, currB, text, category);
      }
      saveDayData();
      if (timetableViewMode === 'timeline') renderVerticalTimeline();
      alert(`✨ ${text} ${mins}분이 타임테이블에 반영되었어요!`);
    }

    function openManualTimeModal(text, cat) {
      manualTimeTarget = { text, cat };
      document.getElementById('manualTimeModalTitle').innerText = `${text} 시간 직접 입력`;
      const now = new Date();
      const hStr = now.getHours() < 10 ? `0${now.getHours()}` : `${now.getHours()}`;
      const mStr = now.getMinutes() < 10 ? `0${now.getMinutes()}` : `${now.getMinutes()}`;
      document.getElementById('manualStartTime').value = `${hStr}:${mStr}`;
      document.getElementById('manualTimeModal').classList.remove('hidden');
    }

    function closeManualTimeModal() {
      document.getElementById('manualTimeModal').classList.add('hidden');
    }

    function confirmManualTimeSave() {
      const timeVal = document.getElementById('manualStartTime').value;
      const dur = parseInt(document.getElementById('manualDurationSelect').value, 10);
      if (!timeVal) return;

      const [hPart, mPart] = timeVal.split(':').map(Number);
      let startH = Math.max(7, Math.min(24, hPart));
      let startB = Math.floor(mPart / 10);
      const blocksCount = Math.max(1, Math.round(dur / 10));

      for (let i = 0; i < blocksCount; i++) {
        let currH = startH + Math.floor((startB + i) / 6);
        let currB = (startB + i) % 6;
        if (currH > 24) break;
        const hStr = currH < 10 ? `0${currH}` : `${currH}`;
        setBlockData(hStr, currB, manualTimeTarget.text, manualTimeTarget.cat);
      }
      saveDayData();
      closeManualTimeModal();
      if (timetableViewMode === 'timeline') renderVerticalTimeline();
      alert(`✨ ${manualTimeTarget.text} ${dur}분이 오차 없이 기록되었어요!`);
    }

    function updateKnitRow(delta) {
      const el = document.getElementById('knitRowCount');
      let val = Math.max(0, parseInt(el.innerText || '0') + delta);
      el.innerText = val;
      saveDayData();
    }

    // 데일리 TO-DO (첫날 / 말일 / 분기, 미니멀 파스텔 텍스트 뱃지, 스크롤 박멸 오가닉 높이)
    function onRoutineTypeChange(val) {
      const selector = document.getElementById('weeklyDaysSelector');
      if (val === 'weekly') {
        selector.classList.remove('hidden');
        selectedWeeklyDays = [];
        renderWeekDayChips();
      } else {
        selector.classList.add('hidden');
      }
    }

    function toggleWeekDayChip(dayNum) {
      const idx = selectedWeeklyDays.indexOf(dayNum);
      if (idx > -1) {
        selectedWeeklyDays.splice(idx, 1);
      } else {
        selectedWeeklyDays.push(dayNum);
      }
      renderWeekDayChips();
    }

    function renderWeekDayChips() {
      [0, 1, 2, 3, 4, 5, 6].forEach(d => {
        const chip = document.getElementById(`wd_chip_${d}`);
        if (chip) {
          if (selectedWeeklyDays.includes(d)) {
            chip.className = 'px-2 py-1 rounded-lg border border-amber-300 bg-amber-100 text-amber-900 font-bold';
          } else {
            chip.className = 'px-2 py-1 rounded-lg border border-stone-200 bg-white text-stone-400 font-medium';
          }
        }
      });
    }

    function subscribeRoutineMaster() {
      renderDayRoutineTodos();
      if (!db) return;
      if (unsubscribeRoutines) unsubscribeRoutines();
      unsubscribeRoutines = db.collection('routine_master').doc('list')
        .onSnapshot(doc => {
          if (doc.exists) {
            localStorage.setItem('mingle_routine_rules', JSON.stringify(doc.data().rules || []));
            renderDayRoutineTodos();
          }
        }, err => console.error(err));
    }

    function getRoutineRules() {
      const defaultRules = [
        { id: 1, text: "물 1.5L 마시기", type: "daily", sortOrder: 1 },
        { id: 2, text: "참마 화장실 청소 🚽", type: "weekly", days: [4], sortOrder: 2 },
        { id: 3, text: "월세 보내기 🏠", type: "monthly_last", sortOrder: 3 },
        { id: 4, text: "칫솔 바꾸기", type: "quarterly", sortOrder: 4 },
        { id: 5, text: "브리타 필터 바꾸기", type: "quarterly", sortOrder: 5 }
      ];
      return JSON.parse(localStorage.getItem('mingle_routine_rules') || JSON.stringify(defaultRules));
    }

    function saveRoutineRules(rules) {
      localStorage.setItem('mingle_routine_rules', JSON.stringify(rules));
      renderDayRoutineTodos();
      if (db) db.collection('routine_master').doc('list').set({ rules }).catch(console.error);
    }

    function addRoutineTodo() {
      const input = document.getElementById('newRoutineTodoInput');
      const text = input.value.trim();
      if (!text) return;

      const type = document.getElementById('routineTypeSelect').value;
      const rules = getRoutineRules();

      const newRule = {
        id: Date.now(),
        text,
        type,
        days: type === 'weekly' ? [...selectedWeeklyDays] : null,
        createdDate: currentDate,
        sortOrder: Date.now()
      };

      rules.push(newRule);
      input.value = '';
      selectedWeeklyDays = [];
      renderWeekDayChips();
      saveRoutineRules(rules);
    }

    function moveRoutineOrder(id, delta) {
      let rules = getRoutineRules();
      const idx = rules.findIndex(r => r.id === id);
      if (idx === -1) return;
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= rules.length) return;
      const temp = rules[idx];
      rules[idx] = rules[targetIdx];
      rules[targetIdx] = temp;
      saveRoutineRules(rules);
    }

    function deleteRoutineRule(id) {
      let rules = getRoutineRules();
      rules = rules.filter(r => r.id !== id);
      saveRoutineRules(rules);
    }

    function toggleDayRoutineCheck(ruleId) {
      const dayData = getDayDataLocal(currentDate);
      if (!dayData.routineChecks) dayData.routineChecks = {};
      dayData.routineChecks[ruleId] = !dayData.routineChecks[ruleId];
      saveDayDataLocal(currentDate, dayData);
      renderDayRoutineTodos();
      if (db) db.collection('diary_days').doc(currentDate).set(dayData).catch(console.error);
    }

    function renderDayRoutineTodos() {
      const container = document.getElementById('routineTodoList');
      if (!container) return;

      const parts = currentDate.split('-');
      const year = parseInt(parts[0], 10);
      const monthIdx = parseInt(parts[1], 10) - 1;
      const d = new Date(year, monthIdx, parseInt(parts[2], 10));
      const dayOfWeek = d.getDay();
      const dateNum = d.getDate();
      const monthNum = d.getMonth() + 1;
      const lastDayOfMonth = new Date(year, monthIdx + 1, 0).getDate();

      const rules = getRoutineRules();
      const dayData = getDayDataLocal(currentDate);
      const checks = dayData.routineChecks || {};

      const activeRules = rules.filter(r => {
        if (r.type === 'daily') return true;
        if (r.type === 'weekly') return r.days && r.days.includes(dayOfWeek);
        if (r.type === 'monthly_first' || r.type === 'monthly') return dateNum === 1;
        if (r.type === 'monthly_last') return dateNum === lastDayOfMonth;
        if (r.type === 'quarterly') return dateNum === 1 && [1, 4, 7, 10].includes(monthNum);
        return false;
      });

      // 3단계 정렬: 1순위(주기 짧은순) ➔ 2순위(가나다순)
      const typeRank = { daily: 1, weekly: 2, monthly_first: 3, monthly: 3, monthly_last: 4, quarterly: 5 };
      activeRules.sort((a, b) => {
        const rankDiff = (typeRank[a.type] || 9) - (typeRank[b.type] || 9);
        if (rankDiff !== 0) return rankDiff;
        return a.text.localeCompare(b.text, 'ko');
      });

      document.getElementById('routineTodoCount').innerText = `${activeRules.length}건`;

      if (activeRules.length === 0) {
        container.innerHTML = `<p class="text-[11px] text-stone-300 py-2 text-center">오늘 등록된 정기 투두가 없어요 🌿</p>`;
        return;
      }

      const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

      container.innerHTML = activeRules.map((r) => {
        const isDone = !!checks[r.id];
        // 이모지 싹 뺀 미니멀 파스텔 단어 뱃지
        let badge = '';
        if (r.type === 'daily') badge = '<span class="text-[9px] bg-amber-50 text-amber-900 border border-amber-200 px-1.5 py-0.2 rounded font-semibold shrink-0">매일</span>';
        else if (r.type === 'weekly') badge = `<span class="text-[9px] bg-sky-50 text-sky-900 border border-sky-200 px-1.5 py-0.2 rounded font-semibold shrink-0">${dayNames[dayOfWeek]}요일</span>`;
        else if (r.type === 'monthly_first' || r.type === 'monthly') badge = '<span class="text-[9px] bg-emerald-50 text-emerald-900 border border-emerald-200 px-1.5 py-0.2 rounded font-semibold shrink-0">첫날</span>';
        else if (r.type === 'monthly_last') badge = '<span class="text-[9px] bg-rose-50 text-rose-900 border border-rose-200 px-1.5 py-0.2 rounded font-semibold shrink-0">말일</span>';
        else if (r.type === 'quarterly') badge = '<span class="text-[9px] bg-purple-50 text-purple-900 border border-purple-200 px-1.5 py-0.2 rounded font-semibold shrink-0">분기</span>';

        return `
          <div class="flex items-center justify-between p-1.5 rounded-lg bg-stone-50 border border-stone-100 text-xs">
            <label class="flex items-center gap-1.5 flex-1 cursor-pointer min-w-0 pr-1">
              <input type="checkbox" ${isDone ? 'checked' : ''} onchange="toggleDayRoutineCheck(${r.id})" class="rounded text-amber-500">
              <span class="${isDone ? 'line-through text-stone-300' : 'text-stone-700 font-medium'} truncate">${r.text}</span>
              ${badge}
            </label>
            <div class="flex items-center gap-1 shrink-0">
              <button onclick="moveRoutineOrder(${r.id}, -1)" title="위로" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5">▲</button>
              <button onclick="moveRoutineOrder(${r.id}, 1)" title="아래로" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5">▼</button>
              <button onclick="deleteRoutineRule(${r.id})" title="삭제" class="text-stone-300 hover:text-stone-500 px-1 text-xs">✕</button>
            </div>
          </div>
        `;
      }).join('');
    }

    // 👗 노션 스타일 스마트 옷장 칩 바
    const DEFAULT_OOTD_CLOSET = {
      top: ['민트 브이넥 니트', '아이보리 셔츠', '화이트 반팔티'],
      bottom: ['연청 데님', '블랙 슬랙스', '베이지 코튼팬츠'],
      shoes: ['화이트 스니커즈', '반스 체커보드', '컨버스 로우'],
      bag: ['미피 네트백', '블랙 백팩', '캔버스 에코백']
    };

    function getOotdCloset() {
      return JSON.parse(localStorage.getItem('mingle_ootd_closet') || JSON.stringify(DEFAULT_OOTD_CLOSET));
    }

    function saveOotdCloset(closet) {
      localStorage.setItem('mingle_ootd_closet', JSON.stringify(closet));
      renderOotdChips();
    }

    function promptAddOotdChip(group) {
      const item = prompt("새로운 의류/아이템을 등록해주세요:");
      if (!item || !item.trim()) return;
      const closet = getOotdCloset();
      if (!closet[group]) closet[group] = [];
      closet[group].push(item.trim());
      saveOotdCloset(closet);
    }

    function deleteOotdChip(group, idx) {
      const closet = getOotdCloset();
      if (!closet[group]) return;
      closet[group].splice(idx, 1);
      saveOotdCloset(closet);
    }

    function toggleSelectOotdChip(group, item) {
      const dayData = getDayDataLocal(currentDate);
      if (!dayData.ootdSelected) dayData.ootdSelected = { top: '', bottom: '', shoes: '', bag: '' };
      
      if (dayData.ootdSelected[group] === item) {
        dayData.ootdSelected[group] = '';
      } else {
        dayData.ootdSelected[group] = item;
      }
      saveDayDataLocal(currentDate, dayData);
      renderOotdChips();
      saveDayData();
    }

// ==========================================
// 👗 감성 스마트 OOTD & 옷장 모달 두뇌 (6카테고리 네이티브 · 전용 수정 모달 · 100% Firebase)
// ==========================================

window.renderOotdChips = function() { try { renderOotd(); } catch(e){ console.error(e); } };
window.loadOotd = function() { try { renderOotd(); } catch(e){ console.error(e); } };

const OOTD_CATEGORIES = ['outer', 'top', 'bottom', 'socks', 'shoes', 'bag'];
const OOTD_CATEGORY_META = {
  outer: { icon: '🧥', label: '외투' },
  top: { icon: '👕', label: '상의' },
  bottom: { icon: '👖', label: '하의' },
  socks: { icon: '🧦', label: '양말' },
  shoes: { icon: '👟', label: '신발' },
  bag: { icon: '👜', label: '가방' }
};

// 구체적인 색상 키워드가 먼저 매칭되도록 순서 정렬
const OOTD_COLOR_RULES = [
  { keys: ['오프화이트', '아이보리', '크림', 'ivory', 'cream'], hex: '#FAF6EE' },
  { keys: ['화이트', '흰색', '하얀', '백색', 'white'], hex: '#FFFFFF' },
  { keys: ['블랙', '검정', '검은', '흑색', '먹색', 'black'], hex: '#1C1917' },
  { keys: ['다크그레이', '진회색', '차콜', 'charcoal'], hex: '#3F3F46' },
  { keys: ['연회색', '멜란지', '그레이', '회색', '실버', '은색', 'gray', 'grey'], hex: '#9CA3AF' },
  { keys: ['연베이지', '오트밀', 'oatmeal'], hex: '#E7DEC8' },
  { keys: ['베이지', '샌드', 'beige'], hex: '#D6C2A8' },
  { keys: ['카멜', 'camel'], hex: '#B88655' },
  { keys: ['브라운', '갈색', '밤색', '초코', '코코아', '모카', 'brown'], hex: '#6B442A' },
  { keys: ['연그린', '연두', '라임', '새싹', 'lime'], hex: '#A3E635' },
  { keys: ['민트', '에메랄드', '청록', 'mint'], hex: '#5EEAD4' },
  { keys: ['카키', '올리브', '국방', 'khaki', 'olive'], hex: '#65734B' },
  { keys: ['딥그린', '포레스트', '초록', '그린', '녹색', 'green'], hex: '#15803D' },
  { keys: ['라이트블루', '연청', '소라', '스카이', '하늘', 'sky'], hex: '#7DD3FC' },
  { keys: ['진청', '데님', '인디고', 'denim', 'indigo'], hex: '#1E3A8A' },
  { keys: ['중청', '코발트', '블루', '파랑', 'blue'], hex: '#2563EB' },
  { keys: ['네이비', '남색', '곤색', 'navy'], hex: '#172554' },
  { keys: ['연보라', '라벤더', '라일락', 'lavender'], hex: '#C4B5FD' },
  { keys: ['보라', '퍼플', '바이올렛', 'purple'], hex: '#7E22CE' },
  { keys: ['연핑크', '베이비핑크', '딸기우유'], hex: '#FBCFE8' },
  { keys: ['핑크', '분홍', '로즈', 'pink'], hex: '#F472B6' },
  { keys: ['코랄', '살구', '피치', 'coral', 'peach'], hex: '#FB7185' },
  { keys: ['버건디', '와인', '벽돌', '브릭', 'burgundy', 'wine'], hex: '#7F1D1D' },
  { keys: ['레드', '빨강', '붉은', '다홍', '토마토', 'red'], hex: '#DC2626' },
  { keys: ['연노랑', '레몬', '버터', 'lemon', 'butter'], hex: '#FEF08A' },
  { keys: ['머스타드', '겨자', '노랑', '옐로우', 'yellow', 'mustard'], hex: '#EAB308' },
  { keys: ['오렌지', '주황', '귤색', '테라코타', 'orange'], hex: '#EA580C' }
];

const OOTD_PALETTE_CHIPS = [
  '#1C1917', '#3F3F46', '#9CA3AF', '#FFFFFF', '#FAF6EE', '#D6C2A8',
  '#B88655', '#6B442A', '#A3E635', '#5EEAD4', '#65734B', '#15803D',
  '#7DD3FC', '#2563EB', '#172554', '#C4B5FD', '#7E22CE', '#F472B6',
  '#DC2626', '#EAB308'
];

function escapeOotdHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeOotdJs(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;');
}

function detectClothColor(name) {
  const lower = String(name || '').toLowerCase();
  if (!lower) return '#E2E8F0';
  for (const rule of OOTD_COLOR_RULES) {
    if (rule.keys.some(k => lower.includes(k))) return rule.hex;
  }
  return '#E2E8F0';
}

function createEmptyCloset() {
  return { outer: [], top: [], bottom: [], socks: [], shoes: [], bag: [] };
}

function normalizeClosetData(raw) {
  const base = createEmptyCloset();
  if (!raw || typeof raw !== 'object') return base;
  OOTD_CATEGORIES.forEach(cat => {
    base[cat] = Array.isArray(raw[cat]) ? raw[cat] : [];
  });
  return base;
}

window.mingleClosetCache = window.mingleClosetCache || null;
window.mingleAllDiaryDaysCache = window.mingleAllDiaryDaysCache || {};
window.mingleCalDaysCache = window.mingleCalDaysCache || {};
let mingleClosetLoaded = false;
let mingleWearStatsLoaded = false;
let unsubscribeCloset = null;
let activeCategory = 'outer';
let editingOotdItemId = null;

function getClosetData() {
  return normalizeClosetData(window.mingleClosetCache);
}

function saveClosetData(data) {
  const normalized = normalizeClosetData(data);
  window.mingleClosetCache = normalized;
  if (typeof db !== 'undefined' && db) {
    db.collection('closet_data').doc('master').set({
      closet: normalized
    }, { merge: true }).catch(console.error);
  }
}

function subscribeClosetData() {
  renderOotd();
  if (typeof db === 'undefined' || !db) return;
  if (unsubscribeCloset) unsubscribeCloset();
  unsubscribeCloset = db.collection('closet_data').doc('master')
    .onSnapshot(doc => {
      mingleClosetLoaded = true;
      if (doc.exists) {
        const d = doc.data() || {};
        window.mingleClosetCache = normalizeClosetData(d.closet);
      } else {
        window.mingleClosetCache = createEmptyCloset();
      }
      renderOotd();
      renderClosetModalList();
      if (typeof enhanceMingleCalendarUI === 'function') enhanceMingleCalendarUI();
    }, err => {
      console.error(err);
    });
}

function preloadAllDiaryDaysForOotd() {
  if (mingleWearStatsLoaded || typeof db === 'undefined' || !db) return;
  mingleWearStatsLoaded = true;
  db.collection('diary_days').get().then(snap => {
    snap.forEach(doc => {
      window.mingleAllDiaryDaysCache[doc.id] = doc.data() || {};
    });
    const modal = document.getElementById('ootdClosetModal');
    if (modal && !modal.classList.contains('hidden')) {
      renderClosetModalList();
    }
  }).catch(() => {
    mingleWearStatsLoaded = false;
  });
}

function getDayDataForOotd(dateStr) {
  if (window.currentDayData && window.currentDayData.date === dateStr) {
    return window.currentDayData;
  }
  if (window.mingleCalDaysCache && window.mingleCalDaysCache[dateStr]) {
    return window.mingleCalDaysCache[dateStr];
  }
  if (window.mingleAllDiaryDaysCache && window.mingleAllDiaryDaysCache[dateStr]) {
    return window.mingleAllDiaryDaysCache[dateStr];
  }
  return {};
}

function normalizeOotdHex(color) {
  if (!color) return '';
  const hex = String(color).trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(hex)) {
    return '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
  }
  return hex;
}

function syncOotdRepDots(color) {
  const target = normalizeOotdHex(color);
  document.querySelectorAll('[data-ootd-dot]').forEach(dot => {
    const isMatch = Boolean(target && dot.dataset.ootdDot === target);
    dot.setAttribute('aria-pressed', String(isMatch));
    dot.classList.toggle('border-white', isMatch);
    dot.classList.toggle('ring-2', isMatch);
    dot.classList.toggle('ring-stone-500', isMatch);
    dot.classList.toggle('scale-110', isMatch);
    dot.classList.toggle('border-stone-300', !isMatch);
  });
}

function renderOotd() {
  try {
    const closet = getClosetData();
    const curD = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : REAL_TODAY_STR;
    const dayData = getDayDataForOotd(curD);
    const dayOotd = dayData.ootd || {};
    const ootdSel = dayData.ootdSelected || {};
    const currentColor = dayOotd.color || '#ecdcc9';
    const normalizedRepColor = normalizeOotdHex(currentColor);

    OOTD_CATEGORIES.forEach(cat => {
      const container = document.getElementById(`ootdSelected_${cat}`);
      if (!container) return;
      container.innerHTML = '';

      const rawVal = ootdSel[cat] !== undefined ? ootdSel[cat] : dayOotd[cat];
      let selectedIds = [];
      if (Array.isArray(rawVal)) {
        selectedIds = rawVal.map(String);
      } else if (typeof rawVal === 'string' && rawVal.trim() !== '') {
        selectedIds = [rawVal.trim()];
      }

      if (selectedIds.length === 0) {
        container.innerHTML = '<span class="text-[10px] text-stone-300 italic">미선택</span>';
        return;
      }

      selectedIds.forEach(id => {
        const item = (closet[cat] || []).find(c => String(c.id) === String(id) || c.name === String(id));
        const savedName = (dayData.ootdNames && dayData.ootdNames[cat]) ? dayData.ootdNames[cat][id] : null;
        const savedColor = (dayData.ootdColors && dayData.ootdColors[cat]) ? dayData.ootdColors[cat][id] : null;

        const displayName = item ? item.name : (savedName || String(id));
        const displayColor = item ? (item.color || detectClothColor(displayName)) : (savedColor || detectClothColor(displayName));
        const normalizedDotColor = normalizeOotdHex(displayColor);
        const isRepColor = Boolean(normalizedRepColor && normalizedDotColor === normalizedRepColor);

        const chip = document.createElement('span');
        chip.className = 'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 text-stone-700 border border-stone-200';
        chip.innerHTML = `
          <button type="button" data-ootd-dot="${escapeOotdHtml(normalizedDotColor)}" onclick="onOotdColorChange('${escapeOotdJs(displayColor)}'); event.stopPropagation();" title="대표 컬러로 적용" aria-label="${escapeOotdHtml(displayName)} 색상을 대표 컬러로 적용" aria-pressed="${isRepColor ? 'true' : 'false'}" class="relative z-10 w-2.5 h-2.5 p-0 rounded-full shrink-0 cursor-pointer border transition-all active:scale-90 after:content-[''] after:absolute after:-inset-1.5 ${isRepColor ? 'border-white ring-2 ring-stone-500 scale-110' : 'border-stone-300 hover:scale-110'}" style="background-color: ${escapeOotdHtml(displayColor)};"></button>
          <span>${escapeOotdHtml(displayName)}</span>
          <button type="button" onclick="toggleSelectCloth('${cat}', '${escapeOotdJs(id)}'); event.stopPropagation();" class="relative z-10 text-stone-400 hover:text-red-500 ml-0.5 text-xs font-bold leading-none">×</button>
        `;
        container.appendChild(chip);
      });
    });

    const badge = document.getElementById('ootdColorBadge');
    const input = document.getElementById('ootdColorInput');
    if (badge) badge.style.backgroundColor = currentColor;
    if (input && /^#[0-9a-f]{6}$/.test(normalizedRepColor)) input.value = normalizedRepColor;

    const memoEl = document.getElementById('ootdMemoInput');
    if (memoEl) memoEl.value = dayOotd.memo || dayData.dailyOotdMemo || '';

    const bgm = dayData.bgm || {};
    const coverEl = document.getElementById('bgmCoverImg');
    const infoEl = document.getElementById('bgmInfoText');
    const inputEl = document.getElementById('bgmSearchInput');
    const defaultCover = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&auto=format&fit=crop&q=60';

    if (bgm.song || bgm.info) {
      if (coverEl) {
        coverEl.src = bgm.cover || defaultCover;
        coverEl.style.display = 'block';
      }
      if (infoEl) infoEl.innerText = bgm.info || bgm.song || 'BGM을 검색해보세요';
      if (inputEl) inputEl.value = bgm.song || '';
    } else {
      if (coverEl) {
        coverEl.src = defaultCover;
        coverEl.style.display = 'block';
      }
      if (infoEl) infoEl.innerText = 'BGM을 검색해보세요';
      if (inputEl) inputEl.value = '';
    }

    if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  } catch (err) {
    console.warn("OOTD 렌더링 안전 패스:", err);
  }
}

function onOotdColorChange(color) {
  const normalizedColor = normalizeOotdHex(color);
  if (!normalizedColor) return;

  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : REAL_TODAY_STR;
  const dayData = { ...getDayDataForOotd(curDate) };
  dayData.date = curDate;
  dayData.ootd = { ...(dayData.ootd || {}), color: normalizedColor };

  window.currentDayData = dayData;
  window.mingleCalDaysCache[curDate] = dayData;
  window.mingleAllDiaryDaysCache[curDate] = dayData;

  const badge = document.getElementById('ootdColorBadge');
  if (badge) badge.style.backgroundColor = normalizedColor;
  const input = document.getElementById('ootdColorInput');
  if (input && /^#[0-9a-f]{6}$/.test(normalizedColor)) input.value = normalizedColor;
  syncOotdRepDots(normalizedColor);

  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(curDate).set({
      ootd: { color: normalizedColor }
    }, { merge: true }).catch(err => console.error(err));
  }

  if (typeof renderCalendar === 'function') renderCalendar();
  if (typeof enhanceMingleCalendarUI === 'function') enhanceMingleCalendarUI();
}

function saveOotdMemo(memo) {
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : REAL_TODAY_STR;
  const dayData = { ...getDayDataForOotd(curDate) };
  dayData.date = curDate;
  dayData.ootd = { ...(dayData.ootd || {}), memo };

  window.currentDayData = dayData;
  window.mingleCalDaysCache[curDate] = dayData;
  window.mingleAllDiaryDaysCache[curDate] = dayData;

  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(curDate).set({
      ootd: { memo }
    }, { merge: true }).catch(err => console.error(err));
  }

  if (typeof enhanceMingleCalendarUI === 'function') enhanceMingleCalendarUI();
}

function openOotdClosetModal(category) {
  activeCategory = OOTD_CATEGORIES.includes(category) ? category : 'outer';
  const meta = OOTD_CATEGORY_META[activeCategory];
  const titleEl = document.getElementById('ootdModalTitle');
  if (titleEl) {
    titleEl.innerText = `${meta.icon} ${meta.label} 옷장 선택 & 관리`;
  }

  preloadAllDiaryDaysForOotd();
  renderClosetModalList();
  const modal = document.getElementById('ootdClosetModal');
  if (modal) modal.classList.remove('hidden');
}

function syncOotdToFirestore() {
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : REAL_TODAY_STR;
  if (!window.currentDayData || window.currentDayData.date !== curDate) return;
  if (!window.currentDayData.ootdSelected) return;

  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(curDate).set({
      ootdSelected: window.currentDayData.ootdSelected
    }, { merge: true }).catch(err => console.error(err));
  }
}

function closeOotdClosetModal() {
  const modal = document.getElementById('ootdClosetModal');
  if (modal) modal.classList.add('hidden');
  renderOotd();
  if (typeof enhanceMingleCalendarUI === 'function') enhanceMingleCalendarUI();
}

function getClothWearCount(category, clothId) {
  const merged = { ...(window.mingleAllDiaryDaysCache || {}), ...(window.mingleCalDaysCache || {}) };
  if (window.currentDayData && window.currentDayData.date) {
    merged[window.currentDayData.date] = window.currentDayData;
  }
  const targetId = String(clothId);
  let count = 0;

  Object.values(merged).forEach(d => {
    if (!d || typeof d !== 'object') return;
    const target = (d.ootdSelected && d.ootdSelected[category] !== undefined)
      ? d.ootdSelected[category]
      : (d.ootd && d.ootd[category]);
    if (Array.isArray(target) && target.map(String).includes(targetId)) {
      count++;
    } else if (target && String(target) === targetId) {
      count++;
    }
  });
  return count;
}

function renderClosetModalList() {
  const container = document.getElementById('ootdClosetList');
  if (!container) return;
  container.innerHTML = '';

  const closet = getClosetData();
  const list = (closet[activeCategory] || []).slice();
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : REAL_TODAY_STR;
  const dayData = getDayDataForOotd(curDate);
  const selObj = dayData.ootdSelected || dayData.ootd || {};
  let selectedIds = selObj[activeCategory] !== undefined ? selObj[activeCategory] : ((dayData.ootd && dayData.ootd[activeCategory]) || []);
  if (!Array.isArray(selectedIds)) selectedIds = selectedIds ? [String(selectedIds)] : [];

  if (list.length === 0) {
    container.innerHTML = '<span class="text-[11px] text-stone-400 p-2">등록된 아이템이 없어요. 위에서 추가해 보세요!</span>';
    return;
  }

  const withCounts = list.map(item => ({
    ...item,
    _count: getClothWearCount(activeCategory, item.id)
  }));
  withCounts.sort((a, b) => b._count - a._count);

  withCounts.forEach(item => {
    const isSelected = selectedIds.map(String).includes(String(item.id));
    const btn = document.createElement('div');
    btn.className = isSelected
      ? 'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs border cursor-pointer select-none transition-all bg-amber-100 border-amber-300 font-bold text-amber-900 shadow-xs ring-1 ring-amber-400'
      : 'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs border cursor-pointer select-none transition-all bg-white border-stone-200 text-stone-600 hover:bg-stone-50';

    btn.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full border border-stone-300 shrink-0 pointer-events-none" style="background-color: ${item.color || '#E2E8F0'};"></span>
      <span class="cloth-title flex-1 pointer-events-none">${escapeOotdHtml(item.name)}</span>
      <span class="text-[10px] text-stone-400 font-normal shrink-0 pointer-events-none">(${item._count}회)</span>
      <button type="button" onclick="event.stopPropagation(); openOotdEditModal('${escapeOotdJs(item.id)}')" title="이름·색상 수정" class="text-stone-300 hover:text-stone-600 p-1 transition-colors flex items-center">
        <svg class="w-3 h-3 stroke-current" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
        </svg>
      </button>
      <button type="button" onclick="event.stopPropagation(); deleteClothFromCloset('${escapeOotdJs(item.id)}')" title="삭제" class="text-stone-300 hover:text-red-400 px-1 text-sm font-bold transition-colors">×</button>
    `;

    btn.onclick = () => {
      toggleSelectCloth(activeCategory, item.id);
    };

    container.appendChild(btn);
  });
}

function toggleSelectCloth(category, id) {
  const strId = String(id);
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : REAL_TODAY_STR;
  const prevDay = getDayDataForOotd(curDate);

  const ootdSelected = { ...(prevDay.ootdSelected || {}) };
  const ootd = { ...(prevDay.ootd || {}) };
  const ootdNames = { ...(prevDay.ootdNames || {}) };
  const ootdColors = { ...(prevDay.ootdColors || {}) };
  ootdNames[category] = { ...(ootdNames[category] || {}) };
  ootdColors[category] = { ...(ootdColors[category] || {}) };

  const sourceArr = ootdSelected[category] !== undefined ? ootdSelected[category] : ootd[category];
  let arr = Array.isArray(sourceArr) ? sourceArr.map(String) : (sourceArr ? [String(sourceArr)] : []);

  const closet = getClosetData();
  const cloth = (closet[category] || []).find(c => String(c.id) === strId || c.name === strId);
  const clothName = cloth ? cloth.name : strId;
  const clothColor = cloth ? (cloth.color || detectClothColor(clothName)) : detectClothColor(clothName);

  if (arr.includes(strId)) {
    arr = arr.filter(x => x !== strId);
    delete ootdNames[category][strId];
    delete ootdColors[category][strId];
  } else {
    arr.push(strId);
    ootdNames[category][strId] = clothName;
    ootdColors[category][strId] = clothColor;

    if (category === 'top' || category === 'outer') {
      if (clothColor && (!ootd.color || ootd.color === '#ecdcc9')) {
        ootd.color = clothColor;
      }
    }
  }

  ootdSelected[category] = arr;
  ootd[category] = arr;

  const updatedDay = { ...prevDay, date: curDate, ootdSelected, ootd, ootdNames, ootdColors };
  window.currentDayData = updatedDay;
  window.mingleCalDaysCache[curDate] = updatedDay;
  window.mingleAllDiaryDaysCache[curDate] = updatedDay;

  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(curDate).set({
      ootdSelected,
      ootd,
      ootdNames,
      ootdColors
    }, { merge: true }).catch(err => console.error(err));
  }

  renderClosetModalList();
  renderOotd();
  if (typeof renderCalendar === 'function') renderCalendar();
  if (typeof enhanceMingleCalendarUI === 'function') enhanceMingleCalendarUI();
}

function addNewClothToCloset() {
  if (!mingleClosetLoaded) {
    alert('옷장 데이터를 불러오는 중이에요. 잠시 후 다시 시도해주세요!');
    return;
  }
  const input = document.getElementById('ootdNewClothInput');
  if (!input) return;
  const name = input.value.trim();
  if (!name) return;

  const color = detectClothColor(name);
  const closet = getClosetData();
  const newId = String(Date.now());
  closet[activeCategory].push({ id: newId, name, color });
  saveClosetData(closet);

  input.value = '';
  renderClosetModalList();
  toggleSelectCloth(activeCategory, newId);
}

// 🎨 전용 OOTD 아이템 수정 모달 (prompt 완전 제거)
function editClothName(id) {
  openOotdEditModal(id);
}

function openOotdEditModal(id) {
  const closet = getClosetData();
  const cloth = (closet[activeCategory] || []).find(c => String(c.id) === String(id));
  if (!cloth) return;

  editingOotdItemId = String(cloth.id);
  const meta = OOTD_CATEGORY_META[activeCategory] || { icon: '👗', label: 'OOTD' };
  const initColor = cloth.color || detectClothColor(cloth.name);

  let modal = document.getElementById('modalOotdEdit');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalOotdEdit';
    document.body.appendChild(modal);
  }

  modal.className = 'fixed inset-0 z-[110] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="bg-white rounded-2xl w-full max-w-sm p-4 shadow-2xl border border-amber-200/90 space-y-3">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5">
        <h4 class="text-xs font-bold text-stone-800">${meta.icon} ${meta.label} 아이템 수정</h4>
        <button type="button" onclick="closeOotdEditModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold transition">✕</button>
      </div>

      <div class="space-y-1">
        <div class="text-[10px] font-bold text-stone-500">🏷️ 이름</div>
        <div class="flex gap-1.5">
          <input type="text" id="ootdEditNameInput" value="${escapeOotdHtml(cloth.name)}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveOotdEditModal();}" class="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-xs font-bold text-stone-800 focus:outline-none focus:border-amber-400">
          <button type="button" onclick="applyDetectedColorInOotdEdit()" class="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold shrink-0">🎨 자동색</button>
        </div>
      </div>

      <div class="space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-bold text-stone-500">🎨 컬러 선택</span>
          <label class="inline-flex items-center gap-1.5 text-[10px] font-bold text-stone-600 cursor-pointer bg-stone-100 px-2 py-0.5 rounded-lg">
            <span>직접 피커</span>
            <input type="color" id="ootdEditColorPicker" value="${initColor}" oninput="document.getElementById('ootdEditColorHex').innerText=this.value.toUpperCase()" class="w-4 h-4 rounded cursor-pointer border-0 bg-transparent p-0">
            <span id="ootdEditColorHex" class="font-mono text-[9px] text-stone-500">${initColor.toUpperCase()}</span>
          </label>
        </div>
        <div class="grid grid-cols-10 gap-1.5 pt-0.5">
          ${OOTD_PALETTE_CHIPS.map(hex => `
            <button type="button" onclick="pickOotdEditColor('${hex}')" class="w-6 h-6 rounded-full border border-black/15 shadow-2xs transition hover:scale-110" style="background-color:${hex};"></button>
          `).join('')}
        </div>
      </div>

      <div class="flex gap-2 pt-2 border-t border-stone-100">
        <button type="button" onclick="closeOotdEditModal()" class="flex-1 py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-bold transition">취소</button>
        <button type="button" onclick="saveOotdEditModal()" class="flex-1 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-sm transition">💾 수정 저장</button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  setTimeout(() => document.getElementById('ootdEditNameInput')?.focus(), 30);
}

function pickOotdEditColor(hex) {
  const picker = document.getElementById('ootdEditColorPicker');
  const label = document.getElementById('ootdEditColorHex');
  if (picker) picker.value = hex;
  if (label) label.innerText = hex.toUpperCase();
}

function applyDetectedColorInOotdEdit() {
  const nameVal = document.getElementById('ootdEditNameInput')?.value || '';
  const detected = detectClothColor(nameVal);
  if (detected === '#E2E8F0') {
    alert('이름에서 인식된 색상 키워드가 없어요! 아래 팔레트나 직접 피커에서 골라주세요 🎨');
    return;
  }
  pickOotdEditColor(detected);
}

function closeOotdEditModal() {
  editingOotdItemId = null;
  document.getElementById('modalOotdEdit')?.classList.add('hidden');
}

function saveOotdEditModal() {
  if (!editingOotdItemId) return;
  const nextName = document.getElementById('ootdEditNameInput')?.value.trim() || '';
  const nextColor = document.getElementById('ootdEditColorPicker')?.value || '#E2E8F0';
  if (!nextName) {
    alert('아이템 이름을 입력해주세요!');
    return;
  }

  const closet = getClosetData();
  const cloth = (closet[activeCategory] || []).find(c => String(c.id) === editingOotdItemId);
  if (cloth) {
    cloth.name = nextName;
    cloth.color = nextColor;
    saveClosetData(closet);
  }

  // 현재 날짜에 착용 중이면 ootdNames·ootdColors도 함께 동기화
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : REAL_TODAY_STR;
  const dayData = getDayDataForOotd(curDate);
  const selArr = (dayData.ootdSelected && dayData.ootdSelected[activeCategory]) || (dayData.ootd && dayData.ootd[activeCategory]) || [];
  if (Array.isArray(selArr) && selArr.map(String).includes(editingOotdItemId)) {
    const ootdNames = { ...(dayData.ootdNames || {}), [activeCategory]: { ...((dayData.ootdNames && dayData.ootdNames[activeCategory]) || {}), [editingOotdItemId]: nextName } };
    const ootdColors = { ...(dayData.ootdColors || {}), [activeCategory]: { ...((dayData.ootdColors && dayData.ootdColors[activeCategory]) || {}), [editingOotdItemId]: nextColor } };
    const updatedDay = { ...dayData, date: curDate, ootdNames, ootdColors };
    window.currentDayData = updatedDay;
    window.mingleCalDaysCache[curDate] = updatedDay;
    if (typeof db !== 'undefined' && db) {
      db.collection('diary_days').doc(curDate).set({ ootdNames, ootdColors }, { merge: true }).catch(console.error);
    }
  }

  closeOotdEditModal();
  renderClosetModalList();
  renderOotd();
  if (typeof enhanceMingleCalendarUI === 'function') enhanceMingleCalendarUI();
}

function deleteClothFromCloset(id) {
  if (!mingleClosetLoaded) {
    alert('옷장 데이터를 불러오는 중이에요. 잠시 후 다시 시도해주세요!');
    return;
  }
  if (!confirm('내 옷장에서 이 아이템을 완전히 삭제할까요?')) return;
  const strId = String(id);
  const closet = getClosetData();
  closet[activeCategory] = (closet[activeCategory] || []).filter(c => String(c.id) !== strId);
  saveClosetData(closet);

  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : REAL_TODAY_STR;
  const dayData = { ...getDayDataForOotd(curDate) };
  const ootd = { ...(dayData.ootd || {}) };
  const ootdSelected = { ...(dayData.ootdSelected || {}) };
  let changedDay = false;

  if (Array.isArray(ootd[activeCategory]) && ootd[activeCategory].map(String).includes(strId)) {
    ootd[activeCategory] = ootd[activeCategory].filter(x => String(x) !== strId);
    changedDay = true;
  }
  if (Array.isArray(ootdSelected[activeCategory]) && ootdSelected[activeCategory].map(String).includes(strId)) {
    ootdSelected[activeCategory] = ootdSelected[activeCategory].filter(x => String(x) !== strId);
    changedDay = true;
  }

  if (changedDay) {
    const ootdNames = { ...(dayData.ootdNames || {}) };
    const ootdColors = { ...(dayData.ootdColors || {}) };
    if (ootdNames[activeCategory]) {
      ootdNames[activeCategory] = { ...ootdNames[activeCategory] };
      delete ootdNames[activeCategory][strId];
    }
    if (ootdColors[activeCategory]) {
      ootdColors[activeCategory] = { ...ootdColors[activeCategory] };
      delete ootdColors[activeCategory][strId];
    }
    const updatedDay = { ...dayData, date: curDate, ootd, ootdSelected, ootdNames, ootdColors };
    window.currentDayData = updatedDay;
    window.mingleCalDaysCache[curDate] = updatedDay;
    if (typeof db !== 'undefined' && db) {
      db.collection('diary_days').doc(curDate).set({ ootd, ootdSelected, ootdNames, ootdColors }, { merge: true }).catch(console.error);
    }
  }

  renderClosetModalList();
  renderOotd();
  if (typeof enhanceMingleCalendarUI === 'function') enhanceMingleCalendarUI();
}

    function searchMusicTrack() {
      const q = document.getElementById('bgmSearchInput').value.trim();
      if (!q) return;
      document.getElementById('bgmInfoText').innerText = "음악 검색 중... 🎵";

      fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&limit=1`)
        .then(res => res.json())
        .then(data => {
          if (data.results && data.results.length > 0) {
            const track = data.results[0];
            const coverUrl = track.artworkUrl100.replace('100x100bb', '300x300bb');
            const info = `${track.trackName} - ${track.artistName}`;
            
            document.getElementById('bgmCoverImg').src = coverUrl;
            document.getElementById('bgmInfoText').innerText = info;
            document.getElementById('bgmSearchInput').value = track.trackName;
            saveDayData();
          } else {
            document.getElementById('bgmInfoText').innerText = "검색 결과가 없어요 😢";
          }
        })
        .catch(err => {
          console.error(err);
          document.getElementById('bgmInfoText').innerText = "음악 정보를 불러오지 못했어요";
        });
    }

    // 데일리 데이터 동기화 (순수 파이어베이스 직통)
    function subscribeDayData(dateStr) {
      if (unsubscribeDay) unsubscribeDay();

      // 날짜 변경 즉시 이전 날짜 잔상 메모리 초기화
      window.currentDayData = { date: dateStr, expenses: [], ootdSelected: {}, ootd: {} };
      applyDayDataToUI(window.currentDayData);

      if (!db) return;
      unsubscribeDay = db.collection('diary_days').doc(dateStr)
        .onSnapshot((doc) => {
          if (doc.exists) {
            const data = doc.data() || {};
            data.date = dateStr;
            window.currentDayData = data;
            saveDayDataLocal(dateStr, data);
            applyDayDataToUI(data);
          } else {
            // 해당 날짜에 기록이 없으면 깨끗하게 빈 화면으로 리셋!
            const emptyData = { date: dateStr, expenses: [], ootdSelected: {}, ootd: {} };
            window.currentDayData = emptyData;
            applyDayDataToUI(emptyData);
          }

          // 위젯 및 달력 동기화
          if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
          if (typeof renderTodayExpenses === 'function') renderTodayExpenses();
          if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
          if (typeof renderOotdSelectedList === 'function') renderOotdSelectedList();
        }, err => console.error(err));
    }

    function getDayDataLocal(dateStr) {
      const all = JSON.parse(localStorage.getItem('mingle_diary_days') || '{}');
      return all[dateStr] || {};
    }

    function saveDayDataLocal(dateStr, data) {
      const all = JSON.parse(localStorage.getItem('mingle_diary_days') || '{}');
      all[dateStr] = data;
      localStorage.setItem('mingle_diary_days', JSON.stringify(all));
    }

     function saveDayData() {
      const timetableData = {};
      for (let h = 7; h <= 24; h++) {
        const hourStr = h < 10 ? `0${h}` : `${h}`;
        for (let b = 0; b < 6; b++) {
          const cell = document.getElementById(`cell_${hourStr}_${b}`);
          if (cell && cell.innerText) {
            timetableData[`${hourStr}_${b}`] = {
              text: cell.innerText,
              category: cell.dataset.category || 'custom'
            };
          }
        }
      }

      const existing = (window.currentDayData && window.currentDayData.date === currentDate)
        ? window.currentDayData
        : (getDayDataLocal(currentDate) || {});

      const data = {
        ...existing,
        weather: document.getElementById('todayWeatherSelect')?.value || '',
        mood: document.getElementById('todayMoodSelect')?.value || '',
        ootd: {
          ...(existing.ootd || {}),
          text: document.getElementById('ootdTextInput')?.value || (existing.ootd?.text || ''),
          memo: document.getElementById('ootdMemoInput')?.value ?? (existing.ootd?.memo || ''),
          color: (existing.ootd && existing.ootd.color) ? existing.ootd.color : ''
        },
        ootdSelected: existing.ootdSelected || {},
        expenses: existing.expenses || [],
        bgm: {
          song: document.getElementById('bgmSearchInput')?.value || '',
          info: document.getElementById('bgmInfoText')?.innerText || '',
          cover: document.getElementById('bgmCoverImg')?.src || ''
        },
        health: {
          sleepBed: document.getElementById('sleepBedTime').value,
          sleepWake: document.getElementById('sleepWakeTime').value,
          weight: document.getElementById('todayWeight').value,
          snacks: {
            amTime: document.getElementById('snackTime_am')?.value || '',
            amMenu: document.getElementById('snackMenu_am')?.value || '',
            pmTime: document.getElementById('snackTime_pm')?.value || '',
            pmMenu: document.getElementById('snackMenu_pm')?.value || '',
            nightTime: document.getElementById('snackTime_night')?.value || '',
            nightMenu: document.getElementById('snackMenu_night')?.value || ''
          },
          meals: [1, 2, 3].map(i => ({
            time: document.getElementById(`mealTime_${i}`).value,
            sugarPost: document.getElementById(`sugarPost_${i}`).value,
            menu: document.getElementById(`mealMenu_${i}`).value,
            vege: document.getElementById(`mealVege_${i}`)?.checked || false,
            acv: document.getElementById(`mealAcv_${i}`)?.checked || false,
            walk: document.getElementById(`mealWalk_${i}`)?.checked || false,
            cond: document.getElementById(`mealCond_${i}`).value,
            sugarFast: i === 1 ? document.getElementById('sugarFast').value : null
          }))
        },
        knit: {
          project: document.getElementById('knitCurrentProject')?.value || (existing.knit?.project || ''),
          rows: document.getElementById('knitRowCount')?.innerText || (existing.knit?.rows || '0'),
          tip: document.getElementById('knitSectionTip')?.value || (existing.knit?.tip || '')
        },
        book: {
          title: document.getElementById('bookCurrentTitle')?.value || (existing.book?.title || ''),
          pages: document.getElementById('bookTodayPages')?.value || (existing.book?.pages || '')
        },
        memo: document.getElementById('dailyMemo').value,
        timetable: timetableData,
        waterCount: existing.waterCount || 0,
        acvCount: existing.acvCount || 0,
        coffeeCount: existing.coffeeCount || 0
      };

      window.currentDayData = { ...data, date: currentDate };
      window.mingleCalDaysCache[currentDate] = window.currentDayData;
      saveDayDataLocal(currentDate, data);
      if (db) db.collection('diary_days').doc(currentDate).set(data, { merge: true }).catch(console.error);

      renderMoodTracker();
      renderCalendar();
      renderRoutineProgressTracker();
      renderHealthTracker();
    }

function applyDayDataToUI(data) {
      data = data || {};
      window.currentDayData = data;
      initTimetableGrid();

      const weatherEl = document.getElementById('todayWeatherSelect');
      if (weatherEl) weatherEl.value = data.weather || '';

      const moodEl = document.getElementById('todayMoodSelect');
      if (moodEl) moodEl.value = data.mood || '';

      const ootdData = data.ootd || {};
      const oldOotdInput = document.getElementById('ootdTextInput');
      if (oldOotdInput) oldOotdInput.value = ootdData.text || '';

      const oColorInput = document.getElementById('ootdColorInput');
      if (oColorInput) oColorInput.value = ootdData.color || '#ecdcc9';

      const oColorBadge = document.getElementById('ootdColorBadge');
      if (oColorBadge) oColorBadge.style.backgroundColor = ootdData.color || '#ecdcc9';

      const oMemoInput = document.getElementById('ootdMemoInput');
      if (oMemoInput) oMemoInput.value = ootdData.memo || '';

      if (data.ootdSelected) {
        if (typeof currentOotdSelected !== 'undefined') {
          currentOotdSelected = data.ootdSelected;
        }
        if (typeof renderOotdSelectedList === 'function') {
          renderOotdSelectedList();
        }
      }

      const remoteOotdColor = (data.ootd && data.ootd.color) ? data.ootd.color : (data.ootdColor || null);
      if (remoteOotdColor) {
        if (!window.currentDayData.ootd) window.currentDayData.ootd = {};
        window.currentDayData.ootd.color = remoteOotdColor;
        if (oColorBadge) oColorBadge.style.backgroundColor = remoteOotdColor;
        if (oColorInput) oColorInput.value = remoteOotdColor;
      }
      if (typeof renderOotd === 'function') renderOotd();

      if (Array.isArray(data.expenses)) {
        window.currentDayData.expenses = data.expenses;
      }
      if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
      if (typeof renderTodayExpenses === 'function') renderTodayExpenses();
      if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();

      const bgm = data.bgm || {};
      const bgmSearchEl = document.getElementById('bgmSearchInput');
      const bgmInfoEl = document.getElementById('bgmInfoText');
      const bgmCoverEl = document.getElementById('bgmCoverImg');
      if (bgmSearchEl) bgmSearchEl.value = bgm.song || '';
      if (bgmInfoEl) bgmInfoEl.innerText = bgm.info || 'BGM을 검색해보세요';
      if (bgmCoverEl) {
        bgmCoverEl.src = bgm.cover || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&auto=format&fit=crop&q=60';
      }

      // 🥗 수면 · 체중 · 간식 · 식단 완전 초기화 및 복원 (기록 없는 날 잔상 방지)
      const health = data.health || {};
      const snacks = health.snacks || {};
      const meals = Array.isArray(health.meals) ? health.meals : [];

      if (document.getElementById('sleepBedTime')) document.getElementById('sleepBedTime').value = health.sleepBed || '';
      if (document.getElementById('sleepWakeTime')) document.getElementById('sleepWakeTime').value = health.sleepWake || '';
      if (document.getElementById('todayWeight')) document.getElementById('todayWeight').value = health.weight || '';

      if (document.getElementById('snackTime_am')) document.getElementById('snackTime_am').value = snacks.amTime || '';
      if (document.getElementById('snackMenu_am')) document.getElementById('snackMenu_am').value = snacks.amMenu || '';
      if (document.getElementById('snackTime_pm')) document.getElementById('snackTime_pm').value = snacks.pmTime || '';
      if (document.getElementById('snackMenu_pm')) document.getElementById('snackMenu_pm').value = snacks.pmMenu || '';
      if (document.getElementById('snackTime_night')) document.getElementById('snackTime_night').value = snacks.nightTime || '';
      if (document.getElementById('snackMenu_night')) document.getElementById('snackMenu_night').value = snacks.nightMenu || '';

      [1, 2, 3].forEach((i, idx) => {
        const m = meals[idx] || {};
        if (document.getElementById(`mealTime_${i}`)) document.getElementById(`mealTime_${i}`).value = m.time || '';
        if (document.getElementById(`sugarPost_${i}`)) document.getElementById(`sugarPost_${i}`).value = m.sugarPost || '';
        if (document.getElementById(`mealMenu_${i}`)) document.getElementById(`mealMenu_${i}`).value = m.menu || '';
        if (document.getElementById(`mealVege_${i}`)) document.getElementById(`mealVege_${i}`).checked = !!m.vege;
        if (document.getElementById(`mealAcv_${i}`)) document.getElementById(`mealAcv_${i}`).checked = !!m.acv;
        if (document.getElementById(`mealWalk_${i}`)) document.getElementById(`mealWalk_${i}`).checked = !!m.walk;
        if (document.getElementById(`mealCond_${i}`)) document.getElementById(`mealCond_${i}`).value = m.cond || '';
        if (i === 1 && document.getElementById('sugarFast')) {
          document.getElementById('sugarFast').value = m.sugarFast || '';
        }
      });

      document.querySelectorAll('input[id^="suppChk_"]').forEach(chk => {
        chk.checked = !!(health.supplements && health.supplements[chk.id]);
      });

      renderDrinkTracker(data);

      const knit = data.knit || {};
      if (document.getElementById('knitCurrentProject')) document.getElementById('knitCurrentProject').value = knit.project || '';
      if (document.getElementById('knitRowCount')) document.getElementById('knitRowCount').innerText = knit.rows || '0';
      if (document.getElementById('knitSectionTip')) document.getElementById('knitSectionTip').value = knit.tip || '';

      const book = data.book || {};
      if (document.getElementById('bookCurrentTitle')) document.getElementById('bookCurrentTitle').value = book.title || '';
      if (document.getElementById('bookTodayPages')) document.getElementById('bookTodayPages').value = book.pages || '';

      if (document.getElementById('dailyMemo')) document.getElementById('dailyMemo').value = data.memo || '';

      if (data.timetable) {
        Object.keys(data.timetable).forEach(k => {
          const [h, b] = k.split('_');
          const item = data.timetable[k];
          if (typeof item === 'object') {
            setBlockData(h, parseInt(b), item.text, item.category);
          } else {
            setBlockData(h, parseInt(b), item, 'custom');
          }
        });
      }

      renderDynamicRoutines();
      updateTodaySpecialBanner();

      if (timetableViewMode === 'timeline') renderVerticalTimeline();
    }

    // 캘린더 약속 / 일정 & 클릭 수정
    function initCalEventCategoryButtons() {
      const container = document.getElementById('calEventCategoryContainer');
      if (!container) return;
      container.innerHTML = EVENT_CATEGORIES.map(c => `
        <button type="button" onclick="selectCalEventCategory('${c.key}')" id="cec_btn_${c.key}" class="py-1 px-1.5 rounded-lg border text-[11px] font-bold text-center truncate ${c.key === selectedCalEventCategory ? c.bg : 'border-stone-200 bg-stone-50 text-stone-600'}">
          ${c.icon} ${c.label}
        </button>
      `).join('');
    }

    function selectCalEventCategory(key) {
      selectedCalEventCategory = key;
      EVENT_CATEGORIES.forEach(c => {
        const btn = document.getElementById(`cec_btn_${c.key}`);
        if (btn) {
          if (c.key === key) btn.className = `py-1 px-1.5 rounded-lg border text-[11px] font-bold text-center truncate ${c.bg}`;
          else btn.className = 'py-1 px-1.5 rounded-lg border text-[11px] font-bold text-center truncate border-stone-200 bg-stone-50 text-stone-600';
        }
      });
    }

    function toggleCalEventRepeat(checked) {
      const box = document.getElementById('calEventRepeatDaysBox');
      if (checked) {
        box.classList.remove('hidden');
        renderCalRepeatDays();
      } else {
        box.classList.add('hidden');
      }
    }

    function toggleCalRepeatDay(dayNum) {
      const idx = calEventRepeatDays.indexOf(dayNum);
      if (idx > -1) {
        calEventRepeatDays.splice(idx, 1);
      } else {
        calEventRepeatDays.push(dayNum);
      }
      renderCalRepeatDays();
    }

    function renderCalRepeatDays() {
      [0, 1, 2, 3, 4, 5, 6].forEach(d => {
        const btn = document.getElementById(`crd_${d}`);
        if (btn) {
          if (calEventRepeatDays.includes(d)) {
            btn.className = 'px-2 py-0.5 rounded border border-amber-300 bg-amber-100 text-amber-900 font-bold';
          } else {
            btn.className = 'px-2 py-0.5 rounded border border-stone-200 bg-white text-stone-600';
          }
        }
      });
    }

    function changeCalMonth(delta) {
      calMonth += delta;
      if (calMonth < 0) { calMonth = 11; calYear--; }
      if (calMonth > 11) { calMonth = 0; calYear++; }
      renderCalendar();
      renderUpcomingEvents();
      renderTicketList();
      renderAnniversaries();
    }

    function subscribeCalendarEvents() {
      renderCalendar();
      renderUpcomingEvents();
      if (!db) return;
      if (unsubscribeCalEvents) unsubscribeCalEvents();
      unsubscribeCalEvents = db.collection('calendar_events').doc('all')
        .onSnapshot(doc => {
          if (doc.exists) {
            localStorage.setItem('mingle_cal_events', JSON.stringify(doc.data().events || []));
            renderCalendar();
            renderUpcomingEvents();
            updateTodaySpecialBanner();
          }
        }, err => console.error(err));
    }

    function getCalendarEvents() {
      return JSON.parse(localStorage.getItem('mingle_cal_events') || '[]');
    }

    function saveCalendarEvents(events) {
      localStorage.setItem('mingle_cal_events', JSON.stringify(events));
      renderCalendar();
      renderUpcomingEvents();
      updateTodaySpecialBanner();
      if (db) db.collection('calendar_events').doc('all').set({ events }).catch(console.error);
    }

    function setEventFilter(mode) {
      eventFilterMode = mode;
      ['7', '30', 'all'].forEach(m => {
        const btn = document.getElementById(`eventFilter_${m}`);
        if (btn) {
          if (m === mode) btn.className = 'px-2 py-0.5 rounded-full bg-stone-800 text-white font-semibold';
          else btn.className = 'px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-semibold';
        }
      });
      renderUpcomingEvents();
    }

    function openCalendarEventModal(eventId = null) {
      editingEventId = eventId;
      const sTimeInp = document.getElementById('calEventStartTime');
      const eTimeInp = document.getElementById('calEventEndTime');

      if (eventId) {
        const ev = getCalendarEvents().find(e => e.id === eventId);
        if (ev) {
          document.getElementById('calEventModalTitle').innerHTML = '<span>📌</span> 일정 / 약속 수정';
          document.getElementById('calEventTitle').value = ev.title;
          document.getElementById('calEventStart').value = ev.start;
          document.getElementById('calEventEnd').value = ev.end;
          if (sTimeInp) sTimeInp.value = ev.startTime || '';
          if (eTimeInp) eTimeInp.value = ev.endTime || '';
          document.getElementById('calEventRepeatToggle').checked = !!ev.isRepeat;
          calEventRepeatDays = ev.repeatDays ? [...ev.repeatDays] : [];
          toggleCalEventRepeat(!!ev.isRepeat);
          selectCalEventCategory(ev.category || 'family');
        }
      } else {
        document.getElementById('calEventModalTitle').innerHTML = '<span>📌</span> 일정 / 약속 등록';
        document.getElementById('calEventTitle').value = '';
        document.getElementById('calEventStart').value = currentDate;
        document.getElementById('calEventEnd').value = currentDate;
        if (sTimeInp) sTimeInp.value = '';
        if (eTimeInp) eTimeInp.value = '';
        document.getElementById('calEventRepeatToggle').checked = false;
        calEventRepeatDays = [];
        document.getElementById('calEventRepeatDaysBox').classList.add('hidden');
        selectCalEventCategory('family');
      }
      document.getElementById('calendarEventModal').classList.remove('hidden');
    }

    function closeCalendarEventModal() {
      document.getElementById('calendarEventModal').classList.add('hidden');
      editingEventId = null;
    }

    function saveCalendarEvent() {
      const title = document.getElementById('calEventTitle').value.trim();
      const start = document.getElementById('calEventStart').value;
      const end = document.getElementById('calEventEnd').value || start;
      const startTime = document.getElementById('calEventStartTime')?.value.trim() || '';
      const endTime = document.getElementById('calEventEndTime')?.value.trim() || '';
      if (!title || !start) return;

      const isRepeat = document.getElementById('calEventRepeatToggle').checked;
      let events = getCalendarEvents();

      if (editingEventId) {
        const idx = events.findIndex(e => e.id === editingEventId);
        if (idx > -1) {
          events[idx].title = title;
          events[idx].start = start;
          events[idx].end = end;
          events[idx].startTime = startTime;
          events[idx].endTime = endTime;
          events[idx].category = selectedCalEventCategory;
          events[idx].isRepeat = isRepeat;
          events[idx].repeatDays = isRepeat ? [...calEventRepeatDays] : null;
        }
      } else {
        events.push({
          id: Date.now(),
          title,
          start,
          end,
          startTime,
          endTime,
          category: selectedCalEventCategory,
          isRepeat,
          repeatDays: isRepeat ? [...calEventRepeatDays] : null,
          skippedDates: []
        });
      }

      saveCalendarEvents(events);
      closeCalendarEventModal();
    }

    function deleteCalendarEvent(id) {
      let events = getCalendarEvents();
      events = events.filter(e => e.id !== id);
      saveCalendarEvents(events);
    }

    // 🎫 예매 확인 (단골 지명 퀵 칩 & 즐겨찾기)
    const DEFAULT_FAV_PLACES = ['부산', '진주', '사천', '서울'];

    function getFavPlaces() {
      return JSON.parse(localStorage.getItem('mingle_fav_places') || JSON.stringify(DEFAULT_FAV_PLACES));
    }

function saveFavPlaces(places) {
  localStorage.setItem('mingle_fav_places', JSON.stringify(places));
  renderFavPlaceChips();

  // ☁️ 자주 가는 장소 Firestore 클라우드 즉시 동기화
  if (typeof db !== 'undefined' && db) {
    db.collection('tickets_data').doc('fav_places').set({
      places: places
    }, { merge: true }).catch(console.error);
  }
}

    function promptAddPlaceChip() {
      const place = prompt("자주 가는 도시/지명을 입력해주세요:\n(예: 대전, 대구, 순천)");
      if (!place || !place.trim()) return;
      const places = getFavPlaces();
      places.push(place.trim());
      saveFavPlaces(places);
    }

    function deletePlaceChip(idx) {
      const places = getFavPlaces();
      places.splice(idx, 1);
      saveFavPlaces(places);
    }

    function fillPlaceIntoInput(place) {
      const targetInput = document.getElementById(activePlaceInputId) || document.getElementById('ticketDepartPlace');
      if (targetInput) {
        targetInput.value = place;
        targetInput.focus();
      }
    }

    function renderFavPlaceChips() {
      const container = document.getElementById('favPlacesChipContainer');
      if (!container) return;
      const places = getFavPlaces();

      container.innerHTML = places.map((p, idx) => `
        <div class="inline-flex items-center rounded-lg border border-sky-200 bg-white text-[11px] font-semibold text-sky-900 shadow-2xs">
          <span onclick="fillPlaceIntoInput('${p}')" class="px-2 py-0.5 cursor-pointer hover:bg-sky-50">${p}</span>
          <button onclick="deletePlaceChip(${idx})" class="pr-1 text-[9px] text-stone-300 hover:text-rose-500">✕</button>
        </div>
      `).join('');
    }

    let unsubscribeCompletedTickets = null;
    let unsubscribeFavPlaces = null;
    function subscribeTicketData() {
      renderTicketList();
      if (!db) return;
      if (unsubscribeTickets) unsubscribeTickets();
      unsubscribeTickets = db.collection('tickets_data').doc('all')
        .onSnapshot(doc => {
          if (doc.exists) {
            localStorage.setItem('mingle_tickets', JSON.stringify(doc.data().tickets || []));
            renderTicketList();
            renderCalendar();
            updateTodaySpecialBanner();
          }
        }, err => console.error(err));

      // ☁️ 탑승완료 상태 실시간 동기화
      if (unsubscribeCompletedTickets) unsubscribeCompletedTickets();
      unsubscribeCompletedTickets = db.collection('tickets_data').doc('completed')
        .onSnapshot(doc => {
          if (doc.exists) {
            const ids = (doc.data() && doc.data().completedIds) || [];
            localStorage.setItem('mingle_completed_tickets', JSON.stringify(ids));
            updateTodaySpecialBanner();
          }
        }, err => console.error(err));

      // ☁️ 자주 가는 장소 실시간 동기화
      if (unsubscribeFavPlaces) unsubscribeFavPlaces();
      unsubscribeFavPlaces = db.collection('tickets_data').doc('fav_places')
        .onSnapshot(doc => {
          if (doc.exists) {
            const places = (doc.data() && doc.data().places) || [];
            if (Array.isArray(places) && places.length > 0) {
              localStorage.setItem('mingle_fav_places', JSON.stringify(places));
              if (typeof renderFavPlaceChips === 'function') renderFavPlaceChips();
            }
          }
        }, err => console.error(err));
    }

    function getTicketsLocal() {
      return JSON.parse(localStorage.getItem('mingle_tickets') || '[]');
    }

    function saveTicketsLocal(tickets) {
      localStorage.setItem('mingle_tickets', JSON.stringify(tickets));
      renderTicketList();
      renderCalendar();
      updateTodaySpecialBanner();
      if (db) db.collection('tickets_data').doc('all').set({ tickets }).catch(console.error);
    }

    function setTicketFilter(mode) {
      ticketFilterMode = mode;
      ['7', '30', 'all'].forEach(m => {
        const btn = document.getElementById(`ticketFilter_${m}`);
        if (btn) {
          if (m === mode) btn.className = 'px-2 py-0.5 rounded-full bg-stone-800 text-white font-semibold';
          else btn.className = 'px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-semibold';
        }
      });
      renderTicketList();
    }

    function openTicketModal(ticketId = null) {
      editingTicketId = ticketId;
      renderFavPlaceChips();
      if (ticketId) {
        const t = getTicketsLocal().find(item => item.id === ticketId);
        if (t) {
          document.getElementById('ticketModalTitle').innerHTML = '<span>🎫</span> 승차권 / 예매 수정';
          selectTicketType(t.type);
          document.getElementById('ticketDepartPlace').value = t.depart;
          document.getElementById('ticketArrivePlace').value = t.arrive;
          document.getElementById('ticketDate').value = t.date;
          document.getElementById('ticketTime').value = t.time;
          document.getElementById('ticketSeatMemo').value = t.seatMemo || '';
        }
      } else {
        document.getElementById('ticketModalTitle').innerHTML = '<span>🎫</span> 승차권 / 예매 등록';
        selectTicketType('bus');
        document.getElementById('ticketDepartPlace').value = '';
        document.getElementById('ticketArrivePlace').value = '';
        document.getElementById('ticketDate').value = currentDate;
        document.getElementById('ticketTime').value = '14:00';
        document.getElementById('ticketSeatMemo').value = '';
      }
      document.getElementById('ticketModal').classList.remove('hidden');
    }

    function closeTicketModal() {
      document.getElementById('ticketModal').classList.add('hidden');
      editingTicketId = null;
    }

    function selectTicketType(type) {
      selectedTicketType = type;
      ['bus', 'train', 'flight'].forEach(t => {
        const btn = document.getElementById(`tt_btn_${t}`);
        if (btn) {
          if (t === type) btn.className = 'py-1 rounded-lg border border-sky-300 bg-sky-100 text-sky-900 font-bold text-center';
          else btn.className = 'py-1 rounded-lg border border-stone-200 bg-stone-50 text-stone-600 text-center';
        }
      });
    }

    function saveTicketData() {
      const depart = document.getElementById('ticketDepartPlace').value.trim();
      const arrive = document.getElementById('ticketArrivePlace').value.trim();
      const date = document.getElementById('ticketDate').value;
      const time = document.getElementById('ticketTime').value;
      const seatMemo = document.getElementById('ticketSeatMemo').value.trim();
      if (!depart || !arrive || !date) return;

      let tickets = getTicketsLocal();
      if (editingTicketId) {
        const idx = tickets.findIndex(t => t.id === editingTicketId);
        if (idx > -1) {
          tickets[idx].type = selectedTicketType;
          tickets[idx].depart = depart;
          tickets[idx].arrive = arrive;
          tickets[idx].date = date;
          tickets[idx].time = time;
          tickets[idx].seatMemo = seatMemo;
        }
      } else {
        tickets.push({
          id: Date.now(),
          type: selectedTicketType,
          depart,
          arrive,
          date,
          time,
          seatMemo
        });
      }

      saveTicketsLocal(tickets);
      closeTicketModal();
    }

    function deleteTicketData(id) {
      let tickets = getTicketsLocal();
      tickets = tickets.filter(t => t.id !== id);
      saveTicketsLocal(tickets);
    }

function renderTicketList() {
  const container = document.getElementById('ticketReservationList');
  if (!container) return;
  const tickets = getTicketsLocal();
  const todayObj = new Date(REAL_TODAY_STR);

  // 날짜+시간 순 정렬 (전체보기일 때 과거 내역도 정렬되어 나옴)
  tickets.sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));

  const filtered = tickets.filter(t => {
    const tDate = new Date(t.date);
    const diff = Math.ceil((tDate - todayObj) / (1000 * 60 * 60 * 24));

    if (ticketFilterMode === '7') {
      return t.date >= REAL_TODAY_STR && diff <= 7;
    }
    if (ticketFilterMode === '30') {
      return t.date >= REAL_TODAY_STR && diff <= 30;
    }
    return true; // 전체보기('all')는 과거 티켓까지 전부 노출!
  });

      if (filtered.length === 0) {
        container.innerHTML = `<p class="text-[11px] text-stone-300 py-3 text-center">해당 기간에 예매된 승차권이 없어요 🌿</p>`;
        return;
      }

      const iconMap = { bus: '🚌 버스', train: '🚅 기차', flight: '✈️ 비행기' };

  container.innerHTML = filtered.map(t => {
    const tDate = new Date(t.date);
    const diff = Math.ceil((tDate - todayObj) / (1000 * 60 * 60 * 24));
    const isPast = diff < 0;

    // 디데이 뱃지: 오늘이면 '오늘 출발', 미래면 'D-day', 과거는 뱃지 없이 깔끔하게!
    let badgeHtml = '';
    if (diff === 0) {
      badgeHtml = '<span class="font-bold px-2 py-0.5 rounded-full text-[10px] bg-rose-500 text-white animate-pulse">오늘 출발</span>';
    } else if (diff > 0) {
      const badgeColor = diff <= 7 ? 'text-rose-600 bg-rose-50' : 'text-sky-600 bg-sky-50';
      badgeHtml = `<span class="font-bold px-2 py-0.5 rounded-full text-[10px] ${badgeColor}">D-${diff}</span>`;
    } else {
      // 지난 티켓은 D--1 대신 깔끔하고 단정한 연회색 텍스트로!
      badgeHtml = '<span class="text-[10px] text-stone-400 font-medium">지난 일정</span>';
    }

    // 카드 스타일: 지난 일정은 살짝 은은하게 톤다운
    const cardBg = isPast 
      ? 'border-stone-200 bg-stone-50/70 text-stone-400 opacity-60' 
      : 'border-sky-200 bg-sky-50/60 text-stone-700';

    return `
      <div class="p-2.5 rounded-xl border ${cardBg} flex items-center justify-between text-xs transition-all">
        <div onclick="openTicketModal(${t.id})" class="min-w-0 pr-2 flex-1 cursor-pointer hover:opacity-80">
          <div class="font-bold flex items-center gap-1.5 flex-wrap">
            <span>${iconMap[t.type] || '🎫'} ${t.depart || ''} → ${t.arrive || ''}</span>
            ${t.time ? `<span class="text-[10px] px-1.5 py-0.2 rounded-md bg-white/80 border border-stone-200 font-normal">${t.time}</span>` : ''}
          </div>
          <div class="text-[11px] text-stone-400 mt-0.5">
            ${t.date}${t.seatMemo ? ` · ${t.seatMemo}` : ''}
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          ${badgeHtml}
          <button onclick="deleteTicketData(${t.id})" class="text-stone-300 hover:text-stone-500 text-xs">✕</button>
        </div>
      </div>
    `;
  }).join('');
 }

    function renderUpcomingEvents() {
      const container = document.getElementById('upcomingEventsList');
      if (!container) return;
      const events = getCalendarEvents();
      const now = new Date(REAL_TODAY_STR);

  // 날짜순 오름차순 정렬 (과거부터 미래 순으로 깔끔하게 정렬)
  events.sort((a, b) => (a.start || '').localeCompare(b.start || ''));

  // 7일 이내 다가올 일정이 있으면 기본 필터를 '7'로 스마트 전환
  if (typeof eventFilterMode !== 'undefined') {
    const hasUrgent = events.some(e => {
      if (e.isRepeat) return false;
      const startD = new Date(e.start);
      const diff = Math.ceil((startD - now) / (1000 * 60 * 60 * 24));
      return (e.end || e.start) >= REAL_TODAY_STR && diff <= 7;
    });

    if (hasUrgent && eventFilterMode === '30') {
      eventFilterMode = '7';
      ['7', '30', 'all'].forEach(m => {
        const btn = document.getElementById(`eventFilter_${m}`);
        if (btn) {
          if (m === '7') btn.className = 'px-2 py-0.5 rounded-full bg-stone-800 text-white font-semibold';
          else btn.className = 'px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-semibold';
        }
      });
    }
  }

  const filtered = events.filter(e => {
    if (e.isRepeat) return true;
    const startD = new Date(e.start);
    const diff = Math.ceil((startD - now) / (1000 * 60 * 60 * 24));

    if (eventFilterMode === '7') {
      return (e.end || e.start) >= REAL_TODAY_STR && diff <= 7;
    }
    if (eventFilterMode === '30') {
      return (e.end || e.start) >= REAL_TODAY_STR && diff <= 30;
    }
    return true; // 전체보기('all')는 과거에 끝난 일정도 다이어리처럼 전부 노출!
  });

      if (filtered.length === 0) {
        container.innerHTML = `<p class="text-[11px] text-stone-300 py-3 text-center">해당 기간에 예정된 약속이나 일정이 없어요 🌿</p>`;
        return;
      }

      const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

      container.innerHTML = filtered.map(e => {
        const catMeta = EVENT_CATEGORIES.find(c => c.key === e.category) || EVENT_CATEGORIES[6];
        const startD = new Date(e.start);
        const diff = Math.ceil((startD - now) / (1000 * 60 * 60 * 24));
        
        // 디데이 뱃지: 오늘이면 다른 탭들처럼 '오늘'로 통일!
        let ddayText = '';
        let badgeStyle = catMeta.bg;

        if (e.isRepeat) {
          ddayText = '반복일정';
        } else if (diff === 0) {
          ddayText = '오늘';
          badgeStyle = 'bg-rose-500 text-white animate-pulse shadow-xs';
        } else if (diff < 0) {
          ddayText = '진행중';
        } else {
          ddayText = `D-${diff}`;
        }

        // 반복 요일 텍스트 조합 (예: 매주 월요일 또는 매주 화, 목)
        let repeatDaysText = '매주 반복 일정';
        if (e.isRepeat && Array.isArray(e.repeatDays) && e.repeatDays.length > 0) {
          const sortedDays = [...e.repeatDays].sort((a, b) => a - b).map(d => dayNames[d]);
          repeatDaysText = `매주 (${sortedDays.join(', ')})`;
        }

        const timeStr = e.startTime ? ` (${e.startTime}${e.endTime ? '~' + e.endTime : ''})` : '';

        return `
          <div class="p-2 rounded-xl border flex items-center justify-between text-xs bg-stone-50 border-stone-100 text-stone-800">
            <div onclick="openCalendarEventModal(${e.id})" class="min-w-0 pr-2 flex-1 cursor-pointer hover:opacity-80" title="클릭하여 일정 수정">
              <span class="font-bold flex items-center gap-1">
                <span>${catMeta.icon} ${e.title}</span>
                ${EDIT_SVG_ICON}
              </span>
              <span class="text-[10px] text-stone-400 block">${e.isRepeat ? repeatDaysText : `${e.start} ~${e.end}`}${timeStr}</span>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeStyle}">${ddayText}</span>
              <button onclick="deleteCalendarEvent(${e.id})" class="text-stone-300 hover:text-stone-500 text-xs px-1">✕</button>
            </div>
          </div>
        `;
      }).join('');
    }

    // ==========================================
// 💌 오늘 배너: 기념일 / 일정 / 예매 3단 분리 & 탑승 완료 토글
// ==========================================

function updateTodaySpecialBanner() {
  const banner = document.getElementById('todaySpecialEventBanner');
  const textEl = document.getElementById('todaySpecialEventText');
  if (!banner || !textEl) return;

  const events = typeof getCalendarEvents === 'function' ? getCalendarEvents() : [];
  const d = new Date(currentDate);
  const dayOfWeek = d.getDay();

  // 1. 일반 일정
  const hitEvents = events.filter(e => {
    if (e.skippedDates && e.skippedDates.includes(currentDate)) return false;
    if (e.isRepeat) return e.repeatDays && e.repeatDays.includes(dayOfWeek);
    return currentDate >= e.start && currentDate <= e.end;
  });

  // 2. 예매 내역
  const tickets = (typeof getTicketsLocal === 'function' ? getTicketsLocal() : []).filter(t => t.date === currentDate);
  const ticketIconMap = { bus: '🚌 버스', train: '🚆 기차', flight: '✈️ 비행기' };

  // 3. 기념일 & 공휴일
  const anniversaries = JSON.parse(localStorage.getItem('mingle_anniversaries') || '[]');
  const parts = currentDate.split('-');
  const m = parseInt(parts[1], 10);
  const dayNum = parseInt(parts[2], 10);
  const mStr = m < 10 ? `0${m}` : `${m}`;
  const dStr = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;

  const hitAnniv = anniversaries.filter(a => {
    if (!a.date) return false;
    const cleanDate = a.date.replace(/\./g, '-');
    const aParts = cleanDate.split('-');
    const aMonth = parseInt(aParts[aParts.length - 2], 10);
    const aDay = parseInt(aParts[aParts.length - 1], 10);
    return aMonth === m && aDay === dayNum;
  });

  let holidayName = '';
  if (typeof KR_HOLIDAYS !== 'undefined' && KR_HOLIDAYS[`${mStr}-${dStr}`]) {
    holidayName = KR_HOLIDAYS[`${mStr}-${dStr}`];
  } else if (typeof KR_HOLIDAYS !== 'undefined' && KR_HOLIDAYS[currentDate]) {
    holidayName = KR_HOLIDAYS[currentDate];
  }

  // 로컬 완료 상태 불러오기
    const completedTickets = JSON.parse(localStorage.getItem('mingle_completed_tickets') || '[]').map(String);

  // 각 항목별 HTML 블록 생성
  const blocks = [];

  // A-1. 국가 공휴일 카드 (은은한 로즈 톤)
  if (holidayName) {
    blocks.push(`
      <div class="flex items-center gap-1.5 bg-rose-50/80 border border-rose-200/80 px-2.5 py-1 rounded-xl text-[11px] text-rose-800 font-bold shadow-2xs">
        <span>🇰🇷</span>
        <span>${holidayName}</span>
      </div>
    `);
  }

  // A-2. 개인 기념일/생일 카드 (공백·이모지 간격 완벽 통일!)
  hitAnniv.forEach(a => {
    const catIcon = a.category === '기념일' ? '💖' : (a.category === '이벤트' ? '🎉' : '🎂');
    blocks.push(`
      <div class="flex items-center gap-1.5 bg-pink-50/80 border border-pink-200 px-2.5 py-1 rounded-xl text-[11px] text-pink-900 font-bold shadow-2xs">
        <span>${catIcon}</span>
        <span class="truncate">${a.name}</span>
      </div>
    `);
  });

  // B. 일반 일정 (선택한 카테고리 구분 이모지 반영!)
  hitEvents.forEach(e => {
    const catMeta = (typeof EVENT_CATEGORIES !== 'undefined' ? EVENT_CATEGORIES.find(c => c.key === e.category) : null) || { icon: '🗓️', bg: 'bg-stone-50 text-stone-700 border-stone-200' };
    const timeStr = e.startTime ? ` · ${e.startTime}${e.endTime ? '~' + e.endTime : ''}` : '';

    blocks.push(`
      <div class="flex items-center gap-1.5 bg-stone-50 border border-stone-200 px-2.5 py-1 rounded-xl text-[11px] text-stone-700 font-bold shadow-2xs">
        <span>${catMeta.icon}</span>
        <span class="truncate">${e.title}${timeStr}</span>
      </div>
    `);
  });

  // C. 교통/예매 내역 (스카이 블루 톤 & 볼드체·간격 gap-1.5 완벽 일치!)
  const pureIcons = { bus: '🚌', train: '🚆', flight: '✈️' };
  const completedStrList = completedTickets.map(x => String(x));

  tickets.forEach(t => {
    const isDone = completedStrList.includes(String(t.id));
    const memoText = t.seatMemo && t.seatMemo.trim() ? ` (${t.seatMemo.trim()})` : '';
    const icon = pureIcons[t.type] || '🎫';
    const timeStr = t.time ? `${t.time} ` : '';
    const label = `${timeStr}${t.depart || ''} → ${t.arrive || ''}${memoText}`;

    const cardStyle = isDone
      ? 'bg-stone-100/80 border-stone-200 text-stone-400 opacity-60'
      : 'bg-sky-50/70 border-sky-200 text-stone-700';

    const textStyle = isDone 
      ? 'style="text-decoration: line-through; color: #a8a29e;"' 
      : 'class="font-bold text-stone-700 truncate"';

    const btnStyle = isDone
      ? 'bg-stone-200 text-stone-500 border border-stone-300'
      : 'bg-sky-500 text-white shadow-xs';

    blocks.push(`
      <div class="flex items-center justify-between gap-2 border px-2.5 py-1.5 rounded-xl text-[11px] transition-all ${cardStyle}">
        <div class="flex items-center gap-1.5 min-w-0 flex-1">
          <span class="shrink-0">${icon}</span>
          <span ${textStyle}>${label}</span>
        </div>
        <button onclick="toggleTicketComplete('${t.id}'); event.stopPropagation();" class="shrink-0 text-[10px] px-2 py-0.5 rounded-full transition-colors cursor-pointer font-bold ${btnStyle}">
          ${isDone ? '완료됨 ↩' : '탑승완료 ✓'}
        </button>
      </div>
    `);
  });

  // 표시할 게 하나도 없으면 숨김
  if (blocks.length === 0) {
    banner.classList.add('hidden');
    return;
  }

  // 배너 표시 및 예쁜 카드 리스트로 렌더링
  banner.classList.remove('hidden');
  banner.className = 'w-full space-y-1.5 mb-2';
  textEl.className = 'flex flex-col gap-1.5 w-full';
  textEl.innerHTML = blocks.join('');
}

// 🎫 예매 탑승 완료 토글 도우미 함수 (Firestore 실시간 양방향 클라우드 저장 탑재)
function toggleTicketComplete(id) {
  const targetId = String(id);
  let completed = [];
  try {
    const raw = JSON.parse(localStorage.getItem('mingle_completed_tickets') || '[]');
    completed = raw.map(x => String(x));
  } catch(e) {
    completed = [];
  }

  if (completed.includes(targetId)) {
    completed = completed.filter(x => x !== targetId);
  } else {
    completed.push(targetId);
  }

  localStorage.setItem('mingle_completed_tickets', JSON.stringify(completed));
  
  // ☁️ 파이어베이스 즉시 클라우드 동기화
  if (typeof db !== 'undefined' && db) {
    db.collection('tickets_data').doc('completed').set({
      completedIds: completed
    }, { merge: true }).catch(console.error);
  }

  if (typeof updateTodaySpecialBanner === 'function') {
    updateTodaySpecialBanner();
  }
}

    // 캘린더 타일: 고정 높이 3단 정방형 스탬프 렌더러
    function renderCalendar() {
      document.getElementById('calendarMonthTitle').innerText = `${calYear}년 ${calMonth + 1}월`;
      const grid = document.getElementById('calendarGrid');
      grid.innerHTML = '';

      const firstDay = new Date(calYear, calMonth, 1).getDay();
      const lastDate = new Date(calYear, calMonth + 1, 0).getDate();
      const allDays = JSON.parse(localStorage.getItem('mingle_diary_days') || '{}');
      const anniversaries = JSON.parse(localStorage.getItem('mingle_anniversaries') || '[]');
      const events = getCalendarEvents();
      const tickets = getTicketsLocal();

      for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="h-16 bg-stone-50/40 rounded-xl"></div>`;
      }

      for (let d = 1; d <= lastDate; d++) {
        const mStr = (calMonth + 1) < 10 ? `0${calMonth + 1}` : `${calMonth + 1}`;
        const dStr = d < 10 ? `0${d}` : `${d}`;
        const dateKey = `${calYear}-${mStr}-${dStr}`;
        const record = allDays[dateKey];

        const dayOfWeek = new Date(calYear, calMonth, d).getDay();
        const holidayName = KR_HOLIDAYS[`${mStr}-${dStr}`] || KR_HOLIDAYS[dateKey];
        const isRedDay = dayOfWeek === 0 || !!holidayName;

        const hitAnni = anniversaries.find(a => {
          const parts = a.date.split('-');
          return parseInt(parts[parts.length - 2], 10) === (calMonth + 1) && parseInt(parts[parts.length - 1], 10) === d;
        });

        const dayEvents = events.filter(e => {
          if (e.skippedDates && e.skippedDates.includes(dateKey)) return false;
          if (e.isRepeat) return e.repeatDays && e.repeatDays.includes(dayOfWeek);
          return dateKey >= e.start && dateKey <= e.end;
        });

        const dayTickets = tickets.filter(t => t.date === dateKey);

        const moodIcon = record?.mood && MOOD_META[record.mood] ? MOOD_META[record.mood].icon : '';

        let eventStampIcons = '';
        if (holidayName) eventStampIcons += '<span class="text-[8px] bg-rose-100 text-rose-700 px-1 py-0.2 rounded font-bold">휴일</span>';
        if (hitAnni) eventStampIcons += '🎂';
        dayTickets.forEach(t => {
          const tIcon = t.type === 'bus' ? '🚌' : t.type === 'train' ? '🚅' : '✈️';
          eventStampIcons += `<span title="${t.depart}➔${t.arrive}">${tIcon}</span>`;
        });
        dayEvents.slice(0, 2).forEach(ev => {
          const catMeta = EVENT_CATEGORIES.find(c => c.key === ev.category) || EVENT_CATEGORIES[6];
          eventStampIcons += `<span title="${ev.title}">${catMeta.icon}</span>`;
        });

        let activityIcons = '';
        if (record?.weather) {
          if (record.weather.includes('☀️')) activityIcons += '☀';
          else if (record.weather.includes('⛅')) activityIcons += '⛅';
          else if (record.weather.includes('🌧️')) activityIcons += '🌧️';
          else if (record.weather.includes('❄️')) activityIcons += '❄️';
          else if (record.weather.includes('더워')) activityIcons += '🥵';
          else if (record.weather.includes('추워')) activityIcons += '🥶';
          else activityIcons += '🍃';
        }
        if (record?.knit?.rows > 0) activityIcons += '🧶';
        if (record?.book?.title) activityIcons += '📖';
        const ootdDot = record?.ootd?.color ? `<span class="w-1.5 h-1.5 rounded-full inline-block border border-stone-200" style="background-color: ${record.ootd.color};"></span>` : '';

        grid.innerHTML += `
          <div onclick="selectDateFromCal('${dateKey}')" class="h-16 p-1 bg-stone-50 hover:bg-amber-50/80 border border-stone-100 rounded-xl cursor-pointer flex flex-col justify-between transition-colors overflow-hidden">
            <div class="flex items-center justify-between leading-none">
              <span class="text-[10px] font-bold ${isRedDay ? 'text-rose-500' : 'text-stone-700'}">${d}</span>
              <span class="text-[10px]">${moodIcon}</span>
            </div>
            <div class="flex items-center justify-center gap-0.5 text-xs truncate py-0.5">
              ${eventStampIcons || '<span class="text-[9px] text-stone-200">·</span>'}
            </div>
            <div class="flex items-center justify-between text-[8px] leading-none pt-0.5 border-t border-stone-100/60">
              <span class="truncate tracking-tighter">${activityIcons}</span>
              ${ootdDot}
            </div>
          </div>
        `;
      }
    }

function selectDateFromCal(dateStr) {
      currentDate = dateStr;
      document.getElementById('currentDateInput').value = currentDate;
      updateDateLabel();
      subscribeDayData(currentDate);
      subscribeTodayTasks(currentDate);
      renderDayHabitList();
      renderDayRoutineTodos();
      calculateDDays();
      updateTodaySpecialBanner();
      switchTab('day', null, true);
    }

    // 기념일
    function setAnniversaryFilter(mode) {
      anniversaryFilterMode = mode;
      ['7', '30', 'all'].forEach(m => {
        const btn = document.getElementById(`anniFilter_${m}`);
        if (btn) {
          if (m === mode) btn.className = 'px-2 py-0.5 rounded-full bg-stone-800 text-white font-semibold';
          else btn.className = 'px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-semibold';
        }
      });
      renderAnniversaries();
    }

// --- 기념일 모달 및 관리 로직 ---
let editingAnnivId = null;

// 📅 숫자 8자리 입력 시 YYYY-MM-DD 하이픈 자동 포맷 스마트 함수
function formatSmartDateInput(el) {
  if (!el) return;
  let val = el.value.replace(/[^0-9]/g, '');
  if (val.length <= 4) {
    el.value = val;
  } else if (val.length <= 6) {
    el.value = val.slice(0, 4) + '-' + val.slice(4);
  } else {
    el.value = val.slice(0, 4) + '-' + val.slice(4, 6) + '-' + val.slice(6, 8);
  }
}

function openAnnivModal(id = null) {
  editingAnnivId = id;
  const modal = document.getElementById('annivModal');
  const title = document.getElementById('annivModalTitle');
  const nameInput = document.getElementById('annivInputName');
  const dateInput = document.getElementById('annivInputDate');
  
  if (!modal) return;

  if (id) {
    if (title) title.innerHTML = '🎂 <span>기념일 수정</span>';
    const items = JSON.parse(localStorage.getItem('mingle_anniversaries') || '[]');
    const target = items.find(item => String(item.id) === String(id));
    if (target) {
      nameInput.value = target.name || '';
      dateInput.value = target.date || '';
      const radios = document.getElementsByName('annivCategory');
      radios.forEach(r => { r.checked = (r.value === (target.category || '생일')); });
    }
  } else {
    if (title) title.innerHTML = '🎂 <span>기념일 & 이벤트 등록</span>';
    nameInput.value = '';
    dateInput.value = '';
    const radios = document.getElementsByName('annivCategory');
    if (radios.length > 0) radios[0].checked = true;
  }
  if (dateInput) {
    dateInput.oninput = () => formatSmartDateInput(dateInput);
  }
  modal.classList.remove('hidden');
}

// 기존 프롬프트 함수 호환용 (혹시 남아있어도 에러 안 나게 방어!)
function addAnniversaryPrompt() {
  openAnnivModal();
}

function closeAnnivModal() {
  const modal = document.getElementById('annivModal');
  if (modal) modal.classList.add('hidden');
  editingAnnivId = null;
}

function saveAnniversaryFromModal() {
  const nameInput = document.getElementById('annivInputName');
  const dateInput = document.getElementById('annivInputDate');
  const name = nameInput ? nameInput.value.trim() : '';
  let date = dateInput ? dateInput.value.trim() : '';

  if (!name) return alert('기념일 이름을 입력해 주세요.');
  if (!date) return alert('날짜를 선택해 주세요.');

  // 혹시 점(.)이 섞여 있어도 무조건 표준 하이픈(-)으로 정돈
  date = date.replace(/\./g, '-');
  
  if (!name) return alert('기념일 이름을 입력해 주세요.');
  if (!date) return alert('날짜를 선택해 주세요.');

  let category = '생일';
  const radios = document.getElementsByName('annivCategory');
  radios.forEach(r => { if (r.checked) category = r.value; });

  let items = JSON.parse(localStorage.getItem('mingle_anniversaries') || '[]');

  if (editingAnnivId) {
    items = items.map(item => {
      if (String(item.id) === String(editingAnnivId)) {
        return { ...item, name, date, category };
      }
      return item;
    });
  } else {
    items.push({
      id: Date.now(),
      name,
      date,
      category
    });
  }

  localStorage.setItem('mingle_anniversaries', JSON.stringify(items));
  closeAnnivModal();
  renderAnniversaries();
  if (typeof renderCalendar === 'function') renderCalendar();
  if (typeof updateTodaySpecialBanner === 'function') updateTodaySpecialBanner();

  // ☁️ 파이어베이스 즉시 동기화
  if (typeof db !== 'undefined' && db) {
    db.collection('anniversaries_data').doc('master').set({
      anniversaries: items
    }, { merge: true }).catch(console.error);
  }
}

function deleteAnniversary(id) {
  if (!confirm('이 기념일을 삭제할까요?')) return;
  let items = JSON.parse(localStorage.getItem('mingle_anniversaries') || '[]');
  items = items.filter(a => String(a.id) !== String(id));
  localStorage.setItem('mingle_anniversaries', JSON.stringify(items));
  renderAnniversaries();
  if (typeof renderCalendar === 'function') renderCalendar();
  if (typeof updateTodaySpecialBanner === 'function') updateTodaySpecialBanner();

  // ☁️ 파이어베이스 즉시 동기화
  if (typeof db !== 'undefined' && db) {
    db.collection('anniversaries_data').doc('master').set({
      anniversaries: items
    }, { merge: true }).catch(console.error);
  }
}

// ☁️ 기념일 실시간 양방향 구독기
let unsubscribeAnniversaries = null;
function subscribeAnniversaries() {
  if (typeof renderAnniversaries === 'function') renderAnniversaries();
  if (typeof renderCalendar === 'function') renderCalendar();

  if (!db) return;
  if (unsubscribeAnniversaries) unsubscribeAnniversaries();
  unsubscribeAnniversaries = db.collection('anniversaries_data').doc('master')
    .onSnapshot(doc => {
      if (doc.exists) {
        const d = doc.data() || {};
        if (Array.isArray(d.anniversaries)) {
          localStorage.setItem('mingle_anniversaries', JSON.stringify(d.anniversaries));
          if (typeof renderAnniversaries === 'function') renderAnniversaries();
          if (typeof renderCalendar === 'function') renderCalendar();
          if (typeof updateTodaySpecialBanner === 'function') updateTodaySpecialBanner();
        }
      }
    }, err => console.error(err));
}

function renderAnniversaries() {
  const list = document.getElementById('anniversaryList');
  if (!list) return;
  const items = JSON.parse(localStorage.getItem('mingle_anniversaries') || '[]');
  const now = new Date();
  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  const processed = items.map(item => {
    const orig = new Date(item.date);
    const origYear = orig.getFullYear();
    let next = new Date(now.getFullYear(), orig.getMonth(), orig.getDate());
    
    // 올해 기념일이 이미 지났는지 체크
    const todayZero = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (next < todayZero) {
      next.setFullYear(now.getFullYear() + 1);
    }
    const diff = Math.ceil((next - todayZero) / (1000 * 60 * 60 * 24));
    
    // n주년 / n번째 계산
    const currentAnnivYear = next.getFullYear();
    const yearsCount = currentAnnivYear - origYear;
    let countBadge = '';
    if (!isNaN(yearsCount) && yearsCount > 0) {
      countBadge = item.category === '생일' ? `${yearsCount + 1}번째` : `${yearsCount}주년`;
    }

    // YY-MM-DD (요일) 포맷팅
    const yy = String(next.getFullYear()).slice(-2);
    const mm = String(next.getMonth() + 1).padStart(2, '0');
    const dd = String(next.getDate()).padStart(2, '0');
    const dayOfWeek = dayNames[next.getDay()];
    const dateFormatted = `${yy}-${mm}-${dd} (${dayOfWeek})`;

    const catIcon = item.category === '기념일' ? '💖' : (item.category === '이벤트' ? '🎉' : '🎂');

    return { 
      ...item, 
      diff, 
      dateFormatted,
      countBadge,
      catIcon
    };
  });

  processed.sort((a, b) => a.diff - b.diff);

  const filtered = processed.filter(item => {
    if (typeof anniversaryFilterMode === 'undefined') return true;
    if (anniversaryFilterMode === '7') return item.diff <= 7;
    if (anniversaryFilterMode === '30') return item.diff <= 30;
    return true; // 전체보기
  });

  if (filtered.length === 0) {
    list.innerHTML = '<p class="text-[11px] text-stone-300 py-3 text-center">해당 기간에 예정된 기념일이 없어요 🌿</p>';
    return;
  }

  list.innerHTML = filtered.map(item => {
    const badgeText = item.diff === 0 ? '오늘' : `D-${item.diff}`;
    const badgeStyle = item.diff === 0 
      ? 'bg-rose-500 text-white animate-pulse' 
      : (item.diff <= 7 ? 'text-rose-600 bg-rose-50' : 'text-amber-600 bg-amber-50');

    return `
      <div class="p-2 rounded-xl bg-stone-50 border border-stone-100 flex items-center justify-between text-xs">
        <div onclick="openAnnivModal('${item.id}')" class="cursor-pointer hover:text-amber-800 flex-1 flex items-center gap-1.5 flex-wrap">
          <span class="font-bold text-stone-800">${item.catIcon} ${item.name}</span>
          ${item.countBadge ? `<span class="px-1.5 py-0.2 text-[10px] rounded-md bg-stone-200/70 text-stone-600 font-medium">${item.countBadge}</span>` : ''}
          <span class="text-[11px] text-stone-400 font-normal">${item.dateFormatted}</span>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="font-bold px-2 py-0.5 rounded-full text-[10px] ${badgeStyle}">${badgeText}</span>
          <button onclick="deleteAnniversary('${item.id}')" class="text-stone-300 hover:text-stone-500 text-xs">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

    // 도서 & 뜨개 아카이브
    function subscribeArchives() {
      renderBookShelf();
      renderKnittingShowroom();

      if (!db) return;
      if (unsubscribeBooks) unsubscribeBooks();
      unsubscribeBooks = db.collection('bookshelf').onSnapshot((snapshot) => {
        const books = [];
        snapshot.forEach(doc => books.push({ id: doc.id, ...doc.data() }));
        localStorage.setItem('mingle_bookshelf', JSON.stringify(books));
        renderBookShelf();
      }, err => console.error(err));

      if (unsubscribeKnits) unsubscribeKnits();
      unsubscribeKnits = db.collection('knitting_showroom').onSnapshot((snapshot) => {
        const knits = [];
        snapshot.forEach(doc => knits.push({ id: doc.id, ...doc.data() }));
        localStorage.setItem('mingle_knitting_showroom', JSON.stringify(knits));
        renderKnittingShowroom();
      }, err => console.error(err));
    }

    function filterBooks(cat) {
      renderBookShelf(cat);
    }

    function renderBookShelf(filter = 'all') {
      const list = document.getElementById('bookshelfList');
      if (!list) return;
      const books = JSON.parse(localStorage.getItem('mingle_bookshelf') || '[]');
      const filtered = filter === 'all' ? books : books.filter(b => b.category === filter);
      if (filtered.length === 0) {
        list.innerHTML = `<p class="text-xs text-stone-300 py-6 text-center">등록된 도서 기록이 없어요 📖</p>`;
        return;
      }
      list.innerHTML = filtered.map((b) => `
        <div class="p-3 rounded-xl bg-stone-50 border border-stone-100 text-xs space-y-1">
          <div class="flex items-center justify-between">
            <span class="font-bold text-stone-800 text-xs">📖 ${b.title}</span>
            <span class="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-bold">${b.category || '기타'}</span>
          </div>
          <div class="text-[11px] text-stone-500">${b.author || '저자 미상'} | <b>${b.startDate || ''} ~ ${b.endDate || '읽는 중'}</b></div>
          <div class="text-[10px] text-amber-500 font-medium mt-1">${getRatingStars(b.rating)} <span class="text-stone-400 font-mono text-[9px]">(${parseFloat(b.rating || 5).toFixed(1)})</span></div>
          ${b.review ? `<p class="text-[11px] text-stone-600 bg-white p-2 rounded-lg border border-stone-100">${b.review}</p>` : ''}
        </div>
      `).join('');
    }

    function openBookModal() {
      const modal = document.getElementById('bookDetailModal');
      if (!modal) return;

      document.getElementById('bookEditId').value = '';
      document.getElementById('bookModalTitle').innerHTML = '<span>📚</span> 도서 신규 등록';
      document.getElementById('bookSearchSection')?.classList.remove('hidden');
      document.getElementById('bookModalDeleteBtn')?.classList.add('hidden');
      document.getElementById('bookHistorySection')?.classList.add('hidden');

      document.getElementById('bookInputTitle').value = '';
      document.getElementById('bookInputAuthor').value = '';
      document.getElementById('bookInputTotalPage').value = '';
      document.getElementById('bookCoverUrl').value = '';

      const coverImg = document.getElementById('bookPreviewCover');
      const icon = document.getElementById('bookPreviewIcon');
      const text = document.getElementById('bookPreviewText');
      if (coverImg) {
        coverImg.src = '';
        coverImg.classList.add('hidden');
      }
      if (icon) icon.classList.remove('hidden');
      if (text) text.classList.remove('hidden');

      if (document.getElementById('bookInputStatus')) document.getElementById('bookInputStatus').value = 'reading';
      if (document.getElementById('bookInputStartDate')) document.getElementById('bookInputStartDate').value = (typeof currentDate !== 'undefined' ? currentDate : '');
      if (document.getElementById('bookInputEndDate')) document.getElementById('bookInputEndDate').value = '';
      if (document.getElementById('bookInputReview')) document.getElementById('bookInputReview').value = '';
      if (document.getElementById('bookInputRating')) document.getElementById('bookInputRating').value = '5';

  // 💡 [수정] 문장 수집 컨테이너 싹 비우고 빈 칸 1개 띄우기 (변수 선언 에러 영구 박멸!)
  if (document.getElementById('bookQuotesContainer')) {
    document.getElementById('bookQuotesContainer').innerHTML = '';
    addBookQuoteField();
  }

      modal.classList.remove('hidden');
    }

// ==========================================
// 🧶 뜨개 쇼룸 & 아카이브 (파이어베이스 + 모달 + 위젯 연동)
// ==========================================

let currentKnitFilter = 'all';

// 1. 필터 탭 전환
function setKnitFilter(filter) {
  currentKnitFilter = filter;
  document.querySelectorAll('.knit-tab-btn').forEach(btn => {
    if (btn.dataset.filter === filter) {
      btn.className = 'knit-tab-btn px-2.5 py-1 rounded-lg font-bold bg-stone-800 text-white transition-colors';
    } else {
      btn.className = 'knit-tab-btn px-2.5 py-1 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors';
    }
  });
  renderKnittingShowroom();
}

// 2. 모달 열기 (등록 / 수정 모드)
function openKnitModal(editId = null) {
  const modal = document.getElementById('knitCustomModal');
  const titleEl = document.getElementById('knitModalTitle');
  const editDocIdEl = document.getElementById('knitEditDocId');

  // 폼 초기화
  editDocIdEl.value = editId || '';
  document.getElementById('modalKnitTitle').value = '';
  document.getElementById('modalKnitToolType').value = 'crochet';
  document.getElementById('modalKnitStatus').value = '뜨는 중 ⏳';
  document.getElementById('modalKnitNeedle').value = '';
  document.getElementById('modalKnitYarn').value = '';
  document.getElementById('modalKnitStartDate').value = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().slice(0, 10);
  document.getElementById('modalKnitEndDate').value = '';
  document.getElementById('modalKnitMemo').value = '';

  if (editId) {
    titleEl.innerHTML = '<span>🧶</span> 뜨개 작품 수정';
    const items = JSON.parse(localStorage.getItem('mingle_knitting_showroom') || '[]');
    const target = items.find(item => item.id === editId);
    if (target) {
      document.getElementById('modalKnitTitle').value = target.title || '';
      document.getElementById('modalKnitToolType').value = target.toolType || 'crochet';
      document.getElementById('modalKnitStatus').value = target.status || '뜨는 중 ⏳';
      document.getElementById('modalKnitNeedle').value = target.needle || '';
      document.getElementById('modalKnitYarn').value = target.yarn || '';
      document.getElementById('modalKnitStartDate').value = target.startDate || '';
      document.getElementById('modalKnitEndDate').value = target.endDate || '';
      document.getElementById('modalKnitMemo').value = target.memo || '';
    }
  } else {
    titleEl.innerHTML = '<span>🧶</span> 뜨개 작품 등록';
  }

  if (modal) modal.classList.remove('hidden');
}

function closeKnitModal() {
  const modal = document.getElementById('knitCustomModal');
  if (modal) modal.classList.add('hidden');
}

// 3. 작품 저장 (파이어베이스 실시간 저장 지원)
function saveKnitModalProject() {
  const editId = document.getElementById('knitEditDocId').value;
  const title = document.getElementById('modalKnitTitle').value.trim();
  if (!title) {
    alert('작품 이름을 입력해주세요!');
    return;
  }

  const projectData = {
    title: title,
    toolType: document.getElementById('modalKnitToolType').value,
    status: document.getElementById('modalKnitStatus').value,
    needle: document.getElementById('modalKnitNeedle').value.trim(),
    yarn: document.getElementById('modalKnitYarn').value.trim(),
    startDate: document.getElementById('modalKnitStartDate').value,
    endDate: document.getElementById('modalKnitEndDate').value,
    memo: document.getElementById('modalKnitMemo').value.trim()
  };

  let items = JSON.parse(localStorage.getItem('mingle_knitting_showroom') || '[]');

  if (editId) {
    // 수정
    items = items.map(item => item.id === editId ? { ...item, ...projectData } : item);
    localStorage.setItem('mingle_knitting_showroom', JSON.stringify(items));
    renderKnittingShowroom();

    if (typeof db !== 'undefined' && db) {
      db.collection('knitting_showroom').doc(editId).set(projectData, { merge: true }).catch(console.error);
    }
  } else {
    // 신규 등록
    projectData.createdAt = Date.now();
    if (typeof db !== 'undefined' && db) {
      db.collection('knitting_showroom').add(projectData).then(docRef => {
        projectData.id = docRef.id;
        items.unshift(projectData);
        localStorage.setItem('mingle_knitting_showroom', JSON.stringify(items));
        renderKnittingShowroom();
      }).catch(err => {
        console.error(err);
        projectData.id = 'local_' + Date.now();
        items.unshift(projectData);
        localStorage.setItem('mingle_knitting_showroom', JSON.stringify(items));
        renderKnittingShowroom();
      });
    } else {
      projectData.id = 'local_' + Date.now();
      items.unshift(projectData);
      localStorage.setItem('mingle_knitting_showroom', JSON.stringify(items));
      renderKnittingShowroom();
    }
  }

  closeKnitModal();
}

// 4. 작품 삭제 (파이어베이스 실시간 삭제 지원)
function deleteKnitProject(id) {
  if (!confirm('이 뜨개 작품 기록을 삭제할까요?')) return;

  let items = JSON.parse(localStorage.getItem('mingle_knitting_showroom') || '[]');
  items = items.filter(item => item.id !== id);
  localStorage.setItem('mingle_knitting_showroom', JSON.stringify(items));
  renderKnittingShowroom();

  if (typeof db !== 'undefined' && db) {
    db.collection('knitting_showroom').doc(id).delete().catch(console.error);
  }
}

// 5. 쇼룸 목록 렌더링 & 일일 위젯 연동 옵션 갱신
function renderKnittingShowroom() {
  const list = document.getElementById('knittingShowroomList');
  const items = JSON.parse(localStorage.getItem('mingle_knitting_showroom') || '[]');

  // 일일 위젯 선택 셀렉트박스 동기화
  updateKnitWidgetSelect(items);

  if (!list) return;

  // 필터링 적용
  const filtered = items.filter(item => {
    if (currentKnitFilter === 'all') return true;
    if (currentKnitFilter === 'progress') return (item.status || '').includes('뜨는 중');
    if (currentKnitFilter === 'done') return (item.status || '').includes('완성');
    if (currentKnitFilter === 'pause') return (item.status || '').includes('보관');
    return true;
  });

  if (filtered.length === 0) {
    list.innerHTML = `<p class="text-xs text-rose-300 py-6 text-center">등록된 뜨개 작품이 없어요 🧶</p>`;
    return;
  }

  const toolBadges = {
    crochet: '<span class="text-[9px] font-medium text-amber-700 bg-amber-50 border border-amber-200/70 px-1.5 py-0.5 rounded">🪡 코바늘</span>',
    knitting: '<span class="text-[9px] font-medium text-indigo-700 bg-indigo-50 border border-indigo-200/70 px-1.5 py-0.5 rounded">🥢 대바늘</span>',
    etc: '<span class="text-[9px] font-medium text-stone-600 bg-stone-100 border border-stone-200 px-1.5 py-0.5 rounded">기타</span>'
  };

  list.innerHTML = filtered.map(item => {
    const isDone = (item.status || '').includes('완성');
    const isPause = (item.status || '').includes('보관');
    const statusClass = isDone 
      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/60' 
      : (isPause ? 'bg-stone-100 text-stone-500 border border-stone-200' : 'bg-rose-100 text-rose-700');
    
    const toolBadge = toolBadges[item.toolType] || toolBadges.crochet;
    const periodText = item.startDate ? `${item.startDate} ~ ${item.endDate || (isDone ? '완성' : '진행중')}` : '기간 미지정';

    return `
      <div class="p-3 rounded-xl bg-rose-50/40 border border-rose-100 text-xs space-y-1.5 relative group">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <span class="font-bold text-stone-800 text-xs flex items-center gap-1">🧶 ${item.title}</span>
            ${toolBadge}
            <span class="text-[10px] ${statusClass} px-1.5 py-0.5 rounded font-bold">${item.status || '뜨는 중 ⏳'}</span>
          </div>
          <div class="flex items-center gap-1 text-[11px]">
            <button type="button" onclick="openKnitModal('${item.id}')" class="text-stone-400 hover:text-stone-700 px-1 py-0.5 rounded transition-colors">수정</button>
            <span class="text-stone-200">|</span>
            <button type="button" onclick="deleteKnitProject('${item.id}')" class="text-stone-300 hover:text-rose-500 px-1 py-0.5 rounded transition-colors">삭제</button>
          </div>
        </div>

        <div class="text-[11px] text-stone-600 space-y-0.5">
          <div>실: <b>${item.yarn || '-'}</b> <span class="text-stone-300">|</span> 바늘: <b>${item.needle || '-'}</b></div>
          <div class="text-[10px] text-stone-400">기간: ${periodText}</div>
        </div>

        ${item.memo ? `<div class="text-[11px] text-stone-700 bg-white p-2 rounded-lg border border-rose-50 whitespace-pre-wrap">${item.memo}</div>` : ''}
      </div>
    `;
  }).join('');
}

// 6. 일일 위젯의 드롭다운 목록 자동 채우기 & 선택 시 연동
function updateKnitWidgetSelect(items) {
  const select = document.getElementById('knitProjectSelect');
  if (!select) return;

  const currentVal = select.value;
  // '뜨는 중' 상태인 작품 우선 표시
  const activeItems = items.filter(i => (i.status || '').includes('뜨는 중'));

  let optionsHtml = '<option value="">🧶 쇼룸 작품 불러오기...</option>';
  activeItems.forEach(item => {
    optionsHtml += `<option value="${item.id}">${item.title} (${item.needle || '바늘 미지정'})</option>`;
  });

  select.innerHTML = optionsHtml;
  if (currentVal) select.value = currentVal;
}

// 위젯에서 작품 선택 시 인풋 및 메모 자동 완성
function onSelectKnitProjectFromWidget(selectedId) {
  if (!selectedId) return;
  const items = JSON.parse(localStorage.getItem('mingle_knitting_showroom') || '[]');
  const target = items.find(i => i.id === selectedId);
  if (!target) return;

  const projectInput = document.getElementById('knitCurrentProject');
  const tipInput = document.getElementById('knitSectionTip');

  if (projectInput) {
    projectInput.value = target.title;
  }
  if (tipInput && !tipInput.value) {
    tipInput.value = `[${target.needle || ''}] ${target.yarn || ''}`.trim();
  }

  if (typeof saveDayData === 'function') {
    saveDayData();
  }
}

    // 건강 관리 달력 & 추이 트래커
    function changeHealthMonth(delta) {
      healthMonth += delta;
      if (healthMonth < 0) { healthMonth = 11; healthYear--; }
      if (healthMonth > 11) { healthMonth = 0; healthYear++; }
      renderHealthTracker();
    }

    function renderHealthTracker() {
      document.getElementById('healthMonthTitle').innerText = `${healthYear}년 ${healthMonth + 1}월`;
      const grid = document.getElementById('healthCalendarGrid');
      if (!grid) return;
      grid.innerHTML = '';

      const firstDay = new Date(healthYear, healthMonth, 1).getDay();
      const lastDate = new Date(healthYear, healthMonth + 1, 0).getDate();
      const allDays = JSON.parse(localStorage.getItem('mingle_diary_days') || '{}');

      let weightSum = 0, weightCount = 0;
      let fastSum = 0, fastCount = 0;
      let postSum = 0, postCount = 0;

      for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="p-1 rounded-xl bg-stone-50/40 min-h-[46px]"></div>`;
      }

      for (let d = 1; d <= lastDate; d++) {
        const mStr = (healthMonth + 1) < 10 ? `0${healthMonth + 1}` : `${healthMonth + 1}`;
        const dStr = d < 10 ? `0${d}` : `${d}`;
        const dateKey = `${healthYear}-${mStr}-${dStr}`;
        const record = allDays[dateKey];

        let weight = record?.health?.weight;
        let sugarFast = record?.health?.meals?.[0]?.sugarFast;
        let postMeals = (record?.health?.meals || []).map(m => parseFloat(m.sugarPost)).filter(n => !isNaN(n));
        let avgPost = postMeals.length > 0 ? Math.round(postMeals.reduce((a, b) => a + b, 0) / postMeals.length) : null;

        if (weight) {
          weightSum += parseFloat(weight);
          weightCount++;
        }
        if (sugarFast) {
          fastSum += parseFloat(sugarFast);
          fastCount++;
        }
        if (avgPost) {
          postSum += avgPost;
          postCount++;
        }

        const hasHealthData = weight || sugarFast || avgPost;

        grid.innerHTML += `
          <div onclick="selectDateFromCal('${dateKey}')" class="p-1 rounded-xl border ${hasHealthData ? 'bg-amber-50/70 border-amber-200' : 'bg-stone-50 border-stone-200 text-stone-300'} flex flex-col justify-between min-h-[46px] cursor-pointer hover:scale-105 transition-transform text-left">
            <span class="text-[9px] font-bold text-stone-500">${d}일</span>
            <div class="text-[8px] font-mono leading-tight">
              ${weight ? `<div class="text-stone-700 font-bold">${weight}k</div>` : ''}
              ${sugarFast ? `<div class="text-rose-600 font-semibold">공${sugarFast}</div>` : ''}
              ${avgPost ? `<div class="text-amber-700">식${avgPost}</div>` : ''}
            </div>
          </div>
        `;
      }

      document.getElementById('healthAvgWeight').innerText = weightCount > 0 ? `${(weightSum / weightCount).toFixed(1)} kg` : '- kg';
      document.getElementById('healthAvgSugarFast').innerText = fastCount > 0 ? `${Math.round(fastSum / fastCount)}` : '-';
      document.getElementById('healthAvgSugarPost').innerText = postCount > 0 ? `${Math.round(postSum / postCount)}` : '-';
    }

    // 루틴 진행도 트래커 (줄맞춤 + ⭐ 하루 평균 + 아침☀/저녁🌙)
    function changeRoutineMonth(delta) {
      routineMonth += delta;
      if (routineMonth < 0) { routineMonth = 11; routineYear--; }
      if (routineMonth > 11) { routineMonth = 0; routineYear++; }
      renderRoutineProgressTracker();
    }

    function renderRoutineProgressTracker() {
      const titleEl = document.getElementById('routineMonthTitle');
      if (titleEl) titleEl.innerText = `${routineYear}년 ${routineMonth + 1}월`;
      const grid = document.getElementById('routineProgressGrid');
      if (!grid) return;
      grid.innerHTML = '';

      const lastDate = new Date(routineYear, routineMonth + 1, 0).getDate();
      const allDays = JSON.parse(localStorage.getItem('mingle_diary_days') || '{}');
      const defs = getRoutineDefs();
      const mActive = defs.morning.filter(i => !i.paused);
      const eActive = defs.evening.filter(i => !i.paused);

      let totalPctSum = 0;
      let recordedDaysCount = 0;

      for (let d = 1; d <= lastDate; d++) {
        const mStr = (routineMonth + 1) < 10 ? `0${routineMonth + 1}` : `${routineMonth + 1}`;
        const dStr = d < 10 ? `0${d}` : `${d}`;
        const dateKey = `${routineYear}-${mStr}-${dStr}`;
        const record = allDays[dateKey];
        const rest = record?.routineRest || {};

        let mPct = 0;
        let ePct = 0;
        let hasActiveDuty = false;

        if (record?.dynamicRoutineChecks) {
          if (!rest.morning && mActive.length > 0) {
            const mDone = mActive.filter(i => record.dynamicRoutineChecks[i.id]).length;
            mPct = Math.round((mDone / mActive.length) * 100);
            hasActiveDuty = true;
          }
          if (!rest.evening && eActive.length > 0) {
            const eDone = eActive.filter(i => record.dynamicRoutineChecks[i.id]).length;
            ePct = Math.round((eDone / eActive.length) * 100);
            hasActiveDuty = true;
          }
          
          if (hasActiveDuty) {
            const dayAvg = Math.round((mPct + ePct) / 2);
            totalPctSum += dayAvg;
            recordedDaysCount++;
          }
        }

        const isFullRest = rest.morning && rest.evening;
        const avg = hasActiveDuty ? Math.round((mPct + ePct) / 2) : 0;
        const tileColor = isFullRest 
          ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
          : (avg >= 80 ? 'bg-amber-100 border-amber-300 text-amber-900' : (avg > 0 ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-stone-50 border-stone-200 text-stone-400'));

        grid.innerHTML += `
          <div onclick="selectDateFromCal('${dateKey}')" class="p-1 rounded-xl border ${tileColor} flex flex-col justify-between min-h-[46px] cursor-pointer hover:scale-105 transition-transform text-left">
            <div class="flex items-center justify-between leading-none">
              <span class="text-[9px] font-bold opacity-70">${d}일</span>
              ${isFullRest ? '<span class="text-[8px] font-bold text-emerald-700">휴식</span>' : (avg > 0 ? `<span class="text-[9px] font-bold font-mono text-amber-900">⭐${avg}%</span>` : '')}
            </div>
            <div class="text-[8px] font-mono leading-tight space-y-0.2 pt-0.5 border-t border-stone-200/40">
              ${isFullRest ? '<div class="text-[8px] text-stone-400 text-center py-1">쉼 🍃</div>' : (hasActiveDuty ? `
                <div class="flex justify-between items-center text-amber-950 font-medium"><span>☀</span><span>${mPct}%</span></div>
                <div class="flex justify-between items-center text-indigo-950 font-medium"><span>🌙</span><span>${ePct}%</span></div>
              ` : '<div class="text-stone-300 text-center py-1">·</div>')}
            </div>
          </div>
        `;
      }

      const overallAvg = recordedDaysCount > 0 ? Math.round(totalPctSum / recordedDaysCount) : 0;
      document.getElementById('routineMonthlyAvg').innerText = `평균 ${overallAvg}%`;
    }

    // 무드 트래커
    function changeMoodMonth(delta) {
      moodMonth += delta;
      if (moodMonth < 0) { moodMonth = 11; moodYear--; }
      if (moodMonth > 11) { moodMonth = 0; moodYear++; }
      renderMoodTracker();
    }

    function renderMoodTracker() {
      const titleEl = document.getElementById('moodMonthTitle');
      if (titleEl) titleEl.innerText = `${moodYear}년 ${moodMonth + 1}월`;
      const grid = document.getElementById('moodGrid');
      if (!grid) return;
      grid.innerHTML = '';

      const firstDay = new Date(moodYear, moodMonth, 1).getDay();
      const lastDate = new Date(moodYear, moodMonth + 1, 0).getDate();
      const allDays = JSON.parse(localStorage.getItem('mingle_diary_days') || '{}');

      for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="p-1 rounded-xl bg-stone-50/40 min-h-[46px]"></div>`;
      }

      for (let d = 1; d <= lastDate; d++) {
        const mStr = (moodMonth + 1) < 10 ? `0${moodMonth + 1}` : `${moodMonth + 1}`;
        const dStr = d < 10 ? `0${d}` : `${d}`;
        const dateKey = `${moodYear}-${mStr}-${dStr}`;
        const record = allDays[dateKey];
        const moodKey = record?.mood;
        const meta = moodKey && MOOD_META[moodKey] ? MOOD_META[moodKey] : null;

        if (meta) {
          grid.innerHTML += `
            <div onclick="selectDateFromCal('${dateKey}')" class="p-1.5 rounded-xl border ${meta.bg} flex flex-col items-center justify-between min-h-[46px] cursor-pointer shadow-2xs hover:scale-105 transition-transform">
              <span class="text-[9px] font-bold opacity-70">${d}일</span>
              <span class="text-sm leading-none">${meta.icon}</span>
            </div>
          `;
        } else {
          grid.innerHTML += `
            <div onclick="selectDateFromCal('${dateKey}')" class="p-1.5 rounded-xl border border-stone-200 bg-stone-50/70 text-stone-400 flex flex-col items-center justify-between min-h-[46px] cursor-pointer hover:bg-stone-100">
              <span class="text-[9px]">${d}일</span>
              <span class="text-[10px] text-stone-300">·</span>
            </div>
          `;
        }
      }
    }

    // 해빗 트래커
    function subscribeHabitData() {
      renderHabits();
      renderDayHabitList();

      if (!db) return;
      if (unsubscribeHabits) unsubscribeHabits();
      unsubscribeHabits = db.collection('habits_data').doc('master')
        .onSnapshot((doc) => {
          if (doc.exists) {
            const data = doc.data();
            localStorage.setItem('mingle_habits', JSON.stringify(data.habits || []));
            localStorage.setItem('mingle_habit_logs', JSON.stringify(data.logs || {}));
            renderHabits();
            renderDayHabitList();
          }
        }, err => console.error(err));
    }

    function getHabitsLocal() {
      const defaultHabits = [
        { id: 1, name: "물 1.5L 마시기 💧", paused: false },
        { id: 2, name: "유산균·영양제 💊", paused: false },
        { id: 3, name: "식후 10분 가볍게 걷기 🚶‍♀️", paused: false }
      ];
      return JSON.parse(localStorage.getItem('mingle_habits') || JSON.stringify(defaultHabits));
    }

    function getHabitLogsLocal() {
      return JSON.parse(localStorage.getItem('mingle_habit_logs') || '{}');
    }

    function saveHabitsState(habits, logs) {
      localStorage.setItem('mingle_habits', JSON.stringify(habits));
      localStorage.setItem('mingle_habit_logs', JSON.stringify(logs));
      renderHabits();
      renderDayHabitList();
      if (db) db.collection('habits_data').doc('master').set({ habits, logs }).catch(console.error);
    }

    function setHabitViewMode(mode) {
      habitViewMode = mode;
      if (mode === 'week') {
        document.getElementById('habitWeekSection').classList.remove('hidden');
        document.getElementById('habitMonthSection').classList.add('hidden');
        document.getElementById('habitViewBtnWeek').className = 'px-2 py-0.5 rounded-lg font-bold bg-white text-stone-800 shadow-xs';
        document.getElementById('habitViewBtnMonth').className = 'px-2 py-0.5 rounded-lg font-medium text-stone-500';
      } else {
        document.getElementById('habitWeekSection').classList.add('hidden');
        document.getElementById('habitMonthSection').classList.remove('hidden');
        document.getElementById('habitViewBtnMonth').className = 'px-2 py-0.5 rounded-lg font-bold bg-white text-stone-800 shadow-xs';
        document.getElementById('habitViewBtnWeek').className = 'px-2 py-0.5 rounded-lg font-medium text-stone-500';
        populateHabitMonthSelect();
        renderHabitMonthGrid();
      }
    }

    function getWeekDates(baseDateStr) {
      const parts = baseDateStr.split('-');
      const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      const day = d.getDay();
      const diffToMonday = day === 0 ? -6 : 1 - day;
      const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() + diffToMonday);

      const week = [];
      for (let i = 0; i < 7; i++) {
        const target = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
        const mStr = (target.getMonth() + 1) < 10 ? `0${target.getMonth() + 1}` : `${target.getMonth() + 1}`;
        const dStr = target.getDate() < 10 ? `0${target.getDate()}` : `${target.getDate()}`;
        week.push(`${target.getFullYear()}-${mStr}-${dStr}`);
      }
      return week;
    }

    function toggleHabitCheck(habitId, dateStr) {
      const logs = getHabitLogsLocal();
      const habits = getHabitsLocal();
      if (!logs[dateStr]) logs[dateStr] = {};
      logs[dateStr][habitId] = !logs[dateStr][habitId];
      saveHabitsState(habits, logs);
    }

    function renderDayHabitList() {
      const container = document.getElementById('dayHabitCheckList');
      if (!container) return;
      const habits = getHabitsLocal().filter(h => !h.paused);
      const logs = getHabitLogsLocal()[currentDate] || {};

      if (habits.length === 0) {
        container.innerHTML = `<p class="text-[11px] text-stone-300 py-1">진행 중인 습관이 없어요 🌿</p>`;
        return;
      }

      container.innerHTML = habits.map(h => {
        const isDone = !!logs[h.id];
        return `
          <label class="flex items-center justify-between p-2 rounded-xl border ${isDone ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900' : 'bg-stone-50 border-stone-200 text-stone-700'} cursor-pointer transition-colors">
            <span class="text-xs font-semibold">${h.name}</span>
            <input type="checkbox" ${isDone ? 'checked' : ''} onchange="toggleHabitCheck(${h.id}, '${currentDate}')" class="rounded text-emerald-600 focus:ring-0">
          </label>
        `;
      }).join('');
    }

    function renderHabits() {
      const container = document.getElementById('habitTable');
      if (!container) return;
      const allHabits = getHabitsLocal();
      const activeHabits = allHabits.filter(h => !h.paused);
      const pausedHabits = allHabits.filter(h => h.paused);
      const logs = getHabitLogsLocal();
      const weekDates = getWeekDates(currentDate);

      if (activeHabits.length === 0) {
        container.innerHTML = `<p class="text-xs text-stone-300 py-4 text-center">진행 중인 습관이 없어요 🌿</p>`;
      } else {
        container.innerHTML = activeHabits.map(h => `
          <div class="flex items-center justify-between p-2 rounded-xl bg-stone-50 border border-stone-100 text-xs">
            <div class="flex items-center gap-1.5 flex-1 min-w-0 pr-2">
              <span onclick="editHabitName(${h.id})" class="font-medium text-stone-700 truncate text-[11px] cursor-pointer hover:text-amber-700 flex items-center gap-1" title="클릭하여 이름 수정">
                <span>${h.name}</span>
                ${EDIT_SVG_ICON}
              </span>
              <button onclick="pauseHabit(${h.id})" title="보관" class="text-stone-300 hover:text-stone-600 px-0.5 inline-flex items-center">
                <svg class="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>
              </button>
              <button onclick="deleteHabit(${h.id})" title="삭제" class="text-stone-300 hover:text-rose-500 text-[10px] px-0.5">✕</button>
            </div>
            <div class="flex gap-1 shrink-0">
              ${weekDates.map(dStr => {
                const done = logs[dStr] && logs[dStr][h.id];
                return `
                  <button onclick="toggleHabitCheck(${h.id}, '${dStr}')" class="w-5 h-5 rounded-md border text-[10px] flex items-center justify-center font-bold transition-colors ${done ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-white border-stone-200 text-stone-300 hover:border-emerald-300'}">
                    ${done ? '✓' : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `).join('');
      }

      document.getElementById('pausedHabitsCount').innerText = `${pausedHabits.length}`;
      const pausedContainer = document.getElementById('pausedHabitsList');
      if (pausedContainer) {
        pausedContainer.innerHTML = pausedHabits.map(h => `
          <div class="flex items-center justify-between p-1.5 rounded-lg bg-stone-100/70 border border-stone-200 text-xs">
            <span class="text-stone-500 line-through text-[11px]">${h.name}</span>
            <div class="flex items-center gap-2">
              <button onclick="resumeHabit(${h.id})" class="text-[10px] bg-white border border-stone-200 px-2 py-0.5 rounded text-stone-600 hover:bg-stone-50 font-bold">▶ 재개</button>
              <button onclick="deleteHabit(${h.id})" class="text-stone-300 hover:text-rose-500 text-xs px-1">✕</button>
            </div>
          </div>
        `).join('');
      }

      if (habitViewMode === 'month') {
        populateHabitMonthSelect();
        renderHabitMonthGrid();
      }
    }

    function addHabitPrompt() {
      const name = prompt("새로운 습관 이름 (예: 식후 10분 걷기 🚶‍♀️):");
      if (!name) return;
      const habits = getHabitsLocal();
      const logs = getHabitLogsLocal();
      habits.push({ id: Date.now(), name, paused: false });
      saveHabitsState(habits, logs);
    }

    function editHabitName(id) {
      const habits = getHabitsLocal();
      const target = habits.find(h => h.id === id);
      if (!target) return;
      const newName = prompt("수정할 습관 이름을 입력해주세요:", target.name);
      if (!newName || !newName.trim()) return;
      target.name = newName.trim();
      saveHabitsState(habits, getHabitLogsLocal());
    }

    function pauseHabit(id) {
      const habits = getHabitsLocal();
      const logs = getHabitLogsLocal();
      const target = habits.find(h => h.id === id);
      if (target) {
        target.paused = true;
        saveHabitsState(habits, logs);
      }
    }

    function resumeHabit(id) {
      const habits = getHabitsLocal();
      const logs = getHabitLogsLocal();
      const target = habits.find(h => h.id === id);
      if (target) {
        target.paused = false;
        saveHabitsState(habits, logs);
      }
    }

    function deleteHabit(id) {
      if (!confirm("정말 이 습관을 완전히 삭제할까요?")) return;
      let habits = getHabitsLocal();
      const logs = getHabitLogsLocal();
      habits = habits.filter(h => h.id !== id);
      saveHabitsState(habits, logs);
    }

    function togglePausedHabits() {
      const list = document.getElementById('pausedHabitsList');
      const icon = document.getElementById('pausedHabitsToggleIcon');
      const isHidden = list.classList.toggle('hidden');
      icon.innerText = isHidden ? '▶' : '▼';
    }

    function populateHabitMonthSelect() {
      const select = document.getElementById('habitSelectForMonth');
      if (!select) return;
      const habits = getHabitsLocal().filter(h => !h.paused);
      const currentVal = select.value;
      select.innerHTML = habits.map(h => `<option value="${h.id}">${h.name}</option>`).join('');
      if (currentVal && habits.some(h => `${h.id}` === currentVal)) {
        select.value = currentVal;
      }
    }

    function changeHabitMonth(delta) {
      habitMonth += delta;
      if (habitMonth < 0) { habitMonth = 11; habitYear--; }
      if (habitMonth > 11) { habitMonth = 0; habitYear++; }
      renderHabitMonthGrid();
    }

    function renderHabitMonthGrid() {
      const titleEl = document.getElementById('habitMonthTitle');
      if (titleEl) titleEl.innerText = `${habitYear}년 ${habitMonth + 1}월`;
      const grid = document.getElementById('habitMonthGrid');
      const select = document.getElementById('habitSelectForMonth');
      if (!grid || !select) return;

      const habitId = parseInt(select.value, 10);
      if (!habitId) {
        grid.innerHTML = `<p class="col-span-7 text-xs text-stone-300 py-6 text-center">선택할 습관이 없어요 🌿</p>`;
        return;
      }

      grid.innerHTML = '';
      const firstDay = new Date(habitYear, habitMonth, 1).getDay();
      const lastDate = new Date(habitYear, habitMonth + 1, 0).getDate();
      const logs = getHabitLogsLocal();

      for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="p-1 rounded-lg bg-stone-50/40 min-h-[38px]"></div>`;
      }

      for (let d = 1; d <= lastDate; d++) {
        const mStr = (habitMonth + 1) < 10 ? `0${habitMonth + 1}` : `${habitMonth + 1}`;
        const dStr = d < 10 ? `0${d}` : `${d}`;
        const dateKey = `${habitYear}-${mStr}-${dStr}`;
        const isDone = logs[dateKey] && logs[dateKey][habitId];

        grid.innerHTML += `
          <div onclick="toggleHabitCheck(${habitId}, '${dateKey}')" class="p-1 rounded-xl border min-h-[38px] cursor-pointer flex flex-col items-center justify-between transition-colors ${isDone ? 'bg-emerald-100 border-emerald-300 text-emerald-900 font-bold' : 'bg-stone-50 border-stone-200 text-stone-400 hover:bg-stone-100'}">
            <span class="text-[9px] leading-tight">${d}</span>
            <span class="text-xs leading-none">${isDone ? '🌿' : '·'}</span>
          </div>
        `;
      }
    }

    // D-Day 계산
    function calculateDDays() {
      const parts = currentDate.split('-');
      const todayZero = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));

      const summerBase = new Date(2024, 2, 30);
      const diffSummer = Math.round((todayZero - summerBase) / (1000 * 60 * 60 * 24));
      
      const moonBase = new Date(2025, 6, 19);
      const diffMoon = Math.round((todayZero - moonBase) / (1000 * 60 * 60 * 24));

      const elS = document.getElementById('ddaySummer');
      const elM = document.getElementById('ddayMoon');
      if (elS) elS.innerText = `D+${diffSummer}`;
      if (elM) elM.innerText = `D+${diffMoon}`;
    }

    // 밴드 일기 1초 복사
    function copyToBandDiary() {
      const parts = currentDate.split('-');
      const today = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
      const dateText = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일 ${days[today.getDay()]}`;

      const data = getDayDataLocal(currentDate);
      const weatherText = data.weather ? `${data.weather}` : '';

      const summerStart = new Date(2024, 2, 30);
      const moonStart = new Date(2025, 6, 19);
      const diffSummer = Math.round((today - summerStart) / (1000 * 60 * 60 * 24));
      const diffMoon = Math.round((today - moonStart) / (1000 * 60 * 60 * 24));

      const bandText = 
`#오늘의일기 

${dateText}
날씨 : ${weatherText}

우리 여름이 안 아픈 지 ${diffSummer}일 째 되는 날 ♡
우리 달이 천사된 지 ${diffMoon}일 째 되는 날 ♡`;

      navigator.clipboard.writeText(bandText).then(() => {
        alert("선택한 날씨까지 포함해서 밴드 일기가 복사되었어요! 📋🤍");
      }).catch(err => {
        alert("복사 중 오류가 발생했습니다.");
        console.error(err);
      });
    }

    function downloadAsImage() {
      const area = document.getElementById('captureArea');
      html2canvas(area, { scale: 2 }).then(canvas => {
        const link = document.createElement('a');
        link.download = `mingle_log_${currentDate}.png`;
        link.href = canvas.toDataURL();
        link.click();
      });
    }
// ==========================================
// 🗄️ 서랍장(가계부/독서/뜨개) 및 신규 탭 로직 덮어쓰기
// ==========================================

function switchTab(tab, subAction, preserveDate = false) {
  if (tab === 'day' && !preserveDate) {
    if (typeof jumpToRealToday === 'function') {
      jumpToRealToday();
    }
  }

  if (tab === 'drawer') {
    if (typeof backToDrawerHub === 'function') {
      backToDrawerHub();
    }
  }

  ['day', 'calendar', 'tracker', 'drawer'].forEach(t => {
    const view = document.getElementById(`view-${t}`);
    const nav = document.getElementById(`nav-${t}`);
    if (view) view.classList.add('hidden');
    if (nav) nav.className = 'text-stone-400 hover:text-stone-600 py-1 flex flex-col items-center gap-0.5';
  });
  const targetView = document.getElementById(`view-${tab}`);
  const targetNav = document.getElementById(`nav-${tab}`);
  if (targetView) targetView.classList.remove('hidden');
  if (targetNav) targetNav.className = 'text-stone-800 py-1 flex flex-col items-center gap-0.5 font-bold';

  if (tab === 'tracker') {
    if (typeof renderHabits === 'function') renderHabits();
    if (typeof renderMoodTracker === 'function') renderMoodTracker();
    if (typeof renderRoutineProgressTracker === 'function') renderRoutineProgressTracker();
    if (typeof renderHealthTracker === 'function') renderHealthTracker();
  } else if (tab === 'calendar') {
    if (typeof renderCalendar === 'function') renderCalendar();
    if (typeof renderUpcomingEvents === 'function') renderUpcomingEvents();
    if (typeof renderTicketList === 'function') renderTicketList();
    if (typeof renderAnniversaries === 'function') renderAnniversaries();
    if (typeof enhanceMingleCalendarUI === 'function') enhanceMingleCalendarUI();
  } else if (tab === 'drawer') {
    if (subAction === 'knit') setDrawerSubTab('knit');
    else if (subAction === 'book') setDrawerSubTab('book');
  }
}

// 3. 서랍장 내부 서브 탭 전환
// 서랍장 세부 화면 진입 (메모장/가계부/책장/쇼룸)
function enterDrawerSub(type) {
  const hub = document.getElementById('drawerHubGrid');
  const backBar = document.getElementById('drawerBackBar');
  const titleElem = document.getElementById('drawerCurrentTitle');

  if (hub) hub.classList.add('hidden');
  if (backBar) {
    backBar.classList.remove('hidden');
    backBar.classList.add('flex');
  }

  const titles = {
    note: '📝 메모장 서랍',
    budget: '💰 가계부 서랍',
    book: '📚 책장 서랍',
    knit: '🧶 쇼룸 서랍'
  };
  if (titleElem) titleElem.textContent = titles[type] || '';

  ['note', 'budget', 'book', 'knit'].forEach(t => {
    const mod = document.getElementById(`drawer${t.charAt(0).toUpperCase() + t.slice(1)}Module`);
    if (mod) mod.classList.add('hidden');
  });

  // 선택된 서브 모듈 화면 표시
  const activeSubMod = document.getElementById(`drawer${type.charAt(0).toUpperCase() + type.slice(1)}Module`);
  if (activeSubMod) {
    activeSubMod.classList.remove('hidden');
    activeSubMod.style.display = 'block';
  }

  // 가계부 서랍 진입 시 달력 및 알림 즉시 렌더링
  if (type === 'budget') {
    if (typeof switchAccountBookTab === 'function') switchAccountBookTab('calendar');
    if (typeof refreshPayMethodSelects === 'function') refreshPayMethodSelects();
    if (typeof checkFixedExpenseAlerts === 'function') checkFixedExpenseAlerts();
  }

  const targetMod = document.getElementById(`drawer${type.charAt(0).toUpperCase() + type.slice(1)}Module`);
  if (targetMod) targetMod.classList.remove('hidden');

  if (type === 'note' && typeof renderNoteCards === 'function') renderNoteCards();
  else if (type === 'budget') renderBudgetDashboard();
  else if (type === 'book' && typeof renderBookShelf === 'function') renderBookShelf();
  else if (type === 'knit' && typeof renderKnittingShowroom === 'function') renderKnittingShowroom();
}

// 4칸 서랍장 메인 허브로 돌아가기
function backToDrawerHub() {
  const hub = document.getElementById('drawerHubGrid');
  const backBar = document.getElementById('drawerBackBar');

  if (hub) hub.classList.remove('hidden');
  if (backBar) {
    backBar.classList.add('hidden');
    backBar.classList.remove('flex');
  }

  ['note', 'budget', 'book', 'knit'].forEach(t => {
    const mod = document.getElementById(`drawer${t.charAt(0).toUpperCase() + t.slice(1)}Module`);
    if (mod) {
      mod.classList.add('hidden');
      mod.style.display = 'none';
    }
  });
}

// 3. 가계부 마스터 데이터
function getBudgetMaster() {
  const defaultData = {
    totalBudget: 500000,
    categories: ['고정지출', '생활비', '교통비', '식비', '쇼핑/취미', '기타'],
    paymentMethods: ['현대카드', '국민카드', '네이버페이', '현금'],
    expenses: [] 
  };
  return JSON.parse(localStorage.getItem('mingle_budget_data') || JSON.stringify(defaultData));
}

function saveBudgetMaster(data) {
  localStorage.setItem('mingle_budget_data', JSON.stringify(data));
  renderBudgetDashboard();
  if (typeof db !== 'undefined' && db) db.collection('drawer_budget').doc('master').set(data).catch(console.error);
}

// 4. 가계부 대시보드 렌더링
function renderBudgetDashboard() {
  const container = document.getElementById('budgetList');
  const remainingEl = document.getElementById('budgetRemainingAmount');
  if (!container) return;

  // 서랍 로비(4단 서랍장)에 있을 때는 가계부 화면 강제 노출 방지
  const hub = document.getElementById('drawerHubGrid');
  const budgetMod = document.getElementById('drawerBudgetModule');
  if (hub && !hub.classList.contains('hidden') && budgetMod) {
    budgetMod.classList.add('hidden');
  }

  const budgetData = getBudgetMaster();
  const currentMonthStr = currentDate.slice(0, 7);

  const monthExpenses = budgetData.expenses.filter(e => e.date && e.date.startsWith(currentMonthStr));
  monthExpenses.sort((a, b) => b.date.localeCompare(a.date));

  const totalSpent = monthExpenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
  const remaining = budgetData.totalBudget - totalSpent;

  if (remainingEl) {
    remainingEl.innerText = `${remaining.toLocaleString()} 원`;
    remainingEl.className = remaining < 0 ? 'text-lg font-bold text-rose-600 mt-0.5' : 'text-lg font-bold text-stone-800 mt-0.5';
  }

  if (monthExpenses.length === 0) {
    container.innerHTML = `
      <div class="bg-stone-50 rounded-xl p-4 text-center text-stone-400 text-xs border border-stone-200 space-y-1">
        <p>이번 달 아직 기록된 지출이 없어요 🌿</p>
        <p class="text-[10px]">우측 상단 [+ 지출 기록] 버튼을 눌러 추가해보세요!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = monthExpenses.map(item => `
    <div onclick="openEditExpenseModal(${item.id})" class="p-3 rounded-xl bg-stone-50 border border-stone-100 flex items-center justify-between text-xs cursor-pointer hover:bg-stone-100/70 transition">
      <div class="min-w-0 pr-2 flex-1">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="font-bold text-stone-800">${item.memo || item.category || '지출'}</span>
          <span class="text-[9px] bg-amber-50 text-amber-800 px-1.5 py-0.2 rounded font-semibold border border-amber-200/50">${(item.category || '').includes('>') ? item.category.split('>').pop().trim() : (item.category || '기타')}</span>
          ${item.payment ? `<span class="text-[9px] text-stone-400 border border-stone-200 px-1 rounded">${item.payment}</span>` : ''}
        </div>
        <div class="text-[10px] text-stone-400 mt-0.5">${item.date || ''}</div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <span class="font-bold font-mono text-rose-700">-${parseFloat(item.amount || 0).toLocaleString()}원</span>
        <button type="button" onclick="event.stopPropagation(); deleteExpenseItem(${item.id})" class="text-stone-300 hover:text-rose-500 text-xs px-1" title="삭제">&times;</button>
      </div>
    </div>
  `).join('');
}

// ✏️ 지출 내역 상세 수정 모달 (소분류 단독 표시)
function openEditExpenseModal(id) {
  const budgetData = getBudgetMaster();
  const item = (budgetData.expenses || []).find(e => e.id == id);
  if (!item) return;

  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : {};
  const payMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : ['현금', '계좌이체', '간편결제'];

  // 모든 소분류 목록을 단일 리스트로 수집 (중복 제거)
  let subCatList = [];
  Object.keys(cats).forEach(k => {
    (cats[k] || []).forEach(s => {
      if (!subCatList.includes(s)) subCatList.push(s);
    });
  });
  if (subCatList.length === 0) subCatList = ['식재료', '외식', '카페·간식', '쇼핑', '교통', '생활', '기타'];

  // 기존 카테고리에서 소분류 이름만 추출
  const currentSub = (item.category || '').includes('>') ? item.category.split('>').pop().trim() : (item.category || '');

  let modalEl = document.getElementById('modalExpenseEdit');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalExpenseEdit';
    document.body.appendChild(modalEl);
  }

  modalEl.className = 'fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5">
        <h3 class="text-sm font-bold text-stone-800 flex items-center gap-1.5">
          <span>✏️</span> 지출 내역 수정
        </h3>
        <button type="button" onclick="document.getElementById('modalExpenseEdit').remove()" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>

      <div class="space-y-3 text-xs">
        <div>
          <label class="text-[11px] text-stone-500 font-medium block mb-1">날짜 / 시간</label>
          <input type="text" id="editExpDate" value="${item.date || ''}" class="w-full border border-stone-200 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-stone-400 font-mono">
        </div>

        <div>
          <label class="text-[11px] text-stone-500 font-medium block mb-1">카테고리 (소분류)</label>
          <select id="editExpCat" class="w-full border border-stone-200 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-stone-400 bg-white">
            ${subCatList.map(s => `<option value="${s}" ${s === currentSub ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>

        <div>
          <label class="text-[11px] text-stone-500 font-medium block mb-1">지출 내역 (항목명)</label>
          <input type="text" id="editExpMemo" value="${item.memo || ''}" class="w-full border border-stone-200 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-stone-400">
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[11px] text-stone-500 font-medium block mb-1">결제수단</label>
            <select id="editExpPay" class="w-full border border-stone-200 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-stone-400 bg-white">
              ${payMethods.map(m => `<option value="${m}" ${m === item.payment ? 'selected' : ''}>${m}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-[11px] text-stone-500 font-medium block mb-1">금액 (원)</label>
            <input type="number" id="editExpAmount" value="${item.amount || 0}" class="w-full border border-stone-200 rounded-lg px-2.5 py-1.5 text-stone-800 focus:outline-stone-400 font-mono font-bold">
          </div>
        </div>
      </div>

      <div class="flex gap-2 pt-2">
        <button type="button" onclick="document.getElementById('modalExpenseEdit').remove()" class="flex-1 py-2 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs transition">취소</button>
        <button type="button" onclick="saveEditedExpense(${id})" class="flex-1 py-2 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs transition shadow-sm">수정 완료</button>
      </div>
    </div>
  `;
}

// 💾 수정된 지출 내역 저장 & 화면 갱신
function saveEditedExpense(id) {
  const budgetData = getBudgetMaster();
  const idx = (budgetData.expenses || []).findIndex(e => e.id == id);
  if (idx === -1) return;

  const newDate = document.getElementById('editExpDate').value.trim();
  const newCat = document.getElementById('editExpCat').value;
  const newMemo = document.getElementById('editExpMemo').value.trim();
  const newPay = document.getElementById('editExpPay').value;
  const newAmount = parseFloat(document.getElementById('editExpAmount').value) || 0;

  budgetData.expenses[idx].date = newDate;
  budgetData.expenses[idx].category = newCat;
  budgetData.expenses[idx].memo = newMemo;
  budgetData.expenses[idx].payment = newPay;
  budgetData.expenses[idx].amount = newAmount;

  saveBudgetMaster(budgetData);
  document.getElementById('modalExpenseEdit')?.remove();

  if (typeof renderAccountBookDailyList === 'function') renderAccountBookDailyList();
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();
}

// 5. 가계부 입력 & 세팅 모달
function openBudgetModal() {
  const budgetData = getBudgetMaster();
  let modalContainer = document.getElementById('modal-container');
  if (!modalContainer) {
    modalContainer = document.createElement('div');
    modalContainer.id = 'modal-container';
    document.body.appendChild(modalContainer);
  }
  modalContainer.innerHTML = `
    <div class="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3 shadow-xl">
        <div class="flex items-center justify-between border-b border-stone-100 pb-2">
          <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>💸</span> 지출 상세 기록</h3>
          <button onclick="closeBudgetModal()" class="text-stone-400 hover:text-stone-600 font-bold text-sm">✕</button>
        </div>
        <div class="space-y-2 text-xs">
          <div><label class="text-[10px] text-stone-500 block mb-1">지출 금액 (원)</label><input type="number" id="budgetItemAmount" placeholder="예: 15000" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-mono focus:outline-none focus:border-amber-400"></div>
          <div><label class="text-[10px] text-stone-500 block mb-1">카테고리</label><select id="budgetItemCategory" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-2 text-xs text-stone-700 cursor-pointer">${budgetData.categories.map(c => `<option value="${c}">${c}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 block mb-1">결제 수단</label><select id="budgetItemPayment" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-2 text-xs text-stone-700 cursor-pointer">${budgetData.paymentMethods.map(p => `<option value="${p}">${p}</option>`).join('')}</select></div>
          <div class="grid grid-cols-2 gap-2">
            <div><label class="text-[10px] text-stone-500 block mb-1">지출 일자</label><input type="date" id="budgetItemDate" value="${currentDate}" class="w-full bg-stone-50 border border-stone-200 rounded-xl p-1.5 text-[11px]"></div>
            <div><label class="text-[10px] text-stone-500 block mb-1">메모</label><input type="text" id="budgetItemMemo" placeholder="예: 커피" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-2 text-xs"></div>
          </div>
        </div>
        <div class="flex gap-2 pt-2">
          <button onclick="confirmSaveExpense()" class="flex-1 py-2 bg-amber-400 hover:bg-amber-500 text-stone-900 font-bold text-xs rounded-xl transition-colors">저장</button>
          <button onclick="closeBudgetModal()" class="py-2 px-3 bg-stone-100 text-stone-600 text-xs rounded-xl">취소</button>
        </div>
      </div>
    </div>
  `;
}

function closeBudgetModal() {
  const modalContainer = document.getElementById('modal-container');
  if (modalContainer) modalContainer.innerHTML = '';
}

function confirmSaveExpense() {
  const amount = document.getElementById('budgetItemAmount').value;
  const category = document.getElementById('budgetItemCategory').value;
  const payment = document.getElementById('budgetItemPayment').value;
  const date = document.getElementById('budgetItemDate').value;
  const memo = document.getElementById('budgetItemMemo').value.trim();

  if (!amount || !date) {
    alert("금액과 지출 일자를 입력해주세요!");
    return;
  }

  const budgetData = getBudgetMaster();
  budgetData.expenses.push({ id: Date.now(), amount: parseFloat(amount), category, payment, date, memo: memo || category });
  saveBudgetMaster(budgetData);
  closeBudgetModal();
}

function deleteExpenseItem(id) {
  if (!confirm("이 지출 내역을 삭제할까요?")) return;
  const budgetData = getBudgetMaster();
  budgetData.expenses = budgetData.expenses.filter(e => e.id !== id);
  saveBudgetMaster(budgetData);
}

function openBudgetSettingModal() {
  const budgetData = getBudgetMaster();
  let modalContainer = document.getElementById('modal-container');
  if (!modalContainer) {
    modalContainer = document.createElement('div');
    modalContainer.id = 'modal-container';
    document.body.appendChild(modalContainer);
  }
  modalContainer.innerHTML = `
    <div class="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3 shadow-xl">
        <div class="flex items-center justify-between border-b border-stone-100 pb-2">
          <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>⚙️</span> 월별 예산 설정</h3>
          <button onclick="closeBudgetModal()" class="text-stone-400 hover:text-stone-600 font-bold text-sm">✕</button>
        </div>
        <div class="space-y-2 text-xs">
          <div><label class="text-[10px] text-stone-500 block mb-1">이번 달 목표 총 예산 (원)</label><input type="number" id="settingTotalBudget" value="${budgetData.totalBudget}" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-mono focus:outline-none"></div>
        </div>
        <div class="flex gap-2 pt-2">
          <button onclick="confirmSaveBudgetSetting()" class="flex-1 py-2 bg-stone-800 text-white font-bold text-xs rounded-xl">저장</button>
          <button onclick="closeBudgetModal()" class="py-2 px-3 bg-stone-100 text-stone-600 text-xs rounded-xl">취소</button>
        </div>
      </div>
    </div>
  `;
}

// 📁 가계부 대분류(폴더) 추가 함수
function addNewMainCategory() {
  const input = document.getElementById('settingNewMainCatInput');
  const val = input ? input.value.trim() : '';
  if (!val) {
    alert('추가할 대분류 이름을 입력해 주세요!');
    return;
  }

  let cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  if (cats[val]) {
    alert('이미 존재하는 대분류 이름이에요.');
    return;
  }

  // 새로운 대분류 키에 빈 소분류 배열 생성
  cats[val] = [];
  if (typeof saveStoredCategories === 'function') {
    saveStoredCategories(cats);
  } else {
    localStorage.setItem('mingle_expense_custom_cats', JSON.stringify(cats));
  }

  input.value = '';
  
  // 설정 모달 안의 대분류 태그 리스트와 셀렉트박스 즉시 갱신
  if (typeof renderSettingMainCatSelect === 'function') renderSettingMainCatSelect();
  if (typeof renderAccountBookCategoryList === 'function') renderAccountBookCategoryList();
  
  alert(`✨ '${val}' 대분류가 추가되었어요!`);
}

function confirmSaveBudgetSetting() {
  const val = document.getElementById('settingTotalBudget').value;
  if (!val) return;
  const budgetData = getBudgetMaster();
  budgetData.totalBudget = parseFloat(val);
  saveBudgetMaster(budgetData);
  closeBudgetModal();
}
// ==========================================
// 🗄️ [신규 업뎃] 서랍장 감성 가계부 & 서브 탭 통합 로직
// ==========================================

// 1. 서랍장 내부 서브 탭 전환 (가계부 / 독서 / 뜨개)
function setDrawerSubTab(type) {
  ['budget', 'book', 'knit'].forEach(t => {
    const mod = document.getElementById(`drawer${t.charAt(0).toUpperCase() + t.slice(1)}Module`);
    const btn = document.getElementById(`drawerSubTab${t.charAt(0).toUpperCase() + t.slice(1)}`);
    if (mod) mod.classList.add('hidden');
    if (btn) btn.className = 'flex-1 py-2 rounded-xl text-xs font-medium text-stone-500 transition-all';
  });

  const targetMod = document.getElementById(`drawer${type.charAt(0).toUpperCase() + type.slice(1)}Module`);
  const targetBtn = document.getElementById(`drawerSubTab${type.charAt(0).toUpperCase() + type.slice(1)}`);
  
  if (targetMod) targetMod.classList.remove('hidden');
  
  const activeColor = type === 'budget' ? 'bg-amber-100 text-amber-900' : (type === 'book' ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900');
  if (targetBtn) targetBtn.className = `flex-1 py-2 rounded-xl text-xs font-bold ${activeColor} shadow-xs transition-all`;

  if (type === 'budget') renderBudgetDashboard();
  else if (type === 'book' && typeof renderBookShelf === 'function') renderBookShelf();
  else if (type === 'knit' && typeof renderKnittingShowroom === 'function') renderKnittingShowroom();
}

// 2. 가계부 데이터 로드 및 저장
function getBudgetMaster() {
  const defaultData = {
    totalBudget: 500000,
    categories: ['고정지출', '생활비', '교통비', '식비', '쇼핑/취미', '기타'],
    paymentMethods: ['현대카드', '국민카드', '네이버페이', '현금'],
    expenses: [] 
  };
  return JSON.parse(localStorage.getItem('mingle_budget_data') || JSON.stringify(defaultData));
}

function saveBudgetMaster(data) {
  localStorage.setItem('mingle_budget_data', JSON.stringify(data));
  renderBudgetDashboard();
  if (typeof db !== 'undefined' && db) db.collection('drawer_budget').doc('master').set(data).catch(console.error);
}

// 3. 가계부 대시보드 및 잔액 계산
function renderBudgetDashboard() {
  const container = document.getElementById('budgetList');
  const remainingEl = document.getElementById('budgetRemainingAmount');
  if (!container) return;

  const budgetData = getBudgetMaster();
  const currentMonthStr = typeof currentDate !== 'undefined' ? currentDate.slice(0, 7) : '2026-10';

  const monthExpenses = budgetData.expenses.filter(e => e.date && e.date.startsWith(currentMonthStr));
  monthExpenses.sort((a, b) => b.date.localeCompare(a.date));

  const totalSpent = monthExpenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
  const remaining = budgetData.totalBudget - totalSpent;

  if (remainingEl) {
    remainingEl.innerText = `${remaining.toLocaleString()} 원`;
    remainingEl.className = remaining < 0 ? 'text-lg font-bold text-rose-600 mt-0.5' : 'text-lg font-bold text-stone-800 mt-0.5';
  }

  if (monthExpenses.length === 0) {
    container.innerHTML = `
      <div class="bg-stone-50 rounded-xl p-4 text-center text-stone-400 text-xs border border-stone-200 space-y-1">
        <p>이번 달 아직 기록된 지출이 없어요 🌿</p>
        <p class="text-[10px]">우측 상단 [+ 지출 기록] 버튼을 눌러 추가해보세요!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = monthExpenses.map(item => `
    <div class="p-3 rounded-xl bg-stone-50 border border-stone-100 flex items-center justify-between text-xs">
      <div class="min-w-0 pr-2 flex-1">
        <div class="flex items-center gap-1.5">
          <span class="font-bold text-stone-800">${item.memo || item.category}</span>
          <span class="text-[9px] bg-amber-50 text-amber-800 px-1.5 py-0.2 rounded font-semibold border border-amber-200">${item.category}</span>
          <span class="text-[9px] text-stone-400">${item.payment || ''}</span>
        </div>
        <div class="text-[10px] text-stone-400 mt-0.5">${item.date}</div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <span class="font-bold font-mono text-rose-700">-${parseFloat(item.amount).toLocaleString()}원</span>
        <button onclick="deleteExpenseItem(${item.id})" class="text-stone-300 hover:text-rose-500 text-xs px-1">✕</button>
      </div>
    </div>
  `).join('');
}

// 4. 지출 상세 기록 모달
function openBudgetModal() {
  const budgetData = getBudgetMaster();
  let modalContainer = document.getElementById('modal-container');
  if (!modalContainer) {
    modalContainer = document.createElement('div');
    modalContainer.id = 'modal-container';
    document.body.appendChild(modalContainer);
  }
  modalContainer.innerHTML = `
    <div class="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3 shadow-xl">
        <div class="flex items-center justify-between border-b border-stone-100 pb-2">
          <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>💸</span> 지출 상세 기록</h3>
          <button onclick="closeBudgetModal()" class="text-stone-400 hover:text-stone-600 font-bold text-sm">✕</button>
        </div>
        <div class="space-y-2 text-xs">
          <div><label class="text-[10px] text-stone-500 block mb-1">지출 금액 (원)</label><input type="number" id="budgetItemAmount" placeholder="예: 15000" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-mono focus:outline-none focus:border-amber-400"></div>
          <div><label class="text-[10px] text-stone-500 block mb-1">카테고리</label><select id="budgetItemCategory" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-2 text-xs text-stone-700 cursor-pointer">${budgetData.categories.map(c => `<option value="${c}">${c}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 block mb-1">결제 수단</label><select id="budgetItemPayment" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-2 text-xs text-stone-700 cursor-pointer">${budgetData.paymentMethods.map(p => `<option value="${p}">${p}</option>`).join('')}</select></div>
          <div class="grid grid-cols-2 gap-2">
            <div><label class="text-[10px] text-stone-500 block mb-1">지출 일자</label><input type="date" id="budgetItemDate" value="${typeof currentDate !== 'undefined' ? currentDate : '2026-10-02'}" class="w-full bg-stone-50 border border-stone-200 rounded-xl p-1.5 text-[11px]"></div>
            <div><label class="text-[10px] text-stone-500 block mb-1">메모</label><input type="text" id="budgetItemMemo" placeholder="예: 커피" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-2 text-xs"></div>
          </div>
        </div>
        <div class="flex gap-2 pt-2">
          <button onclick="confirmSaveExpense()" class="flex-1 py-2 bg-amber-400 hover:bg-amber-500 text-stone-900 font-bold text-xs rounded-xl transition-colors">저장</button>
          <button onclick="closeBudgetModal()" class="py-2 px-3 bg-stone-100 text-stone-600 text-xs rounded-xl">취소</button>
        </div>
      </div>
    </div>
  `;
}

function closeBudgetModal() {
  const modalContainer = document.getElementById('modal-container');
  if (modalContainer) modalContainer.innerHTML = '';
}

function confirmSaveExpense() {
  const amount = document.getElementById('budgetItemAmount').value;
  const category = document.getElementById('budgetItemCategory').value;
  const payment = document.getElementById('budgetItemPayment').value;
  const date = document.getElementById('budgetItemDate').value;
  const memo = document.getElementById('budgetItemMemo').value.trim();

  if (!amount || !date) {
    alert("금액과 지출 일자를 입력해주세요!");
    return;
  }

  const budgetData = getBudgetMaster();
  budgetData.expenses.push({ id: Date.now(), amount: parseFloat(amount), category, payment, date, memo: memo || category });
  saveBudgetMaster(budgetData);
  closeBudgetModal();
}

function deleteExpenseItem(id) {
  if (!confirm("이 지출 내역을 삭제할까요?")) return;
  const budgetData = getBudgetMaster();
  budgetData.expenses = budgetData.expenses.filter(e => e.id !== id);
  saveBudgetMaster(budgetData);
}

// 5. 총 예산 설정 모달
function openBudgetSettingModal() {
  const budgetData = getBudgetMaster();
  let modalContainer = document.getElementById('modal-container');
  if (!modalContainer) {
    modalContainer = document.createElement('div');
    modalContainer.id = 'modal-container';
    document.body.appendChild(modalContainer);
  }
  modalContainer.innerHTML = `
    <div class="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3 shadow-xl">
        <div class="flex items-center justify-between border-b border-stone-100 pb-2">
          <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>⚙️</span> 월별 예산 설정</h3>
          <button onclick="closeBudgetModal()" class="text-stone-400 hover:text-stone-600 font-bold text-sm">✕</button>
        </div>
        <div class="space-y-2 text-xs">
          <div><label class="text-[10px] text-stone-500 block mb-1">이번 달 목표 총 예산 (원)</label><input type="number" id="settingTotalBudget" value="${budgetData.totalBudget}" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-mono focus:outline-none"></div>
        </div>
        <div class="flex gap-2 pt-2">
          <button onclick="confirmSaveBudgetSetting()" class="flex-1 py-2 bg-stone-800 text-white font-bold text-xs rounded-xl">저장</button>
          <button onclick="closeBudgetModal()" class="py-2 px-3 bg-stone-100 text-stone-600 text-xs rounded-xl">취소</button>
        </div>
      </div>
    </div>
  `;
}

function confirmSaveBudgetSetting() {
  const val = document.getElementById('settingTotalBudget').value;
  if (!val) return;
  const budgetData = getBudgetMaster();
  budgetData.totalBudget = parseFloat(val);
  saveBudgetMaster(budgetData);
  closeBudgetModal();
}

// ==========================================
// 📚 도서 검색 (구글 북스 + 오픈 라이브러리) & 4단계 도서 책장 엔진
// ==========================================

function getBooksMaster() {
  return JSON.parse(localStorage.getItem('mingle_books_data') || '[]');
}

function saveBooksMaster(data) {
  localStorage.setItem('mingle_books_data', JSON.stringify(data));
  if (typeof renderBookShelf === 'function') renderBookShelf();
  if (typeof db !== 'undefined' && db) {
    db.collection('drawer_book').doc('master').set({ books: data }).catch(console.error);
  }
}

// 검색 결과 안전 파싱용 임시 저장소 (따옴표/특수문자 오류 방지)
window._mingleBookSearchCache = [];

async function searchGoogleBooks() {
  const inputEl = document.getElementById('bookSearchKeyword');
  const query = inputEl ? inputEl.value.trim() : '';
  const container = document.getElementById('bookSearchResults');
  if (!container || !query) return;

  container.classList.remove('hidden');
  container.innerHTML = '<div class="p-2.5 text-center text-xs text-stone-400 animate-pulse">도서 검색 중... 🔍</div>';

  let candidates = [];

  // 1차 시도: 구글 북스 API
  try {
    const gbUrl = 'https://www.googleapis.com/books/v1/volumes?q=' + encodeURIComponent(query) + '&maxResults=8';
    const gbRes = await fetch(gbUrl);
    if (gbRes.ok) {
      const gbData = await gbRes.json();
      if (!gbData.error && Array.isArray(gbData.items) && gbData.items.length > 0) {
        candidates = gbData.items.map(item => {
          const info = item.volumeInfo || {};
          const rawCover = info.imageLinks ? (info.imageLinks.thumbnail || info.imageLinks.smallThumbnail || '') : '';
          return {
            title: info.title || '제목 없음',
            author: (info.authors || []).join(', ') || info.publisher || '저자 미상',
            cover: rawCover ? rawCover.replace(/^http:/, 'https:') : '',
            pageCount: info.pageCount || 0,
            source: 'Google'
          };
        });
      }
    }
  } catch (e) {
    console.warn('구글 북스 호출 실패, 대체 검색으로 전환:', e);
  }

  // 2차 시도: 구글 북스가 비었거나 실패 시 Open Library 검색
  if (candidates.length === 0) {
    try {
      const olUrl = 'https://openlibrary.org/search.json?q=' + encodeURIComponent(query) + '&limit=8';
      const olRes = await fetch(olUrl);
      if (olRes.ok) {
        const olData = await olRes.json();
        if (Array.isArray(olData.docs) && olData.docs.length > 0) {
          candidates = olData.docs.map(doc => ({
            title: doc.title || '제목 없음',
            author: (doc.author_name || []).join(', ') || '저자 미상',
            cover: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : '',
            pageCount: doc.number_of_pages_median || 0,
            source: 'OpenLibrary'
          }));
        }
      }
    } catch (e) {
      console.warn('오픈 라이브러리 호출 실패:', e);
    }
  }

  if (candidates.length === 0) {
    const safeQuery = query.replace(/'/g, "\\'");
    container.innerHTML = `
      <div class="p-3 text-center text-xs text-stone-600 bg-amber-50/70 border border-amber-200 rounded-xl space-y-2">
        <p class="font-bold text-amber-900">검색 결과가 없거나 외부 도서관 연결이 지연되고 있어요 🥺</p>
        <p class="text-[11px] text-stone-500">'${query}' 제목으로 바로 넣고, 폰 사진에서 표지를 골라보세요!</p>
        <div class="flex flex-wrap gap-1.5 justify-center pt-1">
          <button type="button" onclick="applyDirectBookTitle('${safeQuery}')" class="px-2.5 py-1 bg-amber-200 text-amber-950 font-bold rounded-lg text-xs shadow-2xs">👉 제목 바로 적용</button>
          <button type="button" onclick="openMobileCoverPicker()" class="px-2.5 py-1 bg-emerald-100 text-emerald-900 font-bold rounded-lg text-xs shadow-2xs">📱 폰 사진 선택</button>
          <button type="button" onclick="promptCustomCoverUrl()" class="px-2.5 py-1 bg-white border border-amber-300 text-stone-700 font-bold rounded-lg text-xs shadow-2xs">🔗 URL 입력</button>
        </div>
      </div>
    `;
    return;
  }

  window._mingleBookSearchCache = candidates;
  const fallbackImg = 'https://via.placeholder.com/60x85?text=No+Cover';

  container.innerHTML = candidates.map((book, idx) => {
    const imgSrc = book.cover || fallbackImg;
    return `
      <div onclick="selectCachedBook(${idx})" class="p-2 bg-white rounded-lg border border-stone-200 flex items-center gap-2.5 cursor-pointer hover:bg-emerald-50 transition-colors">
        <img src="${imgSrc}" class="w-8 h-11 object-cover rounded shadow-2xs shrink-0" onerror="this.src='${fallbackImg}'">
        <div class="min-w-0 flex-1">
          <p class="font-bold text-xs text-stone-800 truncate">${escapeHtmlBook(book.title)}</p>
          <p class="text-[10px] text-stone-500 truncate">${escapeHtmlBook(book.author)} · ${book.pageCount ? book.pageCount + '쪽' : '페이지 미상'}</p>
        </div>
      </div>
    `;
  }).join('');
}

function escapeHtmlBook(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function selectCachedBook(index) {
  const book = window._mingleBookSearchCache[index];
  if (!book) return;
  selectGoogleBook(book.title, book.author, book.cover, book.pageCount);
}

// 직접 제목 넣기 & 폰 사진 업로드/표지 등록 헬퍼
function applyDirectBookTitle(title) {
  const inp = document.getElementById('bookInputTitle');
  if (inp) inp.value = title;
  document.getElementById('bookSearchResults')?.classList.add('hidden');
}

function openMobileCoverPicker() {
  let fileInput = document.getElementById('mingleMobileBookCoverInput');
  if (!fileInput) {
    fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.id = 'mingleMobileBookCoverInput';
    fileInput.accept = 'image/*';
    fileInput.className = 'hidden';
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      compressImageToDataUrl(file, 320, 0.78, (dataUrl) => {
        applyBookCoverPreview(dataUrl);
        document.getElementById('bookSearchResults')?.classList.add('hidden');
      });
      fileInput.value = '';
    });
    document.body.appendChild(fileInput);
  }
  fileInput.click();
}

function compressImageToDataUrl(file, maxWidth, quality, callback) {
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * ratio);
      canvas.height = Math.round(img.height * ratio);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function applyBookCoverPreview(coverUrl) {
  const coverUrlInput = document.getElementById('bookCoverUrl');
  if (coverUrlInput) coverUrlInput.value = coverUrl;

  const coverImg = document.getElementById('bookPreviewCover');
  const icon = document.getElementById('bookPreviewIcon');
  const text = document.getElementById('bookPreviewText');

  if (coverUrl && !coverUrl.includes('placeholder')) {
    if (coverImg) {
      coverImg.src = coverUrl;
      coverImg.classList.remove('hidden');
    }
    if (icon) icon.classList.add('hidden');
    if (text) text.classList.add('hidden');
  }
}

function promptCustomCoverUrl() {
  const url = prompt('원하는 책 표지 이미지 주소(URL)를 붙여넣어 주세요:');
  if (!url || !url.trim()) return;
  applyBookCoverPreview(url.trim());
  document.getElementById('bookSearchResults')?.classList.add('hidden');
}

function selectGoogleBook(title, author, cover, page) {
  const titleEl = document.getElementById('bookInputTitle');
  const authorEl = document.getElementById('bookInputAuthor');
  const pageEl = document.getElementById('bookInputTotalPage');
  if (titleEl) titleEl.value = title;
  if (authorEl) authorEl.value = author;
  if (pageEl) pageEl.value = page || '';

  if (typeof applyBookCoverPreview === 'function') {
    applyBookCoverPreview(cover);
  }
  document.getElementById('bookSearchResults')?.classList.add('hidden');
}

// 도서 저장 로직
function saveBookMaster() {
  const title = document.getElementById('bookInputTitle')?.value.trim();
  if (!title) {
    alert('도서명을 입력해주세요!');
    return;
  }
      
var saveBookDetail = saveBookMaster;
window.saveBookDetail = saveBookMaster;
      
  // 💡 [추가됨] 입력된 문장들 싹 긁어오기
  const quotes = [];
  const quotePages = document.querySelectorAll('.quote-page-input');
  const quoteTexts = document.querySelectorAll('.quote-text-input');
  for (let i = 0; i < quotePages.length; i++) {
    const p = quotePages[i].value.trim();
    const t = quoteTexts[i].value.trim();
    if (p || t) quotes.push({ page: p, text: t });
  }

  const books = getBooksMaster();
  const editId = document.getElementById('bookEditId')?.value;
  const bookData = {
    title,
    author: document.getElementById('bookInputAuthor')?.value.trim() || '저자 미상',
    totalPage: parseInt(document.getElementById('bookInputTotalPage')?.value, 10) || 0,
    cover: document.getElementById('bookCoverUrl')?.value || '',
    status: document.getElementById('bookInputStatus')?.value || 'reading',
    startDate: document.getElementById('bookInputStartDate')?.value || '',
    endDate: document.getElementById('bookInputEndDate')?.value || '',
    rating: document.getElementById('bookInputRating')?.value || '5',
    review: document.getElementById('bookInputReview')?.value.trim() || '',
    quotes: quotes // 💡 [추가됨] 여기에 긁어온 문장 데이터 쏙 넣기!
  };

  if (editId) {
    const idx = books.findIndex(b => String(b.id) === String(editId));
    if (idx !== -1) {
      books[idx] = { ...books[idx], ...bookData };
    }
  } else {
    books.unshift({
      id: Date.now(),
      currentPage: 0,
      history: [],
      ...bookData
    });
  }

  saveBooksMaster(books);
  closeBookDetailModal();
}
// 삭제 로직
function deleteCurrentBook() {
  const editId = document.getElementById('bookEditId').value;
  if (!editId) return;
  if (!confirm('이 책을 책장에서 삭제할까요?')) return;

  let books = getBooksMaster();
  books = books.filter(b => b.id != editId);
  saveBooksMaster(books);
  closeBookDetailModal();
}

// 책장 목록 렌더링 (4단계 탭/상태 지원)
let currentBookFilter = 'all';
function filterBooks(status) {
  currentBookFilter = status;
  renderBookShelf();
}

function renderBookShelf() {
  const container = document.getElementById('bookshelfList');
  if (!container) return;

  const books = getBooksMaster();
  const filtered = currentBookFilter === 'all' ? books : books.filter(b => b.status === currentBookFilter);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="bg-stone-50 rounded-xl p-6 text-center text-stone-400 text-xs border border-stone-200">
        <p>등록된 도서가 없어요 📚</p>
        <p class="text-[10px] mt-1 text-stone-400">[+ 도서 등록]을 눌러 구글 책 검색으로 손쉽게 추가해보세요!</p>
      </div>
    `;
    return;
  }

  const statusBadges = {
    reading: '<span class="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[9px] px-1.5 py-0.2 rounded font-bold">읽는 중</span>',
    completed: '<span class="bg-amber-50 text-amber-900 border border-amber-200 text-[9px] px-1.5 py-0.2 rounded font-bold">완독 🏆</span>',
    wish: '<span class="bg-stone-100 text-stone-600 border border-stone-200 text-[9px] px-1.5 py-0.2 rounded font-bold">위시 🔖</span>',
    stopped: '<span class="bg-rose-50 text-rose-800 border border-rose-200 text-[9px] px-1.5 py-0.2 rounded font-bold">중단</span>'
  };

  container.innerHTML = filtered.map(b => {
    const totalP = b.totalPage || 0;
    const currP = b.currentPage || 0;
    const percent = totalP > 0 ? Math.min(100, Math.round((currP / totalP) * 100)) : 0;

    return `
      <div onclick="openBookEditModal(${b.id})" class="p-3 bg-white rounded-xl border border-stone-200 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer flex gap-3">
        <img src="${b.cover || 'https://via.placeholder.com/60x85?text=Cover'}" class="w-12 h-16 object-cover rounded-md border border-stone-200 shrink-0">
        <div class="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-1">
              <h4 class="font-bold text-xs text-stone-800 truncate">${b.title}</h4>
              ${statusBadges[b.status] || ''}
            </div>
            <p class="text-[10px] text-stone-500 truncate mt-0.5">${b.author || '저자 미상'}</p>
          </div>

          <!-- 진행률 바 (읽는 중이거나 페이지 정보가 있을 때) -->
          ${totalP > 0 ? `
            <div class="space-y-0.5 mt-1.5">
              <div class="flex justify-between text-[9px] font-mono text-stone-500">
                <span>${currP} /${totalP}p</span>
                <span>${percent}%</span>
              </div>
              <div class="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                <div class="bg-emerald-500 h-full rounded-full transition-all" style="width: ${percent}%"></div>
              </div>
            </div>
          ` : `
            <div class="text-[10px] text-amber-500 mt-1">${'⭐'.repeat(parseInt(b.rating) || 5)}</div>
          `}
        </div>
      </div>
    `;
  }).join('');
}

// ⭐ 쩜오(0.5) 별점 계산 헬퍼 함수
function getRatingStars(rating) {
  const score = parseFloat(rating) || 5;
  const fullStars = Math.floor(score);
  const hasHalf = score % 1 !== 0;
  return '⭐'.repeat(fullStars) + (hasHalf ? '✨' : '');
}

// 시간 입력창에 숫자만 치면 자동으로 HH:mm 형식 포맷팅해주는 스마트 함수
function formatTimeInput(input) {
  let val = input.value.replace(/[^0-9]/g, '');
  if (val.length >= 3) {
    val = val.slice(0, 2) + ':' + val.slice(2, 4);
  }
  input.value = val;
}

// ==========================================
// 💸 데일리 가계부 & 스마트 시간 입력 로직
// ==========================================

// 기본 카테고리 맵 (대분류 -> 소분류 목록)
window.DEFAULT_EXPENSE_CATS = {
  '식비': ['식재료', '외식', '카페·간식', '배달'],
  '생활비': ['생필품', '반려묘', '주거/통신', '생활잡화'],
  '교통': ['대중교통', '택시', '주유/차량'],
  '쇼핑': ['의류/패션', '화장품/뷰티', '취미/도서'],
  '문화/여가': ['영화/공연', '여행/숙박', '운동'],
  '의료/건강': ['병원/약국', '영양제/건강식'],
  '기타': ['경조사/선물', '기타지출']
};

// 스마트 시간 포맷터 (숫자만 치면 00:00 자동 변환)
function formatSmartTimeInput(el) {
  if (!el) return;
  let val = el.value.replace(/[^0-9]/g, '');
  if (val.length >= 4) {
    let hh = parseInt(val.slice(0, 2), 10);
    let mm = parseInt(val.slice(2, 4), 10);
    if (isNaN(hh) || hh > 23) hh = 23;
    if (isNaN(mm) || mm > 59) mm = 59;
    el.value = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  } else {
    el.value = val;
  }
}

// 현재 시간 기본 세팅 함수 (HH:mm)
function setExpenseNowTime() {
  const timeInput = document.getElementById('expenseTimeInput');
  if (!timeInput) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  timeInput.value = `${hh}:${mm}`;

  // 💡 클릭하거나 터치(포커스)하면 기존 시간 싹 비워서 편하게 입력 가능!
  timeInput.onfocus = function() {
    this.value = '';
  };
}

// 대분류 변경 시 소분류 셀렉트박스 동적 업데이트
function onExpenseMainCatChange() {
  const mainSelect = document.getElementById('expenseMainCatSelect');
  const subSelect = document.getElementById('expenseSubCatSelect');
  if (!mainSelect || !subSelect) return;

  const mainCat = mainSelect.value;
  const subCats = (window.DEFAULT_EXPENSE_CATS && window.DEFAULT_EXPENSE_CATS[mainCat]) || ['기본'];
  
  subSelect.innerHTML = '';
  subCats.forEach(sub => {
    const opt = document.createElement('option');
    opt.value = sub;
    opt.textContent = sub;
    subSelect.appendChild(opt);
  });
}

// 오늘 지출 목록 화면 렌더링
function renderExpenseWidget() {
  try {
    const container = document.getElementById('expenseListContainer');
    const totalChip = document.getElementById('expenseTodayTotalChip');
    if (!container) return;

    // 오직 현재 날짜의 파이어베이스 데이터만 정직하게 조회!
    const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
    let dayData = (window.currentDayData && window.currentDayData.date === curDate) ? window.currentDayData : {};
    const expenses = Array.isArray(dayData.expenses) ? dayData.expenses : [];
    container.innerHTML = '';

    let totalSum = 0;

    if (expenses.length === 0) {
      container.innerHTML = '<p class="text-[11px] text-stone-300 italic text-center py-2">오늘 지출 내역이 없습니다 ✨</p>';
    } else {
      expenses.forEach((item, idx) => {
        const amt = Number(item.amount) || 0;
        totalSum += amt;

        const row = document.createElement('div');
        row.className = 'flex items-center justify-between bg-white border border-stone-150 rounded-xl px-2.5 py-1.5 shadow-2xs hover:bg-stone-50 cursor-pointer transition';
        row.onclick = () => openEditTodayExpenseModal(idx);

        // 카테고리에서 슬래시(/) 앞의 대분류 제거하고 소분류만 깔끔하게 추출
        const rawCat = item.category || item.subCategory || '';
        const displaySubCat = rawCat.includes('/') ? rawCat.split('/').pop().trim() : (rawCat || '기타');

        row.innerHTML = `
          <div class="flex items-center gap-1.5 min-w-0 flex-1">
            <span class="font-mono text-[10px] text-stone-400 shrink-0">${item.time || '--:--'}</span>
            <span class="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-medium border border-amber-200/50 shrink-0">${displaySubCat}</span>
            <span class="truncate font-medium text-stone-800 text-xs">${item.title || item.memo || '지출'}</span>
            <span class="text-[10px] text-stone-400 shrink-0">(${item.payMethod || item.payment || '카드'})</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0 ml-2">
            <span class="font-mono font-semibold text-stone-900 text-xs">${amt.toLocaleString()}원</span>
            <button type="button" onclick="event.stopPropagation(); deleteExpenseEntry(${idx})" class="text-stone-300 hover:text-rose-500 font-bold px-1 text-sm leading-none" title="삭제">&times;</button>
          </div>
        `;
        container.appendChild(row);
      });
    }

    if (totalChip) {
      totalChip.innerText = `총 ${totalSum.toLocaleString()}원`;
    }

    // 소분류 초기화 확인 & 시간 세팅
    if (document.getElementById('expenseSubCatSelect')?.options?.length === 0) {
      onExpenseMainCatChange();
    }
    const timeInput = document.getElementById('expenseTimeInput');
    if (timeInput && !timeInput.value) {
      setExpenseNowTime();
    }
  } catch(err) {
    console.warn('renderExpenseWidget 에러 패스:', err);
  }
}

// ✏️ [오늘의 지출] 상세 수정 모달 (소분류 단독 표시)
function openEditTodayExpenseModal(idx) {
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
  let dayData = (window.currentDayData && window.currentDayData.date === curDate) ? window.currentDayData : {};
  const list = Array.isArray(dayData.expenses) ? dayData.expenses : [];
  const item = list[idx];
  if (!item) return;

  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : {};
  const payMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : ['현금', '카드', '계좌이체', '간편결제'];

  // 대분류 없이 소분류만 모으기
  let subCatList = [];
  Object.keys(cats).forEach(k => {
    (cats[k] || []).forEach(s => {
      if (!subCatList.includes(s)) subCatList.push(s);
    });
  });
  if (subCatList.length === 0) subCatList = ['식재료', '외식', '카페·간식', '쇼핑', '대중교통', '생활', '기타지출'];

  const rawCat = item.category || item.subCategory || '';
  const currentSub = rawCat.includes('/') ? rawCat.split('/').pop().trim() : rawCat;

  let modalEl = document.getElementById('modalTodayExpenseEdit');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalTodayExpenseEdit';
    document.body.appendChild(modalEl);
  }

  modalEl.className = 'fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5">
          <span>✏️</span> 지출 내역 수정
        </h3>
        <button type="button" onclick="document.getElementById('modalTodayExpenseEdit').remove()" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>

      <div class="space-y-2.5 text-xs">
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
            <input type="text" id="editTodayExpTime" value="${item.time || ''}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs">
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">카테고리</label>
            <select id="editTodayExpCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">
              ${subCatList.map(s => `<option value="${s}" ${s === currentSub ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>

        <div>
          <label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label>
          <input type="text" id="editTodayExpTitle" value="${item.title || item.memo || ''}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs">
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label>
            <select id="editTodayExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">
            ${payMethods.map(m => `<option value="${m}" ${m === (item.payMethod || item.payment) ? 'selected' : ''}>${m}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label>
            <input type="number" id="editTodayExpAmt" value="${item.amount || 0}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs">
          </div>
        </div>
      </div>

      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalTodayExpenseEdit').remove()" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveEditedTodayExpense(${idx})" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">수정 완료</button>
      </div>
    </div>
  `;
}

// 💾 오늘 지출 수정 내용 저장 & 동기화
function saveEditedTodayExpense(idx) {
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
  let dayData = (window.currentDayData && window.currentDayData.date === curDate) ? window.currentDayData : null;
  if (!dayData || !Array.isArray(dayData.expenses) || !dayData.expenses[idx]) return;

  const newTime = document.getElementById('editTodayExpTime').value.trim();
  const newCat = document.getElementById('editTodayExpCat').value;
  const newTitle = document.getElementById('editTodayExpTitle').value.trim();
  const newPay = document.getElementById('editTodayExpPay').value;
  const newAmt = parseFloat(document.getElementById('editTodayExpAmt').value) || 0;

  dayData.expenses[idx].time = newTime;
  dayData.expenses[idx].category = newCat;
  dayData.expenses[idx].subCategory = newCat;
  dayData.expenses[idx].title = newTitle;
  dayData.expenses[idx].memo = newTitle;
  dayData.expenses[idx].payMethod = newPay;
  dayData.expenses[idx].payment = newPay;
  dayData.expenses[idx].amount = newAmt;

  if (typeof saveDayDataLocal === 'function') saveDayDataLocal(curDate, dayData);
  if (typeof syncDayDataToFirebase === 'function') syncDayDataToFirebase(curDate, dayData);

  document.getElementById('modalTodayExpenseEdit')?.remove();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

// 💸 오늘 페이지 지출 새 항목 추가 (가계부 서랍 데이터 규격 완벽 통합!)
function addExpenseEntry() {
  const timeInput = document.getElementById('expenseTimeInput');
  const mainSelect = document.getElementById('expenseMainCatSelect');
  const subSelect = document.getElementById('expenseSubCatSelect');
  const paySelect = document.getElementById('expensePayMethodSelect');
  const itemInput = document.getElementById('expenseItemInput');
  const amountInput = document.getElementById('expenseAmountInput');

  const amount = parseInt(amountInput?.value, 10);
  if (isNaN(amount) || amount <= 0) {
    alert('금액을 올바르게 입력해 주세요!');
    amountInput?.focus();
    return;
  }

  const mainCatVal = mainSelect?.value || '기타';
  const subCatVal = subSelect?.value || '일반';
  const payVal = paySelect?.value || '카드';
  const title = (itemInput?.value || '').trim() || subCatVal;
  
  const newEntry = {
    id: 'exp_' + Date.now(),
    time: timeInput?.value || '00:00',
    mainCat: mainCatVal,
    subCat: subCatVal, // 기존 호환성 유지
    category: `${mainCatVal}/${subCatVal}`, // 서랍장 호환용 1
    subCategory: subCatVal, // 서랍장 호환용 2
    payMethod: payVal,
    payment: payVal, // 서랍장 호환용 3
    title: title,
    memo: title, // 서랍장 호환용 4
    amount: amount
  };

  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
  const key = 'mingle_day_' + curDate;
  let dayData = {};
  try {
    const stored = localStorage.getItem(key);
    dayData = stored ? JSON.parse(stored) : {};
  } catch(e) {
    dayData = {};
  }

  if (!Array.isArray(dayData.expenses)) {
    dayData.expenses = [];
  }
  dayData.expenses.push(newEntry);

  // 시간순 정렬
  dayData.expenses.sort((a, b) => (a.time || '').localeCompare(b.time || ''));

  // 로컬 & 파이어베이스 저장
  localStorage.setItem(key, JSON.stringify(dayData));
  if (typeof saveDayDataLocal === 'function') {
    try { saveDayDataLocal(curDate, dayData); } catch(e) {}
  }
  if (window.currentDayData) window.currentDayData.expenses = dayData.expenses;

  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(curDate).set({
      expenses: dayData.expenses
    }, { merge: true }).catch(err => console.error(err));
  }

  // 화면 갱신
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();

  // 인풋 초기화
  if (itemInput) itemInput.value = '';
  if (amountInput) amountInput.value = '';
  if (typeof setExpenseNowTime === 'function') setExpenseNowTime();
}

// 지출 항목 삭제
function deleteExpenseEntry(idx) {
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
  const key = 'mingle_day_' + curDate;
  let dayData = {};
  try {
    const stored = localStorage.getItem(key);
    dayData = stored ? JSON.parse(stored) : {};
  } catch(e) {
    dayData = {};
  }

  if (Array.isArray(dayData.expenses)) {
    dayData.expenses.splice(idx, 1);
    localStorage.setItem(key, JSON.stringify(dayData));
    if (typeof saveDayDataLocal === 'function') {
      try { saveDayDataLocal(curDate, dayData); } catch(e) {}
    }
    if (window.currentDayData) window.currentDayData.expenses = dayData.expenses;

    // 파이어베이스 즉시 동기화 삭제 반영
    if (typeof db !== 'undefined' && db) {
      db.collection('diary_days').doc(curDate).set({
        expenses: dayData.expenses
      }, { merge: true }).catch(err => console.error(err));
    }

    if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
    if (typeof renderTodayExpenses === 'function') renderTodayExpenses();
    if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  }
}

// ==========================================
// 💰 밍글 똑똑 가계부 통합 관리 엔진
// ==========================================

// 현재 가계부 달력 조회 기준 연/월 (기본값: 오늘)
window.abCurrentYear = new Date().getFullYear();
window.abCurrentMonth = new Date().getMonth() + 1; // 1 ~ 12
window.abSelectedDate = typeof currentDate !== 'undefined' ? currentDate : new Date().toISOString().slice(0, 10);

// 결제수단 기본값
window.DEFAULT_PAY_METHODS = ['카드', '현금', '계좌이체', '간편결제'];

function getStoredPayMethods() {
  try {
    const saved = localStorage.getItem('mingle_expense_pay_methods');
    return saved ? JSON.parse(saved) : window.DEFAULT_PAY_METHODS;
  } catch(e) {
    return window.DEFAULT_PAY_METHODS;
  }
}

function saveStoredPayMethods(list) {
  localStorage.setItem('mingle_expense_pay_methods', JSON.stringify(list));
  refreshPayMethodSelects();
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('master').set({
      payMethods: list
    }, { merge: true }).catch(console.error);
  }
}

// ✏️ 결제수단 이름 수정 (클라우드 즉시 동기화)
function editStoredPayMethod(idx) {
  let list = getStoredPayMethods();
  if (idx < 0 || idx >= list.length) return;
  const oldName = list[idx];
  const newName = prompt('결제수단 이름을 수정해주세요:', oldName);
  if (!newName || !newName.trim() || newName.trim() === oldName) return;

  list[idx] = newName.trim();
  saveStoredPayMethods(list);
  if (typeof renderPayMethodSettingsModal === 'function') renderPayMethodSettingsModal();
}

function getStoredCategories() {
  try {
    const saved = localStorage.getItem('mingle_expense_custom_cats');
    return saved ? JSON.parse(saved) : (window.DEFAULT_EXPENSE_CATS || {});
  } catch(e) {
    return window.DEFAULT_EXPENSE_CATS || {};
  }
}

function saveStoredCategories(cats) {
  localStorage.setItem('mingle_expense_custom_cats', JSON.stringify(cats));
  window.DEFAULT_EXPENSE_CATS = cats;
  if (typeof onExpenseMainCatChange === 'function') onExpenseMainCatChange();
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('master').set({
      categories: cats
    }, { merge: true }).catch(console.error);
  }
}

// ✏️️ 카테고리(중분류) 이름 수정 도우미
function editStoredSubCategory(mainKey, idx) {
  let cats = getStoredCategories();
  let list = cats[mainKey] || [];
  if (idx < 0 || idx >= list.length) return;
  const oldName = list[idx];
  const newName = prompt('카테고리 이름을 수정해주세요:', oldName);
  if (!newName || !newName.trim() || newName.trim() === oldName) return;

  list[idx] = newName.trim();
  cats[mainKey] = list;
  saveStoredCategories(cats);
  if (typeof renderCategorySettingsModal === 'function') renderCategorySettingsModal();
  if (typeof refreshCategorySelects === 'function') refreshCategorySelects();
  if (typeof onExpenseMainCatChange === 'function') onExpenseMainCatChange();
}

function refreshPayMethodSelects() {
  const paySelect = document.getElementById('expensePayMethodSelect');
  if (!paySelect) return;
  const methods = getStoredPayMethods();
  paySelect.innerHTML = '';
  methods.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m;
    opt.textContent = m;
    paySelect.appendChild(opt);
  });
}

// 가계부 달력 월 변경 (< > 버튼)
function changeAccountBookMonth(delta) {
  window.abCurrentMonth += delta;
  if (window.abCurrentMonth < 1) {
    window.abCurrentMonth = 12;
    window.abCurrentYear -= 1;
  } else if (window.abCurrentMonth > 12) {
    window.abCurrentMonth = 1;
    window.abCurrentYear += 1;
  }
  renderAccountBookCalendar();
}

// 날짜별 총 지출 데이터 수집 (해당 월 전체)
function getMonthExpensesData(year, month) {
  const result = {
    dailyTotals: {}, // 'YYYY-MM-DD': 총금액
    monthTotal: 0,
    totalCount: 0,
    catTotals: {}
  };

  const prefix = `mingle_day_${year}-${String(month).padStart(2, '0')}`;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(prefix)) {
      const dateStr = key.replace('mingle_day_', '');
      try {
        const dayData = JSON.parse(localStorage.getItem(key) || '{}');
        const expenses = dayData.expenses || [];
        let daySum = 0;
        expenses.forEach(item => {
          const amt = Number(item.amount) || 0;
          daySum += amt;
          result.monthTotal += amt;
          result.totalCount += 1;
          const main = item.mainCat || '기타';
          result.catTotals[main] = (result.catTotals[main] || 0) + amt;
        });
        if (daySum > 0) {
          result.dailyTotals[dateStr] = daySum;
        }
      } catch(e) {}
    }
  }
  return result;
}

// 가계부 달력 화면 렌더링
function renderAccountBookCalendar() {
  const y = window.abCurrentYear;
  const m = window.abCurrentMonth;
  const monthData = getMonthExpensesData(y, m);

  // 헤더 텍스트 반영
  const badge = document.getElementById('accountBookMonthBadge');
  if (badge) badge.innerText = `${y}년 ${m}월`;
  const title = document.getElementById('abCalendarMonthTitle');
  if (title) title.innerText = `${y}.${String(m).padStart(2, '0')}`;

  const totalEl = document.getElementById('abMonthTotalExpense');
  if (totalEl) totalEl.innerText = `${monthData.monthTotal.toLocaleString()}원`;
  const countBadge = document.getElementById('abMonthCountBadge');
  if (countBadge) countBadge.innerText = `총 ${monthData.totalCount}건 기록`;

  // 달력 그리드 계산
  const grid = document.getElementById('abCalendarGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const firstDayIndex = new Date(y, m - 1, 1).getDay(); // 0(일) ~ 6(토)
  const lastDate = new Date(y, m, 0).getDate();

  // 빈 칸
  for (let b = 0; b < firstDayIndex; b++) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'h-12';
    grid.appendChild(emptyCell);
  }

  // 1일 ~ 말일 셀 생성
  for (let d = 1; d <= lastDate; d++) {
    const dateStr = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayTotal = monthData.dailyTotals[dateStr] || 0;
    const isSelected = (window.abSelectedDate === dateStr);

    const cell = document.createElement('div');
    cell.onclick = () => {
      window.abSelectedDate = dateStr;
      renderAccountBookCalendar();
    };

    let borderClass = isSelected ? 'border-amber-500 bg-amber-50/50 font-bold' : 'border-stone-100 hover:border-stone-300 bg-white';
    cell.className = `h-12 border rounded-lg p-0.5 flex flex-col justify-between cursor-pointer transition text-left ${borderClass}`;

    cell.innerHTML = `
      <span class="text-[10px] text-stone-600 leading-none pl-0.5">${d}</span>
      ${dayTotal > 0 ? `<span class="text-[9px] font-mono font-semibold text-rose-600 truncate text-right pr-0.5 leading-none">-${dayTotal >= 10000 ? Math.round(dayTotal/10000)+'만' : dayTotal.toLocaleString()}</span>` : '<span class="h-2"></span>'}
    `;
    grid.appendChild(cell);
  }

  // 선택된 날짜 상세 지출 목록 렌더링
  renderSelectedDayExpenses();
}

// 선택한 날짜 지출 목록 출력
function renderSelectedDayExpenses() {
  const targetDate = window.abSelectedDate;
  const labelEl = document.getElementById('abSelectedDateLabel');
  const totalEl = document.getElementById('abSelectedDateTotal');
  const listEl = document.getElementById('abDayExpenseList');
  if (!listEl) return;

  if (labelEl) {
    const parts = targetDate.split('-');
    labelEl.innerText = parseInt(parts[1], 10) + '월 ' + parseInt(parts[2], 10) + '일';
  }

  // 💡 심플한 '+ 지출 추가' 텍스트 버튼 배치
  if (totalEl) {
    totalEl.innerHTML = '<button type="button" onclick="openAddAccountBookExpenseModal(\'' + targetDate + '\')" class="text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 px-2.5 py-1 rounded-xl transition shadow-2xs">+ 지출 추가</button>';
  }

  let dayData = {};
  try {
    dayData = JSON.parse(localStorage.getItem('mingle_day_' + targetDate) || '{}');
  } catch(e) {}

  const expenses = Array.isArray(dayData.expenses) ? dayData.expenses : [];
  listEl.innerHTML = '';
  let sum = 0;

  if (expenses.length === 0) {
    listEl.innerHTML = '<p class="text-[11px] text-stone-300 italic text-center py-3">지출 내역이 없습니다 ✨</p>';
  } else {
    expenses.forEach((item, idx) => {
      const amt = Number(item.amount) || 0;
      sum += amt;

      const row = document.createElement('div');
      row.className = 'flex items-center justify-between bg-stone-50 border border-stone-150 rounded-xl px-2.5 py-1.5 hover:bg-stone-100/70 cursor-pointer transition text-xs';
      row.onclick = () => openEditAccountBookExpenseModal(targetDate, idx);

      const rawCat = item.category || item.subCategory || '';
      const displaySubCat = rawCat.includes('/') ? rawCat.split('/').pop().trim() : (rawCat || '기타');

      row.innerHTML = `
        <div class="flex items-center gap-1.5 min-w-0 flex-1">
          <span class="font-mono text-[10px] text-stone-400 shrink-0">${item.time || '--:--'}</span>
          <span class="px-1.5 py-0.5 rounded bg-amber-100/60 text-amber-800 text-[10px] font-medium border border-amber-200/50 shrink-0">${displaySubCat}</span>
          <span class="truncate font-medium text-stone-800">${item.title || item.memo || '지출'}</span>
          <span class="text-[10px] text-stone-400 shrink-0">(${item.payMethod || item.payment || '카드'})</span>
        </div>
        <div class="flex items-center gap-1.5 shrink-0 ml-2">
          <span class="font-mono font-bold text-stone-900">${amt.toLocaleString()}원</span>
          <button type="button" onclick="event.stopPropagation(); deleteAccountBookExpenseEntry('${targetDate}', ${idx})" class="text-stone-300 hover:text-rose-500 font-bold px-1 text-sm leading-none" title="삭제">&times;</button>
        </div>
      `;
      listEl.appendChild(row);
    });

    // 💡 마이너스(-) 뺀 단정한 일별 합계 줄
    const totalRow = document.createElement('div');
    totalRow.className = 'flex items-center justify-between pt-2 border-t border-dashed border-stone-200 text-xs px-1 text-stone-500 font-medium';
    totalRow.innerHTML = `
      <span>일별 합계</span>
      <span class="font-mono font-bold text-stone-900 text-sm">${sum.toLocaleString()}원</span>
    `;
    listEl.appendChild(totalRow);
  }
}

// ➕ [가계부 서랍] 지출 추가 모달 (대분류-소분류 동적 연동)
function openAddAccountBookExpenseModal(defaultDate) {
  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const mainCats = Object.keys(cats);
  const defaultMain = mainCats[0] || '식비';
  const defaultSubs = cats[defaultMain] || ['식재료'];
  const payMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : ['현금', '카드', '계좌이체', '간편결제'];

  const now = new Date();
  const curTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  let modalEl = document.getElementById('modalAbExpenseAdd');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalAbExpenseAdd';
    document.body.appendChild(modalEl);
  }

  modalEl.className = 'fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5">
          <span>➕</span> 가계부 지출 추가
        </h3>
        <button type="button" onclick="document.getElementById('modalAbExpenseAdd').remove()" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>

      <div class="space-y-2.5 text-xs">
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label>
            <input type="date" id="addAbExpDate" value="${defaultDate}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs">
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
            <input type="text" id="addAbExpTime" value="${curTime}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs">
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label>
            <select id="addAbExpMainCat" onchange="onAbAddMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">
              ${mainCats.map(m => `<option value="${m}">${m}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label>
            <select id="addAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">
              ${defaultSubs.map(s => `<option value="${s}">${s}</option>`).join('')}
            </select>
          </div>
        </div>

        <div>
          <label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label>
          <input type="text" id="addAbExpTitle" placeholder="예: 맛있는 점심" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs">
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label>
            <select id="addAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">
              ${payMethods.map(m => `<option value="${m}">${m}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label>
            <input type="number" id="addAbExpAmt" placeholder="0" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs">
          </div>
        </div>
      </div>

      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseAdd').remove()" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveNewAccountBookExpense()" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">추가하기</button>
      </div>
    </div>
  `;

  const timeInp = document.getElementById('addAbExpTime');
  if (timeInp) timeInp.onfocus = function() { this.value = ''; };
}

// 🔄 가계부 추가 모달 대분류 변경 시 소분류 셀렉트 갱신
function onAbAddMainCatChange() {
  const mainVal = document.getElementById('addAbExpMainCat').value;
  const subSelect = document.getElementById('addAbExpSubCat');
  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const subs = cats[mainVal] || ['기타'];
  subSelect.innerHTML = subs.map(s => `<option value="${s}">${s}</option>`).join('');
}

// 💾 [가계부 서랍] 신규 지출 저장
function saveNewAccountBookExpense() {
  const dateVal = document.getElementById('addAbExpDate').value;
  const timeVal = document.getElementById('addAbExpTime').value.trim() || '12:00';
  const mainCat = document.getElementById('addAbExpMainCat').value;
  const subCat = document.getElementById('addAbExpSubCat').value;
  const titleVal = document.getElementById('addAbExpTitle').value.trim();
  const payVal = document.getElementById('addAbExpPay').value;
  const amtVal = parseFloat(document.getElementById('addAbExpAmt').value) || 0;

  if (!dateVal) { alert('날짜를 입력해주세요.'); return; }
  if (amtVal <= 0) { alert('금액을 입력해주세요.'); return; }

  let dayData = {};
  try {
    dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateVal) || '{}');
  } catch(e) {}
  if (!Array.isArray(dayData.expenses)) dayData.expenses = [];

  const fullCategory = `${mainCat}/${subCat}`;

  dayData.expenses.push({
    id: Date.now(),
    date: dateVal,
    time: timeVal,
    mainCat: mainCat,
    category: fullCategory,
    subCategory: subCat,
    title: titleVal || subCat,
    memo: titleVal || subCat,
    payMethod: payVal,
    payment: payVal,
    amount: amtVal
  });

  if (typeof saveDayDataLocal === 'function') saveDayDataLocal(dateVal, dayData);
  if (typeof syncDayDataToFirebase === 'function') syncDayDataToFirebase(dateVal, dayData);

  document.getElementById('modalAbExpenseAdd')?.remove();
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

// ✏️ [가계부 서랍] 지출 수정 모달 (대분류-소분류 동적 연동)
function openEditAccountBookExpenseModal(dateStr, idx) {
  let dayData = {};
  try {
    dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateStr) || '{}');
  } catch(e) {}
  const list = Array.isArray(dayData.expenses) ? dayData.expenses : [];
  const item = list[idx];
  if (!item) return;

  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const mainCats = Object.keys(cats);
  const payMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : ['현금', '카드', '계좌이체', '간편결제'];

  const rawCat = item.category || item.subCategory || '';
  let curMain = item.mainCat || '';
  let curSub = '';

  if (rawCat.includes('/')) {
    const parts = rawCat.split('/');
    if (!curMain) curMain = parts[0].trim();
    curSub = parts[1].trim();
  } else {
    curSub = rawCat;
    if (!curMain) {
      curMain = mainCats.find(k => (cats[k] || []).includes(curSub)) || mainCats[0] || '식비';
    }
  }
  if (!curMain) curMain = mainCats[0] || '식비';

  const subOptions = cats[curMain] || [curSub || '기타'];

  let modalEl = document.getElementById('modalAbExpenseEdit');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalAbExpenseEdit';
    document.body.appendChild(modalEl);
  }

  modalEl.className = 'fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5">
          <span>✏️</span> 지출 내역 수정
        </h3>
        <button type="button" onclick="document.getElementById('modalAbExpenseEdit').remove()" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>

      <div class="space-y-2.5 text-xs">
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label>
            <input type="date" id="editAbExpDate" value="${item.date || dateStr}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs">
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
            <input type="text" id="editAbExpTime" value="${item.time || ''}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs">
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label>
            <select id="editAbExpMainCat" onchange="onAbEditMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">
              ${mainCats.map(m => `<option value="${m}" ${m === curMain ? 'selected' : ''}>${m}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label>
            <select id="editAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">
              ${subOptions.map(s => `<option value="${s}" ${s === curSub ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>

        <div>
          <label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label>
          <input type="text" id="editAbExpTitle" value="${item.title || item.memo || ''}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs">
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label>
            <select id="editAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">
            ${payMethods.map(function(m) { return '<option value="' + m + '" ' + (m === (item.payMethod ? item.payMethod : item.payment) ? 'selected' : '') + '>' + m + '</option>'; }).join('')}
            </select>
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label>
            <input type="number" id="editAbExpAmt" value="${item.amount || 0}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs">
          </div>
        </div>
      </div>

      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseEdit').remove()" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveEditedAccountBookExpense('${dateStr}', ${idx})" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">수정 완료</button>
      </div>
    </div>
  `;

  const timeInp = document.getElementById('editAbExpTime');
  if (timeInp) timeInp.onfocus = function() { this.value = ''; };
}

// 🔄 가계부 수정 모달 대분류 변경 시 소분류 셀렉트 갱신
function onAbEditMainCatChange() {
  const mainVal = document.getElementById('editAbExpMainCat').value;
  const subSelect = document.getElementById('editAbExpSubCat');
  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const subs = cats[mainVal] || ['기타'];
  subSelect.innerHTML = subs.map(s => `<option value="${s}">${s}</option>`).join('');
}

// 💾 [가계부 서랍] 지출 수정 저장 (대분류/소분류 통합 저장)
function saveEditedAccountBookExpense(oldDate, idx) {
  let oldDayData = {};
  try {
    oldDayData = JSON.parse(localStorage.getItem('mingle_day_' + oldDate) || '{}');
  } catch(e) {}
  if (!Array.isArray(oldDayData.expenses) || !oldDayData.expenses[idx]) return;

  const newDate = document.getElementById('editAbExpDate').value;
  const newTime = document.getElementById('editAbExpTime').value.trim();
  const mainCat = document.getElementById('editAbExpMainCat').value;
  const subCat = document.getElementById('editAbExpSubCat').value;
  const newTitle = document.getElementById('editAbExpTitle').value.trim();
  const newPay = document.getElementById('editAbExpPay').value;
  const newAmt = parseFloat(document.getElementById('editAbExpAmt').value) || 0;

  const fullCategory = `${mainCat}/${subCat}`;

  if (newDate === oldDate) {
    oldDayData.expenses[idx].time = newTime;
    oldDayData.expenses[idx].mainCat = mainCat;
    oldDayData.expenses[idx].category = fullCategory;
    oldDayData.expenses[idx].subCategory = subCat;
    oldDayData.expenses[idx].title = newTitle;
    oldDayData.expenses[idx].memo = newTitle;
    oldDayData.expenses[idx].payMethod = newPay;
    oldDayData.expenses[idx].payment = newPay;
    oldDayData.expenses[idx].amount = newAmt;

    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (typeof syncDayDataToFirebase === 'function') syncDayDataToFirebase(oldDate, oldDayData);
  } else {
    const movedItem = oldDayData.expenses.splice(idx, 1)[0];
    movedItem.date = newDate;
    movedItem.time = newTime;
    movedItem.mainCat = mainCat;
    movedItem.category = fullCategory;
    movedItem.subCategory = subCat;
    movedItem.title = newTitle;
    movedItem.memo = newTitle;
    movedItem.payMethod = newPay;
    movedItem.payment = newPay;
    movedItem.amount = newAmt;

    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (typeof syncDayDataToFirebase === 'function') syncDayDataToFirebase(oldDate, oldDayData);

    let newDayData = {};
    try {
      newDayData = JSON.parse(localStorage.getItem('mingle_day_' + newDate) || '{}');
    } catch(e) {}
    if (!Array.isArray(newDayData.expenses)) newDayData.expenses = [];
    newDayData.expenses.push(movedItem);

    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(newDate, newDayData);
    if (typeof syncDayDataToFirebase === 'function') syncDayDataToFirebase(newDate, newDayData);
    window.abSelectedDate = newDate;
  }

  document.getElementById('modalAbExpenseEdit')?.remove();
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

// 🗑️ [가계부 서랍] 지출 단건 삭제
function deleteAccountBookExpenseEntry(dateStr, idx) {
  if (!confirm('이 지출 내역을 삭제할까요?')) return;
  let dayData = {};
  try {
    dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateStr) || '{}');
  } catch(e) {}
  if (!Array.isArray(dayData.expenses)) return;

  dayData.expenses.splice(idx, 1);
  if (typeof saveDayDataLocal === 'function') saveDayDataLocal(dateStr, dayData);
  if (typeof syncDayDataToFirebase === 'function') syncDayDataToFirebase(dateStr, dayData);

  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

// 2. 월간 예산 렌더링
function renderAccountBookBudget() {
  const y = window.abCurrentYear;
  const m = window.abCurrentMonth;
  const monthData = getMonthExpensesData(y, m);

  const budgetTotal = parseInt(localStorage.getItem('mingle_monthly_budget_target') || '1000000', 10);
  const totalAmtEl = document.getElementById('abTotalBudgetAmount');
  const remainEl = document.getElementById('abRemainingBudgetLabel');
  const barEl = document.getElementById('abBudgetProgressBar');

  if (totalAmtEl) totalAmtEl.innerText = `${budgetTotal.toLocaleString()}원`;
  const remain = budgetTotal - monthData.monthTotal;
  if (remainEl) {
    if (remain >= 0) {
      remainEl.className = 'text-xs font-semibold text-emerald-700';
      remainEl.innerText = `잔여: ${remain.toLocaleString()}원`;
    } else {
      remainEl.className = 'text-xs font-semibold text-rose-600';
      remainEl.innerText = `초과: ${Math.abs(remain).toLocaleString()}원!`;
    }
  }

  if (barEl) {
    const pct = Math.min(100, Math.round((monthData.monthTotal / budgetTotal) * 100));
    barEl.style.width = `${pct}%`;
    barEl.className = pct > 90 ? 'bg-rose-500 h-2 rounded-full transition-all duration-300' : 'bg-amber-500 h-2 rounded-full transition-all duration-300';
  }

  // 카테고리별 분배 목록
  const catListEl = document.getElementById('abCategoryBudgetList');
  if (!catListEl) return;
  catListEl.innerHTML = '';

  const cats = Object.keys(monthData.catTotals);
  if (cats.length === 0) {
    catListEl.innerHTML = '<p class="text-[11px] text-stone-300 italic text-center py-2">이번 달 지출 내역이 없습니다.</p>';
  } else {
    cats.forEach(cat => {
      const amt = monthData.catTotals[cat];
      const pct = monthData.monthTotal > 0 ? Math.round((amt / monthData.monthTotal) * 100) : 0;
      const row = document.createElement('div');
      row.className = 'bg-stone-50 border border-stone-200/60 p-2 rounded-xl space-y-1';
      row.innerHTML = `
        <div class="flex justify-between items-center text-xs">
          <span class="font-medium text-stone-700">${cat}</span>
          <span class="font-mono font-bold text-stone-800">${amt.toLocaleString()}원 (${pct}%)</span>
        </div>
        <div class="w-full bg-stone-200 rounded-full h-1.5 overflow-hidden">
          <div class="bg-amber-500 h-1.5 rounded-full" style="width: ${pct}%"></div>
        </div>
      `;
      catListEl.appendChild(row);
    });
  }
}

function openSetTotalBudgetModal() {
  const current = localStorage.getItem('mingle_monthly_budget_target') || '1000000';
  const val = prompt('이번 달 총 목표 예산 금액을 입력하세요 (숫자만):', current);
  if (val !== null) {
    const num = parseInt(val.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(num) && num >= 0) {
      localStorage.setItem('mingle_monthly_budget_target', num);
      renderAccountBookBudget();
      if (typeof db !== 'undefined' && db) {
        db.collection('account_book_settings').doc('master').set({
          monthlyBudgetTarget: num
        }, { merge: true }).catch(console.error);
      }
    }
  }
}

// 3. 고정지출 렌더링 & 모달 제어
function getStoredFixedExpenses() {
  try {
    return JSON.parse(localStorage.getItem('mingle_fixed_expenses') || '[]');
  } catch(e) {
    return [];
  }
}

function saveStoredFixedExpenses(list) {
  localStorage.setItem('mingle_fixed_expenses', JSON.stringify(list));
  renderAccountBookFixed();
  checkFixedExpenseAlerts();
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('master').set({
      fixedExpenses: list
    }, { merge: true }).catch(console.error);
  }
}

// ☁️ 가계부 설정 실시간 양방향 동기화 구독기
let unsubscribeAccountSettings = null;
function subscribeAccountBookSettings() {
  if (typeof renderAccountBookFixed === 'function') renderAccountBookFixed();
  if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();

  if (!db) return;
  if (unsubscribeAccountSettings) unsubscribeAccountSettings();
  unsubscribeAccountSettings = db.collection('account_book_settings').doc('master')
    .onSnapshot(doc => {
      if (doc.exists) {
        const d = doc.data() || {};
        if (Array.isArray(d.fixedExpenses)) {
          localStorage.setItem('mingle_fixed_expenses', JSON.stringify(d.fixedExpenses));
          if (typeof renderAccountBookFixed === 'function') renderAccountBookFixed();
          if (typeof checkFixedExpenseAlerts === 'function') checkFixedExpenseAlerts();
        }
        if (d.monthlyBudgetTarget !== undefined) {
          localStorage.setItem('mingle_monthly_budget_target', d.monthlyBudgetTarget);
          if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();
        }
        if (Array.isArray(d.payMethods)) {
          localStorage.setItem('mingle_expense_pay_methods', JSON.stringify(d.payMethods));
          if (typeof refreshPayMethodSelects === 'function') refreshPayMethodSelects();
          if (typeof renderPayMethodSettings === 'function') renderPayMethodSettings();
        }
        if (d.subCategories) {
          localStorage.setItem('mingle_expense_sub_categories', JSON.stringify(d.subCategories));
          if (typeof renderCategorySettings === 'function') renderCategorySettings();
        }
        if (Array.isArray(d.mainCatKeys)) {
          localStorage.setItem('mingle_expense_main_cat_keys', JSON.stringify(d.mainCatKeys));
          if (typeof renderAccountBookCategoryList === 'function') renderAccountBookCategoryList();
        }
      }
    }, err => console.error(err));
}

function renderAccountBookFixed() {
  const listEl = document.getElementById('abFixedExpenseList');
  if (!listEl) return;
  const list = getStoredFixedExpenses();
  listEl.innerHTML = '';

  if (list.length === 0) {
    listEl.innerHTML = '<p class="text-[11px] text-stone-300 italic text-center py-4">등록된 고정지출(구독료, 공과금 등)이 없습니다 ✨</p>';
    return;
  }

  list.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between bg-stone-50 border border-stone-200/70 p-2.5 rounded-xl';
    row.innerHTML = `
      <div>
        <div class="flex items-center gap-1.5">
          <span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]">매월 ${item.day === 'last' ? '말일' : item.day + '일'}</span>
          <span class="font-bold text-stone-800 text-xs">${item.title}</span>
        </div>
        ${item.memo ? `<p class="text-[10px] text-stone-400 mt-0.5">${item.memo}</p>` : ''}
      </div>
      <div class="flex items-center gap-2">
        <span class="font-mono font-bold text-stone-900 text-xs">${Number(item.amount).toLocaleString()}원</span>
        <button onclick="deleteFixedExpenseItem(${idx})" class="text-stone-300 hover:text-red-500 font-bold text-sm px-1">×</button>
      </div>
    `;
    listEl.appendChild(row);
  });
}

function openAddFixedExpenseModal() {
  const sel = document.getElementById('fixedExpenseDaySelect');
  if (sel && sel.options.length === 0) {
    sel.innerHTML = '';
    for (let i = 1; i <= 31; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = `${i}일`;
      sel.appendChild(opt);
    }
    const lastOpt = document.createElement('option');
    lastOpt.value = 'last';
    lastOpt.textContent = '말일 (월말 자동)';
    sel.appendChild(lastOpt);
  }
  document.getElementById('modalAddFixedExpense')?.classList.remove('hidden');
}

function closeAddFixedExpenseModal() {
  document.getElementById('modalAddFixedExpense')?.classList.add('hidden');
}

function saveFixedExpenseItem() {
  const title = document.getElementById('fixedExpenseTitleInput')?.value.trim();
  const day = document.getElementById('fixedExpenseDaySelect')?.value;
  const amount = parseInt(document.getElementById('fixedExpenseAmountInput')?.value, 10);
  const memo = document.getElementById('fixedExpenseMemoInput')?.value.trim();

  if (!title) {
    alert('항목 이름을 입력해 주세요!');
    return;
  }
  if (isNaN(amount) || amount <= 0) {
    alert('금액을 올바르게 입력해 주세요!');
    return;
  }

  const list = getStoredFixedExpenses();
  list.push({ title, day, amount, memo });
  saveStoredFixedExpenses(list);

  document.getElementById('fixedExpenseTitleInput').value = '';
  document.getElementById('fixedExpenseAmountInput').value = '';
  document.getElementById('fixedExpenseMemoInput').value = '';
  closeAddFixedExpenseModal();
}

function deleteFixedExpenseItem(idx) {
  if (confirm('이 고정지출 항목을 삭제할까요?')) {
    const list = getStoredFixedExpenses();
    list.splice(idx, 1);
    saveStoredFixedExpenses(list);
  }
}

// 4. 카테고리 & 결제수단 설정 모달 제어
function openExpenseCategorySettingModal() {
  const modal = document.getElementById('modalExpenseCategorySetting');
  if (!modal) return;
  modal.classList.remove('hidden');

  renderSettingPayMethods();
  renderSettingMainCatSelect();
  renderSettingSubCats();
}

function closeExpenseCategorySettingModal() {
  document.getElementById('modalExpenseCategorySetting')?.classList.add('hidden');
}

// ✏️ 단정한 회색 미니 연필 아이콘 SVG
const MINGLE_EDIT_ICON = `<svg class="w-3 h-3 text-stone-400 hover:text-stone-700 transition inline-block align-middle" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>`;

function renderSettingPayMethods() {
  const container = document.getElementById('settingPayMethodTagList');
  if (!container) return;
  const list = getStoredPayMethods();
  container.innerHTML = '';
  list.forEach((m, idx) => {
    const tag = document.createElement('span');
    tag.className = 'inline-flex items-center gap-1.5 bg-white border border-stone-200 px-2 py-1 rounded-lg text-xs font-medium text-stone-700 shadow-2xs';
    tag.innerHTML = `<span>${m}</span>
      <button type="button" onclick="editPayMethod(${idx})" class="p-0.5 hover:bg-stone-100 rounded inline-flex items-center" title="수정">${MINGLE_EDIT_ICON}</button>
      <button type="button" onclick="deletePayMethod(${idx})" class="text-stone-300 hover:text-rose-500 font-bold ml-0.5 text-xs" title="삭제">&times;</button>`;
    container.appendChild(tag);
  });
}

function editPayMethod(idx) {
  const list = getStoredPayMethods();
  if (idx < 0 || idx >= list.length) return;
  const oldName = list[idx];
  const newName = prompt('결제수단 이름을 수정해주세요:', oldName);
  if (!newName || !newName.trim() || newName.trim() === oldName) return;

  list[idx] = newName.trim();
  saveStoredPayMethods(list);
  renderSettingPayMethods();
}


function addNewPayMethod() {
  const input = document.getElementById('settingNewPayMethodInput');
  const val = input?.value.trim();
  if (!val) return;
  const list = getStoredPayMethods();
  if (!list.includes(val)) {
    list.push(val);
    saveStoredPayMethods(list);
  }
  input.value = '';
  renderSettingPayMethods();
}

function deletePayMethod(idx) {
  const list = getStoredPayMethods();
  list.splice(idx, 1);
  saveStoredPayMethods(list);
  renderSettingPayMethods();
}

function renderSettingMainCatSelect() {
  const sel = document.getElementById('settingMainCatSelect');
  if (!sel) return;
  const cats = getStoredCategories();
  sel.innerHTML = '';
  Object.keys(cats).forEach(main => {
    const opt = document.createElement('option');
    opt.value = main;
    opt.textContent = main;
    sel.appendChild(opt);
  });
}

function renderSettingSubCats() {
  const sel = document.getElementById('settingMainCatSelect');
  const container = document.getElementById('settingSubCatTagList');
  if (!sel || !container) return;
  const cats = getStoredCategories();
  const subList = cats[sel.value] || [];

  container.innerHTML = '';
  subList.forEach((sub, idx) => {
    const tag = document.createElement('span');
    tag.className = 'inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200/60 px-2.5 py-1 rounded-lg text-xs font-medium shadow-2xs';
    tag.innerHTML = `<span>${sub}</span>
      <button type="button" onclick="editSettingSubCat('${sel.value}', ${idx})" class="p-0.5 hover:bg-amber-100/60 rounded inline-flex items-center" title="수정">${MINGLE_EDIT_ICON}</button>
      <button type="button" onclick="deleteSubCat('${sel.value}', ${idx})" class="text-amber-400 hover:text-rose-500 font-bold ml-0.5 text-xs" title="삭제">&times;</button>`;
    container.appendChild(tag);
  });
}

function editSettingSubCat(mainKey, idx) {
  let cats = getStoredCategories();
  let list = cats[mainKey] || [];
  if (idx < 0 || idx >= list.length) return;
  const oldName = list[idx];
  const newName = prompt('카테고리 이름을 수정해주세요:', oldName);
  if (!newName || !newName.trim() || newName.trim() === oldName) return;

  list[idx] = newName.trim();
  cats[mainKey] = list;
  saveStoredCategories(cats);
  renderSettingSubCats();
  if (typeof onExpenseMainCatChange === 'function') onExpenseMainCatChange();
}

function addNewSubCategory() {
  const sel = document.getElementById('settingMainCatSelect');
  const input = document.getElementById('settingNewSubCatInput');
  const main = sel?.value;
  const sub = input?.value.trim();
  if (!main || !sub) return;

  const cats = getStoredCategories();
  if (!cats[main]) cats[main] = [];
  if (!cats[main].includes(sub)) {
    cats[main].push(sub);
    saveStoredCategories(cats);
  }
  input.value = '';
  renderSettingSubCats();
}

function deleteSubCat(main, idx) {
  const cats = getStoredCategories();
  if (cats[main]) {
    cats[main].splice(idx, 1);
    saveStoredCategories(cats);
    renderSettingSubCats();
  }
}

// 5. 오늘 날짜 고정지출 알림 체크 (메인 상단 연동)
function checkFixedExpenseAlerts() {
  // 오늘 날짜 기준 출금일 계산
  const today = new Date();
  const dayNum = today.getDate();
  const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();

  const list = getStoredFixedExpenses();
  const todayDueList = list.filter(item => {
    if (item.day === 'last' && dayNum === lastDayOfMonth) return true;
    return parseInt(item.day, 10) === dayNum;
  });

  const banner = document.getElementById('todayFixedExpenseAlertBanner');
  if (!banner) return;

  if (todayDueList.length > 0) {
    const totalDue = todayDueList.reduce((acc, cur) => acc + Number(cur.amount), 0);
    const names = todayDueList.map(i => `${i.title}(${Number(i.amount).toLocaleString()}원)`).join(', ');
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="bg-rose-50 border border-rose-200 text-rose-800 px-3.5 py-2.5 rounded-2xl flex items-center justify-between text-xs shadow-xs">
        <div class="flex items-center gap-2">
          <span class="text-base">🔔</span>
          <div>
            <span class="font-bold">오늘 고정지출 출금일!</span>
            <span class="text-[11px] text-rose-600 block sm:inline sm:ml-1">${names} (총 ${totalDue.toLocaleString()}원)</span>
          </div>
        </div>
        <span class="text-[10px] font-semibold bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full shrink-0">잔고 확인</span>
      </div>
    `;
  } else {
    banner.classList.add('hidden');
  }
}

// 서랍 열릴 때 가계부 자동 초기화 훅
document.addEventListener('DOMContentLoaded', () => {
  refreshPayMethodSelects();
  checkFixedExpenseAlerts();
});

// 🔄 서랍 상세 모듈(가계부 등) 새로고침 복원
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    try {
      const activeTab = localStorage.getItem('mingle_active_tab') || 'today';
      const drawerSub = sessionStorage.getItem('mingle_drawer_subtab');
      if (activeTab === 'drawer' && drawerSub === 'budget') {
        const hub = document.getElementById('drawerHubGrid');
        const bMod = document.getElementById('drawerBudgetModule');
        if (hub && bMod) {
          hub.classList.add('hidden');
          bMod.classList.remove('hidden');
          bMod.style.display = 'block';
          if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
          if (typeof renderTodayExpenses === 'function') renderTodayExpenses();
        }
      }
    } catch(e) {}
  }, 150);
});

// 가계부 모듈 열 때 서브탭 기억
const origOpenDrawerBudget = typeof openDrawerBudget === 'function' ? openDrawerBudget : null;
if (origOpenDrawerBudget) {
  openDrawerBudget = function() {
    try { sessionStorage.setItem('mingle_drawer_subtab', 'budget'); } catch(e) {}
    origOpenDrawerBudget();
  };
}

// ==========================================
// 💊 영양제 루틴 관리 로직
// ==========================================

// 1. 등록된 영양제 기본 목록 가져오기 / 저장하기
function getMasterSupplements() {
  const data = localStorage.getItem('mingle_master_supplements');
  return data ? JSON.parse(data) : { 1: [], 2: [], 3: [] }; // 1: 아침, 2: 점심, 3: 저녁
}

function saveMasterSupplements(supps) {
  localStorage.setItem('mingle_master_supplements', JSON.stringify(supps));
  renderDailySupplements(); // 식단 카드 안의 체크박스 갱신
}

// 2. 모달 열기 / 닫기
function openSupplementsModal() {
  renderMasterSupplementsList();
  const modal = document.getElementById('supplementsModal');
  if (modal) modal.classList.remove('hidden');
}

function closeSupplementsModal() {
  const modal = document.getElementById('supplementsModal');
  if (modal) modal.classList.add('hidden');
}

// 3. 모달 안에서 영양제 추가하기
function addMasterSupplement() {
  const mealTime = document.getElementById('newSuppMealTime').value;
  const input = document.getElementById('newSuppName');
  const name = input.value.trim();

  if (!name) return;

  const supps = getMasterSupplements();
  if (!supps[mealTime]) supps[mealTime] = [];
  
  supps[mealTime].push(name);
  saveMasterSupplements(supps);

  input.value = '';
  renderMasterSupplementsList();
}

// 4. 모달 안에서 영양제 삭제하기
function removeMasterSupplement(mealTime, index) {
  const supps = getMasterSupplements();
  if (supps[mealTime]) {
    supps[mealTime].splice(index, 1);
    saveMasterSupplements(supps);
    renderMasterSupplementsList();
  }
}

// 5. 모달 안의 목록 렌더링
function renderMasterSupplementsList() {
  const container = document.getElementById('masterSupplementsList');
  if (!container) return;

  const supps = getMasterSupplements();
  const mealTitles = { 1: '☀️ 아침', 2: '🍚 점심', 3: '🍲 저녁' };

  let html = '';
  [1, 2, 3].forEach(id => {
    const list = supps[id] || [];
    html += `
      <div class="bg-stone-50 p-2 rounded-xl border border-stone-200/60">
        <div class="font-bold text-stone-600 mb-1.5 flex items-center justify-between text-[11px]">
          <span>${mealTitles[id]}</span>
          <span class="text-stone-400 font-normal">${list.length}개</span>
        </div>
        ${list.length === 0 ? '<p class="text-[11px] text-stone-300 py-0.5">등록된 영양제가 없어요</p>' : ''}
        <div class="flex flex-wrap gap-1">
          ${list.map((name, idx) => `
            <span class="inline-flex items-center gap-1 bg-white border border-stone-200 px-2 py-0.5 rounded-md text-[11px] text-stone-700">
              ${name}
              <button type="button" onclick="removeMasterSupplement('${id}',${idx})" class="text-stone-300 hover:text-rose-500 font-bold ml-0.5">×</button>
            </span>
          `).join('')}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// 6. 식단 카드 안(`supplementsList_1, 2, 3`)에 체크박스 그려주기
function renderDailySupplements() {
  const supps = getMasterSupplements();

  [1, 2, 3].forEach(id => {
    const container = document.getElementById(`supplementsList_${id}`);
    if (!container) return;

    const list = supps[id] || [];
    if (list.length === 0) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = `
      <div class="flex flex-wrap items-center gap-2 pt-0.5">
        <span class="text-[10px] text-stone-400 font-medium">💊 복용:</span>
        ${list.map((name, idx) => `
          <label class="flex items-center gap-1 text-[11px] text-stone-600 cursor-pointer">
            <input type="checkbox" id="suppChk_${id}_${idx}" onchange="saveDayData()" class="rounded border-stone-300 text-stone-700 focus:ring-0">
            <span>${name}</span>
          </label>
        `).join('')}
      </div>
    `;
  });
}

// ⚖️ 체중 자동 포맷터 (예: 525 입력 시 52.5로 자동 변환)
function formatWeightInput(input) {
  let val = input.value.replace(/[^0-9.]/g, ''); // 숫자와 점만 남김
  
  // 점이 없고 숫자만 3자리 이상 연속으로 입력되었을 때 (예: 525 -> 52.5)
  if (!val.includes('.') && val.length >= 3) {
    val = (parseFloat(val) / 10).toFixed(1);
    input.value = val;
  }
}

// ==========================================
// 📝 메모장 서랍 (리치 에디터, 폴더 관리 & 파이어베이스)
// ==========================================

let currentNoteFolderFilter = '전체';
let unsubscribeNotes = null;

function subscribeNotesData() {
  renderNoteFolderTabs();
  renderNoteCards();
  if (!db) return;
  if (unsubscribeNotes) unsubscribeNotes();
  unsubscribeNotes = db.collection('drawer_notes').doc('master').onSnapshot(doc => {
    if (doc.exists) {
      localStorage.setItem('mingle_notes_data', JSON.stringify(doc.data()));
      renderNoteFolderTabs();
      renderNoteCards();
      if (!document.getElementById('noteFolderManageModal').classList.contains('hidden')) renderNoteFolderManageList();
    }
  }, err => console.error(err));
}

function getNotesData() {
  const defaultData = { folders: ['미분류', '개발일지', '쇼핑리스트'], notes: [] };
  try {
    const data = JSON.parse(localStorage.getItem('mingle_notes_data'));
    if (data && !data.folders) data.folders = ['미분류'];
    return data || defaultData;
  } catch(e) { return defaultData; }
}

function saveNotesData(data) {
  localStorage.setItem('mingle_notes_data', JSON.stringify(data));
  renderNoteFolderTabs();
  renderNoteCards();
  if (db) db.collection('drawer_notes').doc('master').set(data).catch(console.error);
}

// 📂 폴더 탭 렌더링
function setNoteFolderFilter(folder) {
  currentNoteFolderFilter = folder;
  renderNoteFolderTabs();
  renderNoteCards();
}

function renderNoteFolderTabs() {
  const container = document.getElementById('noteFolderTabs');
  const select = document.getElementById('noteFolderSelect');
  if (!container) return;

  const data = getNotesData();
  const allFolders = ['전체', ...data.folders];

  container.innerHTML = allFolders.map(f => {
    const activeClass = currentNoteFolderFilter === f ? 'bg-stone-800 text-white font-bold shadow-xs' : 'bg-stone-100 text-stone-600 hover:bg-stone-200 border border-stone-200/50';
    return `<button onclick="setNoteFolderFilter('${f}')" class="px-3 py-1.5 rounded-xl text-[11px] whitespace-nowrap transition-colors ${activeClass}">${f}</button>`;
  }).join('') + `<button onclick="openNoteFolderManager()" class="px-2 py-1.5 rounded-xl text-[11px] whitespace-nowrap bg-white text-stone-500 border border-stone-200 hover:bg-stone-50 font-bold transition-colors">⚙️ 관리</button>`;

  if (select) {
    const curVal = select.value;
    select.innerHTML = data.folders.map(f => `<option value="${f}">${f}</option>`).join('');
    if (curVal && data.folders.includes(curVal)) select.value = curVal;
  }
}

// ⚙️ 폴더 관리 모달 로직
function openNoteFolderManager() {
  document.getElementById('noteFolderManageModal').classList.remove('hidden');
  renderNoteFolderManageList();
}
function closeNoteFolderManager() {
  document.getElementById('noteFolderManageModal').classList.add('hidden');
  document.getElementById('newFolderNameInput').value = '';
}

function renderNoteFolderManageList() {
  const container = document.getElementById('noteFolderManageList');
  const data = getNotesData();
  container.innerHTML = data.folders.map((f, idx) => `
    <div class="flex items-center justify-between p-2 rounded-lg border border-stone-100 bg-stone-50 text-xs">
      <span class="font-bold text-stone-700 flex-1 truncate">${f}</span>
      <div class="flex items-center gap-1 shrink-0">
        <button onclick="moveNoteFolder(${idx}, -1)" class="text-stone-400 hover:text-stone-600 px-1">▲</button>
        <button onclick="moveNoteFolder(${idx}, 1)" class="text-stone-400 hover:text-stone-600 px-1">▼</button>
        <button onclick="editNoteFolder('${f}')" class="text-stone-400 hover:text-amber-600 px-1">✏️</button>
        ${f !== '미분류' ? `<button onclick="deleteNoteFolder('${f}')" class="text-stone-400 hover:text-rose-500 font-bold px-1">✕</button>` : `<span class="w-4"></span>`}
      </div>
    </div>
  `).join('');
}

function createNewFolder() {
  const val = document.getElementById('newFolderNameInput').value.trim();
  if (!val) return;
  const data = getNotesData();
  if (!data.folders.includes(val)) {
    data.folders.push(val);
    saveNotesData(data);
    document.getElementById('newFolderNameInput').value = '';
    renderNoteFolderManageList();
  } else {
    alert('이미 존재하는 폴더명입니다.');
  }
}

function editNoteFolder(oldName) {
  const newName = prompt(`'${oldName}' 폴더의 새 이름을 입력하세요:`, oldName);
  if (!newName || !newName.trim() || newName.trim() === oldName) return;
  
  const data = getNotesData();
  if (data.folders.includes(newName.trim())) return alert('이미 존재하는 폴더명입니다.');
  
  const idx = data.folders.indexOf(oldName);
  if (idx > -1) data.folders[idx] = newName.trim();
  
  data.notes.forEach(n => { if (n.folder === oldName) n.folder = newName.trim(); });
  saveNotesData(data);
  renderNoteFolderManageList();
}

function deleteNoteFolder(folderName) {
  if (folderName === '미분류') return;
  if (!confirm(`'${folderName}' 폴더를 삭제하시겠습니까?\n내부 메모들은 '미분류'로 자동 이동됩니다.`)) return;
  
  const data = getNotesData();
  data.folders = data.folders.filter(f => f !== folderName);
  data.notes.forEach(n => { if (n.folder === folderName) n.folder = '미분류'; });
  
  if (currentNoteFolderFilter === folderName) currentNoteFolderFilter = '전체';
  saveNotesData(data);
  renderNoteFolderManageList();
}

function moveNoteFolder(idx, delta) {
  const data = getNotesData();
  const targetIdx = idx + delta;
  if (targetIdx < 0 || targetIdx >= data.folders.length) return;
  const temp = data.folders[idx];
  data.folders[idx] = data.folders[targetIdx];
  data.folders[targetIdx] = temp;
  saveNotesData(data);
  renderNoteFolderManageList();
}

// ✍️ 에디터 툴바 명령 (볼드, 밑줄, 리스트, 체크박스 등)
function execNoteCommand(command, value = null) {
  document.getElementById('noteContentEditor').focus();
  document.execCommand(command, false, value);
  updateNoteToolbarState();
}

// 🎯 확실하게 보이는 버튼 선택 상태 (노란색으로 강조)
function updateNoteToolbarState() {
  const isBold = document.queryCommandState('bold');
  const isUnderline = document.queryCommandState('underline');
  const isStrike = document.queryCommandState('strikeThrough');

  const btnBold = document.getElementById('btnNoteBold');
  const btnUnderline = document.getElementById('btnNoteUnderline');
  const btnStrike = document.getElementById('btnNoteStrike');

  if (btnBold) btnBold.className = `p-1.5 rounded transition font-serif ${isBold ? 'bg-amber-200 text-amber-900 shadow-inner' : 'text-stone-600 hover:bg-stone-200'}`;
  if (btnUnderline) btnUnderline.className = `p-1.5 rounded transition font-serif ${isUnderline ? 'bg-amber-200 text-amber-900 shadow-inner' : 'text-stone-600 hover:bg-stone-200'}`;
  if (btnStrike) btnStrike.className = `p-1.5 rounded transition font-serif ${isStrike ? 'bg-amber-200 text-amber-900 shadow-inner' : 'text-stone-600 hover:bg-stone-200'}`;
}

// 🎨 형광펜 다중 컬러 순환 & 해제 로직 (모바일 호환성 강력 대응)
const highlightColors = ['#FEF08A', '#bbf7d0', '#fbcfe8', 'clear']; // 노랑, 초록, 핑크, 해제(clear)
let currentHighlightIdx = 0;

function cycleNoteHighlight() {
  document.getElementById('noteContentEditor').focus();
  const color = highlightColors[currentHighlightIdx];
  const indicator = document.getElementById('noteHighlightIndicator');
  
  if (color === 'clear') {
    // 💡 투명(transparent) 대신 흰색(#FFFFFF)으로 덮어서 확실하게 지우기 (모바일 100% 호환)
    document.execCommand('backColor', false, '#FFFFFF');
    if (indicator) {
      indicator.style.backgroundColor = 'transparent';
      indicator.className = 'w-3 h-3 rounded-full bg-white inline-block border border-stone-300 relative after:content-["/"] after:absolute after:text-[10px] after:text-rose-400 after:-top-0.5 after:left-0.5 font-sans font-bold';
    }
  } else {
    document.execCommand('backColor', false, color);
    if (indicator) {
      indicator.style.backgroundColor = color;
      indicator.className = 'w-3 h-3 rounded-full inline-block border border-stone-300';
    }
  }
  
  currentHighlightIdx = (currentHighlightIdx + 1) % highlightColors.length;
  updateNoteToolbarState();
}

// 🎯 메모장 체크박스 헬퍼 & 엔터 시 자동 연속 생성 (모바일 한글 IME 대응)
const NOTE_CHECKBOX_CLASS = 'mx-1 rounded text-amber-500 border-stone-300 focus:ring-0 cursor-pointer inline-block align-middle';
let lastNoteCheckboxEnterTs = 0;

function createNoteCheckboxEl() {
  const chk = document.createElement('input');
  chk.type = 'checkbox';
  chk.className = NOTE_CHECKBOX_CLASS;
  return chk;
}

function findNearestNoteBlock(editor, node) {
  let cur = node && node.nodeType === 3 ? node.parentNode : node;
  while (cur && cur !== editor) {
    if (cur.nodeType === 1 && /^(DIV|P|LI|BLOCKQUOTE)$/.test(cur.tagName)) {
      return cur;
    }
    cur = cur.parentNode;
  }
  return editor;
}

function getNoteLineBoundsInBlock(block, range) {
  const kids = Array.from(block.childNodes);
  let caretIdx = kids.length;
  if (range.startContainer === block) {
    caretIdx = range.startOffset;
  } else {
    let top = range.startContainer;
    while (top && top.parentNode !== block) top = top.parentNode;
    const found = kids.indexOf(top);
    caretIdx = found === -1 ? kids.length : found;
  }

  const isLineBreakEl = (n) => {
    if (!n || n.nodeType !== 1) return false;
    return /^(BR|DIV|P|LI|UL|OL|BLOCKQUOTE|HR)$/.test(n.tagName);
  };

  let prevBreak = null;
  for (let i = Math.min(caretIdx - 1, kids.length - 1); i >= 0; i--) {
    if (isLineBreakEl(kids[i])) {
      prevBreak = kids[i];
      break;
    }
  }

  let nextBreak = null;
  const afterStart = (range.startContainer === block) ? caretIdx : caretIdx + 1;
  for (let i = Math.max(afterStart, 0); i < kids.length; i++) {
    if (isLineBreakEl(kids[i])) {
      nextBreak = kids[i];
      break;
    }
  }

  return { prevBreak, nextBreak };
}

function isNoteFragmentEmpty(frag) {
  return String(frag?.textContent || '').replace(/[\u00a0\u200b\s]/g, '') === '';
}

function trimLeadingSpacesInFrag(frag) {
  if (!frag) return;
  const walker = document.createTreeWalker(frag, NodeFilter.SHOW_TEXT, null);
  const firstText = walker.nextNode();
  if (firstText && /^[ \u00a0]+/.test(firstText.textContent)) {
    firstText.textContent = firstText.textContent.replace(/^[ \u00a0]+/, '');
  }
}

function placeNoteCaretAfter(node) {
  const sel = window.getSelection();
  if (!sel || !node) return;
  const r = document.createRange();
  if (node.nodeType === 3) r.setStart(node, node.textContent.length);
  else r.setStartAfter(node);
  r.collapse(true);
  sel.removeAllRanges();
  sel.addRange(r);
}

function placeNoteCaretStart(el) {
  const sel = window.getSelection();
  if (!sel || !el) return;
  const r = document.createRange();
  r.setStart(el, 0);
  r.collapse(true);
  sel.removeAllRanges();
  sel.addRange(r);
}

function inspectNoteCheckboxLine(editor, range) {
  const block = findNearestNoteBlock(editor, range.startContainer);
  const { prevBreak, nextBreak } = getNoteLineBoundsInBlock(block, range);

  const lineRange = document.createRange();
  if (prevBreak) lineRange.setStartAfter(prevBreak);
  else lineRange.setStart(block, 0);
  if (nextBreak) lineRange.setEndBefore(nextBreak);
  else lineRange.setEnd(block, block.childNodes.length);

  const beforeRange = document.createRange();
  if (prevBreak) beforeRange.setStartAfter(prevBreak);
  else beforeRange.setStart(block, 0);
  beforeRange.setEnd(range.startContainer, range.startOffset);

  const afterRange = document.createRange();
  afterRange.setStart(range.startContainer, range.startOffset);
  if (nextBreak) afterRange.setEndBefore(nextBreak);
  else afterRange.setEnd(block, block.childNodes.length);

  const beforeFrag = beforeRange.cloneContents();
  if (!beforeFrag.querySelector('input[type="checkbox"]')) return null;

  const lineFrag = lineRange.cloneContents();
  const isSingleLineBlock = block !== editor && !prevBreak && !nextBreak;

  return {
    block,
    prevBreak,
    nextBreak,
    isSingleLineBlock,
    isEmpty: isNoteFragmentEmpty(lineFrag),
    lineRange,
    afterRange
  };
}

function handleNoteCheckboxEnter(editor) {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return false;
  const range = sel.getRangeAt(0);
  if (!editor.contains(range.startContainer)) return false;

  const probeRange = range.cloneRange();
  const info = inspectNoteCheckboxLine(editor, probeRange);
  if (!info) return false;

  if (!range.collapsed) {
    range.deleteContents();
    range.collapse(true);
  }

  const liveInfo = inspectNoteCheckboxLine(editor, range);
  if (!liveInfo) return false;

  lastNoteCheckboxEnterTs = Date.now();

  // 빈 체크박스 줄에서 엔터 → 체크박스 해제하고 일반 빈 줄로 전환
  if (liveInfo.isEmpty) {
    if (liveInfo.isSingleLineBlock) {
      liveInfo.block.innerHTML = '<br>';
      placeNoteCaretStart(liveInfo.block);
      return true;
    }

    if (liveInfo.block === editor) {
      liveInfo.lineRange.deleteContents();
      const blankDiv = document.createElement('div');
      blankDiv.appendChild(document.createElement('br'));

      if (liveInfo.nextBreak && liveInfo.nextBreak.tagName === 'BR') {
        editor.insertBefore(blankDiv, liveInfo.nextBreak);
        liveInfo.nextBreak.remove();
        if (liveInfo.prevBreak && liveInfo.prevBreak.tagName === 'BR') liveInfo.prevBreak.remove();
      } else if (liveInfo.prevBreak && liveInfo.prevBreak.tagName === 'BR') {
        editor.insertBefore(blankDiv, liveInfo.prevBreak.nextSibling);
        liveInfo.prevBreak.remove();
      } else if (liveInfo.nextBreak) {
        editor.insertBefore(blankDiv, liveInfo.nextBreak);
      } else {
        editor.appendChild(blankDiv);
      }
      placeNoteCaretStart(blankDiv);
      return true;
    }

    // 멀티라인 블록 내부 빈 체크박스 줄
    liveInfo.lineRange.deleteContents();
    if (liveInfo.nextBreak) {
      const r = document.createRange();
      r.setStartBefore(liveInfo.nextBreak);
      r.collapse(true);
      sel.removeAllRanges();
      sel.addRange(r);
    } else {
      const endBr = document.createElement('br');
      liveInfo.block.appendChild(endBr);
      const r = document.createRange();
      r.setStartBefore(endBr);
      r.collapse(true);
      sel.removeAllRanges();
      sel.addRange(r);
    }
    return true;
  }

  // 내용이 있는 체크박스 줄에서 엔터 → 다음 줄에 체크박스 자동 생성
  const afterFrag = liveInfo.afterRange.extractContents();
  trimLeadingSpacesInFrag(afterFrag);
  const newChk = createNoteCheckboxEl();
  const spaceNode = document.createTextNode('\u00a0');

  if (liveInfo.isSingleLineBlock) {
    const newRow = document.createElement(liveInfo.block.tagName === 'P' ? 'p' : 'div');
    newRow.appendChild(newChk);
    newRow.appendChild(spaceNode);
    if (afterFrag.childNodes.length > 0) newRow.appendChild(afterFrag);
    liveInfo.block.parentNode.insertBefore(newRow, liveInfo.block.nextSibling);
    placeNoteCaretAfter(spaceNode);
    return true;
  }

  if (liveInfo.block === editor) {
    const newRow = document.createElement('div');
    newRow.appendChild(newChk);
    newRow.appendChild(spaceNode);
    if (afterFrag.childNodes.length > 0) newRow.appendChild(afterFrag);

    if (liveInfo.nextBreak) {
      editor.insertBefore(newRow, liveInfo.nextBreak);
      if (liveInfo.nextBreak.tagName === 'BR') liveInfo.nextBreak.remove();
    } else {
      liveInfo.afterRange.insertNode(newRow);
    }
    placeNoteCaretAfter(spaceNode);
    return true;
  }

  // 멀티라인 블록 내부
  const insertFrag = document.createDocumentFragment();
  const br = document.createElement('br');
  insertFrag.appendChild(br);
  insertFrag.appendChild(newChk);
  insertFrag.appendChild(spaceNode);
  if (afterFrag.childNodes.length > 0) insertFrag.appendChild(afterFrag);
  liveInfo.afterRange.insertNode(insertFrag);
  if (liveInfo.nextBreak && liveInfo.nextBreak.tagName === 'BR' && !liveInfo.nextBreak.nextSibling) {
    liveInfo.nextBreak.remove();
  }
  placeNoteCaretAfter(spaceNode);
  return true;
}

function handleNoteCheckboxInputFallback(editor) {
  if (Date.now() - lastNoteCheckboxEnterTs < 180) return;
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return;
  const range = sel.getRangeAt(0);
  if (!editor.contains(range.startContainer)) return;

  const curBlock = findNearestNoteBlock(editor, range.startContainer);

  // 케이스 1: 브라우저가 새 블록(<div>/<p>)으로 줄을 넘긴 경우
  if (curBlock !== editor) {
    if (curBlock.querySelector('input[type="checkbox"]')) return;
    const prevBlock = curBlock.previousElementSibling;
    if (!prevBlock || !editor.contains(prevBlock)) return;

    const kids = Array.from(prevBlock.childNodes);
    let endIdx = kids.length;
    while (endIdx > 0 && kids[endIdx - 1].nodeType === 1 && kids[endIdx - 1].tagName === 'BR') {
      endIdx--;
    }
    let startIdx = 0;
    for (let i = endIdx - 1; i >= 0; i--) {
      if (kids[i].nodeType === 1 && kids[i].tagName === 'BR') {
        startIdx = i + 1;
        break;
      }
    }

    const prevLineRange = document.createRange();
    prevLineRange.setStart(prevBlock, startIdx);
    prevLineRange.setEnd(prevBlock, endIdx);
    const prevFrag = prevLineRange.cloneContents();
    if (!prevFrag.querySelector('input[type="checkbox"]')) return;

    lastNoteCheckboxEnterTs = Date.now();

    if (isNoteFragmentEmpty(prevFrag)) {
      if (startIdx === 0) prevBlock.remove();
      else {
        prevLineRange.deleteContents();
        while (prevBlock.lastChild && prevBlock.lastChild.nodeType === 1 && prevBlock.lastChild.tagName === 'BR') {
          prevBlock.lastChild.remove();
        }
      }
      return;
    }

    const newChk = createNoteCheckboxEl();
    const spaceNode = document.createTextNode('\u00a0');
    const firstChild = curBlock.firstChild;
    if (firstChild && firstChild.nodeType === 3 && /^[ \u00a0]+/.test(firstChild.textContent)) {
      firstChild.textContent = firstChild.textContent.replace(/^[ \u00a0]+/, '');
    }
    curBlock.insertBefore(spaceNode, curBlock.firstChild);
    curBlock.insertBefore(newChk, spaceNode);
    if (curBlock.childNodes.length === 3 && curBlock.lastChild.nodeType === 1 && curBlock.lastChild.tagName === 'BR') {
      curBlock.lastChild.remove();
    }
    placeNoteCaretAfter(spaceNode);
    return;
  }

  // 케이스 2: editor 안에서 <br>로 줄을 넘긴 경우
  const { prevBreak, nextBreak } = getNoteLineBoundsInBlock(editor, range);
  if (!prevBreak || prevBreak.tagName !== 'BR') return;

  const curLineRange = document.createRange();
  curLineRange.setStartAfter(prevBreak);
  if (nextBreak) curLineRange.setEndBefore(nextBreak);
  else curLineRange.setEnd(editor, editor.childNodes.length);
  if (curLineRange.cloneContents().querySelector('input[type="checkbox"]')) return;

  const kids = Array.from(editor.childNodes);
  const brIdx = kids.indexOf(prevBreak);
  let prevLineStartEl = null;
  for (let i = brIdx - 1; i >= 0; i--) {
    if (kids[i].nodeType === 1 && /^(BR|DIV|P|LI|BLOCKQUOTE|HR)$/.test(kids[i].tagName)) {
      prevLineStartEl = kids[i];
      break;
    }
  }

  const prevLineRange = document.createRange();
  if (prevLineStartEl) prevLineRange.setStartAfter(prevLineStartEl);
  else prevLineRange.setStart(editor, 0);
  prevLineRange.setEndBefore(prevBreak);

  const prevFrag = prevLineRange.cloneContents();
  if (!prevFrag.querySelector('input[type="checkbox"]')) return;

  lastNoteCheckboxEnterTs = Date.now();

  if (isNoteFragmentEmpty(prevFrag)) {
    prevLineRange.deleteContents();
    prevBreak.remove();
    return;
  }

  const newChk = createNoteCheckboxEl();
  const spaceNode = document.createTextNode('\u00a0');
  const insertFrag = document.createDocumentFragment();
  insertFrag.appendChild(newChk);
  insertFrag.appendChild(spaceNode);
  range.insertNode(insertFrag);
  placeNoteCaretAfter(spaceNode);
}

// 🎯 커서 움직임·클릭·체크박스 엔터·체크 상태 저장 이벤트 연결
document.addEventListener('DOMContentLoaded', () => {
  const editor = document.getElementById('noteContentEditor');
  if (!editor || editor.dataset.mlNoteCheckBound === '1') return;
  editor.dataset.mlNoteCheckBound = '1';

  editor.addEventListener('keyup', updateNoteToolbarState);
  editor.addEventListener('mouseup', updateNoteToolbarState);
  editor.addEventListener('click', updateNoteToolbarState);

  editor.addEventListener('change', (e) => {
    if (e.target && e.target.matches('input[type="checkbox"]')) {
      if (e.target.checked) e.target.setAttribute('checked', 'checked');
      else e.target.removeAttribute('checked');
    }
  });

  editor.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.isComposing || e.keyCode === 229) return;
    if (handleNoteCheckboxEnter(editor)) {
      e.preventDefault();
      updateNoteToolbarState();
    }
  });

  editor.addEventListener('beforeinput', (e) => {
    if (e.inputType !== 'insertParagraph' || e.isComposing) return;
    if (e.cancelable && handleNoteCheckboxEnter(editor)) {
      e.preventDefault();
      updateNoteToolbarState();
    }
  });

  editor.addEventListener('input', (e) => {
    if (e.inputType === 'insertParagraph') {
      handleNoteCheckboxInputFallback(editor);
      updateNoteToolbarState();
    }
  });
});

function insertNoteBullet() {
  document.getElementById('noteContentEditor').focus();
  document.execCommand('insertText', false, '• ');
}

function insertNoteCheckbox() {
  document.getElementById('noteContentEditor').focus();
  document.execCommand('insertHTML', false, `<input type="checkbox" class="${NOTE_CHECKBOX_CLASS}"> &nbsp;`);
}

function insertNoteQuickData(type) {
  const now = new Date();
  document.getElementById('noteContentEditor').focus();
  let text = type === 'date' ? `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,'0')}.${String(now.getDate()).padStart(2,'0')} ` 
                             : `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')} `;
  document.execCommand('insertText', false, text);
}

// 📝 메모 저장 및 관리 로직
function openNoteEditorModal(id = null) {
  const modal = document.getElementById('noteEditorModal');
  const titleInp = document.getElementById('noteTitleInput');
  const folderSel = document.getElementById('noteFolderSelect');
  const editor = document.getElementById('noteContentEditor');
  const idInp = document.getElementById('editingNoteId');
  const modLabel = document.getElementById('noteLastModifiedLabel');
  const delBtn = document.getElementById('noteDeleteBtn');

  if (id) {
    const data = getNotesData();
    const note = data.notes.find(n => n.id === id);
    if (note) {
      idInp.value = id;
      titleInp.value = note.title;
      folderSel.value = note.folder || '미분류';
      editor.innerHTML = note.content;
      modLabel.innerText = note.updatedAt;
      delBtn.classList.remove('hidden');
    }
  } else {
    idInp.value = '';
    titleInp.value = '';
    folderSel.value = currentNoteFolderFilter === '전체' ? '미분류' : currentNoteFolderFilter;
    editor.innerHTML = '';
    const now = new Date();
    modLabel.innerText = `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,'0')}.${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    delBtn.classList.add('hidden');
  }
  modal.classList.remove('hidden');
}

function closeNoteEditorModal() { document.getElementById('noteEditorModal').classList.add('hidden'); }

function saveNote() {
  const idInp = document.getElementById('editingNoteId').value;
  const title = document.getElementById('noteTitleInput').value.trim();
  const folder = document.getElementById('noteFolderSelect').value;
  const content = document.getElementById('noteContentEditor').innerHTML;
  
  if (!title && !document.getElementById('noteContentEditor').textContent.trim()) { 
    return alert('메모 내용을 입력해주세요.'); 
  }

  const data = getNotesData();
  const now = new Date();
  const timeStr = `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,'0')}.${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

  if (idInp) {
    const idx = data.notes.findIndex(n => String(n.id) === String(idInp));
    if (idx > -1) {
      data.notes[idx].title = title || '제목 없음';
      data.notes[idx].folder = folder;
      data.notes[idx].content = content;
      data.notes[idx].updatedAt = timeStr;
    }
  } else {
    data.notes.push({ id: Date.now(), title: title || '제목 없음', folder, content, createdAt: timeStr, updatedAt: timeStr });
  }

  saveNotesData(data);
  closeNoteEditorModal();
}

function deleteCurrentNote() {
  if (!confirm('이 메모를 영구 삭제할까요?')) return;
  const id = document.getElementById('editingNoteId').value;
  const data = getNotesData();
  data.notes = data.notes.filter(n => String(n.id) !== String(id));
  saveNotesData(data);
  closeNoteEditorModal();
}

function renderNoteCards() {
  const container = document.getElementById('noteCardsContainer');
  const searchInp = document.getElementById('noteSearchInput');
  if (!container) return;

  const data = getNotesData();
  let notes = data.notes || [];
  notes.sort((a, b) => b.id - a.id);

  if (currentNoteFolderFilter !== '전체') notes = notes.filter(n => n.folder === currentNoteFolderFilter);
  if (searchInp && searchInp.value.trim()) {
    const q = searchInp.value.trim().toLowerCase();
    notes = notes.filter(n => (n.title && n.title.toLowerCase().includes(q)) || (n.content && n.content.toLowerCase().includes(q)));
  }

  if (notes.length === 0) {
    container.innerHTML = `<div class="col-span-full py-10 text-center text-stone-300 text-xs border border-dashed border-stone-200 rounded-xl">등록된 메모가 없어요 📝</div>`;
    return;
  }

  container.innerHTML = notes.map(n => {
    const tmp = document.createElement('div');
    tmp.innerHTML = n.content;
    const plainText = tmp.textContent || tmp.innerText || '';
    const preview = plainText.length > 40 ? plainText.substring(0, 40) + '...' : plainText;

    return `
      <div onclick="openNoteEditorModal(${n.id})" class="p-3 bg-white border border-stone-200 rounded-xl hover:border-amber-300 hover:shadow-md transition-all cursor-pointer flex flex-col h-32 group">
        <div class="flex items-center justify-between mb-2 gap-2">
          <h4 class="font-bold text-stone-800 text-xs truncate flex-1 group-hover:text-amber-800 transition-colors">${n.title}</h4>
          <span class="text-[9px] bg-stone-100 text-stone-500 px-1.5 py-0.5 rounded font-medium border border-stone-200 shrink-0">${n.folder}</span>
        </div>
        <p class="text-[11px] text-stone-500 flex-1 overflow-hidden leading-relaxed break-all">${preview}</p>
        <div class="text-[9px] text-stone-300 mt-2 pt-2 border-t border-stone-100 shrink-0 font-mono text-right">${n.updatedAt}</div>
      </div>
    `;
  }).join('');
}

// ==========================================
// 💸 가계부 스마트 업그레이드 (타임라인, 동기화, 세부예산, 배너 연동)
// ==========================================

// ---------------------------------------------------
// 1. 배너 색상 업데이트 (고정지출 = 에메랄드 초록)
// ---------------------------------------------------
function updateTodaySpecialBanner() {
  const banner = document.getElementById('todaySpecialEventBanner');
  const textEl = document.getElementById('todaySpecialEventText');
  if (!banner || !textEl) return;

  const events = typeof getCalendarEvents === 'function' ? getCalendarEvents() : [];
  const d = new Date(currentDate);
  const dayOfWeek = d.getDay();
  const dayNum = d.getDate();
  const lastDayOfMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();

  const hitEvents = events.filter(e => {
    if (e.skippedDates && e.skippedDates.includes(currentDate)) return false;
    if (e.isRepeat) return e.repeatDays && e.repeatDays.includes(dayOfWeek);
    return currentDate >= e.start && currentDate <= e.end;
  });

  const tickets = (typeof getTicketsLocal === 'function' ? getTicketsLocal() : []).filter(t => t.date === currentDate);
  const anniversaries = JSON.parse(localStorage.getItem('mingle_anniversaries') || '[]');
  const parts = currentDate.split('-');
  const m = parseInt(parts[1], 10);
  const dStr = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;
  const mStr = m < 10 ? `0${m}` : `${m}`;

  const hitAnniv = anniversaries.filter(a => {
    if (!a.date) return false;
    const aParts = a.date.replace(/\./g, '-').split('-');
    return parseInt(aParts[aParts.length - 2], 10) === m && parseInt(aParts[aParts.length - 1], 10) === dayNum;
  });

  let holidayName = (typeof KR_HOLIDAYS !== 'undefined') ? (KR_HOLIDAYS[`${mStr}-${dStr}`] || KR_HOLIDAYS[currentDate] || '') : '';
  const completedTickets = JSON.parse(localStorage.getItem('mingle_completed_tickets') || '[]').map(String);
  const fixedExpenses = JSON.parse(localStorage.getItem('mingle_fixed_expenses') || '[]');

  const blocks = [];

  if (holidayName) blocks.push(`<div class="flex items-center gap-1.5 bg-rose-50/80 border border-rose-200/80 px-2.5 py-1 rounded-xl text-[11px] text-rose-800 font-bold shadow-2xs"><span>🇰🇷</span><span>${holidayName}</span></div>`);
  hitAnniv.forEach(a => {
    const catIcon = a.category === '기념일' ? '💖' : (a.category === '이벤트' ? '🎉' : '🎂');
    blocks.push(`<div class="flex items-center gap-1.5 bg-pink-50/80 border border-pink-200 px-2.5 py-1 rounded-xl text-[11px] text-pink-900 font-bold shadow-2xs"><span>${catIcon}</span><span class="truncate">${a.name}</span></div>`);
  });

  hitEvents.forEach(e => {
    const catMeta = (typeof EVENT_CATEGORIES !== 'undefined' ? EVENT_CATEGORIES.find(c => c.key === e.category) : null) || { icon: '🗓️' };
    const timeStr = e.startTime ? ` · ${e.startTime}${e.endTime ? '~' + e.endTime : ''}` : '';
    blocks.push(`<div class="flex items-center gap-1.5 bg-stone-50 border border-stone-200 px-2.5 py-1 rounded-xl text-[11px] text-stone-700 font-bold shadow-2xs"><span>${catMeta.icon}</span><span class="truncate">${e.title}${timeStr}</span></div>`);
  });

  const pureIcons = { bus: '🚌', train: '🚆', flight: '✈️' };
  tickets.forEach(t => {
    const isDone = completedTickets.includes(String(t.id));
    const icon = pureIcons[t.type] || '🎫';
    const cardStyle = isDone ? 'bg-stone-100/80 border-stone-200 text-stone-400 opacity-60' : 'bg-sky-50/70 border-sky-200 text-stone-700';
    blocks.push(`
      <div class="flex items-center justify-between gap-2 border px-2.5 py-1.5 rounded-xl text-[11px] transition-all ${cardStyle}">
        <div class="flex items-center gap-1.5 min-w-0 flex-1"><span class="shrink-0">${icon}</span><span class="font-bold truncate ${isDone ? 'line-through text-stone-400' : ''}">${t.time ? t.time+' ' : ''}${t.depart||''} → ${t.arrive||''}</span></div>
        <button onclick="toggleTicketComplete('${t.id}'); event.stopPropagation();" class="shrink-0 text-[10px] px-2 py-0.5 rounded-full font-bold ${isDone ? 'bg-stone-200 text-stone-500' : 'bg-sky-500 text-white'}">${isDone ? '완료됨 ↩' : '탑승완료 ✓'}</button>
      </div>
    `);
  });

  // 🔔 고정지출 당일 알림 (에메랄드 초록색 테마로 완벽 분리!)
  fixedExpenses.forEach(f => {
    if ((f.day === 'last' && dayNum === lastDayOfMonth) || parseInt(f.day, 10) === dayNum) {
      blocks.push(`
        <div class="flex items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 rounded-xl text-[11px] text-emerald-800 transition-all shadow-2xs">
          <div class="flex items-center gap-1.5 min-w-0 flex-1">
            <span class="shrink-0">💸</span>
            <span class="font-bold truncate">고정지출: ${f.title}</span>
          </div>
          <span class="font-mono font-bold shrink-0">${Number(f.amount).toLocaleString()}원</span>
        </div>
      `);
    }
  });

  if (blocks.length === 0) {
    banner.classList.add('hidden');
    return;
  }
  banner.classList.remove('hidden');
  banner.className = 'w-full space-y-1.5 mb-2';
  textEl.className = 'flex flex-col gap-1.5 w-full';
  textEl.innerHTML = blocks.join('');
}

// ---------------------------------------------------
// 2. 가계부 탭 4개 전환 (전체 리스트 탭 연결!)
// ---------------------------------------------------
function switchAccountBookTab(tab) {
  const vCal = document.getElementById('abViewCalendar');
  const vList = document.getElementById('abViewList'); // 전체 타임라인 뷰
  const vBud = document.getElementById('abViewBudget');
  const vFix = document.getElementById('abViewFixed');
  
  const bCal = document.getElementById('abTabBtnCalendar');
  const bList = document.getElementById('abTabBtnList');
  const bBud = document.getElementById('abTabBtnBudget');
  const bFix = document.getElementById('abTabBtnFixed');

  // 모든 화면 숨기고 탭 스타일 초기화
  [vCal, vList, vBud, vFix].forEach(el => el && el.classList.add('hidden'));
  [bCal, bList, bBud, bFix].forEach(el => {
    if (el) el.className = 'flex-1 py-1.5 rounded-lg text-stone-500 hover:text-stone-700 font-medium transition flex items-center justify-center gap-1 text-[11px]';
  });

  const activeBtnClass = 'flex-1 py-1.5 rounded-lg bg-white text-stone-800 shadow-2xs font-bold transition flex items-center justify-center gap-1 text-[11px]';

  // 누른 탭만 켜기
  if (tab === 'calendar') {
    if (vCal) vCal.classList.remove('hidden');
    if (bCal) bCal.className = activeBtnClass;
    renderAccountBookCalendar();
  } else if (tab === 'list') {
    if (vList) vList.classList.remove('hidden');
    if (bList) bList.className = activeBtnClass;
    renderBudgetDashboard(); // 타임라인 리스트 불러오기!
  } else if (tab === 'budget') {
    if (vBud) vBud.classList.remove('hidden');
    if (bBud) bBud.className = activeBtnClass;
    renderAccountBookBudget();
  } else if (tab === 'fixed') {
    if (vFix) vFix.classList.remove('hidden');
    if (bFix) bFix.className = activeBtnClass;
    renderAccountBookFixed();
  }
}

// ---------------------------------------------------
// 2. 월간 타임라인 뷰 & 파이어베이스 전체 동기화 로직
// ---------------------------------------------------
let budgetListYear = new Date().getFullYear();
let budgetListMonth = new Date().getMonth() + 1;

function changeBudgetListMonth(delta) {
  budgetListMonth += delta;
  if (budgetListMonth < 1) { budgetListMonth = 12; budgetListYear--; } 
  else if (budgetListMonth > 12) { budgetListMonth = 1; budgetListYear++; }
  renderBudgetDashboard();
  syncMonthlyExpensesFromFirebase(budgetListYear, budgetListMonth); // ☁️ 이동할 때마다 과거 데이터 싹 긁어오기
}

function syncMonthlyExpensesFromFirebase(year, month) {
  if (!db) return;
  const prefix = `${year}-${String(month).padStart(2, '0')}`;
  const start = `${prefix}-01`;
  const end = `${prefix}-31`;
  
  db.collection('diary_days')
    .where(firebase.firestore.FieldPath.documentId(), '>=', start)
    .where(firebase.firestore.FieldPath.documentId(), '<=', end)
    .get().then(snapshot => {
      let updated = false;
      snapshot.forEach(doc => {
        const data = doc.data();
        if (data.expenses && data.expenses.length > 0) {
          const localKey = 'mingle_day_' + doc.id;
          const localData = JSON.parse(localStorage.getItem(localKey) || '{}');
          localData.expenses = data.expenses;
          localStorage.setItem(localKey, JSON.stringify(localData));
          updated = true;
        }
      });
      if (updated) {
        renderBudgetDashboard();
        if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
        if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();
      }
    }).catch(console.error);
}

// 🗓️ 타임라인으로 전체 목록 렌더링
function renderBudgetDashboard() {
  const container = document.getElementById('budgetList');
  if (!container) return;

  const y = budgetListYear;
  const m = budgetListMonth;
  const prefix = `mingle_day_${y}-${String(m).padStart(2, '0')}`;
  
  let allItems = [];
  let monthTotalSum = 0;

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(prefix)) {
      const dayData = JSON.parse(localStorage.getItem(key) || '{}');
      if (dayData.expenses) {
        dayData.expenses.forEach(e => {
          allItems.push({ ...e, _date: key.replace('mingle_day_', '') });
          monthTotalSum += Number(e.amount) || 0;
        });
      }
    }
  }
  
  // 최신 날짜, 시간 순 정렬
  allItems.sort((a, b) => {
    const dateA = a.date || a._date;
    const dateB = b.date || b._date;
    if (dateB !== dateA) return dateB.localeCompare(dateA);
    return (b.time || '').localeCompare(a.time || '');
  });

  // 네비게이션 헤더 및 총 지출 요약
  let html = `
    <div class="flex items-center justify-between bg-white border border-stone-200 rounded-xl p-2.5 mb-2 shadow-2xs">
      <button onclick="changeBudgetListMonth(-1)" class="p-1 px-3 text-stone-400 hover:text-stone-700 font-bold bg-stone-50 rounded-lg">◀</button>
      <div class="text-center">
        <div class="font-bold text-stone-800 text-sm">${y}년 ${m}월</div>
        <div class="text-[11px] text-rose-600 font-bold font-mono">총 -${monthTotalSum.toLocaleString()}원</div>
      </div>
      <button onclick="changeBudgetListMonth(1)" class="p-1 px-3 text-stone-400 hover:text-stone-700 font-bold bg-stone-50 rounded-lg">▶</button>
    </div>
  `;

  if (allItems.length === 0) {
    html += `<div class="bg-stone-50 rounded-xl p-6 text-center text-stone-400 text-xs border border-stone-200 mt-2"><p>${m}월 지출 내역이 없어요 🌿</p></div>`;
  } else {
    html += `<div class="space-y-2 mt-2">`;
    let lastDate = '';
    allItems.forEach(item => {
      const itemDate = item.date || item._date;
      if (lastDate !== itemDate) {
        const parts = itemDate.split('-');
        html += `<div class="text-[10px] font-bold text-stone-500 mt-4 mb-1 pl-1">${parseInt(parts[1])}월 ${parseInt(parts[2])}일</div>`;
        lastDate = itemDate;
      }
      
      const rawCat = item.category || item.subCategory || '';
      const displaySubCat = rawCat.includes('/') ? rawCat.split('/').pop().trim() : (rawCat || '기타');
      const itemIdx = getExpenseIndexForEdit(itemDate, item.id);

      html += `
        <div onclick="openEditAccountBookExpenseModal('${itemDate}', ${itemIdx})" class="p-3 rounded-xl bg-white border border-stone-200 flex items-center justify-between text-xs cursor-pointer hover:border-amber-300 transition shadow-2xs">
          <div class="min-w-0 pr-2 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-bold text-stone-800">${item.memo || item.title || '지출'}</span>
              <span class="text-[9px] bg-amber-50 text-amber-800 px-1.5 py-0.2 rounded font-semibold border border-amber-200/50">${displaySubCat}</span>
              <span class="text-[9px] text-stone-400 border border-stone-200 px-1 rounded">${item.payMethod || item.payment || ''}</span>
            </div>
            <div class="text-[10px] text-stone-400 mt-0.5 font-mono">${item.time || ''}</div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="font-bold font-mono text-rose-700">-${parseFloat(item.amount || 0).toLocaleString()}원</span>
            <button type="button" onclick="event.stopPropagation(); deleteAccountBookExpenseEntry('${itemDate}', ${itemIdx})" class="text-stone-300 hover:text-rose-500 text-sm px-1 font-bold">✕</button>
          </div>
        </div>
      `;
    });
    html += `</div>`;
  }
  container.innerHTML = html;
}

function getExpenseIndexForEdit(dateStr, expId) {
  const dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateStr) || '{}');
  if (!dayData.expenses) return -1;
  return dayData.expenses.findIndex(e => String(e.id) === String(expId));
}

// ---------------------------------------------------
// 3. 세부 예산 그룹 관리 (생활비, 가족비 등) 
// ---------------------------------------------------
function getBudgetGroups() {
  const defaultGroups = [
    { id: 'g1', name: '생활비 (식비/생활)', amount: 500000, mainCats: ['식비', '생활비'] },
    { id: 'g2', name: '취미/여가 (쇼핑/문화)', amount: 200000, mainCats: ['쇼핑', '문화/여가'] }
  ];
  return JSON.parse(localStorage.getItem('mingle_budget_groups') || JSON.stringify(defaultGroups));
}

function saveBudgetGroups(groups) {
  localStorage.setItem('mingle_budget_groups', JSON.stringify(groups));
  renderAccountBookBudget();
  if (db) db.collection('account_book_settings').doc('master').set({ budgetGroups: groups }, { merge: true }).catch(console.error);
}

function renderAccountBookBudget() {
  const y = window.abCurrentYear;
  const m = window.abCurrentMonth;
  const monthData = getMonthExpensesData(y, m); // 7.js에 있는 월 총합 데이터 긁어오는 함수

  const budgetTotal = parseInt(localStorage.getItem('mingle_monthly_budget_target') || '1000000', 10);
  const totalAmtEl = document.getElementById('abTotalBudgetAmount');
  const remainEl = document.getElementById('abRemainingBudgetLabel');
  const barEl = document.getElementById('abBudgetProgressBar');

  if (totalAmtEl) totalAmtEl.innerText = `${budgetTotal.toLocaleString()}원`;
  const remain = budgetTotal - monthData.monthTotal;
  
  if (remainEl) {
    if (remain >= 0) {
      remainEl.className = 'text-xs font-semibold text-emerald-700';
      remainEl.innerText = `총 잔여: ${remain.toLocaleString()}원`;
    } else {
      remainEl.className = 'text-xs font-semibold text-rose-600';
      remainEl.innerText = `총 초과: ${Math.abs(remain).toLocaleString()}원!`;
    }
  }

  if (barEl) {
    const pct = Math.min(100, Math.round((monthData.monthTotal / budgetTotal) * 100));
    barEl.style.width = `${pct}%`;
    barEl.className = pct > 90 ? 'bg-rose-500 h-2 rounded-full transition-all duration-300' : 'bg-amber-500 h-2 rounded-full transition-all duration-300';
  }

  // 세부 예산 렌더링
  const catListEl = document.getElementById('abCategoryBudgetList');
  if (!catListEl) return;
  
  const groups = getBudgetGroups();
  let html = `<div class="flex justify-between items-end mb-2"><span class="text-xs font-bold text-stone-600">세부 예산 그룹</span> <button onclick="alert('세부 예산 관리는 곧 HTML 업데이트 시 추가될 예정이에요! 조금만 기다려줘 칭구야!')" class="text-[10px] text-stone-400 border border-stone-200 px-2 py-0.5 rounded-lg hover:bg-stone-50">⚙️ 그룹 관리</button></div>`;

  groups.forEach(g => {
    // 해당 그룹에 속한 대분류들의 지출 합산
    let spent = 0;
    g.mainCats.forEach(cat => {
      spent += (monthData.catTotals[cat] || 0);
    });
    
    const pct = g.amount > 0 ? Math.round((spent / g.amount) * 100) : 0;
    const isOver = spent > g.amount;
    const barColor = isOver ? 'bg-rose-500' : (pct > 80 ? 'bg-orange-400' : 'bg-emerald-400');

    html += `
      <div class="bg-stone-50 border border-stone-200/60 p-2.5 rounded-xl space-y-1.5 mb-2 shadow-2xs">
        <div class="flex justify-between items-center text-xs">
          <span class="font-bold text-stone-700 flex items-center gap-1">🎯 ${g.name} <span class="text-[9px] font-normal text-stone-400">(${g.mainCats.join(', ')})</span></span>
        </div>
        <div class="flex justify-between items-center text-[10px]">
          <span class="text-stone-500">예산: ${g.amount.toLocaleString()}원</span>
          <span class="font-mono font-bold ${isOver ? 'text-rose-600' : 'text-stone-800'}">${spent.toLocaleString()}원 (${pct}%)</span>
        </div>
        <div class="w-full bg-stone-200 rounded-full h-1.5 overflow-hidden">
          <div class="${barColor} h-1.5 rounded-full transition-all" style="width: ${Math.min(100, pct)}%"></div>
        </div>
      </div>
    `;
  });
  
  catListEl.innerHTML = html;
}

// ---------------------------------------------------
// 4. 서랍 탭 열릴 때 동기화 훅 추가
// ---------------------------------------------------
const originalSetDrawerSubTab = typeof setDrawerSubTab === 'function' ? setDrawerSubTab : function(){};
setDrawerSubTab = function(type) {
  originalSetDrawerSubTab(type);
  if (type === 'budget') {
    // 가계부 열 때 현재 월 최신화
    syncMonthlyExpensesFromFirebase(budgetListYear, budgetListMonth);
  }
};

// ==========================================
// 🎯 세부 예산 그룹 관리자 (모달 로직 & 렌더링 덮어쓰기)
// ==========================================

function openBudgetGroupManageModal() {
  document.getElementById('modalBudgetGroupManage').classList.remove('hidden');
  renderBudgetGroupManageList();
  
  // 가계부에 등록된 '대분류' 목록 불러와서 체크박스로 뿌려주기
  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const mainCats = Object.keys(cats);
  const container = document.getElementById('newBgCatsContainer');
  if (container) {
    container.innerHTML = mainCats.map(c => `
      <label class="flex items-center gap-1 text-[11px] text-stone-700 bg-stone-50 px-1.5 py-1 rounded border border-stone-100 cursor-pointer hover:bg-stone-100 transition">
        <input type="checkbox" value="${c}" class="new-bg-cat-chk rounded text-amber-500 focus:ring-0 w-3 h-3 border-stone-300">
        <span>${c}</span>
      </label>
    `).join('');
  }
}

function closeBudgetGroupManageModal() {
  document.getElementById('modalBudgetGroupManage').classList.add('hidden');
  document.getElementById('newBgName').value = '';
  document.getElementById('newBgAmount').value = '';
}

function renderBudgetGroupManageList() {
  const container = document.getElementById('budgetGroupManageList');
  if (!container) return;
  const groups = typeof getBudgetGroups === 'function' ? getBudgetGroups() : [];
  
  if (groups.length === 0) {
    container.innerHTML = '<p class="text-[11px] text-stone-400 text-center py-3 bg-stone-50 rounded-xl border border-stone-100 border-dashed">등록된 그룹이 없어요.</p>';
    return;
  }

  container.innerHTML = groups.map(g => `
    <div class="flex items-center justify-between p-2.5 rounded-xl border border-stone-200 bg-white shadow-2xs">
      <div class="flex-1 min-w-0 pr-2">
        <div class="font-bold text-stone-800 text-xs truncate">${g.name}</div>
        <div class="text-[10px] text-stone-500 mt-0.5 truncate">${g.mainCats.join(', ')}</div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <span class="font-mono font-bold text-amber-700 text-xs">${Number(g.amount).toLocaleString()}원</span>
        <button onclick="deleteBudgetGroup('${g.id}')" class="text-stone-300 hover:text-rose-500 text-sm font-bold px-1.5 transition">✕</button>
      </div>
    </div>
  `).join('');
}

function addNewBudgetGroup() {
  const name = document.getElementById('newBgName').value.trim();
  const amount = parseInt(document.getElementById('newBgAmount').value, 10);
  const chks = document.querySelectorAll('.new-bg-cat-chk:checked');
  const selectedCats = Array.from(chks).map(chk => chk.value);

  if (!name) return alert('그룹 이름을 입력해주세요!');
  if (isNaN(amount) || amount <= 0) return alert('예산을 올바르게 입력해주세요!');
  if (selectedCats.length === 0) return alert('포함할 대분류를 1개 이상 체크해주세요!');

  const groups = typeof getBudgetGroups === 'function' ? getBudgetGroups() : [];
  groups.push({
    id: 'bg_' + Date.now(),
    name,
    amount,
    mainCats: selectedCats
  });

  if (typeof saveBudgetGroups === 'function') saveBudgetGroups(groups);
  renderBudgetGroupManageList();
  
  document.getElementById('newBgName').value = '';
  document.getElementById('newBgAmount').value = '';
  document.querySelectorAll('.new-bg-cat-chk').forEach(chk => chk.checked = false);
}

function deleteBudgetGroup(id) {
  if (!confirm('이 예산 그룹을 삭제할까요?\n(그룹만 삭제될 뿐, 기존 지출 내역은 지워지지 않아요!)')) return;
  let groups = typeof getBudgetGroups === 'function' ? getBudgetGroups() : [];
  groups = groups.filter(g => g.id !== id);
  if (typeof saveBudgetGroups === 'function') saveBudgetGroups(groups);
  renderBudgetGroupManageList();
}

// ---------------------------------------------------
// ⚙️ "준비 중" 알림 제거하고 진짜 모달 띄우도록 화면 업데이트!
// ---------------------------------------------------
function renderAccountBookBudget() {
  const y = window.abCurrentYear || new Date().getFullYear();
  const m = window.abCurrentMonth || (new Date().getMonth() + 1);
  const monthData = getMonthExpensesData(y, m);

  const budgetTotal = parseInt(localStorage.getItem('mingle_monthly_budget_target') || '1000000', 10);
  const totalAmtEl = document.getElementById('abTotalBudgetAmount');
  const remainEl = document.getElementById('abRemainingBudgetLabel');
  const barEl = document.getElementById('abBudgetProgressBar');

  if (totalAmtEl) totalAmtEl.innerText = `${budgetTotal.toLocaleString()}원`;
  const remain = budgetTotal - monthData.monthTotal;
  
  if (remainEl) {
    if (remain >= 0) {
      remainEl.className = 'text-xs font-semibold text-emerald-700';
      remainEl.innerText = `총 잔여: ${remain.toLocaleString()}원`;
    } else {
      remainEl.className = 'text-xs font-semibold text-rose-600';
      remainEl.innerText = `총 초과: ${Math.abs(remain).toLocaleString()}원!`;
    }
  }

  if (barEl) {
    const pct = Math.min(100, Math.round((monthData.monthTotal / budgetTotal) * 100));
    barEl.style.width = `${pct}%`;
    barEl.className = pct > 90 ? 'bg-rose-500 h-2 rounded-full transition-all duration-300' : 'bg-amber-500 h-2 rounded-full transition-all duration-300';
  }

  const catListEl = document.getElementById('abCategoryBudgetList');
  if (!catListEl) return;
  
  const groups = typeof getBudgetGroups === 'function' ? getBudgetGroups() : [];
  
  // 버튼 클릭 시 찐 모달 오픈 연결!
  let html = `<div class="flex justify-between items-end mb-2"><span class="text-xs font-bold text-stone-600">세부 예산 그룹</span> <button onclick="openBudgetGroupManageModal()" class="text-[10px] text-stone-500 border border-stone-200 bg-white shadow-2xs px-2 py-1 rounded-lg hover:bg-stone-50 font-bold transition">⚙️ 그룹 관리</button></div>`;

  if (groups.length === 0) {
     html += `<div class="p-4 text-center bg-stone-50 border border-stone-200 border-dashed rounded-xl text-xs text-stone-400">우측 상단 <b>그룹 관리</b>를 눌러<br>생활비, 반려케어 등 세부 예산을 설정해보세요!</div>`;
  } else {
      groups.forEach(g => {
        let spent = 0;
        g.mainCats.forEach(cat => {
          spent += (monthData.catTotals[cat] || 0);
        });
        
        const pct = g.amount > 0 ? Math.round((spent / g.amount) * 100) : 0;
        const isOver = spent > g.amount;
        const barColor = isOver ? 'bg-rose-500' : (pct > 80 ? 'bg-orange-400' : 'bg-emerald-400');

        html += `
          <div class="bg-stone-50 border border-stone-200/60 p-2.5 rounded-xl space-y-1.5 mb-2 shadow-2xs">
            <div class="flex justify-between items-center text-xs">
              <span class="font-bold text-stone-700 flex items-center gap-1">🎯 ${g.name} <span class="text-[9px] font-normal text-stone-400">(${g.mainCats.join(', ')})</span></span>
            </div>
            <div class="flex justify-between items-center text-[10px]">
              <span class="text-stone-500">예산: ${Number(g.amount).toLocaleString()}원</span>
              <span class="font-mono font-bold ${isOver ? 'text-rose-600' : 'text-stone-800'}">${spent.toLocaleString()}원 (${pct}%)</span>
            </div>
            <div class="w-full bg-stone-200 rounded-full h-1.5 overflow-hidden">
              <div class="${barColor} h-1.5 rounded-full transition-all" style="width: ${Math.min(100, pct)}%"></div>
            </div>
          </div>
        `;
      });
  }
  
  catListEl.innerHTML = html;
}

// ==========================================
// 🛠️ 가계부 치명적 버그 수정 & 시간 자동 포맷 & 지출 통계 추가
// ==========================================

// 1. 위젯(메인화면) 카테고리 즉시 갱신
function refreshExpenseWidgetDropdowns() {
  const mainSel = document.getElementById('expenseMainCatSelect');
  const subSel = document.getElementById('expenseSubCatSelect');
  if (!mainSel || !subSel) return;
  
  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const mainKeys = Object.keys(cats);
  
  const currentMain = mainSel.value || mainKeys[0];
  mainSel.innerHTML = mainKeys.map(k => `<option value="${k}">${k}</option>`).join('');
  if (mainKeys.includes(currentMain)) mainSel.value = currentMain;

  const subKeys = cats[mainSel.value] || ['기타'];
  const currentSub = subSel.value;
  subSel.innerHTML = subKeys.map(k => `<option value="${k}">${k}</option>`).join('');
  if (subKeys.includes(currentSub)) subSel.value = currentSub;
}

const originalSaveStoredCategories = typeof saveStoredCategories === 'function' ? saveStoredCategories : function(){};
saveStoredCategories = function(cats) {
  originalSaveStoredCategories(cats);
  refreshExpenseWidgetDropdowns();
};

function onExpenseMainCatChange() {
  const mainSel = document.getElementById('expenseMainCatSelect');
  const subSel = document.getElementById('expenseSubCatSelect');
  if (!mainSel || !subSel) return;
  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const subKeys = cats[mainSel.value] || ['기타'];
  subSel.innerHTML = subKeys.map(k => `<option value="${k}">${k}</option>`).join('');
}


// 2. 가계부 서랍 지출 추가 모달 (스마트 시간 포맷터 적용!)
function openAddAccountBookExpenseModal(defaultDate) {
  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const mainCats = Object.keys(cats);
  const defaultMain = mainCats[0] || '식비';
  const defaultSubs = cats[defaultMain] || ['식재료'];
  const payMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : ['현금', '카드', '계좌이체', '간편결제'];

  const now = new Date();
  const curTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  let modalEl = document.getElementById('modalAbExpenseAdd');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalAbExpenseAdd';
    document.body.appendChild(modalEl);
  }

  modalEl.className = 'fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>➕</span> 가계부 지출 추가</h3>
        <button type="button" onclick="document.getElementById('modalAbExpenseAdd').remove()" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>
      <div class="space-y-2.5 text-xs">
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label><input type="date" id="addAbExpDate" value="${defaultDate}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
          <input type="text" id="addAbExpTime" value="${curTime}" onkeyup="formatSmartTimeInput(this)" maxlength="5" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs"></div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label><select id="addAbExpMainCat" onchange="onAbAddMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${mainCats.map(m => `<option value="${m}">${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label><select id="addAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${defaultSubs.map(s => `<option value="${s}">${s}</option>`).join('')}</select></div>
        </div>
        <div><label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label><input type="text" id="addAbExpTitle" placeholder="예: 맛있는 점심" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label><select id="addAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">${payMethods.map(m => `<option value="${m}">${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label><input type="number" id="addAbExpAmt" placeholder="0" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs"></div>
        </div>
      </div>
      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseAdd').remove()" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveNewAccountBookExpense()" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">추가하기</button>
      </div>
    </div>
  `;
  const timeInp = document.getElementById('addAbExpTime');
  if (timeInp) timeInp.onfocus = function() { this.value = ''; };
}

// 가계부 서랍 지출 수정 모달 (스마트 시간 포맷터 적용!)
function openEditAccountBookExpenseModal(dateStr, idx) {
  let dayData = {};
  try { dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateStr) || '{}'); } catch(e) {}
  const list = Array.isArray(dayData.expenses) ? dayData.expenses : [];
  const item = list[idx];
  if (!item) return;

  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const mainCats = Object.keys(cats);
  const payMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : ['현금', '카드', '계좌이체', '간편결제'];

  const rawCat = item.category || item.subCategory || '';
  let curMain = item.mainCat || '';
  let curSub = '';

  if (rawCat.includes('/')) {
    const parts = rawCat.split('/');
    if (!curMain) curMain = parts[0].trim();
    curSub = parts[1].trim();
  } else {
    curSub = rawCat;
    if (!curMain) curMain = mainCats.find(k => (cats[k] || []).includes(curSub)) || mainCats[0] || '식비';
  }
  if (!curMain) curMain = mainCats[0] || '식비';
  const subOptions = cats[curMain] || [curSub || '기타'];

  let modalEl = document.getElementById('modalAbExpenseEdit');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalAbExpenseEdit';
    document.body.appendChild(modalEl);
  }

  modalEl.className = 'fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>✏️</span> 지출 내역 수정</h3>
        <button type="button" onclick="document.getElementById('modalAbExpenseEdit').remove()" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>
      <div class="space-y-2.5 text-xs">
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label><input type="date" id="editAbExpDate" value="${item.date || dateStr}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
          <input type="text" id="editAbExpTime" value="${item.time || ''}" onkeyup="formatSmartTimeInput(this)" maxlength="5" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs"></div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label><select id="editAbExpMainCat" onchange="onAbEditMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${mainCats.map(m => `<option value="${m}" ${m === curMain ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label><select id="editAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${subOptions.map(s => `<option value="${s}" ${s === curSub ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        </div>
        <div><label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label><input type="text" id="editAbExpTitle" value="${item.title || item.memo || ''}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label><select id="editAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">${payMethods.map(function(m) { return '<option value="' + m + '" ' + (m === (item.payMethod ? item.payMethod : item.payment) ? 'selected' : '') + '>' + m + '</option>'; }).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label><input type="number" id="editAbExpAmt" value="${item.amount || 0}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs"></div>
        </div>
      </div>
      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseEdit').remove()" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveEditedAccountBookExpense('${dateStr}', ${idx})" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">수정 완료</button>
      </div>
    </div>
  `;
  const timeInp = document.getElementById('editAbExpTime');
  if (timeInp) timeInp.onfocus = function() { this.value = ''; };
}

// 3. 클라우드 전송 버그 수정
function saveNewAccountBookExpense() {
  const dateVal = document.getElementById('addAbExpDate').value;
  const timeVal = document.getElementById('addAbExpTime').value.trim() || '12:00';
  const mainCat = document.getElementById('addAbExpMainCat').value;
  const subCat = document.getElementById('addAbExpSubCat').value;
  const titleVal = document.getElementById('addAbExpTitle').value.trim();
  const payVal = document.getElementById('addAbExpPay').value;
  const amtVal = parseFloat(document.getElementById('addAbExpAmt').value) || 0;

  if (!dateVal) { alert('날짜를 입력해주세요.'); return; }
  if (amtVal <= 0) { alert('금액을 입력해주세요.'); return; }

  let dayData = {};
  try { dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateVal) || '{}'); } catch(e) {}
  if (!Array.isArray(dayData.expenses)) dayData.expenses = [];

  const fullCategory = `${mainCat}/${subCat}`;

  dayData.expenses.push({
    id: 'exp_' + Date.now(),
    date: dateVal, time: timeVal,
    mainCat: mainCat, category: fullCategory, subCategory: subCat,
    title: titleVal || subCat, memo: titleVal || subCat,
    payMethod: payVal, payment: payVal, amount: amtVal
  });

  if (typeof saveDayDataLocal === 'function') saveDayDataLocal(dateVal, dayData);
  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(dateVal).set({ expenses: dayData.expenses }, { merge: true }).catch(console.error);
  }

  document.getElementById('modalAbExpenseAdd')?.remove();
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

function saveEditedAccountBookExpense(oldDate, idx) {
  let oldDayData = {};
  try { oldDayData = JSON.parse(localStorage.getItem('mingle_day_' + oldDate) || '{}'); } catch(e) {}
  if (!Array.isArray(oldDayData.expenses) || !oldDayData.expenses[idx]) return;

  const newDate = document.getElementById('editAbExpDate').value;
  const newTime = document.getElementById('editAbExpTime').value.trim();
  const mainCat = document.getElementById('editAbExpMainCat').value;
  const subCat = document.getElementById('editAbExpSubCat').value;
  const newTitle = document.getElementById('editAbExpTitle').value.trim();
  const newPay = document.getElementById('editAbExpPay').value;
  const newAmt = parseFloat(document.getElementById('editAbExpAmt').value) || 0;

  const fullCategory = `${mainCat}/${subCat}`;

  if (newDate === oldDate) {
    oldDayData.expenses[idx] = { ...oldDayData.expenses[idx], time: newTime, mainCat, category: fullCategory, subCategory: subCat, title: newTitle, memo: newTitle, payMethod: newPay, payment: newPay, amount: newAmt };
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (db) db.collection('diary_days').doc(oldDate).set({ expenses: oldDayData.expenses }, { merge: true }).catch(console.error);
  } else {
    const movedItem = oldDayData.expenses.splice(idx, 1)[0];
    movedItem.date = newDate; movedItem.time = newTime; movedItem.mainCat = mainCat; movedItem.category = fullCategory; movedItem.subCategory = subCat; movedItem.title = newTitle; movedItem.memo = newTitle; movedItem.payMethod = newPay; movedItem.payment = newPay; movedItem.amount = newAmt;
    
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (db) db.collection('diary_days').doc(oldDate).set({ expenses: oldDayData.expenses }, { merge: true }).catch(console.error);

    let newDayData = {};
    try { newDayData = JSON.parse(localStorage.getItem('mingle_day_' + newDate) || '{}'); } catch(e) {}
    if (!Array.isArray(newDayData.expenses)) newDayData.expenses = [];
    newDayData.expenses.push(movedItem);

    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(newDate, newDayData);
    if (db) db.collection('diary_days').doc(newDate).set({ expenses: newDayData.expenses }, { merge: true }).catch(console.error);
    window.abSelectedDate = newDate;
  }

  document.getElementById('modalAbExpenseEdit')?.remove();
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

function deleteAccountBookExpenseEntry(dateStr, idx) {
  if (!confirm('이 지출 내역을 삭제할까요?')) return;
  let dayData = {};
  try { dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateStr) || '{}'); } catch(e) {}
  if (!Array.isArray(dayData.expenses)) return;

  dayData.expenses.splice(idx, 1);
  if (typeof saveDayDataLocal === 'function') saveDayDataLocal(dateStr, dayData);
  if (db) db.collection('diary_days').doc(dateStr).set({ expenses: dayData.expenses }, { merge: true }).catch(console.error);

  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

// 4. 지출 데이터 수집 엔진 & 통계 모달
function getMonthExpensesData(year, month) {
  const result = { dailyTotals: {}, monthTotal: 0, totalCount: 0, catTotals: {}, payTotals: {} };
  const prefix = `mingle_day_${year}-${String(month).padStart(2, '0')}`;
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(prefix)) {
      const dateStr = key.replace('mingle_day_', '');
      try {
        const dayData = JSON.parse(localStorage.getItem(key) || '{}');
        const expenses = dayData.expenses || [];
        let daySum = 0;
        expenses.forEach(item => {
          const amt = Number(item.amount) || 0;
          daySum += amt;
          result.monthTotal += amt;
          result.totalCount += 1;
          const main = item.mainCat || (item.category && item.category.includes('/') ? item.category.split('/')[0] : '기타');
          result.catTotals[main] = (result.catTotals[main] || 0) + amt;
          const pay = item.payMethod || item.payment || '기타';
          result.payTotals[pay] = (result.payTotals[pay] || 0) + amt;
        });
        if (daySum > 0) result.dailyTotals[dateStr] = daySum;
      } catch(e) {}
    }
  }
  return result;
}

function openBudgetStatsModal() {
  const y = window.abCurrentYear || new Date().getFullYear();
  const m = window.abCurrentMonth || (new Date().getMonth() + 1);
  const data = getMonthExpensesData(y, m);

  const payHtml = Object.keys(data.payTotals).sort((a,b)=>data.payTotals[b]-data.payTotals[a]).map(k => {
    const amt = data.payTotals[k];
    const pct = data.monthTotal > 0 ? Math.round((amt/data.monthTotal)*100) : 0;
    return `<div class="mb-2"><div class="flex justify-between text-[11px] mb-1"><span class="font-bold text-stone-700">${k}</span><span class="text-stone-600 font-mono">${amt.toLocaleString()}원 <span class="text-[9px] text-stone-400">(${pct}%)</span></span></div><div class="w-full bg-stone-200 rounded-full h-1.5"><div class="bg-sky-400 h-1.5 rounded-full shadow-xs" style="width:${pct}%"></div></div></div>`;
  }).join('');

  const catHtml = Object.keys(data.catTotals).sort((a,b)=>data.catTotals[b]-data.catTotals[a]).map(k => {
    const amt = data.catTotals[k];
    const pct = data.monthTotal > 0 ? Math.round((amt/data.monthTotal)*100) : 0;
    return `<div class="mb-2"><div class="flex justify-between text-[11px] mb-1"><span class="font-bold text-stone-700">${k}</span><span class="text-stone-600 font-mono">${amt.toLocaleString()}원 <span class="text-[9px] text-stone-400">(${pct}%)</span></span></div><div class="w-full bg-stone-200 rounded-full h-1.5"><div class="bg-amber-400 h-1.5 rounded-full shadow-xs" style="width:${pct}%"></div></div></div>`;
  }).join('');

  document.getElementById('statsModalMonthTitle').innerHTML = `<span>📊</span> ${y}년 ${m}월 지출 통계`;
  document.getElementById('statsModalTotal').innerText = `${data.monthTotal.toLocaleString()}원`;
  document.getElementById('statsPayContainer').innerHTML = payHtml || '<p class="text-xs text-stone-400 text-center py-2">결제 내역이 없습니다.</p>';
  document.getElementById('statsCatContainer').innerHTML = catHtml || '<p class="text-xs text-stone-400 text-center py-2">지출 내역이 없습니다.</p>';

  document.getElementById('modalBudgetStats').classList.remove('hidden');
}

function closeBudgetStatsModal() {
  document.getElementById('modalBudgetStats').classList.add('hidden');
}

// 5. 예산 탭 렌더링 수정 (목표예산 박스 클릭 시 통계 모달 연동)
function renderAccountBookBudget() {
  const y = window.abCurrentYear || new Date().getFullYear();
  const m = window.abCurrentMonth || (new Date().getMonth() + 1);
  const monthData = getMonthExpensesData(y, m);

  const budgetTotal = parseInt(localStorage.getItem('mingle_monthly_budget_target') || '1000000', 10);
  const totalAmtEl = document.getElementById('abTotalBudgetAmount');
  const remainEl = document.getElementById('abRemainingBudgetLabel');
  const barEl = document.getElementById('abBudgetProgressBar');

  if (totalAmtEl) totalAmtEl.innerText = `${budgetTotal.toLocaleString()}원`;
  const remain = budgetTotal - monthData.monthTotal;
  
  if (remainEl) {
    if (remain >= 0) {
      remainEl.className = 'text-xs font-semibold text-emerald-700';
      remainEl.innerText = `총 잔여: ${remain.toLocaleString()}원`;
    } else {
      remainEl.className = 'text-xs font-semibold text-rose-600';
      remainEl.innerText = `총 초과: ${Math.abs(remain).toLocaleString()}원!`;
    }
  }

  if (barEl) {
    const pct = Math.min(100, Math.round((monthData.monthTotal / budgetTotal) * 100));
    barEl.style.width = `${pct}%`;
    barEl.className = pct > 90 ? 'bg-rose-500 h-2 rounded-full transition-all duration-300' : 'bg-amber-500 h-2 rounded-full transition-all duration-300';
  }

  const budgetBox = document.querySelector('#abViewBudget > div:first-child');
  if (budgetBox) {
    budgetBox.classList.add('cursor-pointer', 'hover:bg-stone-100', 'transition');
    budgetBox.onclick = function(e) {
      if(e.target.tagName.toLowerCase() === 'button') return; 
      openBudgetStatsModal();
    };
    if(!document.getElementById('statsClickHint')) {
      const hint = document.createElement('div');
      hint.id = 'statsClickHint';
      hint.className = 'text-[9px] text-stone-400 text-center mt-2 pt-1 border-t border-dashed border-stone-200';
      hint.innerText = '👆 이 박스를 누르면 카드 실적/통계를 볼 수 있어요!';
      budgetBox.appendChild(hint);
    }
  }

  const catListEl = document.getElementById('abCategoryBudgetList');
  if (!catListEl) return;
  
  const groups = typeof getBudgetGroups === 'function' ? getBudgetGroups() : [];
  let html = `<div class="flex justify-between items-end mb-2 mt-4"><span class="text-xs font-bold text-stone-600">세부 예산 그룹</span> <button onclick="openBudgetGroupManageModal()" class="text-[10px] text-stone-500 border border-stone-200 bg-white shadow-2xs px-2 py-1 rounded-lg hover:bg-stone-50 font-bold transition">⚙️ 그룹 관리</button></div>`;

  if (groups.length === 0) {
     html += `<div class="p-4 text-center bg-stone-50 border border-stone-200 border-dashed rounded-xl text-xs text-stone-400">우측 상단 <b>그룹 관리</b>를 눌러<br>생활비, 반려케어 등 세부 예산을 설정해보세요!</div>`;
  } else {
      groups.forEach(g => {
        let spent = 0;
        g.mainCats.forEach(cat => spent += (monthData.catTotals[cat] || 0));
        
        const pct = g.amount > 0 ? Math.round((spent / g.amount) * 100) : 0;
        const isOver = spent > g.amount;
        const barColor = isOver ? 'bg-rose-500' : (pct > 80 ? 'bg-orange-400' : 'bg-emerald-400');

        html += `
          <div class="bg-stone-50 border border-stone-200/60 p-2.5 rounded-xl space-y-1.5 mb-2 shadow-2xs">
            <div class="flex justify-between items-center text-xs">
              <span class="font-bold text-stone-700 flex items-center gap-1">🎯 ${g.name} <span class="text-[9px] font-normal text-stone-400">(${g.mainCats.join(', ')})</span></span>
            </div>
            <div class="flex justify-between items-center text-[10px]">
              <span class="text-stone-500">예산: ${Number(g.amount).toLocaleString()}원</span>
              <span class="font-mono font-bold ${isOver ? 'text-rose-600' : 'text-stone-800'}">${spent.toLocaleString()}원 (${pct}%)</span>
            </div>
            <div class="w-full bg-stone-200 rounded-full h-1.5 overflow-hidden">
              <div class="${barColor} h-1.5 rounded-full transition-all" style="width: ${Math.min(100, pct)}%"></div>
            </div>
          </div>
        `;
      });
  }
  catListEl.innerHTML = html;
}

// ==========================================
// 🚑 가계부 서랍 추가/수정 모달 & 저장 완벽 픽스
// ==========================================

function getStoredCategories() {
  try {
    const saved = localStorage.getItem('mingle_expense_custom_cats');
    return saved ? JSON.parse(saved) : (window.DEFAULT_EXPENSE_CATS || {});
  } catch(e) {
    return window.DEFAULT_EXPENSE_CATS || {};
  }
}

// 1. 가계부 서랍: 지출 추가 모달 (최신 카테고리 즉시 반영)
function openAddAccountBookExpenseModal(defaultDate) {
  const cats = getStoredCategories();
  const mainCats = Object.keys(cats);
  const defaultMain = mainCats[0] || '식비';
  const defaultSubs = cats[defaultMain] || ['기타'];
  const payMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : ['현금', '카드', '계좌이체', '간편결제'];

  const now = new Date();
  const curTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  let modalEl = document.getElementById('modalAbExpenseAdd');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalAbExpenseAdd';
    document.body.appendChild(modalEl);
  }

  modalEl.className = 'fixed inset-0 z-[70] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>➕</span> 가계부 지출 추가</h3>
        <button type="button" onclick="document.getElementById('modalAbExpenseAdd').classList.add('hidden')" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>
      <div class="space-y-2.5 text-xs">
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label><input type="date" id="addAbExpDate" value="${defaultDate}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
          <input type="text" id="addAbExpTime" value="${curTime}" onkeyup="if(typeof formatSmartTimeInput === 'function') formatSmartTimeInput(this)" maxlength="5" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs"></div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label><select id="addAbExpMainCat" onchange="onAbAddMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${mainCats.map(m => `<option value="${m}">${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label><select id="addAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${defaultSubs.map(s => `<option value="${s}">${s}</option>`).join('')}</select></div>
        </div>
        <div><label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label><input type="text" id="addAbExpTitle" placeholder="예: 맛있는 점심" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label><select id="addAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">${payMethods.map(m => `<option value="${m}">${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label><input type="number" id="addAbExpAmt" placeholder="0" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs"></div>
        </div>
      </div>
      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseAdd').classList.add('hidden')" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveNewAccountBookExpense()" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">추가하기</button>
      </div>
    </div>
  `;
  modalEl.classList.remove('hidden');
  const timeInp = document.getElementById('addAbExpTime');
  if (timeInp) { timeInp.onfocus = function() { this.value = ''; }; }
}

function onAbAddMainCatChange() {
  const mainVal = document.getElementById('addAbExpMainCat').value;
  const subSelect = document.getElementById('addAbExpSubCat');
  const cats = getStoredCategories();
  const subs = cats[mainVal] || ['기타'];
  subSelect.innerHTML = subs.map(s => `<option value="${s}">${s}</option>`).join('');
}

function saveNewAccountBookExpense() {
  const dateVal = document.getElementById('addAbExpDate').value;
  const timeVal = document.getElementById('addAbExpTime').value.trim() || '12:00';
  const mainCat = document.getElementById('addAbExpMainCat').value;
  const subCat = document.getElementById('addAbExpSubCat').value;
  const titleVal = document.getElementById('addAbExpTitle').value.trim();
  const payVal = document.getElementById('addAbExpPay').value;
  const amtVal = parseFloat(document.getElementById('addAbExpAmt').value) || 0;

  if (!dateVal) { alert('날짜를 입력해주세요.'); return; }
  if (amtVal <= 0) { alert('금액을 입력해주세요.'); return; }

  let dayData = {};
  try { dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateVal) || '{}'); } catch(e) {}
  if (!Array.isArray(dayData.expenses)) dayData.expenses = [];

  const fullCategory = `${mainCat}/${subCat}`;

  dayData.expenses.push({
    id: 'exp_' + Date.now(),
    date: dateVal, time: timeVal,
    mainCat: mainCat, category: fullCategory, subCategory: subCat,
    title: titleVal || subCat, memo: titleVal || subCat,
    payMethod: payVal, payment: payVal, amount: amtVal
  });

  if (typeof saveDayDataLocal === 'function') saveDayDataLocal(dateVal, dayData);
  else localStorage.setItem('mingle_day_' + dateVal, JSON.stringify(dayData));

  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(dateVal).set({ expenses: dayData.expenses }, { merge: true }).catch(console.error);
  }

  document.getElementById('modalAbExpenseAdd').classList.add('hidden');
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
}

// 2. 가계부 서랍: 지출 수정 모달 
function openEditAccountBookExpenseModal(dateStr, idx) {
  let dayData = {};
  try { dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateStr) || '{}'); } catch(e) {}
  const list = Array.isArray(dayData.expenses) ? dayData.expenses : [];
  const item = list[idx];
  if (!item) return;

  const cats = getStoredCategories();
  const mainCats = Object.keys(cats);
  const payMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : ['현금', '카드', '계좌이체', '간편결제'];

  const rawCat = item.category || item.subCategory || '';
  let curMain = item.mainCat || '';
  let curSub = '';

  if (rawCat.includes('/')) {
    const parts = rawCat.split('/');
    if (!curMain) curMain = parts[0].trim();
    curSub = parts[1].trim();
  } else {
    curSub = rawCat;
    if (!curMain) curMain = mainCats.find(k => (cats[k] || []).includes(curSub)) || mainCats[0] || '식비';
  }
  if (!curMain) curMain = mainCats[0] || '식비';
  const subOptions = cats[curMain] || [curSub || '기타'];

  let modalEl = document.getElementById('modalAbExpenseEdit');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalAbExpenseEdit';
    document.body.appendChild(modalEl);
  }

  modalEl.className = 'fixed inset-0 z-[70] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>✏️</span> 지출 내역 수정</h3>
        <button type="button" onclick="document.getElementById('modalAbExpenseEdit').classList.add('hidden')" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>
      <div class="space-y-2.5 text-xs">
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label><input type="date" id="editAbExpDate" value="${item.date || dateStr}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
          <input type="text" id="editAbExpTime" value="${item.time || ''}" onkeyup="if(typeof formatSmartTimeInput === 'function') formatSmartTimeInput(this)" maxlength="5" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs"></div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label><select id="editAbExpMainCat" onchange="onAbEditMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${mainCats.map(m => `<option value="${m}" ${m === curMain ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label><select id="editAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${subOptions.map(s => `<option value="${s}" ${s === curSub ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        </div>
        <div><label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label><input type="text" id="editAbExpTitle" value="${item.title || item.memo || ''}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label><select id="editAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">${payMethods.map(function(m) { return '<option value="' + m + '" ' + (m === (item.payMethod ? item.payMethod : item.payment) ? 'selected' : '') + '>' + m + '</option>'; }).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label><input type="number" id="editAbExpAmt" value="${item.amount || 0}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs"></div>
        </div>
      </div>
      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseEdit').classList.add('hidden')" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveEditedAccountBookExpense('${dateStr}', ${idx})" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">수정 완료</button>
      </div>
    </div>
  `;
  modalEl.classList.remove('hidden');
  const timeInp = document.getElementById('editAbExpTime');
  if (timeInp) { timeInp.onfocus = function() { this.value = ''; }; }
}

function onAbEditMainCatChange() {
  const mainVal = document.getElementById('editAbExpMainCat').value;
  const subSelect = document.getElementById('editAbExpSubCat');
  const cats = getStoredCategories();
  const subs = cats[mainVal] || ['기타'];
  subSelect.innerHTML = subs.map(s => `<option value="${s}">${s}</option>`).join('');
}

function saveEditedAccountBookExpense(oldDate, idx) {
  let oldDayData = {};
  try { oldDayData = JSON.parse(localStorage.getItem('mingle_day_' + oldDate) || '{}'); } catch(e) {}
  if (!Array.isArray(oldDayData.expenses) || !oldDayData.expenses[idx]) return;

  const newDate = document.getElementById('editAbExpDate').value;
  const newTime = document.getElementById('editAbExpTime').value.trim();
  const mainCat = document.getElementById('editAbExpMainCat').value;
  const subCat = document.getElementById('editAbExpSubCat').value;
  const newTitle = document.getElementById('editAbExpTitle').value.trim();
  const newPay = document.getElementById('editAbExpPay').value;
  const newAmt = parseFloat(document.getElementById('editAbExpAmt').value) || 0;

  const fullCategory = `${mainCat}/${subCat}`;

  if (newDate === oldDate) {
    oldDayData.expenses[idx] = { ...oldDayData.expenses[idx], time: newTime, mainCat, category: fullCategory, subCategory: subCat, title: newTitle, memo: newTitle, payMethod: newPay, payment: newPay, amount: newAmt };
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (db) db.collection('diary_days').doc(oldDate).set({ expenses: oldDayData.expenses }, { merge: true }).catch(console.error);
  } else {
    const movedItem = oldDayData.expenses.splice(idx, 1)[0];
    movedItem.date = newDate; movedItem.time = newTime; movedItem.mainCat = mainCat; movedItem.category = fullCategory; movedItem.subCategory = subCat; movedItem.title = newTitle; movedItem.memo = newTitle; movedItem.payMethod = newPay; movedItem.payment = newPay; movedItem.amount = newAmt;
    
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (db) db.collection('diary_days').doc(oldDate).set({ expenses: oldDayData.expenses }, { merge: true }).catch(console.error);

    let newDayData = {};
    try { newDayData = JSON.parse(localStorage.getItem('mingle_day_' + newDate) || '{}'); } catch(e) {}
    if (!Array.isArray(newDayData.expenses)) newDayData.expenses = [];
    newDayData.expenses.push(movedItem);

    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(newDate, newDayData);
    if (db) db.collection('diary_days').doc(newDate).set({ expenses: newDayData.expenses }, { merge: true }).catch(console.error);
    window.abSelectedDate = newDate;
  }

  document.getElementById('modalAbExpenseEdit').classList.add('hidden');
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
}

// ==========================================
// 🚨 완벽 복구 & 카테고리 관리 기능 (순서 변경 포함)
// ==========================================

// 1. 설정 저장 및 불러오기 (초기값 보장)
function getStoredCategories() {
  try {
    const saved = localStorage.getItem('mingle_expense_custom_cats');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Object.keys(parsed).length > 0) return parsed;
    }
  } catch(e) {}
  // 기본 카테고리 세팅
  return window.DEFAULT_EXPENSE_CATS || {
    '식비': ['식재료', '외식', '커피/간식'],
    '생활비': ['생필품', '공과금', '주거비'],
    '교통': ['대중교통', '택시', '주유'],
    '쇼핑': ['의류', '뷰티', '기타'],
    '문화/여가': ['영화/도서', '여행', '모임'],
    '의료/건강': ['병원', '약국', '운동'],
    '가족': ['부모님', '반려동물'],
    '기타': ['기타']
  };
}

function saveStoredCategories(cats) {
  localStorage.setItem('mingle_expense_custom_cats', JSON.stringify(cats));
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('categories').set(cats).catch(e=>console.error(e));
  }
  // 위젯(오늘 페이지) 즉시 갱신
  refreshExpenseWidgetDropdowns();
}

// 2. 위젯(오늘 페이지) 카테고리 갱신
function refreshExpenseWidgetDropdowns() {
  const mainSel = document.getElementById('expenseMainCatSelect');
  const subSel = document.getElementById('expenseSubCatSelect');
  if (!mainSel || !subSel) return;
  
  const cats = getStoredCategories();
  const mainKeys = Object.keys(cats);
  
  const currentMain = mainSel.value || mainKeys[0];
  mainSel.innerHTML = mainKeys.map(k => `<option value="${k}">${k}</option>`).join('');
  if (mainKeys.includes(currentMain)) mainSel.value = currentMain;
  else mainSel.value = mainKeys[0];

  const subKeys = cats[mainSel.value] || ['기타'];
  const currentSub = subSel.value;
  subSel.innerHTML = subKeys.map(k => `<option value="${k}">${k}</option>`).join('');
  if (subKeys.includes(currentSub)) subSel.value = currentSub;
  else subSel.value = subKeys[0];
}

// 3. 가계부 설정 모달 (결제수단, 대분류, 소분류 관리 & 순서 조절)
function openExpenseCategorySettingModal() {
  const modal = document.getElementById('modalExpenseCategorySetting');
  if(modal) modal.classList.remove('hidden');
  
  const cats = getStoredCategories();
  const sel = document.getElementById('settingMainCatSelect');
  if(sel) sel.innerHTML = Object.keys(cats).map(k => `<option value="${k}">${k}</option>`).join('');
  renderSettingSubCats();
  if(typeof renderSettingPayMethods === 'function') renderSettingPayMethods();
}

function addNewMainCategory() {
  const input = document.getElementById('settingNewMainCatInput');
  const val = input.value.trim();
  if(!val) return;
  const cats = getStoredCategories();
  if(cats[val]) return alert('이미 존재하는 대분류입니다.');
  cats[val] = ['기타'];
  saveStoredCategories(cats);
  input.value = '';
  
  const sel = document.getElementById('settingMainCatSelect');
  if(sel) {
    sel.innerHTML = Object.keys(cats).map(k => `<option value="${k}">${k}</option>`).join('');
    sel.value = val;
  }
  renderSettingSubCats();
}

function renderSettingSubCats() {
  const sel = document.getElementById('settingMainCatSelect');
  const container = document.getElementById('settingSubCatTagList');
  if(!sel || !container) return;
  
  const mainCat = sel.value;
  const cats = getStoredCategories();
  const subs = cats[mainCat] || [];
  
  let html = `<div class="w-full flex justify-between items-center mb-2 pb-2 border-b border-stone-100">
    <div class="flex gap-1">
      <button onclick="moveMainCategory('${mainCat}', -1)" class="text-[10px] bg-stone-100 px-2 py-1 rounded hover:bg-stone-200">◀ 앞(위)으로</button>
      <button onclick="moveMainCategory('${mainCat}', 1)" class="text-[10px] bg-stone-100 px-2 py-1 rounded hover:bg-stone-200">뒤(아래)로 ▶</button>
    </div>
    <button onclick="deleteMainCategory('${mainCat}')" class="text-[10px] text-rose-500 font-bold hover:underline">대분류 삭제</button>
  </div>`;
  
  html += subs.map(s => `
    <div class="flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-800 px-2 py-1 rounded-lg text-[11px] font-bold">
      <span>${s}</span>
      <button onclick="deleteSubCategory('${mainCat}', '${s}')" class="text-amber-500 hover:text-amber-700 ml-1">✕</button>
    </div>
  `).join('');
  container.innerHTML = html;
}

function moveMainCategory(mainCat, direction) {
  const cats = getStoredCategories();
  const keys = Object.keys(cats);
  const idx = keys.indexOf(mainCat);
  if(idx < 0) return;
  const targetIdx = idx + direction;
  if(targetIdx < 0 || targetIdx >= keys.length) return;
  
  const temp = keys[idx];
  keys[idx] = keys[targetIdx];
  keys[targetIdx] = temp;
  
  const newCats = {};
  keys.forEach(k => newCats[k] = cats[k]);
  saveStoredCategories(newCats);
  
  const sel = document.getElementById('settingMainCatSelect');
  if(sel) {
    sel.innerHTML = Object.keys(newCats).map(k => `<option value="${k}">${k}</option>`).join('');
    sel.value = mainCat;
  }
  renderSettingSubCats();
}

function deleteMainCategory(mainCat) {
  if(!confirm(`'${mainCat}' 대분류를 삭제하시겠습니까?\n(기존 지출 내역은 남지만 '기타'로 표시될 수 있습니다)`)) return;
  const cats = getStoredCategories();
  delete cats[mainCat];
  if(Object.keys(cats).length === 0) cats['기타'] = ['기타'];
  saveStoredCategories(cats);
  
  const sel = document.getElementById('settingMainCatSelect');
  if(sel) {
    sel.innerHTML = Object.keys(cats).map(k => `<option value="${k}">${k}</option>`).join('');
  }
  renderSettingSubCats();
}

function addNewSubCategory() {
  const mainSel = document.getElementById('settingMainCatSelect');
  const input = document.getElementById('settingNewSubCatInput');
  const mainCat = mainSel.value;
  const val = input.value.trim();
  if(!mainCat || !val) return;
  
  const cats = getStoredCategories();
  if(!cats[mainCat]) cats[mainCat] = [];
  if(cats[mainCat].includes(val)) return alert('이미 존재하는 소분류입니다.');
  cats[mainCat].push(val);
  saveStoredCategories(cats);
  input.value = '';
  renderSettingSubCats();
}

function deleteSubCategory(mainCat, subCat) {
  const cats = getStoredCategories();
  if(!cats[mainCat]) return;
  cats[mainCat] = cats[mainCat].filter(s => s !== subCat);
  if(cats[mainCat].length === 0) cats[mainCat].push('기타');
  saveStoredCategories(cats);
  renderSettingSubCats();
}

function closeExpenseCategorySettingModal() {
  const modal = document.getElementById('modalExpenseCategorySetting');
  if(modal) modal.classList.add('hidden');
}

// 결제수단 관리
function getStoredPayMethods() {
  try {
    const saved = localStorage.getItem('mingle_expense_pay_methods');
    return saved ? JSON.parse(saved) : ['현금', '카드', '계좌이체', '간편결제'];
  } catch(e) { return ['현금', '카드', '계좌이체', '간편결제']; }
}
function saveStoredPayMethods(methods) {
  localStorage.setItem('mingle_expense_pay_methods', JSON.stringify(methods));
  if(typeof renderSettingPayMethods === 'function') renderSettingPayMethods();
}
function renderSettingPayMethods() {
  const container = document.getElementById('settingPayMethodTagList');
  if(!container) return;
  const methods = getStoredPayMethods();
  container.innerHTML = methods.map(m => `
    <div class="flex items-center gap-1 bg-stone-100 border border-stone-200 text-stone-700 px-2 py-1 rounded-lg text-[11px] font-bold">
      <span>${m}</span>
      <button onclick="deletePayMethod('${m}')" class="text-stone-400 hover:text-rose-500 ml-1">✕</button>
    </div>
  `).join('');
}
function addNewPayMethod() {
  const input = document.getElementById('settingNewPayMethodInput');
  const val = input.value.trim();
  if(!val) return;
  const methods = getStoredPayMethods();
  if(methods.includes(val)) return alert('이미 존재하는 결제수단입니다.');
  methods.push(val);
  saveStoredPayMethods(methods);
  input.value = '';
}
function deletePayMethod(val) {
  const methods = getStoredPayMethods().filter(m => m !== val);
  saveStoredPayMethods(methods);
}

// 4. 지출 내역 수정 버그 완전 정복 (기타로 뜨는 현상 해결)
function saveEditedAccountBookExpense(oldDate, idx) {
  let oldDayData = {};
  try { oldDayData = JSON.parse(localStorage.getItem('mingle_day_' + oldDate) || '{}'); } catch(e) {}
  if (!Array.isArray(oldDayData.expenses) || !oldDayData.expenses[idx]) return;

  const newDate = document.getElementById('editAbExpDate').value;
  const newTime = document.getElementById('editAbExpTime').value.trim();
  const mainCat = document.getElementById('editAbExpMainCat').value;
  const subCat = document.getElementById('editAbExpSubCat').value;
  const newTitle = document.getElementById('editAbExpTitle').value.trim();
  const newPay = document.getElementById('editAbExpPay').value;
  const newAmt = parseFloat(document.getElementById('editAbExpAmt').value) || 0;

  const fullCategory = `${mainCat}/${subCat}`;

  // 🚨 여기서 누락되었던 subCat 키 추가! (오늘 페이지, 위젯과 완벽 호환)
  const updatedItemFields = { 
      time: newTime, 
      mainCat: mainCat, 
      subCat: subCat, // ✨ 가장 중요한 포인트! (이게 빠져서 기타로 떴음)
      category: fullCategory, 
      subCategory: subCat, 
      title: newTitle, 
      memo: newTitle, 
      payMethod: newPay, 
      payment: newPay, 
      amount: newAmt 
  };

  if (newDate === oldDate) {
    oldDayData.expenses[idx] = { ...oldDayData.expenses[idx], ...updatedItemFields };
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (db) db.collection('diary_days').doc(oldDate).set({ expenses: oldDayData.expenses }, { merge: true }).catch(console.error);
  } else {
    const movedItem = oldDayData.expenses.splice(idx, 1)[0];
    const finalMovedItem = { ...movedItem, ...updatedItemFields, date: newDate };
    
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (db) db.collection('diary_days').doc(oldDate).set({ expenses: oldDayData.expenses }, { merge: true }).catch(console.error);

    let newDayData = {};
    try { newDayData = JSON.parse(localStorage.getItem('mingle_day_' + newDate) || '{}'); } catch(e) {}
    if (!Array.isArray(newDayData.expenses)) newDayData.expenses = [];
    newDayData.expenses.push(finalMovedItem);

    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(newDate, newDayData);
    if (db) db.collection('diary_days').doc(newDate).set({ expenses: newDayData.expenses }, { merge: true }).catch(console.error);
    window.abSelectedDate = newDate;
  }

  const modal = document.getElementById('modalAbExpenseEdit');
  if(modal) modal.classList.add('hidden');
  
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
}

// ==========================================
// ☁️ 가계부 환경설정(카테고리, 예산그룹) 기기간 실시간 동기화 로직
// ==========================================

let unsubscribeAbCategories = null;
let unsubscribeAbMaster = null;

function subscribeAccountBookSettings() {
  if (typeof db === 'undefined' || !db) return;
  
  // 1. 대분류/소분류 실시간 다운로드 및 동기화
  if (unsubscribeAbCategories) unsubscribeAbCategories();
  unsubscribeAbCategories = db.collection('account_book_settings').doc('categories').onSnapshot(doc => {
    if (doc.exists) {
      const data = doc.data();
      if (Object.keys(data).length > 0) {
        // 클라우드 데이터로 로컬 덮어쓰기
        localStorage.setItem('mingle_expense_custom_cats', JSON.stringify(data));
        
        // 만약 카테고리 설정 모달이 열려있다면 화면도 즉시 갱신
        const sel = document.getElementById('settingMainCatSelect');
        const modal = document.getElementById('modalExpenseCategorySetting');
        if (sel && modal && !modal.classList.contains('hidden')) {
          const curVal = sel.value;
          sel.innerHTML = Object.keys(data).map(k => `<option value="${k}">${k}</option>`).join('');
          if (data[curVal]) sel.value = curVal;
          if (typeof renderSettingSubCats === 'function') renderSettingSubCats();
        }
        
        // 오늘 페이지 위젯 카테고리도 즉시 갱신
        if (typeof refreshExpenseWidgetDropdowns === 'function') refreshExpenseWidgetDropdowns();
      }
    }
  }, err => console.error('카테고리 동기화 에러:', err));

  // 2. 세부 예산 그룹 실시간 다운로드 및 동기화
  if (unsubscribeAbMaster) unsubscribeAbMaster();
  unsubscribeAbMaster = db.collection('account_book_settings').doc('master').onSnapshot(doc => {
    if (doc.exists) {
      const data = doc.data();
      if (data.budgetGroups && Array.isArray(data.budgetGroups)) {
        localStorage.setItem('mingle_budget_groups', JSON.stringify(data.budgetGroups));
        
        // 예산 탭 갱신
        if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();
        
        // 예산 그룹 관리 모달이 열려있다면 갱신
        const bgModal = document.getElementById('modalBudgetGroupManage');
        if (bgModal && !bgModal.classList.contains('hidden') && typeof renderBudgetGroupManageList === 'function') {
          renderBudgetGroupManageList();
        }
      }
    }
  }, err => console.error('예산 그룹 동기화 에러:', err));
}

// 앱 켜질 때 파이어베이스 세팅 기다렸다가 동기화 싹 시작하기!
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(subscribeAccountBookSettings, 1500); 
});
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  setTimeout(subscribeAccountBookSettings, 1500);
}

// ==========================================
// 💳 결제수단 실적 목표 관리 & 클릭 시 수정 모달 연동
// ==========================================

// 1. 기존 문자열 리스트를 [이름, 목표액] 객체 배열로 자동 변환 (호환성 유지)
function getStoredPayMethods() {
  try {
    const saved = localStorage.getItem('mingle_expense_pay_methods');
    let parsed = saved ? JSON.parse(saved) : ['현금', '카드', '계좌이체', '간편결제'];
    return parsed.map(p => typeof p === 'string' ? { name: p, target: 0 } : p);
  } catch(e) { 
    return [{name: '현금', target: 0}, {name: '카드', target: 0}, {name: '계좌이체', target: 0}, {name: '간편결제', target: 0}]; 
  }
}

function saveStoredPayMethods(methods) {
  localStorage.setItem('mingle_expense_pay_methods', JSON.stringify(methods));
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('pay_methods').set({ methods }).catch(e=>console.error(e));
  }
  if (typeof renderSettingPayMethods === 'function') renderSettingPayMethods();
}

// 2. 모달 동적 생성 (HTML 수정 없이 JS가 알아서 팝업창을 만들어줌!)
function ensurePayMethodModalExists() {
  if (document.getElementById('modalPayMethodManage')) return;
  const modalHTML = `
    <div id="modalPayMethodManage" class="fixed inset-0 z-[80] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 hidden">
      <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
        <div class="flex items-center justify-between border-b border-stone-100 pb-2">
          <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>💳</span> 결제수단 관리</h3>
          <button type="button" onclick="closePayMethodModal()" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
        </div>
        <div class="space-y-3">
          <input type="hidden" id="editPayMethodOldName" value="">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단 이름</label>
            <input type="text" id="editPayMethodName" placeholder="예: 하나카드" class="w-full border border-stone-200 rounded-lg px-2 py-1.5 text-xs focus:outline-stone-400">
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">월 실적 목표 (원) <span class="text-stone-400 font-normal">- 없으면 0</span></label>
            <input type="number" id="editPayMethodTarget" placeholder="예: 300000" class="w-full border border-stone-200 rounded-lg px-2 py-1.5 text-xs font-mono focus:outline-stone-400">
          </div>
        </div>
        <div class="flex gap-2 pt-2">
          <button type="button" id="btnDeletePayMethod" class="hidden px-3 py-1.5 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-100 font-bold text-xs">삭제</button>
          <button type="button" onclick="savePayMethod()" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">저장하기</button>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// 3. 결제수단 설정 영역 렌더링 덮어쓰기
function renderSettingPayMethods() {
  const container = document.getElementById('settingPayMethodTagList');
  if(!container) return;
  
  // 💡 구버전 UI(인풋창 있는 버전)면 껍데기를 통째로 최신식으로 강제 성형!
  const parent = container.parentElement;
  if (parent && parent.innerHTML.includes('settingNewPayMethodInput')) {
    parent.innerHTML = `
      <div class="flex justify-between items-center mb-2">
        <h4 class="text-xs font-bold text-stone-700 flex items-center gap-1"><span>💳</span> 결제수단 (실적 관리)</h4>
        <button type="button" onclick="openPayMethodModal()" class="text-[10px] bg-stone-800 text-white px-2 py-1 rounded-lg font-bold hover:bg-stone-900 shadow-sm">+ 새 결제수단</button>
      </div>
      <div id="settingPayMethodTagList" class="flex flex-col gap-1.5"></div>
    `;
    return setTimeout(renderSettingPayMethods, 10);
  }
  
  const methods = getStoredPayMethods();
  container.innerHTML = methods.map(m => `
    <div onclick="openPayMethodModal('${m.name}', ${m.target})" class="flex items-center justify-between bg-white border border-stone-200 p-2.5 rounded-xl cursor-pointer hover:border-amber-300 transition shadow-2xs">
      <div class="font-bold text-stone-700 text-[11px]">${m.name}</div>
      <div class="text-[10px] text-stone-500 font-mono bg-stone-50 px-1.5 py-0.5 rounded">목표: ${m.target > 0 ? m.target.toLocaleString() + '원' : '없음'}</div>
    </div>
  `).join('');
}

// 4. 결제수단 모달 열기/닫기/저장 로직
function openPayMethodModal(name = '', target = 0) {
  ensurePayMethodModalExists();
  document.getElementById('editPayMethodOldName').value = name;
  document.getElementById('editPayMethodName').value = name;
  document.getElementById('editPayMethodTarget').value = target || '';
  
  const delBtn = document.getElementById('btnDeletePayMethod');
  if (name) {
    delBtn.classList.remove('hidden');
    delBtn.onclick = () => deletePayMethod(name);
  } else {
    delBtn.classList.add('hidden');
  }
  document.getElementById('modalPayMethodManage').classList.remove('hidden');
}

function closePayMethodModal() {
  const modal = document.getElementById('modalPayMethodManage');
  if(modal) modal.classList.add('hidden');
}

function savePayMethod() {
  const oldName = document.getElementById('editPayMethodOldName').value;
  const newName = document.getElementById('editPayMethodName').value.trim();
  const target = parseInt(document.getElementById('editPayMethodTarget').value) || 0;
  
  if(!newName) return alert('결제수단 이름을 입력해주세요!');
  
  let methods = getStoredPayMethods();
  if(oldName) {
    const existIdx = methods.findIndex(m => m.name === oldName);
    if(existIdx > -1) {
        methods[existIdx].name = newName;
        methods[existIdx].target = target;
    }
  } else {
    if(methods.some(m => m.name === newName)) return alert('이미 존재하는 결제수단입니다.');
    methods.push({ name: newName, target });
  }
  saveStoredPayMethods(methods);
  closePayMethodModal();
}

function deletePayMethod(name) {
  if(!confirm(`'${name}' 결제수단을 삭제하시겠습니까?`)) return;
  let methods = getStoredPayMethods().filter(m => m.name !== name);
  saveStoredPayMethods(methods);
  closePayMethodModal();
}

// 5. 지출 통계 모달 덮어쓰기 (카드 실적 달성 여부 프로그레스 바 탑재!)
function openBudgetStatsModal() {
  const y = window.abCurrentYear || new Date().getFullYear();
  const m = window.abCurrentMonth || (new Date().getMonth() + 1);
  const data = getMonthExpensesData(y, m);
  const payMethods = getStoredPayMethods();

  const payHtml = Object.keys(data.payTotals).sort((a,b)=>data.payTotals[b]-data.payTotals[a]).map(k => {
    const amt = data.payTotals[k];
    const pm = payMethods.find(p => p.name === k);
    const target = pm ? pm.target : 0;
    
    if (target > 0) {
      const pct = Math.min(100, Math.round((amt / target) * 100));
      const isMet = amt >= target;
      const barColor = isMet ? 'bg-emerald-400' : 'bg-sky-400';
      return `
        <div class="mb-3 p-2 bg-white rounded-xl border border-stone-100 shadow-2xs">
          <div class="flex justify-between items-end mb-1.5">
            <span class="font-bold text-stone-700 text-xs">${k}</span>
            <div class="text-right">
              <div class="text-[11px] font-bold text-stone-800 font-mono">${amt.toLocaleString()}원 <span class="${isMet ? 'text-emerald-500' : 'text-stone-400'} text-[10px]">(${pct}%)</span></div>
              <div class="text-[9px] text-stone-400 font-mono mt-0.5">목표: ${target.toLocaleString()}원 ${isMet ? '✅ 달성' : '🏃‍♂️ 진행중'}</div>
            </div>
          </div>
          <div class="w-full bg-stone-100 rounded-full h-1.5 overflow-hidden">
            <div class="${barColor} h-1.5 rounded-full transition-all" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    } else {
      const pctTotal = data.monthTotal > 0 ? Math.round((amt/data.monthTotal)*100) : 0;
      return `
        <div class="mb-2">
          <div class="flex justify-between text-[11px] mb-1">
            <span class="font-bold text-stone-700">${k}</span>
            <span class="text-stone-600 font-mono">${amt.toLocaleString()}원 <span class="text-[9px] text-stone-400">(${pctTotal}%)</span></span>
          </div>
          <div class="w-full bg-stone-200 rounded-full h-1.5">
            <div class="bg-stone-400 h-1.5 rounded-full shadow-xs" style="width:${pctTotal}%"></div>
          </div>
        </div>
      `;
    }
  }).join('');

  const catHtml = Object.keys(data.catTotals).sort((a,b)=>data.catTotals[b]-data.catTotals[a]).map(k => {
    const amt = data.catTotals[k];
    const pct = data.monthTotal > 0 ? Math.round((amt/data.monthTotal)*100) : 0;
    return `<div class="mb-2"><div class="flex justify-between text-[11px] mb-1"><span class="font-bold text-stone-700">${k}</span><span class="text-stone-600 font-mono">${amt.toLocaleString()}원 <span class="text-[9px] text-stone-400">(${pct}%)</span></span></div><div class="w-full bg-stone-200 rounded-full h-1.5"><div class="bg-amber-400 h-1.5 rounded-full shadow-xs" style="width:${pct}%"></div></div></div>`;
  }).join('');

  document.getElementById('statsModalMonthTitle').innerHTML = `<span>📊</span> ${y}년 ${m}월 지출 통계`;
  document.getElementById('statsModalTotal').innerText = `${data.monthTotal.toLocaleString()}원`;
  document.getElementById('statsPayContainer').innerHTML = payHtml || '<p class="text-xs text-stone-400 text-center py-2">결제 내역이 없습니다.</p>';
  document.getElementById('statsCatContainer').innerHTML = catHtml || '<p class="text-xs text-stone-400 text-center py-2">지출 내역이 없습니다.</p>';

  document.getElementById('modalBudgetStats').classList.remove('hidden');
}

// ==========================================
// 🛠️ 카테고리 순서 강제 고정 & 새 UI 렌더링 & 지출 추가/삭제 버그 픽스
// ==========================================

// 1. 파이어베이스가 순서 섞는 거 방지 (배열로 순서 강제 기억!)
function getStoredCategories() {
  try {
    const saved = localStorage.getItem('mingle_expense_custom_cats');
    if (saved) {
      const parsed = JSON.parse(saved);
      const orderedCats = {};
      // _order 라는 비밀 키로 순서를 강제 기억해둠!
      const orderArr = parsed._order || Object.keys(parsed).filter(k => k !== '_order');
      orderArr.forEach(k => {
        if (k !== '_order' && parsed[k]) orderedCats[k] = parsed[k];
      });
      // 혹시 누락된 거 있으면 뒤에 붙이기
      Object.keys(parsed).forEach(k => {
        if (k !== '_order' && !orderedCats[k]) orderedCats[k] = parsed[k];
      });
      if (Object.keys(orderedCats).length > 0) return orderedCats;
    }
  } catch(e) {}
  
  return window.DEFAULT_EXPENSE_CATS || {
    '식비': ['식재료', '외식', '커피/간식'], '생활비': ['생필품', '공과금', '주거비'],
    '교통': ['대중교통', '택시', '주유'], '쇼핑': ['의류', '뷰티', '기타'],
    '문화/여가': ['영화/도서', '여행', '모임'], '의료/건강': ['병원', '약국', '운동'],
    '가족': ['부모님', '반려동물'], '기타': ['기타']
  };
}

function saveStoredCategories(cats) {
  // 로컬과 클라우드에 저장할 때 _order 키를 몰래 넣어서 순서 박제!
  const saveObj = { ...cats, _order: Object.keys(cats) };
  localStorage.setItem('mingle_expense_custom_cats', JSON.stringify(saveObj));
  
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('categories').set(saveObj).catch(e => console.error(e));
  }
  if (typeof refreshExpenseWidgetDropdowns === 'function') refreshExpenseWidgetDropdowns();
  renderSettingCategoryFullList();
}

// 2. 새롭고 직관적인 카테고리 UI 렌더링
function renderSettingCategoryFullList() {
  const container = document.getElementById('settingCategoryFullList');
  if (!container) return;
  const cats = getStoredCategories();
  
  container.innerHTML = Object.keys(cats).map(main => `
    <div class="bg-stone-50 border border-stone-200 rounded-xl p-2.5 shadow-2xs">
      <div class="flex justify-between items-center mb-2 border-b border-stone-100 pb-2">
        <div class="font-bold text-stone-800 text-xs">${main}</div>
        <div class="flex gap-1">
          <button onclick="moveMainCategory('${main}', -1)" class="text-[10px] text-stone-500 hover:text-stone-800 bg-white border border-stone-200 px-1.5 py-0.5 rounded transition">▲</button>
          <button onclick="moveMainCategory('${main}', 1)" class="text-[10px] text-stone-500 hover:text-stone-800 bg-white border border-stone-200 px-1.5 py-0.5 rounded transition">▼</button>
          <button onclick="deleteMainCategory('${main}')" class="text-[10px] text-rose-500 hover:text-rose-700 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded ml-1 transition">✕ 삭제</button>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-2">
        ${cats[main].map(sub => `
          <div class="flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-800 px-1.5 py-0.5 rounded-lg text-[10px] font-bold">
            <span>${sub}</span>
            <button onclick="deleteSubCategory('${main}', '${sub}')" class="text-amber-500 hover:text-rose-500 ml-1">✕</button>
          </div>
        `).join('')}
      </div>
      <div class="flex gap-1.5">
        <input type="text" id="newSub_${main}" placeholder="소분류 추가..." class="flex-1 border border-stone-200 rounded-lg px-2 py-1 text-[10px] focus:outline-stone-400">
        <button onclick="addNewSubCategoryBtn('${main}')" class="px-2.5 py-1 bg-amber-400 hover:bg-amber-500 text-amber-950 rounded-lg text-[10px] font-bold transition">추가</button>
      </div>
    </div>
  `).join('');
}

// 모달 열릴 때 새 UI 그려주도록 덮어쓰기
const originalOpenExpenseCategorySettingModal = typeof openExpenseCategorySettingModal === 'function' ? openExpenseCategorySettingModal : function(){};
openExpenseCategorySettingModal = function() {
  originalOpenExpenseCategorySettingModal();
  renderSettingCategoryFullList();
}

// 카테고리 기능들 (프롬프트/버튼용)
function addNewMainCategoryPrompt() {
  const val = prompt('새로운 대분류 이름을 입력해주세요:');
  if (!val || !val.trim()) return;
  const cats = getStoredCategories();
  if (cats[val.trim()]) return alert('이미 존재하는 대분류입니다.');
  cats[val.trim()] = ['기타'];
  saveStoredCategories(cats);
}

function addNewSubCategoryBtn(mainCat) {
  const input = document.getElementById(`newSub_${mainCat}`);
  const val = input.value.trim();
  if (!val) return;
  const cats = getStoredCategories();
  if (!cats[mainCat]) cats[mainCat] = [];
  if (cats[mainCat].includes(val)) return alert('이미 존재하는 소분류입니다.');
  cats[mainCat].push(val);
  saveStoredCategories(cats);
}

function moveMainCategory(mainCat, direction) {
  const cats = getStoredCategories();
  const keys = Object.keys(cats);
  const idx = keys.indexOf(mainCat);
  if (idx < 0) return;
  const targetIdx = idx + direction;
  if (targetIdx < 0 || targetIdx >= keys.length) return;
  
  const temp = keys[idx];
  keys[idx] = keys[targetIdx];
  keys[targetIdx] = temp;
  
  const newCats = {};
  keys.forEach(k => newCats[k] = cats[k]);
  saveStoredCategories(newCats);
}

function deleteMainCategory(mainCat) {
  if (!confirm(`'${mainCat}' 대분류를 삭제하시겠습니까?`)) return;
  const cats = getStoredCategories();
  delete cats[mainCat];
  if (Object.keys(cats).length === 0) cats['기타'] = ['기타'];
  saveStoredCategories(cats);
}

function deleteSubCategory(mainCat, subCat) {
  const cats = getStoredCategories();
  if (!cats[mainCat]) return;
  cats[mainCat] = cats[mainCat].filter(s => s !== subCat);
  if (cats[mainCat].length === 0) cats[mainCat].push('기타');
  saveStoredCategories(cats);
}

// 3. 🚨 잃어버린 지출 추가/삭제 버그 완벽 복구 🚨
function saveNewAccountBookExpense() {
  const dateVal = document.getElementById('addAbExpDate').value;
  const timeVal = document.getElementById('addAbExpTime').value.trim() || '12:00';
  const mainCat = document.getElementById('addAbExpMainCat').value;
  const subCat = document.getElementById('addAbExpSubCat').value;
  const titleVal = document.getElementById('addAbExpTitle').value.trim();
  const payVal = document.getElementById('addAbExpPay').value;
  const amtVal = parseFloat(document.getElementById('addAbExpAmt').value) || 0;

  if (!dateVal) return alert('날짜를 입력해주세요.');
  if (amtVal <= 0) return alert('금액을 입력해주세요.');

  let dayData = {};
  try { dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateVal) || '{}'); } catch(e) {}
  if (!Array.isArray(dayData.expenses)) dayData.expenses = [];

  dayData.expenses.push({
    id: 'exp_' + Date.now(),
    date: dateVal, time: timeVal,
    mainCat: mainCat, category: `${mainCat}/${subCat}`, subCategory: subCat,
    title: titleVal || subCat, memo: titleVal || subCat,
    payMethod: payVal, payment: payVal, amount: amtVal
  });

  if (typeof saveDayDataLocal === 'function') saveDayDataLocal(dateVal, dayData);
  else localStorage.setItem('mingle_day_' + dateVal, JSON.stringify(dayData));

  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(dateVal).set({ expenses: dayData.expenses }, { merge: true }).catch(console.error);
  }

  const modal = document.getElementById('modalAbExpenseAdd');
  if (modal) modal.classList.add('hidden');
  
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
}

function deleteAccountBookExpenseEntry(dateStr, idx) {
  if (!confirm('이 지출 내역을 삭제할까요?')) return;
  let dayData = {};
  try { dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateStr) || '{}'); } catch(e) {}
  if (!Array.isArray(dayData.expenses)) return;

  const sorted = [...dayData.expenses].sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  const targetItem = sorted[idx] || dayData.expenses[idx];
  
  if (targetItem) {
    const realIdx = dayData.expenses.findIndex(e => String(e.id) === String(targetItem.id));
    if (realIdx > -1) dayData.expenses.splice(realIdx, 1);
  } else {
    dayData.expenses.splice(idx, 1);
  }

  if (typeof saveDayDataLocal === 'function') saveDayDataLocal(dateStr, dayData);
  else localStorage.setItem('mingle_day_' + dateStr, JSON.stringify(dayData));

  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(dateStr).set({ expenses: dayData.expenses }, { merge: true }).catch(console.error);
  }

  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
}

// ==========================================
// 🚑 결제수단 [object Object] 표시 버그 수정
// ==========================================

function openAddAccountBookExpenseModal(defaultDate) {
  const cats = getStoredCategories();
  const mainCats = Object.keys(cats);
  const defaultMain = mainCats[0] || '식비';
  const defaultSubs = cats[defaultMain] || ['기타'];
  
  // 💡 여기서 객체({name: '하나카드', target: 30000})에서 이름('하나카드')만 쏙 뽑아오기!
  const rawPayMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : [{name:'현금'}, {name:'카드'}, {name:'계좌이체'}, {name:'간편결제'}];
  const payMethods = rawPayMethods.map(p => typeof p === 'object' ? p.name : p);

  const now = new Date();
  const curTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  let modalEl = document.getElementById('modalAbExpenseAdd');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalAbExpenseAdd';
    document.body.appendChild(modalEl);
  }

  modalEl.className = 'fixed inset-0 z-[70] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>➕</span> 가계부 지출 추가</h3>
        <button type="button" onclick="document.getElementById('modalAbExpenseAdd').classList.add('hidden')" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>
      <div class="space-y-2.5 text-xs">
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label><input type="date" id="addAbExpDate" value="${defaultDate}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
          <input type="text" id="addAbExpTime" value="${curTime}" onkeyup="if(typeof formatSmartTimeInput === 'function') formatSmartTimeInput(this)" maxlength="5" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs"></div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label><select id="addAbExpMainCat" onchange="onAbAddMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${mainCats.map(m => `<option value="${m}">${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label><select id="addAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${defaultSubs.map(s => `<option value="${s}">${s}</option>`).join('')}</select></div>
        </div>
        <div><label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label><input type="text" id="addAbExpTitle" placeholder="예: 맛있는 점심" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label><select id="addAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">${payMethods.map(m => `<option value="${m}">${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label><input type="number" id="addAbExpAmt" placeholder="0" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs"></div>
        </div>
      </div>
      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseAdd').classList.add('hidden')" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveNewAccountBookExpense()" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">추가하기</button>
      </div>
    </div>
  `;
  modalEl.classList.remove('hidden');
  const timeInp = document.getElementById('addAbExpTime');
  if (timeInp) { timeInp.onfocus = function() { this.value = ''; }; }
}

function openEditAccountBookExpenseModal(dateStr, idx) {
  let dayData = {};
  try { dayData = JSON.parse(localStorage.getItem('mingle_day_' + dateStr) || '{}'); } catch(e) {}
  if (!Array.isArray(dayData.expenses)) return;

  const sorted = [...dayData.expenses].sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  const item = sorted[idx] || dayData.expenses[idx];
  if (!item) return;

  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
  const mainCats = Object.keys(cats);
  
  // 💡 수정 모달에서도 이름만 쏙 뽑아오기!
  const rawPayMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : [{name:'현금'}, {name:'카드'}, {name:'계좌이체'}, {name:'간편결제'}];
  const payMethods = rawPayMethods.map(p => typeof p === 'object' ? p.name : p);

  const rawCat = item.category || item.subCategory || '';
  let curMain = item.mainCat || '';
  let curSub = '';

  if (rawCat.includes('/')) {
    const parts = rawCat.split('/');
    if (!curMain) curMain = parts[0].trim();
    curSub = parts[1].trim();
  } else {
    curSub = rawCat;
    if (!curMain) curMain = mainCats.find(k => (cats[k] || []).includes(curSub)) || mainCats[0] || '식비';
  }
  if (!curMain) curMain = mainCats[0] || '식비';
  const subOptions = cats[curMain] || [curSub || '기타'];

  let modalEl = document.getElementById('modalAbExpenseEdit');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalAbExpenseEdit';
    document.body.appendChild(modalEl);
  }

  const curPay = item.payMethod || item.payment || '';

  modalEl.className = 'fixed inset-0 z-[70] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full space-y-3.5 shadow-xl border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>✏️</span> 지출 내역 수정</h3>
        <button type="button" onclick="document.getElementById('modalAbExpenseEdit').classList.add('hidden')" class="text-stone-400 hover:text-stone-600 font-bold text-base">&times;</button>
      </div>
      <div class="space-y-2.5 text-xs">
        <input type="hidden" id="editAbExpId" value="${item.id}">
        <input type="hidden" id="editAbExpOldDate" value="${item.date || dateStr}">
        
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label><input type="date" id="editAbExpDate" value="${item.date || dateStr}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
          <input type="text" id="editAbExpTime" value="${item.time || ''}" onkeyup="if(typeof formatSmartTimeInput === 'function') formatSmartTimeInput(this)" maxlength="5" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs"></div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label><select id="editAbExpMainCat" onchange="onAbEditMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${mainCats.map(m => `<option value="${m}" ${m === curMain ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label><select id="editAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${subOptions.map(s => `<option value="${s}" ${s === curSub ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        </div>
        <div><label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label><input type="text" id="editAbExpTitle" value="${item.title || item.memo || ''}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label><select id="editAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">${payMethods.map(m => `<option value="${m}" ${m === curPay ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label><input type="number" id="editAbExpAmt" value="${item.amount || 0}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs"></div>
        </div>
      </div>
      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseEdit').classList.add('hidden')" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveEditedAccountBookExpenseSafe()" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">수정 완료</button>
      </div>
    </div>
  `;
  modalEl.classList.remove('hidden');
}

// ==========================================
// 🚑 잃어버린 수정 저장 기능 복구 (ReferenceError 해결!)
// ==========================================

function saveEditedAccountBookExpenseSafe() {
  const targetId = document.getElementById('editAbExpId').value;
  const oldDate = document.getElementById('editAbExpOldDate').value;
  
  let oldDayData = {};
  try { oldDayData = JSON.parse(localStorage.getItem('mingle_day_' + oldDate) || '{}'); } catch(e) {}
  if (!Array.isArray(oldDayData.expenses)) return;

  const realIdx = oldDayData.expenses.findIndex(e => String(e.id) === String(targetId));
  if (realIdx === -1) return;

  const newDate = document.getElementById('editAbExpDate').value;
  const newTime = document.getElementById('editAbExpTime').value.trim();
  const mainCat = document.getElementById('editAbExpMainCat').value;
  const subCat = document.getElementById('editAbExpSubCat').value;
  const newTitle = document.getElementById('editAbExpTitle').value.trim();
  const newPay = document.getElementById('editAbExpPay').value;
  const newAmt = parseFloat(document.getElementById('editAbExpAmt').value) || 0;
  const fullCategory = `${mainCat}/${subCat}`;

  const updatedItemFields = { 
      time: newTime, mainCat: mainCat, subCat: subCat, category: fullCategory, subCategory: subCat, 
      title: newTitle, memo: newTitle, payMethod: newPay, payment: newPay, amount: newAmt 
  };

  if (newDate === oldDate) {
    oldDayData.expenses[realIdx] = { ...oldDayData.expenses[realIdx], ...updatedItemFields };
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (typeof db !== 'undefined' && db) db.collection('diary_days').doc(oldDate).set({ expenses: oldDayData.expenses }, { merge: true }).catch(console.error);
  } else {
    const movedItem = oldDayData.expenses.splice(realIdx, 1)[0];
    const finalMovedItem = { ...movedItem, ...updatedItemFields, date: newDate };
    
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(oldDate, oldDayData);
    if (typeof db !== 'undefined' && db) db.collection('diary_days').doc(oldDate).set({ expenses: oldDayData.expenses }, { merge: true }).catch(console.error);

    let newDayData = {};
    try { newDayData = JSON.parse(localStorage.getItem('mingle_day_' + newDate) || '{}'); } catch(e) {}
    if (!Array.isArray(newDayData.expenses)) newDayData.expenses = [];
    newDayData.expenses.push(finalMovedItem);

    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(newDate, newDayData);
    if (typeof db !== 'undefined' && db) db.collection('diary_days').doc(newDate).set({ expenses: newDayData.expenses }, { merge: true }).catch(console.error);
    window.abSelectedDate = newDate;
  }

  const modalEl = document.getElementById('modalAbExpenseEdit');
  if (modalEl) modalEl.classList.add('hidden');
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
}

// ==========================================
// 🚑 일일페이지 위젯 결제수단 [object Object] 표시 버그 수정
// ==========================================

// 기존에 만들었던 '위젯 카테고리 갱신 함수'를 업그레이드! (결제수단까지 싹 고침)
function refreshExpenseWidgetDropdowns() {
  // 1. 대분류/소분류 갱신
  const mainSel = document.getElementById('expenseMainCatSelect');
  const subSel = document.getElementById('expenseSubCatSelect');
  if (mainSel && subSel) {
    const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : (window.DEFAULT_EXPENSE_CATS || {});
    const mainKeys = Object.keys(cats);
    
    const currentMain = mainSel.value || mainKeys[0];
    mainSel.innerHTML = mainKeys.map(k => `<option value="${k}">${k}</option>`).join('');
    if (mainKeys.includes(currentMain)) mainSel.value = currentMain;
    else mainSel.value = mainKeys[0];

    const subKeys = cats[mainSel.value] || ['기타'];
    const currentSub = subSel.value;
    subSel.innerHTML = subKeys.map(k => `<option value="${k}">${k}</option>`).join('');
    if (subKeys.includes(currentSub)) subSel.value = currentSub;
    else subSel.value = subKeys[0];
  }

  // 2. 💡 결제수단 갱신 (이게 누락돼서 [object Object]가 떴었음!)
  const paySel = document.getElementById('expensePayMethodSelect');
  if (paySel) {
    const rawPayMethods = typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : [{name:'현금'}, {name:'카드'}, {name:'계좌이체'}, {name:'간편결제'}];
    // 객체에서 이름(name)만 쏙 뽑아내기
    const payMethodNames = rawPayMethods.map(p => typeof p === 'object' ? p.name : p);
    
    const currentPay = paySel.value;
    paySel.innerHTML = payMethodNames.map(m => `<option value="${m}">${m}</option>`).join('');
    
    if (payMethodNames.includes(currentPay)) paySel.value = currentPay;
    else if (payMethodNames.length > 0) paySel.value = payMethodNames[0];
  }
}

// 결제수단 설정이 변경될 때, 위젯 쪽 셀렉트박스도 즉시 새로고침되도록 함수 덮어쓰기
saveStoredPayMethods = function(methods) {
  localStorage.setItem('mingle_expense_pay_methods', JSON.stringify(methods));
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('pay_methods').set({ methods }).catch(e=>console.error(e));
  }
  if (typeof renderSettingPayMethods === 'function') renderSettingPayMethods();
  refreshExpenseWidgetDropdowns(); // 위젯 결제수단도 즉시 반영!
};

// 화면 켜질 때 [object Object] 뜬 거 싹 지우고 예쁘게 다시 그려주기
document.addEventListener('DOMContentLoaded', refreshExpenseWidgetDropdowns);
setTimeout(refreshExpenseWidgetDropdowns, 500); 

// ==========================================
// 📚 책장 서랍 파이어베이스 동기화 & 문장 수집 기능 추가
// ==========================================

unsubscribeBooks = null;

// 1. 책장 실시간 동기화 (폰 <-> 아이패드 연동의 핵심!)
function subscribeBookDrawer() {
  if (typeof db === 'undefined' || !db) return;
  if (unsubscribeBooks) unsubscribeBooks();
  
  unsubscribeBooks = db.collection('mingle_data').doc('library').onSnapshot(doc => {
    if (doc.exists) {
      const data = doc.data();
      if (data.bookList) {
        localStorage.setItem('mingle_books', JSON.stringify(data.bookList));
        if (typeof renderBookList === 'function') renderBookList(); // 기존 화면 갱신
      }
    }
  }, err => console.error('책장 동기화 에러:', err));
}

// 초기 로딩 시 책장 동기화 시작!
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(subscribeBookDrawer, 1000); 
});

function saveBooksToLocalAndCloud(books) {
  localStorage.setItem('mingle_books', JSON.stringify(books));
  if (typeof db !== 'undefined' && db) {
    db.collection('mingle_data').doc('library').set({ bookList: books }, { merge: true }).catch(console.error);
  }
  if (typeof renderBookList === 'function') renderBookList();
}

// 2. 🚨 에러 났던 모달 닫기 함수 추가!
function closeBookDetailModal() {
  const modal = document.getElementById('modalBookDetail');
  if (modal) modal.classList.add('hidden');
}

// 3. 인상깊은 구절 필드 동적 추가
function addBookQuoteField(page = '', text = '') {
  const container = document.getElementById('bookQuotesContainer');
  if (!container) return;

  const idx = Date.now() + Math.floor(Math.random() * 1000);
  const html = `
    <div id="quote_${idx}" class="flex gap-1.5 items-start bg-white p-2 rounded-lg border border-amber-200/60 shadow-inner group">
      <input type="text" placeholder="p.123" value="${page}" class="quote-page-input w-14 border border-stone-200 rounded-md px-1.5 py-1.5 text-[10px] text-stone-700 text-center focus:outline-amber-400">
      <textarea rows="1" placeholder="인상깊은 문장..." oninput="this.style.height = ''; this.style.height = this.scrollHeight + 'px'" class="quote-text-input flex-1 border border-stone-200 rounded-md px-2 py-1.5 text-[10px] text-stone-700 resize-none focus:outline-amber-400 overflow-hidden min-h-[28px]">${text}</textarea>
      <button type="button" onclick="document.getElementById('quote_${idx}').remove()" class="text-stone-300 hover:text-rose-500 font-bold px-1 py-0.5">&times;</button>
    </div>
  `;
  container.insertAdjacentHTML('beforeend', html);
  
  // 방금 추가된 textarea 높이 자동 조절
  const newTextarea = document.querySelector(`#quote_${idx} textarea`);
  if(newTextarea) {
    newTextarea.style.height = '';
    newTextarea.style.height = newTextarea.scrollHeight + 'px';
  }
}

// 4. 모달 열기 로직 덮어쓰기 (기존 데이터 & 문장 불러오기)
function openBookDetailModal(bookId = null) {
  const modal = document.getElementById('modalBookDetail');
  if (!modal) return;
  
  const titleEl = document.getElementById('bookModalTitle');
  const delBtn = document.getElementById('btnDeleteBook');
  const quoteContainer = document.getElementById('bookQuotesContainer');
  
  // 인풋 초기화
  document.getElementById('editBookId').value = '';
  document.getElementById('bookTitleInput').value = '';
  document.getElementById('bookAuthorInput').value = '';
  document.getElementById('bookPublisherInput').value = '';
  document.getElementById('bookStatusSelect').value = '읽는 중';
  document.getElementById('bookRatingSelect').value = '0';
  document.getElementById('bookReviewInput').value = '';
  document.getElementById('bookCoverImg').src = '';
  document.getElementById('bookCoverImg').classList.add('hidden');
  document.getElementById('bookCoverPlaceholder').classList.remove('hidden');
  quoteContainer.innerHTML = '';

  if (bookId) {
    titleEl.innerHTML = '<span>✏️</span> 도서 상세 / 수정';
    delBtn.classList.remove('hidden');
    
    let books = [];
    try { books = JSON.parse(localStorage.getItem('mingle_books') || '[]'); } catch(e) {}
    const book = books.find(b => String(b.id) === String(bookId));
    
    if (book) {
      document.getElementById('editBookId').value = book.id;
      document.getElementById('bookTitleInput').value = book.title || '';
      document.getElementById('bookAuthorInput').value = book.author || '';
      document.getElementById('bookPublisherInput').value = book.publisher || '';
      document.getElementById('bookStatusSelect').value = book.status || '읽는 중';
      document.getElementById('bookRatingSelect').value = book.rating || '0';
      document.getElementById('bookReviewInput').value = book.review || '';
      
      if (book.coverUrl) {
        document.getElementById('bookCoverImg').src = book.coverUrl;
        document.getElementById('bookCoverImg').classList.remove('hidden');
        document.getElementById('bookCoverPlaceholder').classList.add('hidden');
      }

      // 문장 렌더링
      if (book.quotes && book.quotes.length > 0) {
        book.quotes.forEach(q => addBookQuoteField(q.page, q.text));
      } else {
        addBookQuoteField(); // 비어있으면 1칸 기본 생성
      }
    }
  } else {
    titleEl.innerHTML = '<span>📚</span> 도서 신규 등록';
    delBtn.classList.add('hidden');
    addBookQuoteField(); // 비어있으면 1칸 기본 생성
  }

  // 💡 [수정] 저장된 문장 불러오기 (변수 선언 에러 영구 박멸!)
  if (document.getElementById('bookQuotesContainer')) {
    document.getElementById('bookQuotesContainer').innerHTML = '';
  }
  
  if (typeof book !== 'undefined' && book && book.quotes && book.quotes.length > 0) {
    book.quotes.forEach(q => addBookQuoteField(q.page, q.text));
  } else {
    addBookQuoteField(); 
  }

  modal.classList.remove('hidden');
}

// 5. 책장 저장 로직 덮어쓰기 (문장 수집 포함)
function saveBookDetail() {
  const id = document.getElementById('editBookId').value;
  const title = document.getElementById('bookTitleInput').value.trim();
  const author = document.getElementById('bookAuthorInput').value.trim();
  const publisher = document.getElementById('bookPublisherInput').value.trim();
  const status = document.getElementById('bookStatusSelect').value;
  const rating = document.getElementById('bookRatingSelect').value;
  const review = document.getElementById('bookReviewInput').value.trim();
  const coverUrl = document.getElementById('bookCoverImg').src;

  if (!title) return alert('도서명을 입력해주세요.');

  // 💡 문장 싹 긁어오기
  const quotes = [];
  const quotePages = document.querySelectorAll('.quote-page-input');
  const quoteTexts = document.querySelectorAll('.quote-text-input');
  for (let i = 0; i < quotePages.length; i++) {
    const p = quotePages[i].value.trim();
    const t = quoteTexts[i].value.trim();
    if (p || t) quotes.push({ page: p, text: t });
  }

  let books = [];
  try { books = JSON.parse(localStorage.getItem('mingle_books') || '[]'); } catch(e) {}

  if (id) {
    const idx = books.findIndex(b => String(b.id) === String(id));
    if (idx > -1) {
      books[idx] = { ...books[idx], title, author, publisher, status, rating, review, quotes, coverUrl: coverUrl.includes(window.location.origin) ? '' : coverUrl };
    }
  } else {
    books.push({
      id: 'book_' + Date.now(),
      title, author, publisher, status, rating, review, quotes,
      coverUrl: coverUrl.includes(window.location.origin) ? '' : coverUrl,
      createdAt: new Date().toISOString()
    });
  }

  saveBooksToLocalAndCloud(books);
  closeBookDetailModal();
}

function deleteBook() {
  const id = document.getElementById('editBookId').value;
  if (!id) return;
  if (!confirm('정말 이 책을 책장에서 삭제할까요?')) return;

  let books = [];
  try { books = JSON.parse(localStorage.getItem('mingle_books') || '[]'); } catch(e) {}
  books = books.filter(b => String(b.id) !== String(id));
  
  saveBooksToLocalAndCloud(books);
  closeBookDetailModal();
}

// ==========================================
// 📚 책장: 문장 수집 필드 추가 기능
// ==========================================
function addBookQuoteField(page = '', text = '') {
  const container = document.getElementById('bookQuotesContainer');
  if (!container) return;

  const idx = Date.now() + Math.floor(Math.random() * 1000);
  const html = `
    <div id="quote_${idx}" class="flex gap-1.5 items-start bg-white p-2 rounded-lg border border-amber-200/60 shadow-inner group">
      <input type="text" placeholder="p.12" value="${page}" class="quote-page-input w-12 border border-stone-200 rounded-md px-1.5 py-1.5 text-[10px] text-stone-700 text-center focus:outline-amber-400">
      <textarea rows="1" placeholder="인상깊은 문장..." oninput="this.style.height = ''; this.style.height = this.scrollHeight + 'px'" class="quote-text-input flex-1 border border-stone-200 rounded-md px-2 py-1.5 text-[10px] text-stone-700 resize-none focus:outline-amber-400 overflow-hidden min-h-[28px]">${text}</textarea>
      <button type="button" onclick="document.getElementById('quote_${idx}').remove()" class="text-stone-300 hover:text-rose-500 font-bold px-1 py-0.5">&times;</button>
    </div>
  `;
  container.insertAdjacentHTML('beforeend', html);
  
  const newTextarea = document.querySelector(`#quote_${idx} textarea`);
  if(newTextarea) {
    newTextarea.style.height = '';
    newTextarea.style.height = newTextarea.scrollHeight + 'px';
  }
}

// ==========================================
// 📚 등록된 책 상세/수정 모달 열기 함수 (ReferenceError 해결)
// ==========================================
function openBookEditModal(id) {
  const modal = document.getElementById('bookDetailModal');
  if (!modal) return;

  // 1. 선택한 책 데이터 가져오기
  const books = getBooksMaster();
  const book = books.find(b => String(b.id) === String(id));
  if (!book) return;

  // 2. 모달에 기존 데이터 쏙쏙 채워넣기
  document.getElementById('bookEditId').value = book.id;
  document.getElementById('bookModalTitle').innerHTML = '<span>✏️</span> 도서 상세 및 수정';
  document.getElementById('bookSearchSection')?.classList.add('hidden');
  document.getElementById('bookModalDeleteBtn')?.classList.remove('hidden');
  document.getElementById('bookHistorySection')?.classList.remove('hidden');

  document.getElementById('bookInputTitle').value = book.title || '';
  document.getElementById('bookInputAuthor').value = book.author || '';
  document.getElementById('bookInputTotalPage').value = book.totalPage || '';
  document.getElementById('bookCoverUrl').value = book.cover || '';
  
  if (document.getElementById('bookInputStatus')) document.getElementById('bookInputStatus').value = book.status || 'reading';
  if (document.getElementById('bookInputStartDate')) document.getElementById('bookInputStartDate').value = book.startDate || '';
  if (document.getElementById('bookInputEndDate')) document.getElementById('bookInputEndDate').value = book.endDate || '';
  if (document.getElementById('bookInputRating')) document.getElementById('bookInputRating').value = book.rating || '5';
  if (document.getElementById('bookInputReview')) document.getElementById('bookInputReview').value = book.review || '';

  // 3. 표지 이미지 불러오기
  const coverImg = document.getElementById('bookPreviewCover');
  const icon = document.getElementById('bookPreviewIcon');
  const text = document.getElementById('bookPreviewText');

  if (book.cover) {
    if (coverImg) {
      coverImg.src = book.cover;
      coverImg.classList.remove('hidden');
    }
    if (icon) icon.classList.add('hidden');
    if (text) text.classList.add('hidden');
  } else {
    if (coverImg) {
      coverImg.src = '';
      coverImg.classList.add('hidden');
    }
    if (icon) icon.classList.remove('hidden');
    if (text) text.classList.remove('hidden');
  }

  // 4. 💡 저장된 문장 수집 목록 예쁘게 불러오기 (에러 안 나는 안전한 방식)
  if (document.getElementById('bookQuotesContainer')) {
    document.getElementById('bookQuotesContainer').innerHTML = '';
  }
  
  if (book.quotes && book.quotes.length > 0) {
    book.quotes.forEach(q => addBookQuoteField(q.page, q.text));
  } else {
    addBookQuoteField(); 
  }

  // 모달 짠! 하고 열기
  modal.classList.remove('hidden');
}

// ==========================================
// 🚑 책장 모달 안 닫히는(버튼 안 먹히는) 버그 픽스
// ==========================================
function closeBookDetailModal() {
  // 우리가 진짜로 쓰는 모달 이름으로 제대로 닫기!
  const modal = document.getElementById('bookDetailModal');
  if (modal) {
    modal.classList.add('hidden');
  } 
  
  // 혹시 몰라서 예전 이름으로 된 모달도 있으면 다 닫아버리게 방어막!
  const oldModal = document.getElementById('modalBookDetail');
  if (oldModal) {
    oldModal.classList.add('hidden');
  }
}

// ==========================================
// 📚 1. 책장 목록 3.5점 별점 표시(✨) 버그 픽스
// ==========================================
function renderBookShelf() {
  const container = document.getElementById('bookshelfList');
  if (!container) return;

  const books = getBooksMaster();
  const filtered = (typeof currentBookFilter === 'undefined' || currentBookFilter === 'all') 
                    ? books : books.filter(b => b.status === currentBookFilter);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="bg-stone-50 rounded-xl p-6 text-center text-stone-400 text-xs border border-stone-200">
        <p>등록된 도서가 없어요 📚</p>
        <p class="text-[10px] mt-1 text-stone-400">[+ 도서 등록]을 눌러 구글 책 검색으로 손쉽게 추가해보세요!</p>
      </div>
    `;
    return;
  }

  const statusBadges = {
    reading: '<span class="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[9px] px-1.5 py-0.2 rounded font-bold">읽는 중</span>',
    completed: '<span class="bg-amber-50 text-amber-900 border border-amber-200 text-[9px] px-1.5 py-0.2 rounded font-bold">완독 🏆</span>',
    wish: '<span class="bg-stone-100 text-stone-600 border border-stone-200 text-[9px] px-1.5 py-0.2 rounded font-bold">위시 🔖</span>',
    stopped: '<span class="bg-rose-50 text-rose-800 border border-rose-200 text-[9px] px-1.5 py-0.2 rounded font-bold">중단</span>'
  };

  container.innerHTML = filtered.map(b => {
    const totalP = b.totalPage || 0;
    const currP = b.currentPage || 0;
    const percent = totalP > 0 ? Math.min(100, Math.round((currP / totalP) * 100)) : 0;

    return `
      <div onclick="openBookEditModal(${b.id})" class="p-3 bg-white rounded-xl border border-stone-200 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer flex gap-3">
        <img src="${b.cover || 'https://via.placeholder.com/60x85?text=Cover'}" class="w-12 h-16 object-cover rounded-md border border-stone-200 shrink-0">
        <div class="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-1">
              <h4 class="font-bold text-xs text-stone-800 truncate">${b.title}</h4>
              ${statusBadges[b.status] || ''}
            </div>
            <p class="text-[10px] text-stone-500 truncate mt-0.5">${b.author || '저자 미상'}</p>
          </div>
          ${totalP > 0 ? `
            <div class="space-y-0.5 mt-1.5">
              <div class="flex justify-between text-[9px] font-mono text-stone-500">
                <span>${currP} /${totalP}p</span>
                <span>${percent}%</span>
              </div>
              <div class="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                <div class="bg-emerald-500 h-full rounded-full transition-all" style="width: ${percent}%"></div>
              </div>
            </div>
          ` : `
            <div class="text-[10px] text-amber-500 mt-1">${getRatingStars(b.rating)}</div>
          `}
        </div>
      </div>
    `;
  }).join('');
}


// ==========================================
// ☁️ 2. 책장 파이어베이스 연동(동기화) 누락 완벽 픽스
// ==========================================
function subscribeArchives() {
  if (typeof renderBookShelf === 'function') renderBookShelf();
  if (typeof renderKnittingShowroom === 'function') renderKnittingShowroom();

  if (!db) return;
  
  // 💡 책장 동기화 (옛날 주소 지우고 올바른 최신 주소로 연결!)
  if (typeof unsubscribeBooks !== 'undefined' && unsubscribeBooks) unsubscribeBooks();
  unsubscribeBooks = db.collection('drawer_book').doc('master').onSnapshot((doc) => {
    if (doc.exists) {
      const data = doc.data().books || [];
      localStorage.setItem('mingle_books_data', JSON.stringify(data));
      if (typeof renderBookShelf === 'function') renderBookShelf();
    }
  }, err => console.error(err));

  // 쇼룸 동기화
  if (typeof unsubscribeKnits !== 'undefined' && unsubscribeKnits) unsubscribeKnits();
  unsubscribeKnits = db.collection('knitting_showroom').onSnapshot((snapshot) => {
    const knits = [];
    snapshot.forEach(doc => knits.push({ id: doc.id, ...doc.data() }));
    localStorage.setItem('mingle_knitting_showroom', JSON.stringify(knits));
    if (typeof renderKnittingShowroom === 'function') renderKnittingShowroom();
  }, err => console.error(err));
}


// ==========================================
// 🗄️ 3. 서랍 탭 새로고침 시 튕기는 현상 완벽 픽스
// ==========================================
var originalSetDrawerSubTab3 = typeof setDrawerSubTab === 'function' ? setDrawerSubTab : function(){};
setDrawerSubTab = function(type) {
  originalSetDrawerSubTab3(type);
  try { sessionStorage.setItem('mingle_drawer_subtab', type); } catch(e) {}
};

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    try {
      const activeTab = localStorage.getItem('mingle_active_tab') || 'day';
      const drawerSub = sessionStorage.getItem('mingle_drawer_subtab');
      if (activeTab === 'drawer' && drawerSub) {
        const hub = document.getElementById('drawerHubGrid');
        if (hub) hub.classList.add('hidden');
        
        ['budget', 'book', 'knit', 'note'].forEach(t => {
          const mod = document.getElementById(`drawer${t.charAt(0).toUpperCase() + t.slice(1)}Module`);
          if (mod) {
            if (t === drawerSub) {
              mod.classList.remove('hidden');
              mod.style.display = 'block';
            } else {
              mod.classList.add('hidden');
              mod.style.display = 'none';
            }
          }
        });

        if (drawerSub === 'budget') {
          if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
        } else if (drawerSub === 'book') {
          if (typeof renderBookShelf === 'function') renderBookShelf();
        } else if (drawerSub === 'knit') {
          if (typeof renderKnittingShowroom === 'function') renderKnittingShowroom();
        }
      }
    } catch(e) {}
  }, 200); // 살짝 딜레이 줘서 안전하게 화면 덮어쓰기!
});


// ==========================================
// ✍️ 4. 서평 데이터 불러올 때 텍스트 박스 높이 자동 조절
// ==========================================
const origOpenBookEditModal2 = typeof openBookEditModal === 'function' ? openBookEditModal : function(){};
openBookEditModal = function(id) {
  origOpenBookEditModal2(id);
  // 모달 켜지고 내용이 다 채워진 직후에, 글자 길이에 맞춰서 박스 길이 쫙 늘려주기!
  setTimeout(() => {
    const ta = document.getElementById('bookInputReview');
    if (ta && ta.value) {
      ta.style.height = ''; 
      ta.style.height = ta.scrollHeight + 'px';
    }
  }, 10);
};

// ==========================================
// 📖 1. 책 클릭 시 감성 '읽기 전용' 모달 띄우기 & 렌더링 변경
// ==========================================

// 기존 책장 그리는 함수를 덮어써서, 누르면 '수정'이 아니라 '읽기 전용 뷰'가 열리게 변경!
function renderBookShelf() {
  const container = document.getElementById('bookshelfList');
  if (!container) return;

  const books = typeof getBooksMaster === 'function' ? getBooksMaster() : [];
  const filtered = (typeof currentBookFilter === 'undefined' || currentBookFilter === 'all') 
                    ? books : books.filter(b => b.status === currentBookFilter);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="bg-stone-50 rounded-xl p-6 text-center text-stone-400 text-xs border border-stone-200">
        <p>등록된 도서가 없어요 📚</p>
        <p class="text-[10px] mt-1 text-stone-400">[+ 도서 등록]을 눌러 구글 책 검색으로 손쉽게 추가해보세요!</p>
      </div>
    `;
    return;
  }

  const statusBadges = {
    reading: '<span class="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[9px] px-1.5 py-0.2 rounded font-bold">읽는 중</span>',
    completed: '<span class="bg-amber-50 text-amber-900 border border-amber-200 text-[9px] px-1.5 py-0.2 rounded font-bold">완독 🏆</span>',
    wish: '<span class="bg-stone-100 text-stone-600 border border-stone-200 text-[9px] px-1.5 py-0.2 rounded font-bold">위시 🔖</span>',
    stopped: '<span class="bg-rose-50 text-rose-800 border border-rose-200 text-[9px] px-1.5 py-0.2 rounded font-bold">중단</span>'
  };

  container.innerHTML = filtered.map(b => {
    const totalP = b.totalPage || 0;
    const currP = b.currentPage || 0;
    const percent = totalP > 0 ? Math.min(100, Math.round((currP / totalP) * 100)) : 0;

    return `
      <!-- 💡 클릭 시 openBookViewModal 이 실행되도록 변경! -->
      <div onclick="openBookViewModal('${b.id}')" class="p-3 bg-white rounded-xl border border-stone-200 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer flex gap-3">
        <img src="${b.cover || 'https://via.placeholder.com/60x85?text=Cover'}" class="w-12 h-16 object-cover rounded-md border border-stone-200 shrink-0">
        <div class="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-1">
              <h4 class="font-bold text-xs text-stone-800 truncate">${b.title}</h4>
              ${statusBadges[b.status] || ''}
            </div>
            <p class="text-[10px] text-stone-500 truncate mt-0.5">${b.author || '저자 미상'}</p>
          </div>
          ${totalP > 0 ? `
            <div class="space-y-0.5 mt-1.5">
              <div class="flex justify-between text-[9px] font-mono text-stone-500">
                <span>${currP} /${totalP}p</span>
                <span>${percent}%</span>
              </div>
              <div class="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                <div class="bg-emerald-500 h-full rounded-full transition-all" style="width: ${percent}%"></div>
              </div>
            </div>
          ` : `
            <div class="text-[10px] text-amber-500 mt-1">${typeof getRatingStars === 'function' ? getRatingStars(b.rating) : '⭐⭐⭐⭐⭐'}</div>
          `}
        </div>
      </div>
    `;
  }).join('');
}

// 📖 깔끔한 감성 '읽기 전용' 책 상세 모달 동적 생성 함수
function openBookViewModal(id) {
  const books = typeof getBooksMaster === 'function' ? getBooksMaster() : [];
  const book = books.find(b => String(b.id) === String(id));
  if (!book) return;

  let modalEl = document.getElementById('modalBookViewOnly');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalBookViewOnly';
    document.body.appendChild(modalEl);
  }

  const statusBadges = {
    reading: '<span class="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] px-2 py-0.5 rounded font-bold">📖 읽는 중</span>',
    completed: '<span class="bg-amber-50 text-amber-900 border border-amber-200 text-[10px] px-2 py-0.5 rounded font-bold">🏆 완독한 책</span>',
    wish: '<span class="bg-stone-100 text-stone-600 border border-stone-200 text-[10px] px-2 py-0.5 rounded font-bold">🔖 위시 도서</span>',
    stopped: '<span class="bg-rose-50 text-rose-800 border border-rose-200 text-[10px] px-2 py-0.5 rounded font-bold">⏸️ 중단됨</span>'
  };

  const quotesHtml = (book.quotes && book.quotes.length > 0) ? book.quotes.map(q => `
    <div class="flex gap-2 items-start mb-2.5">
      ${q.page ? `<span class="shrink-0 text-[9px] font-bold text-amber-700 bg-amber-100/60 border border-amber-200 px-1.5 py-0.5 rounded shadow-2xs mt-0.5">p.${q.page}</span>` : ''}
      <p class="text-[11px] text-stone-700 leading-relaxed break-words">${q.text}</p>
    </div>
  `).join('') : '<p class="text-[11px] text-stone-400 py-1 italic">수집된 문장이 없습니다.</p>';

  modalEl.className = 'fixed inset-0 z-[80] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-sm w-full shadow-xl max-h-[85vh] overflow-y-auto no-scrollbar flex flex-col relative">
      
      <!-- 상단 액션 버튼 (수정 & 닫기) -->
      <div class="absolute top-4 right-4 flex gap-1.5">
        <button onclick="openBookEditModalFromView('${id}')" class="bg-stone-100 hover:bg-stone-200 text-stone-600 px-2 py-1.5 rounded-lg text-[10px] font-bold transition shadow-2xs">✏️ 수정</button>
        <button onclick="document.getElementById('modalBookViewOnly').classList.add('hidden')" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1.5 rounded-lg text-[10px] font-bold transition shadow-2xs">✕ 닫기</button>
      </div>

      <div class="flex gap-4 items-start pt-8 pb-4 border-b border-stone-100">
        <img src="${book.cover || 'https://via.placeholder.com/60x85?text=Cover'}" class="w-20 h-28 object-cover rounded-md border border-stone-200 shadow-sm shrink-0">
        <div class="flex-1 space-y-1.5 min-w-0">
          <div class="mb-1">${statusBadges[book.status] || ''}</div>
          <h4 class="font-bold text-sm text-stone-800 leading-snug break-words pr-2">${book.title}</h4>
          <p class="text-[11px] text-stone-500 truncate">${book.author || '저자 미상'}</p>
          <div class="text-[10px] text-amber-500 pt-1">${typeof getRatingStars === 'function' ? getRatingStars(book.rating) : '⭐⭐⭐⭐⭐'} <span class="text-stone-400 font-bold ml-0.5">${book.rating || 5}</span></div>
          ${book.totalPage ? `<p class="text-[10px] text-stone-400 font-mono mt-1">총 ${book.totalPage}p</p>` : ''}
        </div>
      </div>

      ${book.review ? `
        <div class="mt-4 bg-stone-50 border border-stone-100 p-3.5 rounded-xl shadow-inner">
          <h4 class="text-[10px] font-bold text-stone-500 mb-1.5">💬 한 줄 서평 / 메모</h4>
          <p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap break-words">${book.review}</p>
        </div>
      ` : ''}

      <div class="mt-4 bg-amber-50/50 border border-amber-100/60 p-3.5 rounded-xl">
        <h4 class="text-[11px] font-bold text-amber-900 mb-3 flex items-center gap-1 border-b border-amber-100 pb-1.5"><span>✍️</span> 인상깊은 구절</h4>
        ${quotesHtml}
      </div>
      
      ${book.startDate || book.endDate ? `
        <div class="mt-4 text-[9px] text-stone-400 font-mono text-right bg-white">
          🗓 독서 기간 : ${book.startDate || '?'} ~ ${book.endDate || '?'}⁠
        </div>
      ` : ''}

    </div>
  `;
  modalEl.classList.remove('hidden');
}

// ✏️ 읽기 모드에서 수정 버튼 눌렀을 때: 읽기 창 닫고 기존 수정 창 띄우기!
function openBookEditModalFromView(id) {
  document.getElementById('modalBookViewOnly').classList.add('hidden');
  if (typeof openBookEditModal === 'function') openBookEditModal(id);
}


// ==========================================
// 🗄️ 2. 서랍 탭 새로고침 시 튕기는 현상 (타이밍 개선 완벽 픽스)
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  // 브라우저가 화면을 다 그린 뒤에 아주 살짝 딜레이를 줘서 안전하게 탭 전환
  setTimeout(() => {
    try {
      const activeTab = localStorage.getItem('mingle_active_tab');
      const drawerSub = sessionStorage.getItem('mingle_drawer_subtab');
      
      if (activeTab === 'drawer' && drawerSub) {
        // 1. 하단 네비게이션 바 '서랍' 활성화 유지
        if (typeof switchTab === 'function') switchTab('drawer');
        
        // 2. 4단 로비 닫고, 세부 모듈(책장/가계부/쇼룸) 진입 함수 실행!
        if (typeof enterDrawerSub === 'function') {
          enterDrawerSub(drawerSub);
        }
        
        // 3. 서브 탭 색상/상태 활성화
        if (typeof setDrawerSubTab === 'function') {
          setDrawerSubTab(drawerSub);
        }
      }
    } catch(e) {}
  }, 250); 
});

// ==========================================
// 👗 OOTD 노션 스타일 검색 & 기기 간 누적 횟수 동기화 패치
// ==========================================

// 1. 검색창 입력 시 리스트 실시간 필터링
function onOotdSearchInput() {
  const q = document.getElementById('ootdNewClothInput').value.trim();
  renderClosetModalList(q);
}

// 2. 검색창에서 Enter 쳤을 때 (있으면 입기, 없으면 새로 등록 후 입기)
function handleOotdEnterKey(event) {
  if (event.key !== 'Enter') return;
  
  const q = document.getElementById('ootdNewClothInput').value.trim();
  if (!q) return;
  
  const closet = getClosetData();
  const list = closet[activeCategory] || [];
  const exactMatch = list.find(c => c.name.toLowerCase() === q.toLowerCase());
  
  if (exactMatch) {
    toggleSelectCloth(activeCategory, exactMatch.id);
    document.getElementById('ootdNewClothInput').value = '';
    renderClosetModalList();
  } else {
    addNewClothToCloset();
  }
}

// 3. 옷장 목록 렌더링 덮어쓰기 (검색 + 착용 횟수 파이어베이스 정렬)
function renderClosetModalList(searchQuery = '') {
  const container = document.getElementById('ootdClosetList');
  if (!container) return;
  container.innerHTML = '';

  const closet = getClosetData();
  let list = (closet[activeCategory] || []).slice();
  
  // 🔍 검색어 필터링
  if (searchQuery) {
    list = list.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }
  
  let dayData = {};
  try {
    const key = 'mingle_day_' + currentDate;
    dayData = JSON.parse(localStorage.getItem(key) || '{}');
  } catch(e) {
    dayData = (typeof getDayDataLocal === 'function' ? getDayDataLocal(currentDate) : window.currentDayData) || {};
  }
  
  const selObj = dayData.ootdSelected || dayData.ootd || {};
  let selectedIds = selObj[activeCategory] || [];
  if (!Array.isArray(selectedIds)) selectedIds = selectedIds ? [String(selectedIds)] : [];

  // ✨ 노션 스타일: 검색했는데 똑같은 이름이 없으면 '새로 추가하기' 버튼 생성!
  const exactMatch = (closet[activeCategory] || []).find(c => c.name.toLowerCase() === searchQuery.toLowerCase());
  if (searchQuery && !exactMatch) {
    const addBtn = document.createElement('div');
    addBtn.className = 'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs border cursor-pointer select-none transition-all bg-amber-50 border-amber-300 text-amber-900 font-bold shadow-xs w-full justify-center mb-1.5';
    addBtn.innerHTML = `<span>✨ '${searchQuery}' 새로 추가하기 (Enter)</span>`;
    addBtn.onclick = () => addNewClothToCloset();
    container.appendChild(addBtn);
  }

  if (list.length === 0 && !searchQuery) {
    container.innerHTML = '<span class="text-[11px] text-stone-400 p-2 w-full text-center">등록된 옷이 없어요. 검색창에 입력해서 추가해보세요!</span>';
    return;
  }

  // ☁️ 파이어베이스에 저장된 진짜 누적 횟수(wearCount) 기준으로 정렬!
  list.sort((a, b) => (b.wearCount || 0) - (a.wearCount || 0));

  list.forEach(item => {
    const isSelected = selectedIds.map(String).includes(String(item.id));
    const btn = document.createElement('div');
    btn.className = isSelected 
      ? 'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs border cursor-pointer select-none transition-all bg-amber-100 border-amber-300 font-bold text-amber-900 shadow-xs ring-1 ring-amber-400' 
      : 'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs border cursor-pointer select-none transition-all bg-white border-stone-200 text-stone-600 hover:bg-stone-50';

    const wearCnt = item.wearCount || 0;

    btn.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full border border-stone-300 shrink-0 pointer-events-none" style="background-color: ${item.color || '#A8A29E'};"></span>
      <span class="cloth-title flex-1 pointer-events-none">${item.name}</span>
      <span class="text-[10px] text-stone-400 font-normal shrink-0 pointer-events-none">(${wearCnt}회)</span>
      <button type="button" onclick="event.stopPropagation(); editClothName('${item.id}', '${item.name.replace(/'/g, "\\'")}')" title="이름 수정" class="text-stone-300 hover:text-stone-500 p-1 transition-colors flex items-center">
        <svg class="w-3 h-3 stroke-current" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
      </button>
      <button type="button" onclick="event.stopPropagation(); deleteClothFromCloset('${item.id}')" title="삭제" class="text-stone-300 hover:text-red-400 px-1 text-sm font-bold transition-colors">×</button>
    `;

    btn.onclick = () => toggleSelectCloth(activeCategory, item.id);
    container.appendChild(btn);
  });
}

// 4. 옷 토글 시 누적 횟수를 클라우드에 쏴주기
function toggleSelectCloth(category, id) {
  const strId = String(id);
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
  const key = 'mingle_day_' + curDate;
  let dayData = {};
  try { dayData = JSON.parse(localStorage.getItem(key)) || {}; } catch(e) { dayData = {}; }

  if (!dayData.ootdSelected) dayData.ootdSelected = {};
  if (!dayData.ootd) dayData.ootd = {};
  if (!dayData.ootdNames) dayData.ootdNames = {};
  if (!dayData.ootdColors) dayData.ootdColors = {};

  let arr = [];
  const sourceArr = dayData.ootdSelected[category] || dayData.ootd[category];
  if (Array.isArray(sourceArr)) arr = sourceArr.map(String);
  else if (sourceArr) arr = [String(sourceArr)];

  const closet = getClosetData();
  const cloth = (closet[category] || []).find(c => String(c.id) === strId || c.name === strId);
  const clothName = cloth ? cloth.name : strId;
  const clothColor = cloth ? (cloth.color || detectClothColor(clothName)) : detectClothColor(clothName);

  if (arr.includes(strId)) {
    // ⬇️ 옷 벗을 때 횟수 차감
    arr = arr.filter(x => x !== strId);
    if (dayData.ootdNames[category]) delete dayData.ootdNames[category][strId];
    if (dayData.ootdColors[category]) delete dayData.ootdColors[category][strId];
    if (cloth) cloth.wearCount = Math.max(0, (cloth.wearCount || 1) - 1); 
  } else {
    // ⬆️ 옷 입을 때 횟수 증가
    arr.push(strId);
    if (!dayData.ootdNames[category]) dayData.ootdNames[category] = {};
    if (!dayData.ootdColors[category]) dayData.ootdColors[category] = {};
    dayData.ootdNames[category][strId] = clothName;
    dayData.ootdColors[category][strId] = clothColor;

    if (category === 'top' || category === 'outer') {
      if (clothColor && (!dayData.ootd.color || dayData.ootd.color === '#ecdcc9')) dayData.ootd.color = clothColor;
    }
    if (cloth) cloth.wearCount = (cloth.wearCount || 0) + 1;
  }

  // ☁️ 바뀐 누적 횟수를 클라우드에 영구 저장!
  saveClosetData(closet); 

  dayData.ootdSelected[category] = arr;
  dayData.ootd[category] = arr;

  try {
    localStorage.setItem(key, JSON.stringify(dayData));
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(curDate, dayData);
  } catch(e) {}

  if (window.currentDayData) {
    window.currentDayData.ootdSelected = dayData.ootdSelected;
    window.currentDayData.ootd = dayData.ootd;
    window.currentDayData.ootdNames = dayData.ootdNames;
    window.currentDayData.ootdColors = dayData.ootdColors;
    if (dayData.ootd && dayData.ootd.color) window.currentDayData.ootd.color = dayData.ootd.color;
  }

  if (typeof db !== 'undefined' && db) {
    db.collection('diary_days').doc(curDate).set({
      ootdSelected: dayData.ootdSelected, ootd: dayData.ootd, ootdNames: dayData.ootdNames, ootdColors: dayData.ootdColors
    }, { merge: true }).catch(err => console.error(err));
  }

  // 검색창 입력값 유지하면서 화면 갱신
  const searchQ = document.getElementById('ootdNewClothInput') ? document.getElementById('ootdNewClothInput').value.trim() : '';
  renderClosetModalList(searchQ);
  
  if (typeof renderOotd === 'function') try { renderOotd(); } catch(e) {}
  if (typeof renderCalendar === 'function') try { renderCalendar(); } catch(e) {}
}

// 5. 새 옷 추가할 때 바로 입혀주기 & 횟수 0회 초기화
function addNewClothToCloset() {
  const input = document.getElementById('ootdNewClothInput');
  if (!input) return;
  const name = input.value.trim();
  if (!name) return;

  const color = typeof detectClothColor === 'function' ? detectClothColor(name) : '#A8A29E';
  const closet = getClosetData();
  if (!closet[activeCategory]) closet[activeCategory] = [];

  let existing = closet[activeCategory].find(c => c.name.toLowerCase() === name.toLowerCase());
  let targetId = '';

  if (existing) {
    targetId = existing.id;
  } else {
    targetId = String(Date.now());
    // 새 옷은 착용 횟수 0회로 등록!
    closet[activeCategory].push({ id: targetId, name: name, color: color, wearCount: 0 }); 
    saveClosetData(closet);
  }

  input.value = ''; // 추가 완료 후 검색창 비워주기
  toggleSelectCloth(activeCategory, targetId); // 바로 착용!
}

// 모달 열 때 검색창 깨끗하게 비워주기
const origOpenOotdClosetModal = openOotdClosetModal;
openOotdClosetModal = function(category) {
  origOpenOotdClosetModal(category);
  const inp = document.getElementById('ootdNewClothInput');
  if (inp) inp.value = '';
};

// ==========================================
// 📝 데일리 TO-DO 전체 관리 & 내일로 미루기 패치
// ==========================================

// 1. 전체 관리 모달 열기/닫기
function openRoutineTodoManageModal() {
  const modal = document.getElementById('routineTodoManageModal');
  if (modal) {
    modal.classList.remove('hidden');
    renderRoutineTodoManageList();
  }
}

function closeRoutineTodoManageModal() {
  const modal = document.getElementById('routineTodoManageModal');
  if (modal) modal.classList.add('hidden');
}

// 2. 전체 관리 리스트 렌더링 (이름 수정 & 삭제)
function renderRoutineTodoManageList() {
  const container = document.getElementById('routineTodoManageList');
  if (!container) return;
  const rules = typeof getRoutineRules === 'function' ? getRoutineRules() : [];
  
  if (rules.length === 0) {
    container.innerHTML = '<p class="text-[11px] text-stone-400 text-center py-4 bg-stone-50 rounded-xl border border-stone-100 border-dashed">등록된 전체 반복 투두가 없어요.</p>';
    return;
  }

  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  container.innerHTML = rules.map(r => {
    let badge = '';
    if (r.type === 'daily') badge = '매일';
    else if (r.type === 'weekly') badge = r.days ? r.days.map(d => dayNames[d]+'요일').join(', ') : '';
    else if (r.type === 'monthly_first' || r.type === 'monthly') badge = '매월 첫날';
    else if (r.type === 'monthly_last') badge = '매월 말일';
    else if (r.type === 'quarterly') badge = '분기별 (1,4,7,10월 1일)';

    return `
      <div class="flex items-center justify-between p-2.5 rounded-xl border border-stone-200 bg-white shadow-2xs mb-2">
        <div class="flex-1 min-w-0 pr-2">
          <div class="font-bold text-stone-800 text-xs truncate">${r.text}</div>
          <div class="text-[10px] text-stone-500 mt-0.5">${badge}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button onclick="editRoutineTodoName(${r.id})" class="text-stone-400 hover:text-amber-600 text-xs px-1.5 font-bold transition">✏️ 수정</button>
          <button onclick="deleteRoutineRule(${r.id}); renderRoutineTodoManageList();" class="text-stone-300 hover:text-rose-500 font-bold text-sm px-1 transition">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

function editRoutineTodoName(id) {
  const rules = getRoutineRules();
  const target = rules.find(r => r.id === id);
  if (!target) return;
  const newText = prompt('투두 내용을 수정해주세요:', target.text);
  if (!newText || !newText.trim() || newText.trim() === target.text) return;
  
  target.text = newText.trim();
  saveRoutineRules(rules);
  renderRoutineTodoManageList();
}

// 3. 미루기 함수 (오늘 목록엔 취소선, 내일 목록엔 추가)
function postponeRoutineTodo(ruleId, text, type) {
  if (!confirm('💦 [' + text + '] 항목을 내일로 미룰까요?\n(내일의 투두 목록에 한 번 더 추가됩니다.)')) return;

  // 내일 날짜 정확하게 계산 (월말/연말 자동 갱신)
  const parts = currentDate.split('-');
  const tmr = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10) + 1);
  const mStr = (tmr.getMonth() + 1) < 10 ? '0' + (tmr.getMonth() + 1) : (tmr.getMonth() + 1);
  const dStr = tmr.getDate() < 10 ? '0' + tmr.getDate() : tmr.getDate();
  const tmrStr = `${tmr.getFullYear()}-${mStr}-${dStr}`;

  // 1) 내일 데이터에 '미룬 항목'으로 쏙 밀어넣기
  let tmrData = typeof getDayDataLocal === 'function' ? getDayDataLocal(tmrStr) : {};
  if (!tmrData.postponedTodos) tmrData.postponedTodos = [];
  
  if (!tmrData.postponedTodos.find(p => p.id === ruleId)) {
    tmrData.postponedTodos.push({ id: ruleId, text: text, type: type, fromDate: currentDate });
    if (typeof saveDayDataLocal === 'function') saveDayDataLocal(tmrStr, tmrData);
    if (typeof db !== 'undefined' && db) db.collection('diary_days').doc(tmrStr).set({ postponedTodos: tmrData.postponedTodos }, { merge: true }).catch(console.error);
  }

  // 2) 오늘 데이터에는 '미룸 처리 완료' 표시 남기기
  const todayData = typeof getDayDataLocal === 'function' ? getDayDataLocal(currentDate) : {};
  if (!todayData.postponedChecks) todayData.postponedChecks = {};
  todayData.postponedChecks[ruleId] = true;
  
  if (typeof saveDayDataLocal === 'function') saveDayDataLocal(currentDate, todayData);
  if (typeof db !== 'undefined' && db) db.collection('diary_days').doc(currentDate).set({ postponedChecks: todayData.postponedChecks }, { merge: true }).catch(console.error);

  if (typeof renderDayRoutineTodos === 'function') renderDayRoutineTodos();
}

// 4. 기존 투두 렌더링 함수 덮어쓰기 (전체관리 버튼 + 미루기 로직 결합!)
const origRenderDayRoutineTodos = typeof renderDayRoutineTodos === 'function' ? renderDayRoutineTodos : function(){};
renderDayRoutineTodos = function() {
  const container = document.getElementById('routineTodoList');
  if (!container) return;

  // 헤더에 [⚙️ 전체 관리] 버튼 쏙 끼워넣기
  const headerArea = container.parentElement.querySelector('.border-b');
  if (headerArea && !headerArea.querySelector('.manage-btn-added')) {
    const titleFlex = headerArea.querySelector('h3');
    if (titleFlex) {
      const btnHtml = `<button onclick="openRoutineTodoManageModal()" class="manage-btn-added text-[10px] text-stone-500 border border-stone-200 bg-stone-100 px-2 py-0.5 rounded-lg hover:bg-stone-200 font-bold transition ml-2 shadow-2xs cursor-pointer">⚙️ 전체 관리</button>`;
      titleFlex.insertAdjacentHTML('beforeend', btnHtml);
    }
  }

  const parts = currentDate.split('-');
  const year = parseInt(parts[0], 10);
  const monthIdx = parseInt(parts[1], 10) - 1;
  const d = new Date(year, monthIdx, parseInt(parts[2], 10));
  const dayOfWeek = d.getDay();
  const dateNum = d.getDate();
  const monthNum = d.getMonth() + 1;
  const lastDayOfMonth = new Date(year, monthIdx + 1, 0).getDate();

  const rules = typeof getRoutineRules === 'function' ? getRoutineRules() : [];
  const dayData = typeof getDayDataLocal === 'function' ? getDayDataLocal(currentDate) : {};
  const checks = dayData.routineChecks || {};
  const postponedChecks = dayData.postponedChecks || {};
  const postponedFromPast = dayData.postponedTodos || []; 

  // 원래 오늘 날짜에 배정된 투두들 필터링
  let activeRules = rules.filter(r => {
    if (r.type === 'daily') return true;
    if (r.type === 'weekly') return r.days && r.days.includes(dayOfWeek);
    if (r.type === 'monthly_first' || r.type === 'monthly') return dateNum === 1;
    if (r.type === 'monthly_last') return dateNum === lastDayOfMonth;
    if (r.type === 'quarterly') return dateNum === 1 && [1, 4, 7, 10].includes(monthNum);
    return false;
  });

  // 어제(또는 과거)에서 미루기 버튼 눌러서 넘어온 투두들 스윽 합치기
  postponedFromPast.forEach(p => {
     if (!activeRules.find(r => r.id === p.id)) {
         activeRules.push({ ...p, isPostponedItem: true });
     }
  });

  // 정렬: 미룬 항목 우선 -> 주기 짧은순 -> 가나다순
  const typeRank = { daily: 1, weekly: 2, monthly_first: 3, monthly: 3, monthly_last: 4, quarterly: 5 };
  activeRules.sort((a, b) => {
    if (a.isPostponedItem && !b.isPostponedItem) return -1; 
    if (!a.isPostponedItem && b.isPostponedItem) return 1;
    const rankDiff = (typeRank[a.type] || 9) - (typeRank[b.type] || 9);
    if (rankDiff !== 0) return rankDiff;
    return (a.text||'').localeCompare(b.text||'', 'ko');
  });

  const countBadge = document.getElementById('routineTodoCount');
  if (countBadge) countBadge.innerText = `${activeRules.length}건`;

  if (activeRules.length === 0) {
    container.innerHTML = `<p class="text-[11px] text-stone-300 py-2 text-center">오늘 해야 할 투두가 없어요 🌿</p>`;
    return;
  }

  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  container.innerHTML = activeRules.map((r) => {
    const isDone = !!checks[r.id];
    const isPostponedToday = !!postponedChecks[r.id]; 
    
    // 알록달록 미니멀 파스텔 뱃지
    let badge = '';
    if (r.isPostponedItem) badge = '<span class="text-[9px] bg-rose-50 text-rose-600 border border-rose-200 px-1.5 py-0.2 rounded font-semibold shrink-0">어제 미룸 💦</span>';
    else if (r.type === 'daily') badge = '<span class="text-[9px] bg-amber-50 text-amber-900 border border-amber-200 px-1.5 py-0.2 rounded font-semibold shrink-0">매일</span>';
    else if (r.type === 'weekly') badge = `<span class="text-[9px] bg-sky-50 text-sky-900 border border-sky-200 px-1.5 py-0.2 rounded font-semibold shrink-0">${dayNames[dayOfWeek]}요일</span>`;
    else if (r.type === 'monthly_first' || r.type === 'monthly') badge = '<span class="text-[9px] bg-emerald-50 text-emerald-900 border border-emerald-200 px-1.5 py-0.2 rounded font-semibold shrink-0">첫날</span>';
    else if (r.type === 'monthly_last') badge = '<span class="text-[9px] bg-rose-50 text-rose-900 border border-rose-200 px-1.5 py-0.2 rounded font-semibold shrink-0">말일</span>';
    else if (r.type === 'quarterly') badge = '<span class="text-[9px] bg-purple-50 text-purple-900 border border-purple-200 px-1.5 py-0.2 rounded font-semibold shrink-0">분기</span>';

    // 미루기 버튼 & 상태 뱃지 제어
    let postponeBtnHtml = '';
    if (!isDone && !isPostponedToday) {
        postponeBtnHtml = `<button onclick="postponeRoutineTodo(${r.id}, '${r.text.replace(/'/g, "\\'")}', '${r.type}')" class="text-[9px] font-bold text-stone-400 hover:text-sky-500 hover:border-sky-300 bg-white border border-stone-200 px-2 py-1 rounded shadow-2xs transition shrink-0 ml-1">내일로 미루기 ➔</button>`;
    } else if (isPostponedToday) {
        badge = '<span class="text-[9px] bg-stone-100 text-stone-400 border border-stone-200 px-1.5 py-0.2 rounded font-semibold shrink-0">내일로 미룸 ➔</span>';
    }

    return `
      <div class="flex items-center justify-between p-2 rounded-lg ${isPostponedToday ? 'bg-stone-50/50 opacity-60' : 'bg-stone-50'} border border-stone-100 text-xs transition-all shadow-2xs hover:border-amber-200">
        <label class="flex items-center gap-1.5 flex-1 cursor-pointer min-w-0 pr-1">
          <input type="checkbox" ${isDone ? 'checked' : ''} ${isPostponedToday ? 'disabled' : ''} onchange="toggleDayRoutineCheck(${r.id})" class="w-3.5 h-3.5 rounded text-amber-500 border-stone-300 ${isPostponedToday ? 'opacity-50' : 'cursor-pointer'}">
          <span class="${isDone || isPostponedToday ? 'line-through text-stone-300' : 'text-stone-700 font-bold'} truncate text-[11px]">${r.text}</span>
          ${badge}
        </label>
        <div class="flex items-center shrink-0">
          ${postponeBtnHtml}
          ${!r.isPostponedItem ? `
            <button onclick="moveRoutineOrder(${r.id}, -1)" title="위로" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5 ml-1">▲</button>
            <button onclick="moveRoutineOrder(${r.id}, 1)" title="아래로" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5">▼</button>
            <button onclick="deleteRoutineRule(${r.id})" title="삭제" class="text-stone-300 hover:text-rose-500 font-bold px-1 text-xs">✕</button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
};

// ==========================================
// 📝 데일리 TO-DO UI/UX 전면 개편 (모달 통합, 미루기 개선)
// ==========================================

// 1. 커스텀 수정 모달 띄우기 (기본 prompt 대체!)
function editRoutineTodoName(id) {
  const rules = typeof getRoutineRules === 'function' ? getRoutineRules() : [];
  const target = rules.find(r => r.id === id);
  if (!target) return;

  let editModal = document.getElementById('routineTodoEditModal');
  if (!editModal) {
     editModal = document.createElement('div');
     editModal.id = 'routineTodoEditModal';
     editModal.className = 'fixed inset-0 z-[70] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
     document.body.appendChild(editModal);
  }

  editModal.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full shadow-xl space-y-3">
      <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5"><span>✏️</span> 투두 내용 수정</h3>
      <input type="hidden" id="editRoutineTodoId" value="${id}">
      <input type="text" id="editRoutineTodoInput" value="${target.text}" class="w-full border border-stone-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-amber-400">
      <div class="flex gap-2 mt-3 pt-1">
        <button onclick="document.getElementById('routineTodoEditModal').classList.add('hidden')" class="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold text-xs py-2 rounded-xl transition">취소</button>
        <button onclick="saveRoutineTodoEdit()" class="flex-1 bg-amber-400 hover:bg-amber-500 text-stone-900 font-bold text-xs py-2 rounded-xl shadow-xs transition">확인</button>
      </div>
    </div>
  `;
  editModal.classList.remove('hidden');
  document.getElementById('editRoutineTodoInput').focus();
}

function saveRoutineTodoEdit() {
  const id = parseInt(document.getElementById('editRoutineTodoId').value, 10);
  const newText = document.getElementById('editRoutineTodoInput').value.trim();
  if (!newText) return alert('내용을 입력해주세요!');

  const rules = getRoutineRules();
  const target = rules.find(r => r.id === id);
  if (target) {
    target.text = newText;
    saveRoutineRules(rules);
    if(document.getElementById('routineTodoManageModal') && !document.getElementById('routineTodoManageModal').classList.contains('hidden')) {
        renderRoutineTodoManageList();
    }
  }
  document.getElementById('routineTodoEditModal').classList.add('hidden');
}

// 2. 데일리 TO-DO 메인 렌더링 덮어쓰기 (미루기 버튼 텍스트 단축 & 매일 항목 제외!)
renderDayRoutineTodos = function() {
  const container = document.getElementById('routineTodoList');
  if (!container) return;

  const parts = currentDate.split('-');
  const year = parseInt(parts[0], 10);
  const monthIdx = parseInt(parts[1], 10) - 1;
  const d = new Date(year, monthIdx, parseInt(parts[2], 10));
  const dayOfWeek = d.getDay();
  const dateNum = d.getDate();
  const monthNum = d.getMonth() + 1;
  const lastDayOfMonth = new Date(year, monthIdx + 1, 0).getDate();

  const rules = typeof getRoutineRules === 'function' ? getRoutineRules() : [];
  const dayData = typeof getDayDataLocal === 'function' ? getDayDataLocal(currentDate) : {};
  const checks = dayData.routineChecks || {};
  const postponedChecks = dayData.postponedChecks || {};
  const postponedFromPast = dayData.postponedTodos || []; 

  let activeRules = rules.filter(r => {
    if (r.type === 'daily') return true;
    if (r.type === 'weekly') return r.days && r.days.includes(dayOfWeek);
    if (r.type === 'monthly_first' || r.type === 'monthly') return dateNum === 1;
    if (r.type === 'monthly_last') return dateNum === lastDayOfMonth;
    if (r.type === 'quarterly') return dateNum === 1 && [1, 4, 7, 10].includes(monthNum);
    return false;
  });

  postponedFromPast.forEach(p => {
     if (!activeRules.find(r => r.id === p.id)) {
         activeRules.push({ ...p, isPostponedItem: true });
     }
  });

  const typeRank = { daily: 1, weekly: 2, monthly_first: 3, monthly: 3, monthly_last: 4, quarterly: 5 };
  activeRules.sort((a, b) => {
    if (a.isPostponedItem && !b.isPostponedItem) return -1; 
    if (!a.isPostponedItem && b.isPostponedItem) return 1;
    const rankDiff = (typeRank[a.type] || 9) - (typeRank[b.type] || 9);
    if (rankDiff !== 0) return rankDiff;
    return (a.text||'').localeCompare(b.text||'', 'ko');
  });

  const countBadge = document.getElementById('routineTodoCount');
  if (countBadge) countBadge.innerText = `${activeRules.length}건`;

  if (activeRules.length === 0) {
    container.innerHTML = `<p class="text-[11px] text-stone-300 py-2 text-center">오늘 해야 할 투두가 없어요 🌿</p>`;
    return;
  }

  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  container.innerHTML = activeRules.map((r) => {
    const isDone = !!checks[r.id];
    const isPostponedToday = !!postponedChecks[r.id]; 
    
    let badge = '';
    if (r.isPostponedItem) badge = '<span class="text-[9px] bg-rose-50 text-rose-600 border border-rose-200 px-1.5 py-0.2 rounded font-semibold shrink-0">어제 미룸 💦</span>';
    else if (r.type === 'daily') badge = '<span class="text-[9px] bg-amber-50 text-amber-900 border border-amber-200 px-1.5 py-0.2 rounded font-semibold shrink-0">매일</span>';
    else if (r.type === 'weekly') badge = `<span class="text-[9px] bg-sky-50 text-sky-900 border border-sky-200 px-1.5 py-0.2 rounded font-semibold shrink-0">${dayNames[dayOfWeek]}요일</span>`;
    else if (r.type === 'monthly_first' || r.type === 'monthly') badge = '<span class="text-[9px] bg-emerald-50 text-emerald-900 border border-emerald-200 px-1.5 py-0.2 rounded font-semibold shrink-0">첫날</span>';
    else if (r.type === 'monthly_last') badge = '<span class="text-[9px] bg-rose-50 text-rose-900 border border-rose-200 px-1.5 py-0.2 rounded font-semibold shrink-0">말일</span>';
    else if (r.type === 'quarterly') badge = '<span class="text-[9px] bg-purple-50 text-purple-900 border border-purple-200 px-1.5 py-0.2 rounded font-semibold shrink-0">분기</span>';

    let postponeBtnHtml = '';
    // 💡 매일(daily) 항목이 아니고, 완료되지 않았고, 아직 미루지 않은 항목에만 '미루기' 버튼 표시!
    if (!isDone && !isPostponedToday && r.type !== 'daily') {
        postponeBtnHtml = `<button onclick="postponeRoutineTodo(${r.id}, '${r.text.replace(/'/g, "\\'")}', '${r.type}')" class="text-[9px] font-bold text-stone-400 hover:text-sky-500 hover:border-sky-300 bg-white border border-stone-200 px-2 py-1 rounded shadow-2xs transition shrink-0 ml-1">미루기</button>`;
    } else if (isPostponedToday) {
        badge = '<span class="text-[9px] bg-stone-100 text-stone-400 border border-stone-200 px-1.5 py-0.2 rounded font-semibold shrink-0">내일로 미룸</span>';
    }

    return `
      <div class="flex items-center justify-between p-2 rounded-lg ${isPostponedToday ? 'bg-stone-50/50 opacity-60' : 'bg-stone-50'} border border-stone-100 text-xs transition-all shadow-2xs hover:border-amber-200">
        <label class="flex items-center gap-1.5 flex-1 cursor-pointer min-w-0 pr-1">
          <input type="checkbox" ${isDone ? 'checked' : ''} ${isPostponedToday ? 'disabled' : ''} onchange="toggleDayRoutineCheck(${r.id})" class="w-3.5 h-3.5 rounded text-amber-500 border-stone-300 ${isPostponedToday ? 'opacity-50' : 'cursor-pointer'} focus:ring-0">
          <span class="${isDone || isPostponedToday ? 'line-through text-stone-300' : 'text-stone-700 font-bold'} truncate text-[11px]">${r.text}</span>
          ${badge}
        </label>
        <div class="flex items-center shrink-0">
          ${postponeBtnHtml}
        </div>
      </div>
    `;
  }).join('');
};

// 3. 투두 추가 시 모달 리스트도 즉시 갱신되도록 덮어쓰기
const origAddRoutineTodo = typeof addRoutineTodo === 'function' ? addRoutineTodo : function(){};
addRoutineTodo = function() {
  const input = document.getElementById('newRoutineTodoInput');
  const text = input ? input.value.trim() : '';
  if (!text) return;

  const typeSelect = document.getElementById('routineTypeSelect');
  const type = typeSelect ? typeSelect.value : 'daily';
  const rules = getRoutineRules();

  const newRule = {
    id: Date.now(),
    text,
    type,
    days: type === 'weekly' ? [...selectedWeeklyDays] : null,
    createdDate: typeof currentDate !== 'undefined' ? currentDate : new Date().toISOString().slice(0,10),
    sortOrder: Date.now()
  };

  rules.push(newRule);
  if (input) input.value = '';
  selectedWeeklyDays = [];
  if (typeof renderWeekDayChips === 'function') renderWeekDayChips();
  saveRoutineRules(rules);
  
  if(document.getElementById('routineTodoManageModal') && !document.getElementById('routineTodoManageModal').classList.contains('hidden')) {
      renderRoutineTodoManageList();
  }
};

// ==========================================
// 📝 데일리 TO-DO 2차 개편: 주기 수정 & 정렬 옵션 추가
// ==========================================

// 1. 정렬 스위치 토글 함수
function toggleTodoSortMode() {
  const cur = localStorage.getItem('mingle_todo_sort_mode') || 'auto'; // 기본값은 자동정렬!
  localStorage.setItem('mingle_todo_sort_mode', cur === 'auto' ? 'manual' : 'auto');
  renderRoutineTodoManageList();
  if (typeof renderDayRoutineTodos === 'function') renderDayRoutineTodos();
}

// 2. 투두 내용 + 주기(타입) 수정까지 가능한 모달로 업그레이드!
function editRoutineTodoName(id) {
  const rules = typeof getRoutineRules === 'function' ? getRoutineRules() : [];
  const target = rules.find(r => r.id === id);
  if (!target) return;

  let editModal = document.getElementById('routineTodoEditModal');
  if (!editModal) {
     editModal = document.createElement('div');
     editModal.id = 'routineTodoEditModal';
     editModal.className = 'fixed inset-0 z-[70] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
     document.body.appendChild(editModal);
  }

  // 요일 체크박스 렌더링
  let daysHtml = '';
  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
  for(let i=0; i<7; i++) {
     const isChecked = (target.days && target.days.includes(i)) ? 'checked' : '';
     daysHtml += `<label class="flex items-center gap-1 text-[11px] font-medium text-stone-600 bg-stone-50 px-1.5 py-1 rounded cursor-pointer border border-stone-200">
       <input type="checkbox" value="${i}" class="edit-day-chk rounded text-amber-500 focus:ring-0 w-3 h-3" ${isChecked}>${dayNames[i]}
     </label>`;
  }

  editModal.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-xs w-full shadow-xl space-y-3.5">
      <h3 class="text-xs font-bold text-stone-800 flex items-center gap-1.5 border-b border-stone-100 pb-2"><span>✏️</span> 투두 내용 및 주기 수정</h3>
      <input type="hidden" id="editRoutineTodoId" value="${id}">
      
      <div class="space-y-2.5">
        <div>
            <label class="text-[10px] text-stone-500 font-bold block mb-1">투두 내용</label>
            <input type="text" id="editRoutineTodoInput" value="${target.text}" class="w-full border border-stone-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-amber-400">
        </div>
        
        <div>
            <label class="text-[10px] text-stone-500 font-bold block mb-1">반복 주기</label>
            <select id="editRoutineTypeSelect" onchange="document.getElementById('editWeeklyDaysWrap').style.display = this.value === 'weekly' ? 'flex' : 'none'" class="w-full border border-stone-200 rounded-xl px-2.5 py-2 text-stone-800 text-xs bg-white focus:outline-none focus:border-amber-400">
              <option value="daily" ${target.type === 'daily' ? 'selected' : ''}>매일</option>
              <option value="weekly" ${target.type === 'weekly' ? 'selected' : ''}>요일지정</option>
              <option value="monthly_first" ${target.type === 'monthly_first' ? 'selected' : ''}>매월 첫날</option>
              <option value="monthly_last" ${target.type === 'monthly_last' ? 'selected' : ''}>매월 말일</option>
              <option value="quarterly" ${target.type === 'quarterly' ? 'selected' : ''}>분기별 첫날 (1,4,7,10월)</option>
            </select>
        </div>
        
        <div id="editWeeklyDaysWrap" class="flex-wrap gap-1.5 pt-1" style="display: ${target.type === 'weekly' ? 'flex' : 'none'};">
          ${daysHtml}
        </div>
      </div>

      <div class="flex gap-2 mt-4 pt-1">
        <button onclick="document.getElementById('routineTodoEditModal').classList.add('hidden')" class="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold text-xs py-2 rounded-xl transition">취소</button>
        <button onclick="saveRoutineTodoEdit()" class="flex-1 bg-amber-400 hover:bg-amber-500 text-stone-900 font-bold text-xs py-2 rounded-xl shadow-xs transition">확인</button>
      </div>
    </div>
  `;
  editModal.classList.remove('hidden');
}

function saveRoutineTodoEdit() {
  const id = parseInt(document.getElementById('editRoutineTodoId').value, 10);
  const newText = document.getElementById('editRoutineTodoInput').value.trim();
  const newType = document.getElementById('editRoutineTypeSelect').value;
  
  if (!newText) return alert('내용을 입력해주세요!');

  let newDays = null;
  if (newType === 'weekly') {
    const chks = document.querySelectorAll('.edit-day-chk:checked');
    newDays = Array.from(chks).map(c => parseInt(c.value, 10));
    if (newDays.length === 0) return alert('요일을 최소 하루 이상 선택해주세요!');
  }

  const rules = typeof getRoutineRules === 'function' ? getRoutineRules() : [];
  const target = rules.find(r => r.id === id);
  if (target) {
    target.text = newText;
    target.type = newType;
    target.days = newDays;
    if (typeof saveRoutineRules === 'function') saveRoutineRules(rules);
    if(document.getElementById('routineTodoManageModal') && !document.getElementById('routineTodoManageModal').classList.contains('hidden')) {
        renderRoutineTodoManageList();
    }
  }
  document.getElementById('routineTodoEditModal').classList.add('hidden');
}

// 3. 전체 관리 모달 (정렬 스위치 추가)
function renderRoutineTodoManageList() {
  const container = document.getElementById('routineTodoManageList');
  if (!container) return;
  
  const sortMode = localStorage.getItem('mingle_todo_sort_mode') || 'auto';
  const rules = typeof getRoutineRules === 'function' ? getRoutineRules() : [];

  let displayRules = [...rules];
  if (sortMode === 'auto') {
    const typeRank = { daily: 1, weekly: 2, monthly_first: 3, monthly: 3, monthly_last: 4, quarterly: 5 };
    displayRules.sort((a, b) => {
      const rankDiff = (typeRank[a.type] || 9) - (typeRank[b.type] || 9);
      if (rankDiff !== 0) return rankDiff;
      return (a.text||'').localeCompare(b.text||'', 'ko');
    });
  } else {
    displayRules.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  }

  let html = `
    <div class="flex justify-between items-center mb-3 px-1 bg-stone-50 p-2 rounded-lg border border-stone-200">
        <span class="text-[10px] text-stone-500 font-bold">목록 정렬 기준</span>
        <button onclick="toggleTodoSortMode()" class="text-[10px] px-2.5 py-1 rounded-md border ${sortMode === 'auto' ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-white text-stone-500 border-stone-200'} font-bold transition shadow-2xs">
            ${sortMode === 'auto' ? '✨ 자동 (기간순>가나다순)' : '✋ 수동 (직접 순서 변경)'}
        </button>
    </div>
  `;

  if (displayRules.length === 0) {
    html += '<p class="text-[11px] text-stone-400 text-center py-4 bg-stone-50 rounded-xl border border-stone-100 border-dashed">등록된 전체 반복 투두가 없어요.</p>';
  } else {
    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
    displayRules.forEach(r => {
        let badge = '';
        if (r.type === 'daily') badge = '매일';
        else if (r.type === 'weekly') badge = r.days ? r.days.map(d => dayNames[d]+'요일').join(', ') : '';
        else if (r.type === 'monthly_first' || r.type === 'monthly') badge = '매월 첫날';
        else if (r.type === 'monthly_last') badge = '매월 말일';
        else if (r.type === 'quarterly') badge = '분기별 (1,4,7,10월 1일)';

        // 수동 모드일 때만 위/아래 순서 변경 버튼 노출
        const moveBtns = sortMode === 'manual' ? `
          <button onclick="moveRoutineOrder(${r.id}, -1); renderRoutineTodoManageList();" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5">▲</button>
          <button onclick="moveRoutineOrder(${r.id}, 1); renderRoutineTodoManageList();" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5">▼</button>
        ` : '';

        html += `
          <div class="flex items-center justify-between p-2.5 rounded-xl border border-stone-200 bg-white shadow-2xs mb-2">
            <div class="flex-1 min-w-0 pr-2">
              <div class="font-bold text-stone-800 text-xs truncate">${r.text}</div>
              <div class="text-[10px] text-stone-500 mt-0.5">${badge}</div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <div class="flex items-center mr-1">${moveBtns}</div>
              <button onclick="editRoutineTodoName(${r.id})" class="text-stone-400 hover:text-amber-600 text-[10px] px-1.5 font-bold transition border border-stone-200 bg-stone-50 rounded-md py-0.5">수정</button>
              <button onclick="deleteRoutineRule(${r.id}); renderRoutineTodoManageList();" class="text-stone-300 hover:text-rose-500 font-bold text-xs px-1.5 transition">✕</button>
            </div>
          </div>
        `;
    });
  }
  container.innerHTML = html;
}

// 4. 메인 화면 투두 리스트 정렬 덮어쓰기
var origRenderDayRoutineTodos2 = typeof renderDayRoutineTodos === 'function' ? renderDayRoutineTodos : function(){};
renderDayRoutineTodos = function() {
  const container = document.getElementById('routineTodoList');
  if (!container) return;

  const headerArea = container.parentElement.querySelector('.border-b');
  if (headerArea && !headerArea.querySelector('.manage-btn-added')) {
    const titleFlex = headerArea.querySelector('h3');
    if (titleFlex) {
      const btnHtml = `<button onclick="openRoutineTodoManageModal()" class="manage-btn-added text-[10px] text-stone-500 border border-stone-200 bg-stone-100 px-2 py-0.5 rounded-lg hover:bg-stone-200 font-bold transition ml-2 shadow-2xs cursor-pointer">⚙️ 전체 관리</button>`;
      titleFlex.insertAdjacentHTML('beforeend', btnHtml);
    }
  }

  const parts = currentDate.split('-');
  const year = parseInt(parts[0], 10);
  const monthIdx = parseInt(parts[1], 10) - 1;
  const d = new Date(year, monthIdx, parseInt(parts[2], 10));
  const dayOfWeek = d.getDay();
  const dateNum = d.getDate();
  const monthNum = d.getMonth() + 1;
  const lastDayOfMonth = new Date(year, monthIdx + 1, 0).getDate();

  const rules = typeof getRoutineRules === 'function' ? getRoutineRules() : [];
  const dayData = typeof getDayDataLocal === 'function' ? getDayDataLocal(currentDate) : {};
  const checks = dayData.routineChecks || {};
  const postponedChecks = dayData.postponedChecks || {};
  const postponedFromPast = dayData.postponedTodos || []; 

  let activeRules = rules.filter(r => {
    if (r.type === 'daily') return true;
    if (r.type === 'weekly') return r.days && r.days.includes(dayOfWeek);
    if (r.type === 'monthly_first' || r.type === 'monthly') return dateNum === 1;
    if (r.type === 'monthly_last') return dateNum === lastDayOfMonth;
    if (r.type === 'quarterly') return dateNum === 1 && [1, 4, 7, 10].includes(monthNum);
    return false;
  });

  postponedFromPast.forEach(p => {
     if (!activeRules.find(r => r.id === p.id)) {
         activeRules.push({ ...p, isPostponedItem: true });
     }
  });

  const sortMode = localStorage.getItem('mingle_todo_sort_mode') || 'auto';
  
  // 정렬 엔진: 미룬 항목 우선 > 설정된 모드(자동/수동)
  activeRules.sort((a, b) => {
    if (a.isPostponedItem && !b.isPostponedItem) return -1; 
    if (!a.isPostponedItem && b.isPostponedItem) return 1;
    
    if (sortMode === 'auto') {
        const typeRank = { daily: 1, weekly: 2, monthly_first: 3, monthly: 3, monthly_last: 4, quarterly: 5 };
        const rankDiff = (typeRank[a.type] || 9) - (typeRank[b.type] || 9);
        if (rankDiff !== 0) return rankDiff;
        return (a.text||'').localeCompare(b.text||'', 'ko');
    } else {
        return (a.sortOrder || 0) - (b.sortOrder || 0);
    }
  });

  const countBadge = document.getElementById('routineTodoCount');
  if (countBadge) countBadge.innerText = `${activeRules.length}건`;

  if (activeRules.length === 0) {
    container.innerHTML = `<p class="text-[11px] text-stone-300 py-2 text-center">오늘 해야 할 투두가 없어요 🌿</p>`;
    return;
  }

  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  container.innerHTML = activeRules.map((r) => {
    const isDone = !!checks[r.id];
    const isPostponedToday = !!postponedChecks[r.id]; 
    
    let badge = '';
    if (r.isPostponedItem) badge = '<span class="text-[9px] bg-rose-50 text-rose-600 border border-rose-200 px-1.5 py-0.2 rounded font-semibold shrink-0">어제 미룸 💦</span>';
    else if (r.type === 'daily') badge = '<span class="text-[9px] bg-amber-50 text-amber-900 border border-amber-200 px-1.5 py-0.2 rounded font-semibold shrink-0">매일</span>';
    else if (r.type === 'weekly') badge = `<span class="text-[9px] bg-sky-50 text-sky-900 border border-sky-200 px-1.5 py-0.2 rounded font-semibold shrink-0">${dayNames[dayOfWeek]}요일</span>`;
    else if (r.type === 'monthly_first' || r.type === 'monthly') badge = '<span class="text-[9px] bg-emerald-50 text-emerald-900 border border-emerald-200 px-1.5 py-0.2 rounded font-semibold shrink-0">첫날</span>';
    else if (r.type === 'monthly_last') badge = '<span class="text-[9px] bg-rose-50 text-rose-900 border border-rose-200 px-1.5 py-0.2 rounded font-semibold shrink-0">말일</span>';
    else if (r.type === 'quarterly') badge = '<span class="text-[9px] bg-purple-50 text-purple-900 border border-purple-200 px-1.5 py-0.2 rounded font-semibold shrink-0">분기</span>';

    let postponeBtnHtml = '';
    if (!isDone && !isPostponedToday && r.type !== 'daily') {
        postponeBtnHtml = `<button onclick="postponeRoutineTodo(${r.id}, '${r.text.replace(/'/g, "\\'")}', '${r.type}')" class="text-[9px] font-bold text-stone-400 hover:text-sky-500 hover:border-sky-300 bg-white border border-stone-200 px-2 py-1 rounded shadow-2xs transition shrink-0 ml-1">미루기</button>`;
    } else if (isPostponedToday) {
        badge = '<span class="text-[9px] bg-stone-100 text-stone-400 border border-stone-200 px-1.5 py-0.2 rounded font-semibold shrink-0">내일로 미룸</span>';
    }

    const moveBtns = (!r.isPostponedItem && sortMode === 'manual') ? `
        <button onclick="moveRoutineOrder(${r.id}, -1)" title="위로" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5 ml-1">▲</button>
        <button onclick="moveRoutineOrder(${r.id}, 1)" title="아래로" class="text-stone-300 hover:text-stone-600 text-[10px] px-0.5">▼</button>
        <button onclick="deleteRoutineRule(${r.id})" title="삭제" class="text-stone-300 hover:text-rose-500 font-bold px-1 text-xs">✕</button>
    ` : '';

    return `
      <div class="flex items-center justify-between p-2 rounded-lg ${isPostponedToday ? 'bg-stone-50/50 opacity-60' : 'bg-stone-50'} border border-stone-100 text-xs transition-all shadow-2xs hover:border-amber-200">
        <label class="flex items-center gap-1.5 flex-1 cursor-pointer min-w-0 pr-1">
          <input type="checkbox" ${isDone ? 'checked' : ''} ${isPostponedToday ? 'disabled' : ''} onchange="toggleDayRoutineCheck(${r.id})" class="w-3.5 h-3.5 rounded text-amber-500 border-stone-300 ${isPostponedToday ? 'opacity-50' : 'cursor-pointer'} focus:ring-0">
          <span class="${isDone || isPostponedToday ? 'line-through text-stone-300' : 'text-stone-700 font-bold'} truncate text-[11px]">${r.text}</span>
          ${badge}
        </label>
        <div class="flex items-center shrink-0">
          ${postponeBtnHtml}
          ${moveBtns}
        </div>
      </div>
    `;
  }).join('');
};

// =========================================================================
// 📺 콘텐츠 보관함 · 📚 책장 표지 URL 수정 · ✨ 오늘 위젯 & 달력 통합 동기화
// =========================================================================

window.mingleMediaList = [];
window.mingleBooksCache = [];
window.mingleKnitsCache = [];
window.mingleTodayLogs = [];
window.mingleCalDaysCache = {};

let currentMediaStatusFilter = 'all';
let currentMediaPlatformFilter = 'all';
let todayLogCategory = 'book';

let unsubMediaDrawer = null;
let unsubTodayActivityLogs = null;
let unsubCalDiaryDays = null;

// -------------------------------------------------------------------------
// 1. 초기화 & Firebase 실시간 구독
// -------------------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    subscribeMediaDrawer();
    subscribeBooksAndKnitsCache();
    subscribeTodayActivityLogs(currentDate);
    subscribeCalDiaryDays();
  }, 300);
});

function subscribeMediaDrawer() {
  if (!db) return;
  if (unsubMediaDrawer) unsubMediaDrawer();
  unsubMediaDrawer = db.collection('drawer_media').doc('master')
    .onSnapshot((doc) => {
      window.mingleMediaList = doc.exists ? (doc.data().items || []) : [];
      renderMediaShelf();
      refreshTodayLogTargetOptions();
    }, err => console.error('콘텐츠보관함 구독 오류:', err));
}

function subscribeBooksAndKnitsCache() {
  if (!db) return;
  db.collection('drawer_book').doc('master').onSnapshot((doc) => {
    window.mingleBooksCache = doc.exists ? (doc.data().books || []) : [];
    if (typeof renderBookShelf === 'function') renderBookShelf();
    refreshTodayLogTargetOptions();
  }, err => console.error(err));

  db.collection('knitting_showroom').onSnapshot((snap) => {
    const arr = [];
    snap.forEach(d => arr.push({ id: d.id, ...d.data() }));
    window.mingleKnitsCache = arr;
    refreshTodayLogTargetOptions();
  }, err => console.error(err));
}

function subscribeTodayActivityLogs(dateStr) {
  if (!db || !dateStr) return;
  if (unsubTodayActivityLogs) unsubTodayActivityLogs();
  unsubTodayActivityLogs = db.collection('activity_logs').doc(dateStr)
    .onSnapshot((doc) => {
      window.mingleTodayLogs = doc.exists ? (doc.data().logs || []) : [];
      renderTodayActivityLogs();
    }, err => console.error('오늘 활동 로그 구독 오류:', err));
}

function subscribeCalDiaryDays() {
  if (!db) return;
  if (unsubCalDiaryDays) unsubCalDiaryDays();
  const mStr = String(calMonth + 1).padStart(2, '0');
  const startKey = `${calYear}-${mStr}-01`;
  const endKey = `${calYear}-${mStr}-31`;

  unsubCalDiaryDays = db.collection('diary_days')
    .where(firebase.firestore.FieldPath.documentId(), '>=', startKey)
    .where(firebase.firestore.FieldPath.documentId(), '<=', endKey)
    .onSnapshot((snap) => {
      snap.forEach(doc => {
        window.mingleCalDaysCache[doc.id] = doc.data() || {};
      });
      if (typeof renderCalendar === 'function') renderCalendar();
    }, err => console.error('달력 스탬프 구독 오류:', err));
}

// 날짜 변경 및 달력 월 변경 훅 연결
const _origOnDateChangedMedia = typeof onDateChanged === 'function' ? onDateChanged : null;
onDateChanged = function(val) {
  if (_origOnDateChangedMedia) _origOnDateChangedMedia(val);
  subscribeTodayActivityLogs(currentDate);
};

const _origChangeDateMedia = typeof changeDate === 'function' ? changeDate : null;
changeDate = function(delta) {
  if (_origChangeDateMedia) _origChangeDateMedia(delta);
  subscribeTodayActivityLogs(currentDate);
};

const _origJumpTodayMedia = typeof jumpToRealToday === 'function' ? jumpToRealToday : null;
jumpToRealToday = function() {
  if (_origJumpTodayMedia) _origJumpTodayMedia();
  subscribeTodayActivityLogs(currentDate);
};

const _origChangeCalMonthMedia = typeof changeCalMonth === 'function' ? changeCalMonth : null;
changeCalMonth = function(delta) {
  if (_origChangeCalMonthMedia) _origChangeCalMonthMedia(delta);
  subscribeCalDiaryDays();
};

// -------------------------------------------------------------------------
// 2. 서랍장 네비게이션 확장 ('media' 콘텐츠 보관함 추가)
// -------------------------------------------------------------------------
const _origEnterDrawerSubMedia = typeof enterDrawerSub === 'function' ? enterDrawerSub : function(){};
enterDrawerSub = function(type) {
  _origEnterDrawerSubMedia(type);
  const titleElem = document.getElementById('drawerCurrentTitle');
  const mediaMod = document.getElementById('drawerMediaModule');

  if (type === 'media') {
    if (titleElem) titleElem.textContent = '📺 콘텐츠 보관함';
    ['note', 'budget', 'book', 'knit'].forEach(t => {
      const m = document.getElementById(`drawer${t.charAt(0).toUpperCase() + t.slice(1)}Module`);
      if (m) { m.classList.add('hidden'); m.style.display = 'none'; }
    });
    if (mediaMod) {
      mediaMod.classList.remove('hidden');
      mediaMod.style.display = 'block';
    }
    renderMediaShelf();
  } else if (mediaMod) {
    mediaMod.classList.add('hidden');
    mediaMod.style.display = 'none';
  }
 };

const _origBackToDrawerHubMedia = typeof backToDrawerHub === 'function' ? backToDrawerHub : function(){};
backToDrawerHub = function() {
  _origBackToDrawerHubMedia();
  const mediaMod = document.getElementById('drawerMediaModule');
  if (mediaMod) {
    mediaMod.classList.add('hidden');
    mediaMod.style.display = 'none';
  }
};

// -------------------------------------------------------------------------
// -------------------------------------------------------------------------
// 3. 독서 책장: 완독일 N권 통계 · 경로/태그 관리 · 통합 검색 · 나홀로 불판 · 독후감 복사
// -------------------------------------------------------------------------
let currentBookCategoryFilter = '전체';
let currentBookSubFilter = 'all';
let currentBookTagFilter = '';
let currentBookSearchQuery = '';

// Firebase 연동 상태 (100% Firestore · localStorage 미사용)
const BOOK_FORMAT_CHIPS = [
  { value: 'all', label: '전체 형태' },
  { value: '전자책', label: '📱 전자책' },
  { value: '종이책', label: '📖 종이책' },
  { value: '오디오북', label: '🎧 오디오북' }
];
const BOOK_SOURCE_ICON_MAP = {
  '구매·소장': '🛒',
  '밀리의 서재': '💛',
  '전자도서관': '🏛️',
  '도서관 대여': '🏫',
  '선물·기타': '🎁'
};
const DEFAULT_BOOK_SOURCES_FALLBACK = ['구매·소장', '밀리의 서재', '전자도서관', '도서관 대여', '선물·기타'];

window.mingleBookSources = null;
window.mingleBookSourcesFallback = [...DEFAULT_BOOK_SOURCES_FALLBACK];
window.mingleBookTags = [];
window.mingleBookTagsDocExists = false;
window.mingleBookSelectedTags = [];
window.mingleBookTagDropOpen = false;
window.mingleBookTagManageEditIdx = null;
window.mingleBookSourceManageEditIdx = null;
let bookMetaSubscribed = false;
let lastRenderedBookSubSig = '';

// 공용 나홀로 불판 캐시 & 상태 (독서 책장 · 콘텐츠 보관함 공용)
window.mingleLiveThreadsCache = window.mingleLiveThreadsCache || {};
window.mingleLiveThreadSubs = window.mingleLiveThreadSubs || {};
window.activeLiveThreadCtx = null;
let liveThreadEditingId = null;
window.currentOpenBookViewId = null;

function escapeBookHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeBookJs(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
}

function getMingleNowDateTime() {
  const n = new Date();
  const date = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
  const time = `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`;
  return { date, time, ts: Date.now() };
}

function unwrapProxyUrl(url) {
  let current = (url || '').trim();
  let guard = 0;
  while ((current.includes('wsrv.nl') || current.includes('googleusercontent.com/gadgets/proxy')) && guard < 6) {
    try {
      const normalized = current.replace(/^https?:\/\//i, 'https://');
      const u = new URL(normalized);
      const inner = u.searchParams.get('url');
      if (inner && inner !== current) {
        current = inner.trim();
        guard++;
        continue;
      }
    } catch (e) {}
    break;
  }
  return current;
}

function normalizeCoverUrl(url) {
  let clean = unwrapProxyUrl(url);
  if (!clean) return '';
  if (clean.startsWith('data:')) return clean;

  clean = clean.replace(/^https:\/\//i, 'https://').replace(/^http:\/\//i, 'http://');
  if (
    clean.startsWith('http://') ||
    clean.includes('blogfiles.naver.net') ||
    clean.includes('postfiles.naver.net')
  ) {
    return `https://images1-focus-opensocial.googleusercontent.com/gadgets/proxy?container=focus&refresh=2592000&url=${encodeURIComponent(clean)}`;
  }
  return clean;
}

function extractOriginalCoverUrl(url) {
  return normalizeCoverUrl(url);
}

function handleCoverImgError(img) {
  if (!img) return;
  const orig = unwrapProxyUrl(img.dataset.origSrc || img.src);
  const step = parseInt(img.dataset.retryStep || '0', 10);

  if (step === 0 && orig && !orig.startsWith('data:') && !orig.includes('googleusercontent.com/gadgets/proxy')) {
    img.dataset.retryStep = '1';
    img.src = `https://images1-focus-opensocial.googleusercontent.com/gadgets/proxy?container=focus&refresh=2592000&url=${encodeURIComponent(orig)}`;
    return;
  }
  if (step <= 1 && orig && !orig.startsWith('data:') && !orig.includes('wsrv.nl')) {
    img.dataset.retryStep = '2';
    img.src = `https://wsrv.nl/?url=${encodeURIComponent(orig)}`;
    return;
  }

  img.style.display = 'none';
  if (img.id === 'bookPreviewCover') {
    img.classList.add('hidden');
    document.getElementById('bookPreviewIcon')?.classList.remove('hidden');
    document.getElementById('bookPreviewText')?.classList.remove('hidden');
  }
}

function getBookCoverUrl(b) {
  if (!b) return '';
  const raw = b.cover || b.coverUrl || b.thumbnail || b.image || '';
  return normalizeCoverUrl(raw);
}

function parseBookTags(tagInput) {
  if (Array.isArray(tagInput)) {
    return Array.from(new Set(
      tagInput.map(t => String(t || '').replace(/^#/, '').trim()).filter(Boolean)
    ));
  }
  const raw = String(tagInput || '').trim();
  if (!raw) return [];
  const parts = (raw.includes(',') || raw.includes('#'))
    ? raw.split(/[#,]+/)
    : raw.split(/\s+/);
  return Array.from(new Set(parts.map(t => t.replace(/^#/, '').trim()).filter(Boolean)));
}

function getBookItemTags(b) {
  if (!b) return [];
  return Array.isArray(b.tagsList) ? parseBookTags(b.tagsList) : parseBookTags(b.tags);
}

function formatBookPositionUnit(val, format) {
  const raw = String(val || '').trim();
  if (!raw) return '';
  const isPercentType = format === '전자책' || format === '오디오북';
  if (/^\d+(\.\d+)?$/.test(raw)) {
    return isPercentType ? `${raw}%` : `p.${raw}`;
  }
  return raw;
}

function updateBookUnitPlaceholders() {
  const format = document.getElementById('bookInputFormat')?.value || '전자책';
  const isPercentType = format === '전자책' || format === '오디오북';
  const ph = isPercentType ? '42%' : 'p.42';
  document.querySelectorAll('.quote-page-input').forEach(inp => {
    inp.placeholder = ph;
    if (inp.value.trim()) {
      inp.value = formatBookPositionUnit(inp.value, format);
    }
  });
}

function onBookQuotePosBlur(inputEl) {
  const format = document.getElementById('bookInputFormat')?.value || '전자책';
  inputEl.value = formatBookPositionUnit(inputEl.value, format);
}

function calcBookProgressPercent(b) {
  if (!b || b.status !== 'reading') return 0;
  const logs = Array.isArray(b.history) ? b.history : [];
  if (logs.length === 0) return 0;

  const isPercentType = b.format === '전자책' || b.format === '오디오북';
  for (let i = 0; i < logs.length; i++) {
    const amt = String(logs[i].amount || '').trim();
    if (!amt) continue;
    if (amt.includes('%')) {
      const m = amt.match(/(\d+(?:\.\d+)?)\s*%/g);
      if (m && m.length > 0) {
        const lastNum = parseFloat(m[m.length - 1]);
        if (!isNaN(lastNum)) return Math.min(100, Math.max(0, Math.round(lastNum)));
      }
    } else if (!isPercentType && parseInt(b.totalPage, 10) > 0) {
      const nums = amt.match(/\d+/g);
      if (nums && nums.length > 0) {
        const currentP = parseInt(nums[nums.length - 1], 10);
        const totalP = parseInt(b.totalPage, 10);
        if (currentP > 0 && totalP > 0) {
          return Math.min(100, Math.max(0, Math.round((currentP / totalP) * 100)));
        }
      }
    }
  }
  return 0;
}

function previewBookCoverFromUrl(url) {
  const clean = normalizeCoverUrl(url);
  const coverImg = document.getElementById('bookPreviewCover');
  const icon = document.getElementById('bookPreviewIcon');
  const text = document.getElementById('bookPreviewText');
  if (!coverImg) return;

  coverImg.setAttribute('referrerpolicy', 'no-referrer');
  coverImg.dataset.origSrc = unwrapProxyUrl(clean);
  coverImg.dataset.retryStep = '0';
  coverImg.onerror = function() { handleCoverImgError(this); };

  if (clean) {
    coverImg.style.display = '';
    coverImg.src = clean;
    coverImg.classList.remove('hidden');
    if (icon) icon.classList.add('hidden');
    if (text) text.classList.add('hidden');
  } else {
    coverImg.src = '';
    coverImg.style.display = 'none';
    coverImg.classList.add('hidden');
    if (icon) icon.classList.remove('hidden');
    if (text) text.classList.remove('hidden');
  }
}

function getBooksMaster() {
  if (Array.isArray(window.mingleBooksCache) && window.mingleBooksCache.length > 0) {
    return window.mingleBooksCache;
  }
  if (typeof booksMaster !== 'undefined' && Array.isArray(booksMaster) && booksMaster.length > 0) {
    window.mingleBooksCache = booksMaster;
    return booksMaster;
  }
  if (Array.isArray(window.booksMaster) && window.booksMaster.length > 0) {
    window.mingleBooksCache = window.booksMaster;
    return window.booksMaster;
  }
  return window.mingleBooksCache || [];
}

function saveBooksMaster(data) {
  window.mingleBooksCache = data;
  if (typeof booksMaster !== 'undefined') booksMaster = data;
  window.booksMaster = data;
  renderBookShelf();
  refreshTodayLogTargetOptions();
  if (db) {
    db.collection('drawer_book').doc('master').set({ books: data }).catch(console.error);
  }
}

// -------------------------------------------------------------------------
// 3-1. Firebase 구독 (독서 경로 · 책장 전용 태그 · 나홀로 불판)
// -------------------------------------------------------------------------
function captureInitialBookSources() {
  if (window._bookInitialSourcesCaptured) return;
  const sel = document.getElementById('bookInputSource');
  if (!sel) return;
  const existing = Array.from(sel.options).map(o => o.value.trim()).filter(Boolean);
  if (existing.length > 0) {
    window.mingleBookSourcesFallback = Array.from(new Set(existing));
  }
  window._bookInitialSourcesCaptured = true;
}

function getBookSourcesList() {
  if (Array.isArray(window.mingleBookSources) && window.mingleBookSources.length > 0) {
    return window.mingleBookSources;
  }
  return window.mingleBookSourcesFallback || [...DEFAULT_BOOK_SOURCES_FALLBACK];
}

function getBookTagPool() {
  if (window.mingleBookTagsDocExists) {
    return window.mingleBookTags || [];
  }
  const set = new Set(window.mingleBookTags || []);
  getBooksMaster().forEach(b => getBookItemTags(b).forEach(t => set.add(t)));
  return Array.from(set);
}

function subscribeBookMetaSettings() {
  captureInitialBookSources();
  if (!db || bookMetaSubscribed) return;
  bookMetaSubscribed = true;

  db.collection('app_settings').doc('book_sources')
    .onSnapshot(doc => {
      if (doc.exists && Array.isArray(doc.data()?.sources) && doc.data().sources.length > 0) {
        window.mingleBookSources = doc.data().sources;
      } else {
        window.mingleBookSources = [...(window.mingleBookSourcesFallback || DEFAULT_BOOK_SOURCES_FALLBACK)];
      }
      syncBookSourceSelectOptions();
      syncBookSourceFilterBar(true);
      renderBookSourceManageModal();
    }, err => console.error('독서 경로 구독 오류:', err));

  db.collection('app_settings').doc('book_tags')
    .onSnapshot(doc => {
      if (doc.exists) {
        window.mingleBookTagsDocExists = true;
        window.mingleBookTags = Array.isArray(doc.data()?.tags) ? doc.data().tags : [];
      } else {
        window.mingleBookTagsDocExists = false;
        window.mingleBookTags = [];
      }
      renderBookTagsDropdownOnly();
      renderBookTagManageModal();
    }, err => console.error('책장 태그 구독 오류:', err));

  subscribeLiveThreadsForDomain('book');
}

function saveBookSourcesToFirebase(nextList) {
  window.mingleBookSources = nextList;
  syncBookSourceSelectOptions();
  syncBookSourceFilterBar(true);
  renderBookSourceManageModal();
  if (db) {
    db.collection('app_settings').doc('book_sources').set({ sources: nextList }, { merge: true }).catch(console.error);
  }
}

function saveBookTagsToFirebase(nextList) {
  window.mingleBookTagsDocExists = true;
  window.mingleBookTags = nextList;
  renderBookTagsDropdownOnly();
  renderBookTagManageModal();
  if (db) {
    db.collection('app_settings').doc('book_tags').set({ tags: nextList }, { merge: true }).catch(console.error);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    subscribeBookMetaSettings();
    injectBookSourceManageButton();
    initBookTagsPickerUI();
    syncBookSourceFilterBar(true);
    ensureBookSearchBar();
  }, 350);
});

// -------------------------------------------------------------------------
// 3-2. 독서 경로 드롭다운 · 필터 칩 · 관리 모달
// -------------------------------------------------------------------------
function getBookSourceDisplayLabel(src) {
  const clean = String(src || '').trim();
  if (!clean) return '';
  if (/^\p{Extended_Pictographic}/u.test(clean)) return clean;
  const icon = BOOK_SOURCE_ICON_MAP[clean];
  return icon ? `${icon} ${clean}` : clean;
}

function injectBookSourceManageButton() {
  const sel = document.getElementById('bookInputSource');
  if (!sel || document.getElementById('btnOpenBookSourceManage')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'btnOpenBookSourceManage';
  btn.onclick = openBookSourceManageModal;
  btn.title = '독서 경로 추가·수정·삭제';
  btn.className = 'px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold shrink-0 transition';
  btn.innerText = '⚙️';

  const parent = sel.parentElement;
  if (!parent) return;

  const wrap = document.createElement('div');
  wrap.className = 'flex items-center gap-1 w-full';
  parent.insertBefore(wrap, sel);
  sel.classList.add('flex-1', 'min-w-0');
  wrap.appendChild(sel);
  wrap.appendChild(btn);
}

function syncBookSourceSelectOptions(preferredValue = null) {
  const sel = document.getElementById('bookInputSource');
  if (!sel) return;
  const sources = getBookSourcesList();
  const currentVal = preferredValue !== null ? preferredValue : sel.value;
  const options = [...sources];
  if (currentVal && !options.includes(currentVal)) {
    options.push(currentVal);
  }
  sel.innerHTML = options.map(src => `<option value="${escapeBookHtml(src)}">${escapeBookHtml(src)}</option>`).join('');
  if (currentVal && options.includes(currentVal)) sel.value = currentVal;
  else if (options.length > 0) sel.value = options[0];
}

function syncBookSourceFilterBar(force = false) {
  const container = document.querySelector('#drawerBookModule .book-sub-btn')?.parentElement;
  if (!container) return;

  const sources = getBookSourcesList();
  const sig = `${currentBookSubFilter}|${sources.join('||')}`;
  if (!force && lastRenderedBookSubSig === sig) return;
  lastRenderedBookSubSig = sig;

  const chipCls = (active) => active
    ? 'book-sub-btn px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 font-bold whitespace-nowrap shrink-0'
    : 'book-sub-btn px-2 py-0.5 rounded-md bg-stone-50 text-stone-500 border border-stone-200 whitespace-nowrap shrink-0';

  const formatHtml = BOOK_FORMAT_CHIPS.map(c =>
    `<button type="button" data-sub="${escapeBookHtml(c.value)}" onclick="filterBookSub(this.dataset.sub)" class="${chipCls(currentBookSubFilter === c.value)}">${escapeBookHtml(c.label)}</button>`
  ).join('');

  const sourceHtml = sources.map(src =>
    `<button type="button" data-sub="${escapeBookHtml(src)}" onclick="filterBookSub(this.dataset.sub)" class="${chipCls(currentBookSubFilter === src)}">${escapeBookHtml(getBookSourceDisplayLabel(src))}</button>`
  ).join('');

  const manageHtml = `<button type="button" onclick="openBookSourceManageModal()" class="px-2 py-0.5 rounded-md bg-white hover:bg-amber-50 text-stone-500 hover:text-amber-900 border border-stone-200 text-[10px] font-bold whitespace-nowrap shrink-0 transition" title="경로 관리">⚙️ 경로</button>`;

  container.innerHTML = formatHtml + sourceHtml + manageHtml;
}

function openBookSourceManageModal() {
  subscribeBookMetaSettings();
  window.mingleBookSourceManageEditIdx = null;
  let modal = document.getElementById('modalBookSourceManage');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalBookSourceManage';
    document.body.appendChild(modal);
  }
  modal.className = 'fixed inset-0 z-[110] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.classList.remove('hidden');
  renderBookSourceManageModal();
}

function closeBookSourceManageModal() {
  window.mingleBookSourceManageEditIdx = null;
  document.getElementById('modalBookSourceManage')?.classList.add('hidden');
}

function renderBookSourceManageModal() {
  const modal = document.getElementById('modalBookSourceManage');
  if (!modal || modal.classList.contains('hidden')) return;

  const list = getBookSourcesList();
  const editIdx = window.mingleBookSourceManageEditIdx;

  modal.innerHTML = `
    <div class="bg-white rounded-2xl w-full max-w-sm p-4 shadow-2xl border border-amber-200/90 space-y-3 max-h-[84vh] flex flex-col overflow-hidden">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5 shrink-0">
        <h4 class="text-xs font-bold text-stone-800">🛤️ 독서 경로 관리</h4>
        <button type="button" onclick="closeBookSourceManageModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold transition">✕</button>
      </div>

      <div class="flex gap-1.5 shrink-0">
        <input type="text" id="newBookSourceInput" placeholder="예: 북클럽, 서평단, 중고구매" onkeydown="if(event.key==='Enter'){event.preventDefault();addBookSourceItem();}" class="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-amber-400">
        <button type="button" onclick="addBookSourceItem()" class="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold shrink-0">추가</button>
      </div>

      <div class="flex-1 overflow-y-auto no-scrollbar space-y-1.5">
        ${list.map((src, idx) => {
          if (editIdx === idx) {
            return `
              <div class="p-2 rounded-xl bg-amber-50 border border-amber-300 space-y-1.5 text-xs">
                <div class="flex items-center gap-1.5">
                  <input type="text" id="editBookSourceInput_${idx}" value="${escapeBookHtml(src)}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveEditBookSourceItem(${idx});}" class="flex-1 bg-white border border-amber-300 rounded-lg px-2 py-1 text-xs font-bold text-stone-800 focus:outline-none">
                  <button type="button" onclick="saveEditBookSourceItem(${idx})" class="bg-stone-800 text-white px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">저장</button>
                  <button type="button" onclick="cancelEditBookSourceItem()" class="bg-white border border-stone-200 text-stone-500 px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">취소</button>
                </div>
                <label class="flex items-center gap-1.5 text-[10px] text-amber-900 cursor-pointer">
                  <input type="checkbox" id="syncRenameBookSourceChk" checked class="rounded accent-amber-600 w-3 h-3">
                  <span>이미 등록된 도서의 경로명도 함께 변경</span>
                </label>
              </div>
            `;
          }
          return `
            <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200/70 text-xs">
              <span class="font-bold text-stone-700 truncate flex-1">${escapeBookHtml(getBookSourceDisplayLabel(src))}</span>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="moveBookSourceItem(${idx}, -1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="위로">▲</button>
                <button type="button" onclick="moveBookSourceItem(${idx}, 1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="아래로">▼</button>
                <button type="button" onclick="startEditBookSourceItem(${idx})" class="text-stone-400 hover:text-amber-600 px-1 text-[11px]" title="수정">✏️</button>
                <button type="button" onclick="deleteBookSourceItem(${idx})" class="text-stone-300 hover:text-rose-500 px-1 text-xs font-bold" title="삭제">✕</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <p class="text-[10px] text-stone-400 pt-1 border-t border-stone-100 leading-relaxed shrink-0">
        💡 삭제해도 이미 등록된 책의 경로 표시는 그대로 남아 있어요.
      </p>
    </div>
  `;

  if (editIdx !== null) {
    setTimeout(() => {
      const el = document.getElementById(`editBookSourceInput_${editIdx}`);
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }, 20);
  }
}

function addBookSourceItem() {
  const inp = document.getElementById('newBookSourceInput');
  const val = inp ? inp.value.trim() : '';
  if (!val) return;
  const list = [...getBookSourcesList()];
  if (list.includes(val)) {
    alert('이미 등록된 경로예요!');
    return;
  }
  inp.value = '';
  saveBookSourcesToFirebase([...list, val]);
}

function moveBookSourceItem(idx, delta) {
  const list = [...getBookSourcesList()];
  const target = idx + delta;
  if (target < 0 || target >= list.length) return;
  const tmp = list[idx];
  list[idx] = list[target];
  list[target] = tmp;
  window.mingleBookSourceManageEditIdx = null;
  saveBookSourcesToFirebase(list);
}

function startEditBookSourceItem(idx) {
  window.mingleBookSourceManageEditIdx = idx;
  renderBookSourceManageModal();
}

function cancelEditBookSourceItem() {
  window.mingleBookSourceManageEditIdx = null;
  renderBookSourceManageModal();
}

function saveEditBookSourceItem(idx) {
  const inp = document.getElementById(`editBookSourceInput_${idx}`);
  const syncChk = document.getElementById('syncRenameBookSourceChk');
  const nextVal = inp ? inp.value.trim() : '';
  if (!nextVal) {
    alert('경로 이름을 입력해주세요!');
    inp?.focus();
    return;
  }
  const list = [...getBookSourcesList()];
  const oldVal = list[idx];
  if (oldVal !== nextVal && list.includes(nextVal)) {
    alert('이미 존재하는 경로 이름이에요!');
    return;
  }

  list[idx] = nextVal;
  window.mingleBookSourceManageEditIdx = null;
  if (currentBookSubFilter === oldVal) currentBookSubFilter = nextVal;

  const sel = document.getElementById('bookInputSource');
  const prevSel = sel ? sel.value : '';
  saveBookSourcesToFirebase(list);
  if (prevSel === oldVal && sel) sel.value = nextVal;

  if (syncChk && syncChk.checked && oldVal !== nextVal) {
    const books = [...getBooksMaster()];
    let changed = false;
    books.forEach(b => {
      if (b.source === oldVal) {
        b.source = nextVal;
        changed = true;
      }
    });
    if (changed) saveBooksMaster(books);
  }
}

function deleteBookSourceItem(idx) {
  const list = [...getBookSourcesList()];
  if (list.length <= 1) {
    alert('최소 1개 이상의 경로는 남겨두어야 해요!');
    return;
  }
  const removed = list[idx];
  if (!confirm(`'${removed}' 경로를 목록에서 삭제할까요?\n(기존 도서의 경로 표시는 유지돼요.)`)) return;
  list.splice(idx, 1);
  if (currentBookSubFilter === removed) currentBookSubFilter = 'all';
  window.mingleBookSourceManageEditIdx = null;
  saveBookSourcesToFirebase(list);
}

// -------------------------------------------------------------------------
// 3-3. 독서 책장 전용 취향 태그 멀티셀렉트 & 관리 모달
// -------------------------------------------------------------------------
function initBookTagsPickerUI() {
  const inp = document.getElementById('bookInputTags');
  if (!inp || inp.dataset.mlTagPickerAttached === '1') return;
  inp.dataset.mlTagPickerAttached = '1';
  inp.classList.add('hidden');

  const wrap = document.createElement('div');
  wrap.id = 'bookTagsPickerWrap';
  wrap.className = 'w-full space-y-1.5';
  wrap.innerHTML = `
    <div class="w-full bg-white border border-stone-200 focus-within:border-emerald-400 rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-1.5 transition">
      <div class="flex-1 min-w-0 flex flex-wrap items-center gap-1">
        <div id="bookSelectedTagsChips" class="flex flex-wrap items-center gap-1"></div>
        <input type="text" id="bookTagSearchInput"
          onfocus="openBookTagsDropdown()"
          oninput="renderBookTagsDropdownOnly()"
          onkeydown="onBookTagSearchKeydown(event)"
          placeholder="태그 선택 또는 새 태그 입력 (Enter)"
          class="flex-1 min-w-[96px] bg-transparent text-[11px] text-stone-800 placeholder:text-stone-300 px-0.5 py-0.5 focus:outline-none">
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" onclick="toggleBookTagsDropdown()" class="text-[11px] text-emerald-700 hover:bg-emerald-50 px-1 py-0.5 rounded font-bold" title="저장된 책장 태그 펼치기">▾</button>
        <button type="button" onclick="openBookTagManageModal()" class="text-[11px] text-stone-400 hover:text-stone-700 px-0.5 leading-none" title="책장 태그 관리">⚙️</button>
      </div>
    </div>
    <div id="bookTagDropdownBox" class="hidden bg-stone-50 border border-stone-200 rounded-xl p-2 space-y-1.5"></div>
  `;
  inp.parentElement.insertBefore(wrap, inp.nextSibling);
  renderBookTagsPickerUI();
}

function syncHiddenBookTagsInput() {
  const inp = document.getElementById('bookInputTags');
  if (inp) inp.value = (window.mingleBookSelectedTags || []).join(', ');
}

function openBookTagsDropdown() {
  window.mingleBookTagDropOpen = true;
  renderBookTagsDropdownOnly();
}

function toggleBookTagsDropdown() {
  window.mingleBookTagDropOpen = !window.mingleBookTagDropOpen;
  renderBookTagsDropdownOnly();
}

function renderBookTagsPickerUI() {
  const chipsWrap = document.getElementById('bookSelectedTagsChips');
  const searchEl = document.getElementById('bookTagSearchInput');
  const selected = window.mingleBookSelectedTags || [];
  if (chipsWrap) {
    chipsWrap.innerHTML = selected.map((t, idx) => `
      <span class="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
        <span>#${escapeBookHtml(t)}</span>
        <button type="button" onclick="removeSelectedBookTag(${idx})" class="text-emerald-500 hover:text-rose-500 leading-none">✕</button>
      </span>
    `).join('');
  }
  if (searchEl) {
    searchEl.placeholder = selected.length === 0 ? '태그 선택 또는 새 태그 입력 (Enter)' : '+ 태그 추가';
  }
  syncHiddenBookTagsInput();
  renderBookTagsDropdownOnly();
}

function renderBookTagsDropdownOnly() {
  const box = document.getElementById('bookTagDropdownBox');
  const searchEl = document.getElementById('bookTagSearchInput');
  if (!box) return;

  const query = searchEl ? searchEl.value.replace(/^#/, '').trim() : '';
  const qLower = query.toLowerCase();
  if (!window.mingleBookTagDropOpen && !query) {
    box.classList.add('hidden');
    return;
  }

  const pool = getBookTagPool();
  const selected = window.mingleBookSelectedTags || [];
  const filtered = qLower ? pool.filter(t => t.toLowerCase().includes(qLower)) : pool;
  const exactInPool = pool.some(t => t.toLowerCase() === qLower);

  const createHtml = (query && !exactInPool) ? `
    <button type="button" onclick="addAndSelectBookTag('${escapeBookJs(query)}')" class="w-full text-left px-2.5 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-[10px] font-bold transition">
      + '#${escapeBookHtml(query)}' 새 태그 추가 & 선택
    </button>
  ` : '';

  const chipsHtml = filtered.length > 0 ? `
    <div class="flex flex-wrap gap-1 max-h-28 overflow-y-auto">
      ${filtered.map(t => {
        const isOn = selected.includes(t);
        return `<button type="button" onclick="toggleBookTagSelection('${escapeBookJs(t)}')" class="px-2 py-0.5 rounded-full text-[10px] font-bold border transition ${isOn ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-stone-600 border-stone-200 hover:bg-emerald-50 hover:text-emerald-800'}">${isOn ? '✓ ' : '#'} ${escapeBookHtml(t)}</button>`;
      }).join('')}
    </div>
  ` : (!query ? `<p class="text-[10px] text-stone-400">저장된 책장 태그가 없어요. 입력 후 Enter를 눌러 추가해보세요!</p>` : '');

  box.innerHTML = `
    ${createHtml}
    ${chipsHtml}
    <div class="flex items-center justify-between text-[9px] text-stone-400 pt-0.5">
      <span>독서 책장 전용 태그 목록</span>
      <button type="button" onclick="window.mingleBookTagDropOpen=false;document.getElementById('bookTagDropdownBox')?.classList.add('hidden');" class="text-stone-400 hover:text-stone-700 font-bold">접기 ▲</button>
    </div>
  `;
  box.classList.remove('hidden');
}

function onBookTagSearchKeydown(e) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  addAndSelectBookTag(e.target.value);
}

function toggleBookTagSelection(tag) {
  const clean = String(tag || '').replace(/^#/, '').trim();
  if (!clean) return;
  const list = [...(window.mingleBookSelectedTags || [])];
  const idx = list.indexOf(clean);
  if (idx > -1) list.splice(idx, 1);
  else list.push(clean);
  window.mingleBookSelectedTags = list;
  renderBookTagsPickerUI();
}

function removeSelectedBookTag(idx) {
  const list = [...(window.mingleBookSelectedTags || [])];
  list.splice(idx, 1);
  window.mingleBookSelectedTags = list;
  renderBookTagsPickerUI();
}

function addAndSelectBookTag(rawVal) {
  const clean = String(rawVal || '').replace(/^#/, '').trim();
  if (!clean) return;

  const pool = [...getBookTagPool()];
  if (!pool.includes(clean)) {
    pool.push(clean);
    saveBookTagsToFirebase(pool);
  } else if (!window.mingleBookTagsDocExists) {
    saveBookTagsToFirebase(pool);
  }

  if (!window.mingleBookSelectedTags.includes(clean)) {
    window.mingleBookSelectedTags = [...window.mingleBookSelectedTags, clean];
  }
  const searchEl = document.getElementById('bookTagSearchInput');
  if (searchEl) searchEl.value = '';
  window.mingleBookTagDropOpen = true;
  renderBookTagsPickerUI();
}

function openBookTagManageModal() {
  subscribeBookMetaSettings();
  window.mingleBookTagManageEditIdx = null;
  let modal = document.getElementById('modalBookTagManage');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalBookTagManage';
    document.body.appendChild(modal);
  }
  modal.className = 'fixed inset-0 z-[110] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.classList.remove('hidden');
  renderBookTagManageModal();
}

function closeBookTagManageModal() {
  window.mingleBookTagManageEditIdx = null;
  document.getElementById('modalBookTagManage')?.classList.add('hidden');
}

function renderBookTagManageModal() {
  const modal = document.getElementById('modalBookTagManage');
  if (!modal || modal.classList.contains('hidden')) return;

  const list = getBookTagPool();
  const editIdx = window.mingleBookTagManageEditIdx;

  modal.innerHTML = `
    <div class="bg-white rounded-2xl w-full max-w-sm p-4 shadow-2xl border border-emerald-200/90 space-y-3 max-h-[84vh] flex flex-col overflow-hidden">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5 shrink-0">
        <h4 class="text-xs font-bold text-stone-800">🏷️ 독서 책장 태그 관리</h4>
        <button type="button" onclick="closeBookTagManageModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold transition">✕</button>
      </div>

      <div class="flex gap-1.5 shrink-0">
        <input type="text" id="newBookMasterTagInput" placeholder="예: 괴담, SF, 힐링, 인생책" onkeydown="if(event.key==='Enter'){event.preventDefault();addBookMasterTagItem();}" class="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-400">
        <button type="button" onclick="addBookMasterTagItem()" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold shrink-0">추가</button>
      </div>

      <div class="flex-1 overflow-y-auto no-scrollbar space-y-1.5">
        ${list.length === 0
          ? `<p class="text-[11px] text-stone-400 text-center py-6">등록된 책장 태그가 없어요 🌱</p>`
          : list.map((tag, idx) => {
              if (editIdx === idx) {
                return `
                  <div class="p-2 rounded-xl bg-emerald-50 border border-emerald-300 space-y-1.5 text-xs">
                    <div class="flex items-center gap-1.5">
                      <input type="text" id="editBookTagInput_${idx}" value="${escapeBookHtml(tag)}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveEditBookMasterTagItem(${idx});}" class="flex-1 bg-white border border-emerald-300 rounded-lg px-2 py-1 text-xs font-bold text-stone-800 focus:outline-none">
                      <button type="button" onclick="saveEditBookMasterTagItem(${idx})" class="bg-stone-800 text-white px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">저장</button>
                      <button type="button" onclick="cancelEditBookMasterTagItem()" class="bg-white border border-stone-200 text-stone-500 px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">취소</button>
                    </div>
                    <label class="flex items-center gap-1.5 text-[10px] text-emerald-900 cursor-pointer">
                      <input type="checkbox" id="syncRenameBookTagChk" checked class="rounded accent-emerald-600 w-3 h-3">
                      <span>이미 등록된 도서의 태그명도 함께 변경</span>
                    </label>
                  </div>
                `;
              }
              return `
                <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200/70 text-xs">
                  <span class="font-bold text-emerald-800 truncate flex-1">#${escapeBookHtml(tag)}</span>
                  <div class="flex items-center gap-1 shrink-0">
                    <button type="button" onclick="moveBookMasterTagItem(${idx}, -1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="위로">▲</button>
                    <button type="button" onclick="moveBookMasterTagItem(${idx}, 1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="아래로">▼</button>
                    <button type="button" onclick="startEditBookMasterTagItem(${idx})" class="text-stone-400 hover:text-amber-600 px-1 text-[11px]" title="수정">✏️</button>
                    <button type="button" onclick="deleteBookMasterTagItem(${idx})" class="text-stone-300 hover:text-rose-500 px-1 text-xs font-bold" title="삭제">✕</button>
                  </div>
                </div>
              `;
            }).join('')}
      </div>

      <p class="text-[10px] text-stone-400 pt-1 border-t border-stone-100 leading-relaxed shrink-0">
        💡 콘텐츠 보관함 태그와 따로 관리돼요. 삭제해도 기존 도서에 붙은 태그는 유지돼요.
      </p>
    </div>
  `;

  if (editIdx !== null) {
    setTimeout(() => {
      const el = document.getElementById(`editBookTagInput_${editIdx}`);
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }, 20);
  }
}

function addBookMasterTagItem() {
  const inp = document.getElementById('newBookMasterTagInput');
  const val = inp ? inp.value.replace(/^#/, '').trim() : '';
  if (!val) return;
  const list = [...getBookTagPool()];
  if (list.includes(val)) {
    alert('이미 등록된 태그예요!');
    return;
  }
  inp.value = '';
  saveBookTagsToFirebase([...list, val]);
}

function moveBookMasterTagItem(idx, delta) {
  const list = [...getBookTagPool()];
  const target = idx + delta;
  if (target < 0 || target >= list.length) return;
  const tmp = list[idx];
  list[idx] = list[target];
  list[target] = tmp;
  window.mingleBookTagManageEditIdx = null;
  saveBookTagsToFirebase(list);
}

function startEditBookMasterTagItem(idx) {
  window.mingleBookTagManageEditIdx = idx;
  renderBookTagManageModal();
}

function cancelEditBookMasterTagItem() {
  window.mingleBookTagManageEditIdx = null;
  renderBookTagManageModal();
}

function saveEditBookMasterTagItem(idx) {
  const inp = document.getElementById(`editBookTagInput_${idx}`);
  const syncChk = document.getElementById('syncRenameBookTagChk');
  const nextVal = inp ? inp.value.replace(/^#/, '').trim() : '';
  if (!nextVal) {
    alert('태그 이름을 입력해주세요!');
    inp?.focus();
    return;
  }
  const list = [...getBookTagPool()];
  const oldVal = list[idx];
  if (oldVal !== nextVal && list.includes(nextVal)) {
    alert('이미 존재하는 태그 이름이에요!');
    return;
  }

  list[idx] = nextVal;
  window.mingleBookTagManageEditIdx = null;
  if (currentBookTagFilter === oldVal) currentBookTagFilter = nextVal;
  window.mingleBookSelectedTags = window.mingleBookSelectedTags.map(t => (t === oldVal ? nextVal : t));
  saveBookTagsToFirebase(list);
  renderBookTagsPickerUI();

  if (syncChk && syncChk.checked && oldVal !== nextVal) {
    const books = [...getBooksMaster()];
    let changed = false;
    books.forEach(b => {
      const tags = getBookItemTags(b);
      if (tags.includes(oldVal)) {
        const updated = Array.from(new Set(tags.map(t => (t === oldVal ? nextVal : t))));
        b.tags = updated.join(', ');
        b.tagsList = updated;
        changed = true;
      }
    });
    if (changed) saveBooksMaster(books);
  }
}

function deleteBookMasterTagItem(idx) {
  const list = [...getBookTagPool()];
  const removed = list[idx];
  if (!confirm(`'#${removed}' 태그를 목록에서 삭제할까요?\n(기존 도서의 태그는 그대로 남아 있어요.)`)) return;
  list.splice(idx, 1);
  if (currentBookTagFilter === removed) currentBookTagFilter = '';
  window.mingleBookTagManageEditIdx = null;
  saveBookTagsToFirebase(list);
}

// -------------------------------------------------------------------------
// 3-4. 공용 나홀로 불판 엔진 (독서 책장 · 콘텐츠 보관함 공용 · 최신순 위로 쌓기)
// -------------------------------------------------------------------------
function getLiveThreadDocId(domain, itemId, scopeKey = 'all') {
  const safeItem = String(itemId || '').replace(/\//g, '_');
  const safeScope = String(scopeKey || 'all').replace(/\//g, '_');
  return `${domain}_${safeItem}__${safeScope}`;
}

function subscribeLiveThreadsForDomain(domain) {
  if (!db || !domain || window.mingleLiveThreadSubs[domain]) return;
  window.mingleLiveThreadSubs[domain] = db.collection('mingle_live_threads')
    .where('domain', '==', domain)
    .onSnapshot(snap => {
      Object.keys(window.mingleLiveThreadsCache).forEach(k => {
        if (window.mingleLiveThreadsCache[k] && window.mingleLiveThreadsCache[k].domain === domain) {
          delete window.mingleLiveThreadsCache[k];
        }
      });
      snap.forEach(doc => {
        window.mingleLiveThreadsCache[doc.id] = { id: doc.id, ...(doc.data() || {}) };
      });
      if (domain === 'book' && typeof renderBookShelf === 'function') renderBookShelf();
      if (domain === 'media' && typeof renderMediaShelf === 'function') renderMediaShelf();
      syncLiveThreadCountsInOpenModals();
      if (window.activeLiveThreadCtx && window.activeLiveThreadCtx.domain === domain) {
        renderLiveThreadModalComments();
      }
    }, err => console.error('나홀로 불판 구독 오류:', err));
}

function getLiveThreadComments(domain, itemId, scopeKey = 'all') {
  const docId = getLiveThreadDocId(domain, itemId, scopeKey);
  const doc = window.mingleLiveThreadsCache[docId];
  return (doc && Array.isArray(doc.comments)) ? doc.comments : [];
}

function getItemTotalLiveThreadCount(domain, itemId) {
  let sum = 0;
  const targetId = String(itemId);
  Object.values(window.mingleLiveThreadsCache || {}).forEach(doc => {
    if (doc && doc.domain === domain && String(doc.itemId) === targetId && Array.isArray(doc.comments)) {
      sum += doc.comments.length;
    }
  });
  return sum;
}

function searchMatchesItemLiveThreads(domain, itemId, qLower) {
  if (!qLower) return false;
  const targetId = String(itemId);
  return Object.values(window.mingleLiveThreadsCache || {}).some(doc => {
    if (!doc || doc.domain !== domain || String(doc.itemId) !== targetId || !Array.isArray(doc.comments)) return false;
    return doc.comments.some(c =>
      String(c.text || '').toLowerCase().includes(qLower) ||
      String(c.marker || '').toLowerCase().includes(qLower) ||
      String(c.date || '').toLowerCase().includes(qLower)
    );
  });
}

function syncLiveThreadCountsInOpenModals() {
  document.querySelectorAll('[data-lt-count-doc]').forEach(el => {
    const docId = el.getAttribute('data-lt-count-doc');
    const doc = window.mingleLiveThreadsCache[docId];
    const cnt = (doc && Array.isArray(doc.comments)) ? doc.comments.length : 0;
    const mode = el.getAttribute('data-lt-mode') || 'chip';
    if (mode === 'full') {
      el.innerText = cnt > 0 ? `${cnt}개` : '시작하기';
    } else {
      el.innerText = cnt > 0 ? `(${cnt})` : '';
    }
  });
}

function formatLiveThreadMarkerInput(el, markerType, format) {
  if (!el) return;
  if (markerType === 'media') {
    const digits = el.value.replace(/[^0-9]/g, '');
    if (!digits) { el.value = ''; return; }
    if (digits.length <= 2) { el.value = `0:${digits.padStart(2, '0')}`; return; }
    if (digits.length <= 4) {
      el.value = `${parseInt(digits.slice(0, digits.length - 2), 10)}:${digits.slice(-2)}`;
      return;
    }
    el.value = `${parseInt(digits.slice(0, digits.length - 4), 10)}:${digits.slice(-4, -2)}:${digits.slice(-2)}`;
  } else {
    el.value = formatBookPositionUnit(el.value, format || '종이책');
  }
}

function formatLiveThreadClock(c) {
  const { date: todayStr } = getMingleNowDateTime();
  if (!c || !c.date) return (c && c.time) || '';
  return c.date === todayStr
    ? (c.time || '')
    : `${String(c.date).slice(5).replace('-', '.')} ${c.time || ''}`;
}

function autoResizeLiveThreadTextarea(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

function openBookLiveThreadForLog(bookId, logIdx) {
  const books = [...getBooksMaster()];
  const bIdx = books.findIndex(b => String(b.id) === String(bookId));
  if (bIdx === -1 || !Array.isArray(books[bIdx].history) || !books[bIdx].history[logIdx]) return;
  const book = books[bIdx];
  const log = book.history[logIdx];

  if (!log.id) {
    log.id = `log_${Date.now()}_${logIdx}`;
    saveBooksMaster(books);
  }

  openLiveThreadModal({
    domain: 'book',
    itemId: String(book.id),
    scopeKey: String(log.id),
    title: book.title || '도서',
    subtitle: `📜 ${log.date || ''} · ${log.amount || '독서'}`,
    markerType: 'book',
    format: book.format || '종이책'
  });
}

function openBookLiveThreadAll(bookId) {
  const book = getBooksMaster().find(b => String(b.id) === String(bookId));
  if (!book) return;
  openLiveThreadModal({
    domain: 'book',
    itemId: String(book.id),
    scopeKey: 'all',
    title: book.title || '도서',
    subtitle: '📚 책 전체 불판',
    markerType: 'book',
    format: book.format || '종이책'
  });
}

function openLiveThreadModal(ctx) {
  if (!ctx || !ctx.domain || !ctx.itemId) return;
  subscribeLiveThreadsForDomain(ctx.domain);
  window.activeLiveThreadCtx = { ...ctx, scopeKey: ctx.scopeKey || 'all' };
  liveThreadEditingId = null;

  let modal = document.getElementById('modalLiveThread');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalLiveThread';
    document.body.appendChild(modal);
  }

  const isMedia = ctx.markerType === 'media';
  const isPct = !isMedia && (ctx.format === '전자책' || ctx.format === '오디오북');
  const markerPh = isMedia ? '영상시간 1234 → 12:34' : (isPct ? '진행률 42%' : '쪽수 p.52');
  const markerIcon = isMedia ? '⏱️' : '🔖';

  modal.className = 'fixed inset-0 z-[115] bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4';
  modal.innerHTML = `
    <div class="bg-[#fffdfb] rounded-2xl w-full max-w-md max-h-[88vh] flex flex-col shadow-2xl border border-orange-200/90 overflow-hidden">
      <!-- 상단 헤더 -->
      <div class="px-4 py-3 bg-white border-b border-stone-100 flex items-center justify-between gap-2 shrink-0">
        <div class="min-w-0">
          <h4 class="text-xs font-extrabold text-stone-800 truncate flex items-center gap-1">
            <span>🔥</span>
            <span class="truncate">${escapeBookHtml(ctx.title)}</span>
            <span id="liveThreadCountBadge" class="text-[10px] font-mono text-orange-600 bg-orange-50 border border-orange-200 px-1.5 py-0.2 rounded-full shrink-0">0</span>
          </h4>
          <p class="text-[10px] text-stone-400 truncate mt-0.5">${escapeBookHtml(ctx.subtitle || '')}</p>
        </div>
        <button type="button" onclick="closeLiveThreadModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold shrink-0 transition">✕</button>
      </div>

      <!-- 상단 고정 입력창 (최신순 위로 쌓기 구조) -->
      <div class="p-3 bg-orange-50/60 border-b border-orange-100 space-y-2 shrink-0">
        <div class="flex items-center gap-1.5">
          <span class="text-[11px] text-orange-700 font-bold shrink-0">${markerIcon}</span>
          <input type="text" id="liveThreadMarkerInput" placeholder="${markerPh} (선택)" onblur="formatLiveThreadMarkerInput(this, '${isMedia ? 'media' : 'book'}', '${escapeBookJs(ctx.format || '종이책')}')" class="w-40 bg-white border border-orange-200/90 rounded-lg px-2 py-1 text-[11px] font-mono text-stone-700 focus:outline-none focus:border-orange-400">
          <span class="ml-auto text-[9px] text-stone-400">현재 시각 자동 기록</span>
        </div>
        <div class="flex items-end gap-1.5">
          <textarea id="liveThreadTextInput" rows="2" oninput="autoResizeLiveThreadTextarea(this)" onkeydown="if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();addLiveThreadComment();}" placeholder="지금 드는 생각이나 드립을 바로 남겨보세요... 🔥" class="flex-1 bg-white border border-orange-200/90 rounded-xl px-3 py-2 text-xs text-stone-800 placeholder:text-stone-300 leading-relaxed resize-none focus:outline-none focus:border-orange-400 max-h-32 overflow-y-auto"></textarea>
          <button type="button" onclick="addLiveThreadComment()" class="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-2xs shrink-0 transition">🔥 달기</button>
        </div>
      </div>

      <!-- 최신순 댓글 피드 (위가 최신) -->
      <div id="liveThreadCommentsList" class="flex-1 overflow-y-auto no-scrollbar p-3 space-y-2"></div>
    </div>
  `;

  modal.classList.remove('hidden');
  renderLiveThreadModalComments();
  setTimeout(() => document.getElementById('liveThreadTextInput')?.focus(), 40);
}

function closeLiveThreadModal() {
  window.activeLiveThreadCtx = null;
  liveThreadEditingId = null;
  document.getElementById('modalLiveThread')?.classList.add('hidden');
}

function renderLiveThreadModalComments() {
  const ctx = window.activeLiveThreadCtx;
  const listEl = document.getElementById('liveThreadCommentsList');
  const badgeEl = document.getElementById('liveThreadCountBadge');
  if (!ctx || !listEl) return;

  const comments = [...getLiveThreadComments(ctx.domain, ctx.itemId, ctx.scopeKey)]
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  if (badgeEl) badgeEl.innerText = `${comments.length}`;

  if (comments.length === 0) {
    listEl.innerHTML = `
      <div class="text-center text-stone-400 text-xs py-10 space-y-1">
        <p>아직 달린 불판 댓글이 없어요 🔥</p>
        <p class="text-[10px]">위 입력창에 첫 실시간 감상을 던져보세요!</p>
      </div>
    `;
    return;
  }

  const isMedia = ctx.markerType === 'media';
  const markerIcon = isMedia ? '⏱️' : '🔖';

  listEl.innerHTML = comments.map(c => {
    const cid = escapeBookJs(c.id);
    if (liveThreadEditingId === c.id) {
      return `
        <div class="bg-orange-50 border border-orange-300 rounded-xl p-2.5 space-y-1.5 text-xs">
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] font-bold text-orange-800">${markerIcon}</span>
            <input type="text" id="ltEditMarker_${escapeBookHtml(c.id)}" value="${escapeBookHtml(c.marker || '')}" onblur="formatLiveThreadMarkerInput(this, '${isMedia ? 'media' : 'book'}', '${escapeBookJs(ctx.format || '종이책')}')" placeholder="위치(선택)" class="w-28 bg-white border border-orange-300 rounded-lg px-2 py-0.5 text-[10px] font-mono">
          </div>
          <textarea id="ltEditText_${escapeBookHtml(c.id)}" rows="2" oninput="autoResizeLiveThreadTextarea(this)" class="w-full bg-white border border-orange-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 resize-none focus:outline-none">${escapeBookHtml(c.text || '')}</textarea>
          <div class="flex justify-end gap-1.5">
            <button type="button" onclick="cancelEditLiveThreadComment()" class="px-2.5 py-1 rounded-lg bg-white border border-stone-200 text-stone-500 text-[10px] font-bold">취소</button>
            <button type="button" onclick="saveEditLiveThreadComment('${cid}')" class="px-2.5 py-1 rounded-lg bg-stone-800 text-white text-[10px] font-bold">저장</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 shadow-2xs space-y-1">
        <div class="flex items-center justify-between gap-2 text-[10px]">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="font-mono font-bold text-stone-400 shrink-0">${escapeBookHtml(formatLiveThreadClock(c))}</span>
            ${c.marker ? `<span class="bg-orange-50 text-orange-800 border border-orange-200 px-1.5 py-0.2 rounded font-mono font-bold text-[9px] shrink-0">${markerIcon} ${escapeBookHtml(c.marker)}</span>` : ''}
            ${c.updatedAt ? `<span class="text-[9px] text-stone-300">(수정)</span>` : ''}
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" onclick="startEditLiveThreadComment('${cid}')" class="text-stone-300 hover:text-stone-600 text-[10px]" title="수정">✏️</button>
            <button type="button" onclick="deleteLiveThreadComment('${cid}')" class="text-stone-300 hover:text-rose-500 text-xs" title="삭제">✕</button>
          </div>
        </div>
        <p class="text-xs text-stone-800 leading-relaxed whitespace-pre-wrap break-words">${escapeBookHtml(c.text || '')}</p>
      </div>
    `;
  }).join('');
}

function addLiveThreadComment() {
  const ctx = window.activeLiveThreadCtx;
  if (!ctx || !db) return;

  const markerEl = document.getElementById('liveThreadMarkerInput');
  const textEl = document.getElementById('liveThreadTextInput');
  if (markerEl && markerEl.value.trim()) {
    formatLiveThreadMarkerInput(markerEl, ctx.markerType === 'media' ? 'media' : 'book', ctx.format || '종이책');
  }
  const marker = markerEl ? markerEl.value.trim() : '';
  const text = textEl ? textEl.value.trim() : '';
  if (!text) {
    textEl?.focus();
    return;
  }

  const { date, time, ts } = getMingleNowDateTime();
  const docId = getLiveThreadDocId(ctx.domain, ctx.itemId, ctx.scopeKey);
  const existing = getLiveThreadComments(ctx.domain, ctx.itemId, ctx.scopeKey);
  const newComment = {
    id: `lt_${ts}_${Math.floor(Math.random() * 1000)}`,
    text,
    marker,
    date,
    time,
    createdAt: ts
  };
  const nextComments = [newComment, ...existing];

  textEl.value = '';
  textEl.style.height = 'auto';
  if (markerEl) markerEl.value = '';

  const nextDoc = {
    domain: ctx.domain,
    itemId: String(ctx.itemId),
    scopeKey: String(ctx.scopeKey),
    updatedAt: ts,
    comments: nextComments
  };
  window.mingleLiveThreadsCache[docId] = { id: docId, ...nextDoc };
  renderLiveThreadModalComments();
  syncLiveThreadCountsInOpenModals();
  db.collection('mingle_live_threads').doc(docId).set(nextDoc, { merge: true }).catch(console.error);
  textEl?.focus();
}

function startEditLiveThreadComment(commentId) {
  liveThreadEditingId = commentId;
  renderLiveThreadModalComments();
  setTimeout(() => {
    const el = document.getElementById(`ltEditText_${commentId}`);
    if (el) { autoResizeLiveThreadTextarea(el); el.focus(); }
  }, 20);
}

function cancelEditLiveThreadComment() {
  liveThreadEditingId = null;
  renderLiveThreadModalComments();
}

function saveEditLiveThreadComment(commentId) {
  const ctx = window.activeLiveThreadCtx;
  if (!ctx || !db) return;

  const textEl = document.getElementById(`ltEditText_${commentId}`);
  const markerEl = document.getElementById(`ltEditMarker_${commentId}`);
  if (markerEl && markerEl.value.trim()) {
    formatLiveThreadMarkerInput(markerEl, ctx.markerType === 'media' ? 'media' : 'book', ctx.format || '종이책');
  }
  const nextText = textEl ? textEl.value.trim() : '';
  const nextMarker = markerEl ? markerEl.value.trim() : '';
  if (!nextText) {
    alert('댓글 내용을 입력해주세요!');
    textEl?.focus();
    return;
  }

  const docId = getLiveThreadDocId(ctx.domain, ctx.itemId, ctx.scopeKey);
  const existing = [...getLiveThreadComments(ctx.domain, ctx.itemId, ctx.scopeKey)];
  const idx = existing.findIndex(c => String(c.id) === String(commentId));
  if (idx === -1) return;

  existing[idx] = { ...existing[idx], text: nextText, marker: nextMarker, updatedAt: Date.now() };
  liveThreadEditingId = null;

  if (window.mingleLiveThreadsCache[docId]) {
    window.mingleLiveThreadsCache[docId].comments = existing;
  }
  renderLiveThreadModalComments();
  db.collection('mingle_live_threads').doc(docId).set({
    domain: ctx.domain,
    itemId: String(ctx.itemId),
    scopeKey: String(ctx.scopeKey),
    updatedAt: Date.now(),
    comments: existing
  }, { merge: true }).catch(console.error);
}

function deleteLiveThreadComment(commentId) {
  const ctx = window.activeLiveThreadCtx;
  if (!ctx || !db) return;
  if (!confirm('이 불판 댓글을 삭제할까요?')) return;

  const docId = getLiveThreadDocId(ctx.domain, ctx.itemId, ctx.scopeKey);
  const nextComments = getLiveThreadComments(ctx.domain, ctx.itemId, ctx.scopeKey)
    .filter(c => String(c.id) !== String(commentId));

  if (nextComments.length === 0) {
    delete window.mingleLiveThreadsCache[docId];
    renderLiveThreadModalComments();
    syncLiveThreadCountsInOpenModals();
    db.collection('mingle_live_threads').doc(docId).delete().catch(console.error);
  } else {
    if (window.mingleLiveThreadsCache[docId]) {
      window.mingleLiveThreadsCache[docId].comments = nextComments;
    }
    renderLiveThreadModalComments();
    syncLiveThreadCountsInOpenModals();
    db.collection('mingle_live_threads').doc(docId).set({
      updatedAt: Date.now(),
      comments: nextComments
    }, { merge: true }).catch(console.error);
  }
}

// -------------------------------------------------------------------------
// 3-5. 통합 검색 바 & 필터 · 책장 목록 렌더링
// -------------------------------------------------------------------------
function ensureBookSearchBar() {
  const container = document.getElementById('bookShelfList');
  if (!container || !container.parentElement) return;
  if (document.getElementById('bookSearchBarWrap')) return;

  const wrap = document.createElement('div');
  wrap.id = 'bookSearchBarWrap';
  wrap.className = 'mb-2 relative flex items-center';
  wrap.innerHTML = `
    <input type="text" id="bookSearchInput" value="${escapeBookHtml(currentBookSearchQuery)}"
      oninput="onBookSearchInput(this.value)"
      placeholder="🔍 제목, 저자, 태그, 메모, 구절, 불판 댓글 검색..."
      class="w-full bg-white border border-stone-200 rounded-xl pl-3 pr-14 py-1.5 text-[11px] text-stone-700 placeholder:text-stone-300 focus:outline-none focus:border-emerald-400">
    <span id="bookSearchCountHint" class="hidden absolute right-7 text-[9px] font-mono font-bold text-emerald-700 pointer-events-none"></span>
    <button type="button" id="bookSearchClearBtn" onclick="clearBookSearch()" class="hidden absolute right-2 text-stone-400 hover:text-rose-500 text-xs font-bold px-1">✕</button>
  `;
  const tagBar = document.getElementById('bookActiveTagBar');
  container.parentElement.insertBefore(wrap, tagBar || container);
}

function onBookSearchInput(val) {
  currentBookSearchQuery = val || '';
  const clearBtn = document.getElementById('bookSearchClearBtn');
  if (clearBtn) clearBtn.classList.toggle('hidden', !currentBookSearchQuery.trim());
  renderBookShelf();
}

function clearBookSearch() {
  currentBookSearchQuery = '';
  const inp = document.getElementById('bookSearchInput');
  if (inp) inp.value = '';
  document.getElementById('bookSearchClearBtn')?.classList.add('hidden');
  renderBookShelf();
}

function matchesBookSearch(b, qLower) {
  if (!qLower) return true;
  const tags = getBookItemTags(b);
  const fields = [
    b.title, b.author, b.publisher, b.category, b.format, b.source,
    tags.join(' '), b.intro, b.review, b.startDate, b.endDate
  ];
  if (fields.some(f => String(f || '').toLowerCase().includes(qLower))) return true;

  if (Array.isArray(b.history) && b.history.some(l =>
    String(l.date || '').toLowerCase().includes(qLower) ||
    String(l.amount || '').toLowerCase().includes(qLower) ||
    String(l.note || '').toLowerCase().includes(qLower) ||
    String(l.timeRange || '').toLowerCase().includes(qLower)
  )) return true;

  if (Array.isArray(b.quotes) && b.quotes.some(q =>
    String(q.page || '').toLowerCase().includes(qLower) ||
    String(q.text || '').toLowerCase().includes(qLower)
  )) return true;

  return searchMatchesItemLiveThreads('book', b.id, qLower);
}

function filterBookCategory(cat) {
  currentBookCategoryFilter = cat || '전체';
  document.querySelectorAll('#drawerBookModule button[onclick^="filterBookCategory"]').forEach(btn => {
    const isMatch = (btn.getAttribute('onclick') || '').includes(`'${currentBookCategoryFilter}'`);
    btn.className = isMatch
      ? 'px-2.5 py-1 rounded-full bg-stone-800 text-white font-bold whitespace-nowrap shrink-0'
      : 'px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 font-medium whitespace-nowrap shrink-0';
  });
  renderBookShelf();
}

function filterBookSub(val) {
  currentBookSubFilter = val || 'all';
  syncBookSourceFilterBar(true);
  renderBookShelf();
}

function filterBookByTag(tag) {
  currentBookTagFilter = tag || '';
  document.getElementById('modalBookViewOnly')?.classList.add('hidden');
  renderBookShelf();
}

function clearBookTagFilter() {
  currentBookTagFilter = '';
  renderBookShelf();
}

function renderBookShelf() {
  const container = document.getElementById('bookShelfList');
  if (!container) return;

  subscribeBookMetaSettings();
  syncBookSourceFilterBar(false);
  ensureBookSearchBar();

  const books = getBooksMaster();

  let healed = false;
  books.forEach(b => {
    const raw = b.cover || b.coverUrl || '';
    if (raw && !raw.startsWith('data:') && (raw.includes('wsrv.nl') || raw.startsWith('Https://'))) {
      const fixed = normalizeCoverUrl(unwrapProxyUrl(raw));
      if (fixed && fixed !== raw) {
        b.cover = fixed;
        b.coverUrl = fixed;
        healed = true;
      }
    }
  });
  if (healed && db) {
    db.collection('drawer_book').doc('master').set({ books }).catch(console.error);
  }

  // 📊 상단 미니 통계: 연간/월간 모두 완독일(endDate) 기준 N권!
  const thisYear = currentDate.slice(0, 4);
  const thisMonth = currentDate.slice(0, 7);
  const completedThisYear = books.filter(b => b.status === 'completed' && Boolean(b.endDate && String(b.endDate).startsWith(thisYear))).length;
  const completedThisMonth = books.filter(b => b.status === 'completed' && Boolean(b.endDate && String(b.endDate).startsWith(thisMonth))).length;

  const ratedBooks = books.filter(b => (b.status === 'completed' || b.status === 'stopped') && parseFloat(b.rating) > 0);
  const avgRating = ratedBooks.length > 0
    ? (ratedBooks.reduce((acc, cur) => acc + parseFloat(cur.rating), 0) / ratedBooks.length).toFixed(1)
    : '0.0';

  const elYear = document.getElementById('bookStatCompletedYear');
  const elMonth = document.getElementById('bookStatLogsMonth');
  const elAvg = document.getElementById('bookStatAvgRating');
  if (elYear) elYear.innerText = `${completedThisYear}권`;
  if (elMonth) {
    elMonth.innerText = `${completedThisMonth}권`;
    const lbl = elMonth.previousElementSibling;
    if (lbl && lbl.innerText.includes('이번 달 독서')) {
      lbl.innerText = lbl.innerText.replace('이번 달 독서', '이번 달 완독');
    }
  }
  if (elAvg) elAvg.innerText = `⭐ ${avgRating}`;

  // 분야 + 형태/경로 + 태그 + 통합 검색 동시 조합 필터
  const qLower = currentBookSearchQuery.trim().toLowerCase();
  const filtered = books.filter(b => {
    const matchCat = currentBookCategoryFilter === '전체' || currentBookCategoryFilter === 'all' || (b.category || '소설·문학') === currentBookCategoryFilter;
    const matchSub = currentBookSubFilter === 'all' || b.format === currentBookSubFilter || b.source === currentBookSubFilter;
    const matchTag = !currentBookTagFilter || getBookItemTags(b).includes(currentBookTagFilter);
    const matchSearch = matchesBookSearch(b, qLower);
    return matchCat && matchSub && matchTag && matchSearch;
  });

  const countHint = document.getElementById('bookSearchCountHint');
  if (countHint) {
    if (qLower) {
      countHint.innerText = `${filtered.length}권`;
      countHint.classList.remove('hidden');
    } else {
      countHint.classList.add('hidden');
    }
  }

  // 📌 정렬: 읽는 중 우선 -> 완독(완독일 최근순) -> 읽을 책 -> 보류·중단
  const statusPriority = { reading: 1, completed: 2, wish: 3, stopped: 4 };
  const sortedFiltered = [...filtered].sort((a, b) => {
    const pA = statusPriority[a.status] || 5;
    const pB = statusPriority[b.status] || 5;
    if (pA !== pB) return pA - pB;

    if (a.status === 'completed') {
      const dA = a.endDate || a.startDate || '';
      const dB = b.endDate || b.startDate || '';
      if (dA !== dB) return dB.localeCompare(dA);
    } else if (a.status === 'reading' || a.status === 'stopped') {
      const dA = a.startDate || a.endDate || '';
      const dB = b.startDate || b.endDate || '';
      if (dA !== dB) return dB.localeCompare(dA);
    }
    return 0;
  });

  // 🏷️ 활성 태그 필터 배너
  let tagBar = document.getElementById('bookActiveTagBar');
  if (!tagBar && container.parentElement) {
    tagBar = document.createElement('div');
    tagBar.id = 'bookActiveTagBar';
    container.parentElement.insertBefore(tagBar, container);
  }
  if (tagBar) {
    if (currentBookTagFilter) {
      tagBar.className = 'mb-2 flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5 text-[11px]';
      tagBar.innerHTML = `
        <span class="font-bold text-emerald-800">🏷️ #${escapeBookHtml(currentBookTagFilter)} 모아보기 <span class="font-normal text-emerald-600">(${sortedFiltered.length}권)</span></span>
        <button type="button" onclick="clearBookTagFilter()" class="text-[10px] bg-white text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-lg font-bold hover:bg-emerald-100">✕ 해제</button>
      `;
    } else {
      tagBar.className = 'hidden';
      tagBar.innerHTML = '';
    }
  }

  if (sortedFiltered.length === 0) {
    const emptyMsg = qLower
      ? `'${escapeBookHtml(currentBookSearchQuery)}' 검색 결과가 없어요 🔍`
      : (currentBookTagFilter ? `#${escapeBookHtml(currentBookTagFilter)} 태그가 달린 책이 없어요 🏷️` : '해당 조건의 도서가 없어요 📚');
    const emptySub = qLower
      ? '검색어를 지우거나 필터를 [전체]로 바꿔보세요!'
      : (currentBookTagFilter ? '상단 [✕ 해제]를 누르면 전체 책장으로 돌아갑니다.' : '[+ 도서 등록]을 눌러 읽은 책을 추가해보세요!');

    container.innerHTML = `
      <div class="bg-stone-50 rounded-xl p-6 text-center text-stone-400 text-xs border border-stone-200">
        <p>${emptyMsg}</p>
        <p class="text-[10px] mt-1">${emptySub}</p>
      </div>
    `;
    return;
  }

  const statusBadges = {
    wish: '<span class="bg-stone-100 text-stone-600 border border-stone-200 text-[9px] px-1.5 py-0.2 rounded font-bold shrink-0">읽을 책 👀</span>',
    reading: '<span class="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[9px] px-1.5 py-0.2 rounded font-bold shrink-0">읽는 중 📖</span>',
    completed: '<span class="bg-amber-50 text-amber-900 border border-amber-200 text-[9px] px-1.5 py-0.2 rounded font-bold shrink-0">완독 🏆</span>',
    stopped: '<span class="bg-rose-50 text-rose-800 border border-rose-200 text-[9px] px-1.5 py-0.2 rounded font-bold shrink-0">보류·중단</span>'
  };

  container.innerHTML = sortedFiltered.map(b => {
    const coverSrc = getBookCoverUrl(b);
    const latestLog = (b.history && b.history.length > 0) ? b.history[0] : null;
    const isFinished = b.status === 'completed' || b.status === 'stopped';
    const ratingVal = isFinished ? (parseFloat(b.rating) || 0) : 0;
    const progressPct = calcBookProgressPercent(b);
    const rereadBadge = parseInt(b.reread, 10) >= 2
      ? `<span class="text-[9px] bg-purple-50 text-purple-700 border border-purple-200 px-1 rounded font-bold">🔁${b.reread}회독</span>`
      : '';
    const liveTotal = getItemTotalLiveThreadCount('book', b.id);
    const liveBadge = liveTotal > 0
      ? `<span class="text-[9px] bg-orange-50 text-orange-700 border border-orange-200 px-1.5 py-0.2 rounded font-bold shrink-0">🔥${liveTotal}</span>`
      : '';

    const authorPubText = [b.author, b.publisher].filter(Boolean).join(' · ');

    let dateText = '';
    if (b.startDate && b.endDate && b.startDate !== b.endDate) {
      dateText = `${b.startDate} ~ ${b.endDate}`;
    } else if (b.endDate) {
      dateText = b.endDate;
    } else if (b.startDate) {
      dateText = `${b.startDate}${b.status === 'reading' ? '~' : ''}`;
    } else if (latestLog && latestLog.date) {
      dateText = latestLog.date;
    }

    const tags = getBookItemTags(b);
    const tagsInlineHtml = tags.length > 0
      ? `<div class="flex flex-wrap gap-1 mt-0.5">${tags.map(t => `<button type="button" onclick="event.stopPropagation(); filterBookByTag('${escapeBookJs(t)}')" class="text-[9px] text-emerald-700 bg-emerald-50/80 hover:bg-emerald-100 px-1.5 py-0.2 rounded font-bold transition">#${escapeBookHtml(t)}</button>`).join('')}</div>`
      : '';

    return `
      <div onclick="openBookViewModal('${escapeBookJs(b.id)}')" class="p-3 bg-white rounded-xl border border-stone-200 shadow-2xs hover:border-emerald-300 transition-all cursor-pointer flex items-center gap-3">
        <div class="w-16 h-16 rounded-lg border border-stone-200 bg-stone-100 shrink-0 overflow-hidden relative flex items-center justify-center">
          ${coverSrc
            ? `<img src="${escapeBookHtml(coverSrc)}" referrerpolicy="no-referrer" data-orig-src="${escapeBookHtml(coverSrc)}" class="absolute inset-0 w-full h-full object-cover blur-[3px] opacity-35 scale-110 pointer-events-none" onerror="handleCoverImgError(this)">
               <img src="${escapeBookHtml(coverSrc)}" referrerpolicy="no-referrer" data-orig-src="${escapeBookHtml(coverSrc)}" class="relative z-10 w-full h-full object-contain" onerror="handleCoverImgError(this)">`
            : `<span class="text-lg">📖</span>`}
        </div>
        <div class="flex-1 min-w-0 flex flex-col justify-between gap-1">
          <div class="flex items-center justify-between gap-1">
            <h4 class="font-bold text-xs text-stone-800 truncate">${escapeBookHtml(b.title)}</h4>
            <div class="flex items-center gap-1 shrink-0">${liveBadge}${statusBadges[b.status] || statusBadges.reading}</div>
          </div>
          <div class="flex items-center gap-1 flex-wrap text-[10px] text-stone-500">
            ${b.category ? `<span class="bg-stone-100 px-1.5 py-0.2 rounded font-medium">${escapeBookHtml(b.category)}</span>` : ''}
            ${b.format ? `<span class="bg-teal-50 text-teal-800 px-1.5 py-0.2 rounded font-semibold">${escapeBookHtml(b.format)}</span>` : ''}
            ${b.source ? `<span class="bg-amber-50/80 text-amber-800 px-1.5 py-0.2 rounded font-medium">${escapeBookHtml(b.source)}</span>` : ''}
            ${authorPubText ? `<span class="text-stone-500 truncate max-w-[130px]">${escapeBookHtml(authorPubText)}</span>` : ''}
            ${rereadBadge}
            ${dateText ? `<span class="text-[9px] text-stone-400 font-mono ml-0.5">📅 ${escapeBookHtml(dateText)}</span>` : ''}
          </div>
          ${tagsInlineHtml}
          ${progressPct > 0 ? `
            <div class="flex items-center gap-2 mt-0.5">
              <div class="flex-1 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div class="h-full bg-emerald-500 rounded-full transition-all" style="width: ${progressPct}%"></div>
              </div>
              <span class="text-[9px] font-mono font-bold text-emerald-700">${progressPct}%</span>
            </div>
          ` : ''}
          <div class="flex items-center justify-between text-[10px]">
            <span>
              ${isFinished
                ? (ratingVal > 0 ? `<span class="text-amber-500 font-medium">${getRatingStars(ratingVal)} ${ratingVal.toFixed(1)}</span>` : '<span class="text-stone-300">별점 미등록</span>')
                : (b.totalPage && progressPct === 0 ? `<span class="text-stone-400 font-mono">총 ${escapeBookHtml(b.totalPage)}p</span>` : '')}
            </span>
            ${latestLog
              ? `<span class="text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded font-semibold truncate max-w-[115px]">최근: ${escapeBookHtml(latestLog.amount || '독서')}</span>`
              : (isFinished && b.totalPage ? `<span class="text-stone-400 font-mono">${escapeBookHtml(b.totalPage)}p</span>` : '')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 📋 독서모임 독후감 양식 맞춤 복사 (구절 사이 빈 줄 1줄 추가)
function formatBookStarsForReport(rating, status) {
  const isFin = status === 'completed' || status === 'stopped';
  const val = isFin ? (parseFloat(rating) || 0) : 0;
  if (val <= 0) return '☆☆☆☆☆';
  const full = Math.floor(val);
  const half = (val - full) >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '☆' : '');
}

function copyBookReport(id) {
  const b = getBooksMaster().find(item => String(item.id) === String(id));
  if (!b) return;

  const fmtD = d => (d ? String(d).replace(/-/g, '.') : '');
  let dateStr = '';
  if (b.startDate && b.endDate && b.startDate !== b.endDate) {
    dateStr = `${fmtD(b.startDate)} - ${fmtD(b.endDate)}`;
  } else if (b.endDate) {
    dateStr = fmtD(b.endDate);
  } else if (b.startDate) {
    dateStr = fmtD(b.startDate);
  }

  const starStr = formatBookStarsForReport(b.rating, b.status);
  const introStr = (b.intro || '').trim();
  const reviewStr = (b.review || '').trim();

  const quotes = Array.isArray(b.quotes) ? b.quotes.filter(q => (q.text || '').trim()) : [];
  const quotesStr = quotes.length > 0
    ? quotes.map(q => {
        const pos = formatBookPositionUnit(q.page, b.format || '종이책');
        return pos ? `🔖 (${pos}) ${q.text.trim()}` : `🔖 ${q.text.trim()}`;
      }).join('\n\n')
    : '🔖';

  const lines = [
    '#표민경',
    '',
    '',
    '[ 독서감상문 ]',
    '',
    '',
    '사진 첨부',
    '',
    '',
    `책 제목 : ${b.title || ''}`,
    `지은이 : ${b.author || ''}`,
    `읽은 날짜 : ${dateStr}`,
    `별점 : ${starStr}`,
    '',
    '',
    '▷ 책 소개',
    introStr,
    '',
    '▷ 인상 깊은 부분',
    quotesStr,
    '',
    '▷ 감상 총평',
    reviewStr
  ];

  const reportText = lines.join('\n');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(reportText).then(() => {
      alert('독서모임 양식으로 독후감이 복사되었어요! 📋');
    }).catch(() => {
      prompt('아래 내용을 전체 복사해주세요:', reportText);
    });
  } else {
    prompt('아래 내용을 전체 복사해주세요:', reportText);
  }
}

// 🖼️ 표지 이미지 고화질 저장
async function downloadBookCover(id) {
  const b = getBooksMaster().find(item => String(item.id) === String(id));
  if (!b) return;
  const coverSrc = getBookCoverUrl(b);
  if (!coverSrc) {
    alert('등록된 표지 이미지가 없어요!');
    return;
  }

  const fileName = `${(b.title || 'book_cover').replace(/[\\/:*?"<>|]/g, '_')}.jpg`;
  const triggerBlobDownload = (blob) => {
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
  };

  try {
    const res = await fetch(coverSrc, { mode: 'cors' });
    if (!res.ok) throw new Error('Direct CORS blocked');
    triggerBlobDownload(await res.blob());
  } catch (e1) {
    try {
      const proxyUrl = `https://wsrv.nl/?url=${encodeURIComponent(coverSrc)}&output=jpg`;
      const res2 = await fetch(proxyUrl, { mode: 'cors' });
      if (!res2.ok) throw new Error('Proxy failed');
      triggerBlobDownload(await res2.blob());
    } catch (e2) {
      window.open(coverSrc, '_blank', 'noopener,noreferrer');
    }
  }
}

// 📖 독서 책장: 감상 전용 모달 (전체 불판 + 기록별 불판 탑재)
function formatBookRangeAmount(startVal, endVal, format) {
  const s = formatBookPositionUnit(startVal, format);
  const e = formatBookPositionUnit(endVal, format);
  if (s && e) return s === e ? s : `${s} ~ ${e}`;
  return s || e || '';
}

function toggleBookQuickLogForm() {
  const form = document.getElementById('bookQuickLogForm');
  if (form) form.classList.toggle('hidden');
}

function openBookViewModal(id) {
  const b = getBooksMaster().find(item => String(item.id) === String(id));
  if (!b) return;
  subscribeBookMetaSettings();
  window.currentOpenBookViewId = String(b.id);

  let modalEl = document.getElementById('modalBookViewOnly');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalBookViewOnly';
    document.body.appendChild(modalEl);
  }

  const statusBadges = {
    wish: '<span class="bg-stone-100 text-stone-600 border border-stone-200 text-[10px] px-2 py-0.5 rounded font-bold">👀 읽을 책</span>',
    reading: '<span class="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] px-2 py-0.5 rounded font-bold">📖 읽는 중</span>',
    completed: '<span class="bg-amber-50 text-amber-900 border border-amber-200 text-[10px] px-2 py-0.5 rounded font-bold">🏆 완독</span>',
    stopped: '<span class="bg-rose-50 text-rose-800 border border-rose-200 text-[10px] px-2 py-0.5 rounded font-bold">⏸️ 보류·중단</span>'
  };

  const fullDocId = getLiveThreadDocId('book', b.id, 'all');
  const fullCnt = getLiveThreadComments('book', b.id, 'all').length;

  const logs = b.history || [];
  const logsHtml = logs.length > 0 ? logs.map((l, idx) => {
    const scopeKey = l.id ? String(l.id) : '';
    const logDocId = scopeKey ? getLiveThreadDocId('book', b.id, scopeKey) : '';
    const logCnt = scopeKey ? getLiveThreadComments('book', b.id, scopeKey).length : 0;
    return `
      <div class="p-2.5 bg-white rounded-xl border border-emerald-100/80 space-y-1">
        <div class="flex items-center justify-between gap-1 text-[10px]">
          <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span class="font-mono text-stone-400">${escapeBookHtml(l.date || '')}</span>
            <span class="font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded">${escapeBookHtml(l.amount || '독서')}</span>
            ${l.timeRange ? `<span class="text-stone-400 font-mono">⏱️ ${escapeBookHtml(l.timeRange)}</span>` : ''}
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" onclick="openBookLiveThreadForLog('${escapeBookJs(b.id)}', ${idx})" class="bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 px-1.5 py-0.5 rounded-md text-[9px] font-bold transition">
              🔥 불판<span ${logDocId ? `data-lt-count-doc="${escapeBookHtml(logDocId)}" data-lt-mode="chip"` : ''}>${logCnt > 0 ? `(${logCnt})` : ''}</span>
            </button>
            <button type="button" onclick="deleteBookReadingLog('${escapeBookJs(b.id)}', ${idx})" class="text-stone-300 hover:text-rose-500 text-xs px-0.5">✕</button>
          </div>
        </div>
        ${l.note ? `<p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap">${escapeBookHtml(l.note)}</p>` : ''}
      </div>
    `;
  }).join('') : '<p class="text-[11px] text-stone-400 py-3 text-center">아직 기록된 독서 진도가 없어요 📖</p>';

  const quotesHtml = (Array.isArray(b.quotes) && b.quotes.length > 0) ? b.quotes.map(q => {
    const pos = formatBookPositionUnit(q.page, b.format || '종이책');
    return `
      <div class="pb-2.5 mb-2.5 border-b border-dashed border-amber-200/80 last:border-b-0 last:pb-0 last:mb-0 space-y-1">
        <div class="flex items-center gap-1.5">
          <span class="text-xs leading-none">🔖</span>
          ${pos ? `<span class="text-[9px] font-bold text-amber-800 bg-amber-100/80 border border-amber-200 px-1.5 py-0.5 rounded font-mono">${escapeBookHtml(pos)}</span>` : ''}
        </div>
        <p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap break-words pl-0.5">${escapeBookHtml(q.text)}</p>
      </div>
    `;
  }).join('') : '';

  const isFinished = b.status === 'completed' || b.status === 'stopped';
  const ratingVal = isFinished ? (parseFloat(b.rating) || 0) : 0;
  const coverSrc = getBookCoverUrl(b);
  const tags = getBookItemTags(b);
  const authorPubText = [b.author, b.publisher].filter(Boolean).join(' · ');
  const bookFmt = b.format || '종이책';
  const isPercentType = bookFmt === '전자책' || bookFmt === '오디오북';
  const startPh = isPercentType ? '15%' : 'p.12';
  const endPh = isPercentType ? '42%' : 'p.45';

  modalEl.className = 'fixed inset-0 z-[80] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-sm w-full shadow-xl max-h-[88vh] overflow-y-auto no-scrollbar flex flex-col relative space-y-3.5">
      <!-- 상단 유틸 버튼 줄 -->
      <div class="flex items-center justify-between gap-1 border-b border-stone-100 pb-2.5">
        <div class="flex gap-1">
          <button type="button" onclick="copyBookReport('${escapeBookJs(b.id)}')" class="bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 px-2 py-1 rounded-lg text-[10px] font-bold transition">📋 독후감 복사</button>
          ${coverSrc ? `<button type="button" onclick="downloadBookCover('${escapeBookJs(b.id)}')" class="bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-1 rounded-lg text-[10px] font-bold transition">🖼️ 표지 저장</button>` : ''}
        </div>
        <div class="flex gap-1">
          <button type="button" onclick="openBookEditFromView('${escapeBookJs(b.id)}')" class="bg-stone-100 hover:bg-stone-200 text-stone-600 px-2 py-1 rounded-lg text-[10px] font-bold transition">✏️ 수정</button>
          <button type="button" onclick="window.currentOpenBookViewId=null;document.getElementById('modalBookViewOnly').classList.add('hidden')" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-[10px] font-bold transition">✕</button>
        </div>
      </div>

      <!-- 도서 헤더 -->
      <div class="flex gap-3.5 items-start pb-3 border-b border-stone-100">
        <div class="w-20 h-28 rounded-lg border border-stone-200 shadow-sm shrink-0 overflow-hidden bg-stone-100 flex items-center justify-center">
          ${coverSrc ? `<img src="${escapeBookHtml(coverSrc)}" referrerpolicy="no-referrer" data-orig-src="${escapeBookHtml(coverSrc)}" class="w-full h-full object-cover" onerror="handleCoverImgError(this)">` : `<span class="text-2xl">📖</span>`}
        </div>
        <div class="flex-1 space-y-1.5 min-w-0">
          <div class="flex flex-wrap gap-1">
            ${statusBadges[b.status] || statusBadges.reading}
            ${b.format ? `<span class="bg-teal-50 text-teal-800 border border-teal-200 text-[10px] px-1.5 py-0.5 rounded font-bold">${escapeBookHtml(b.format)}</span>` : ''}
            ${b.source ? `<span class="bg-amber-50 text-amber-800 border border-amber-200 text-[10px] px-1.5 py-0.5 rounded font-medium">${escapeBookHtml(b.source)}</span>` : ''}
            ${parseInt(b.reread, 10) >= 2 ? `<span class="bg-purple-50 text-purple-700 border border-purple-200 text-[10px] px-1.5 py-0.5 rounded font-bold">🔁${b.reread}회독</span>` : ''}
          </div>
          <h4 class="font-bold text-sm text-stone-800 leading-snug break-words">${escapeBookHtml(b.title)}</h4>
          <div class="flex items-center gap-1 flex-wrap text-[10px] text-stone-500">
            ${b.category ? `<span class="bg-stone-100 px-1.5 py-0.5 rounded font-medium">${escapeBookHtml(b.category)}</span>` : ''}
            ${authorPubText ? `<span class="font-medium text-stone-600">${escapeBookHtml(authorPubText)}</span>` : ''}
            ${b.totalPage ? `<span class="text-stone-400 font-mono">(${escapeBookHtml(b.totalPage)}p)</span>` : ''}
          </div>
          ${ratingVal > 0 ? `<div class="text-[11px] text-amber-500 font-bold">${getRatingStars(ratingVal)} <span class="text-stone-400">${ratingVal.toFixed(1)}</span></div>` : ''}
          ${(b.startDate || b.endDate) ? `<div class="text-[10px] text-stone-400 font-mono">📅 ${escapeBookHtml(b.startDate || '')}${b.endDate ? ' ~ ' + escapeBookHtml(b.endDate) : ''}</div>` : ''}
        </div>
      </div>

      <!-- 🔥 책 전체 나홀로 불판 버튼 -->
      <button type="button" onclick="openBookLiveThreadAll('${escapeBookJs(b.id)}')" class="w-full py-2 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-800 flex items-center justify-between text-[11px] font-bold transition shadow-2xs">
        <span>🔥 이 책의 나홀로 불판</span>
        <span data-lt-count-doc="${escapeBookHtml(fullDocId)}" data-lt-mode="full" class="text-[10px] bg-white text-orange-700 border border-orange-200 px-2 py-0.5 rounded-full font-mono">${fullCnt > 0 ? `${fullCnt}개` : '시작하기'}</span>
      </button>

      <!-- 책 소개 -->
      ${b.intro ? `
        <div class="bg-emerald-50/40 border border-emerald-100 p-3 rounded-xl space-y-1 text-xs">
          <div class="text-[10px] font-bold text-emerald-800">📖 책 소개</div>
          <p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap">${escapeBookHtml(b.intro)}</p>
        </div>
      ` : ''}

      <!-- 클릭 가능한 태그 / 감상 총평 -->
      ${tags.length > 0 || b.review ? `
        <div class="bg-stone-50 border border-stone-100 p-3 rounded-xl space-y-2 text-xs">
          ${tags.length > 0 ? `
            <div class="flex flex-wrap gap-1.5">
              ${tags.map(t => `<button type="button" onclick="filterBookByTag('${escapeBookJs(t)}')" class="text-[10px] bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 px-2 py-0.5 rounded-full font-bold transition">#${escapeBookHtml(t)}</button>`).join('')}
            </div>
          ` : ''}
          ${b.review ? `
            <div class="space-y-1 ${tags.length > 0 ? 'pt-2 border-t border-stone-200/60' : ''}">
              <div class="text-[10px] font-bold text-stone-700">💬 감상 총평</div>
              <p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap">${escapeBookHtml(b.review)}</p>
            </div>
          ` : ''}
        </div>
      ` : ''}

      <!-- 독서 진도 기록 & 토글 버튼 -->
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <h4 class="text-[11px] font-bold text-stone-600">📜 독서 진도 기록 (${logs.length}건)</h4>
          <button type="button" onclick="toggleBookQuickLogForm()" class="text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-lg font-bold shadow-2xs transition">+ 기록 추가</button>
        </div>

        <div id="bookQuickLogForm" class="hidden bg-emerald-50/60 border border-emerald-100 p-3 rounded-xl space-y-2 text-xs">
          <div class="flex items-center gap-1.5 text-[10px] text-stone-500">
            <span>📅 독서날짜:</span>
            <input type="date" id="bookLogDate" value="${currentDate}" class="flex-1 bg-white border border-emerald-200/80 rounded-lg px-2 py-1 text-[11px] text-stone-700">
          </div>
          <div class="flex items-center gap-1.5 text-[10px] text-stone-500">
            <span>${isPercentType ? '📱 진행률(%):' : '📖 읽은 쪽수:'}</span>
            <input type="text" inputmode="decimal" id="bookLogStartAmt" placeholder="${startPh}" onblur="this.value = formatBookPositionUnit(this.value, '${escapeBookJs(bookFmt)}')" class="w-16 bg-white border border-emerald-200/80 rounded-lg px-1.5 py-1 text-center font-mono text-[11px] text-stone-800">
            <span>~</span>
            <input type="text" inputmode="decimal" id="bookLogEndAmt" placeholder="${endPh}" onblur="this.value = formatBookPositionUnit(this.value, '${escapeBookJs(bookFmt)}')" class="w-16 bg-white border border-emerald-200/80 rounded-lg px-1.5 py-1 text-center font-mono text-[11px] text-stone-800">
          </div>
          <div class="flex items-center gap-1.5 text-[10px] text-stone-500">
            <span>⏱️ 독서시간(선택):</span>
            <input type="text" id="bookLogStartTime" maxlength="5" placeholder="21:00" onkeyup="formatSmartTimeInput(this)" class="w-12 bg-white border border-emerald-200/80 rounded-lg px-1 py-1 text-center font-mono text-[11px]">
            <span>~</span>
            <input type="text" id="bookLogEndTime" maxlength="5" placeholder="22:00" onkeyup="formatSmartTimeInput(this)" class="w-12 bg-white border border-emerald-200/80 rounded-lg px-1 py-1 text-center font-mono text-[11px]">
          </div>
          <textarea id="bookLogNote" rows="2" placeholder="오늘 읽은 부분 메모..." class="w-full bg-white border border-emerald-200/80 rounded-lg p-2 text-[11px] resize-none focus:outline-none"></textarea>
          <button type="button" onclick="addBookReadingLog('${escapeBookJs(b.id)}')" class="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-lg shadow-2xs transition">
            + 독서 기록 저장하기
          </button>
        </div>

        <div class="space-y-1.5 max-h-48 overflow-y-auto pr-0.5">${logsHtml}</div>
      </div>

      <!-- 인상깊은 구절 -->
      ${quotesHtml ? `
        <div class="bg-amber-50/50 border border-amber-100 p-3 rounded-xl">
          <h4 class="text-[11px] font-bold text-amber-900 mb-2">✍️ 인상깊은 구절</h4>
          ${quotesHtml}
        </div>
      ` : ''}
    </div>
  `;
  modalEl.classList.remove('hidden');
}

function openBookEditFromView(id) {
  window.currentOpenBookViewId = null;
  document.getElementById('modalBookViewOnly')?.classList.add('hidden');
  openBookEditModal(id);
}

async function addBookReadingLog(bookId) {
  const books = [...getBooksMaster()];
  const idx = books.findIndex(b => String(b.id) === String(bookId));
  if (idx === -1) return;

  const logDate = document.getElementById('bookLogDate').value || currentDate;
  const startAmt = document.getElementById('bookLogStartAmt')?.value.trim() || '';
  const endAmt = document.getElementById('bookLogEndAmt')?.value.trim() || '';
  const amount = formatBookRangeAmount(startAmt, endAmt, books[idx].format || '종이책');
  const startTime = document.getElementById('bookLogStartTime').value.trim();
  const endTime = document.getElementById('bookLogEndTime').value.trim();
  const note = document.getElementById('bookLogNote').value.trim();

  if (!amount && !note) {
    alert('읽은 분량이나 메모를 입력해주세요!');
    return;
  }

  const timeRange = (startTime && endTime) ? `${startTime}~${endTime}` : '';
  const logId = 'log_' + Date.now();
  const newLog = { id: logId, date: logDate, amount: amount || '독서', timeRange, note };

  if (!Array.isArray(books[idx].history)) books[idx].history = [];
  books[idx].history.unshift(newLog);
  if (books[idx].status === 'wish') books[idx].status = 'reading';

  saveBooksMaster(books);

  await syncActivityAcrossApp({
    logId,
    date: logDate,
    category: 'book',
    itemId: books[idx].id,
    title: books[idx].title,
    amount: amount || '독서',
    note,
    startTime,
    endTime
  });

  openBookViewModal(bookId);
}

function deleteBookReadingLog(bookId, logIdx) {
  const books = [...getBooksMaster()];
  const idx = books.findIndex(b => String(b.id) === String(bookId));
  if (idx === -1 || !Array.isArray(books[idx].history)) return;

  const targetLog = books[idx].history[logIdx];
  const threadCnt = (targetLog && targetLog.id)
    ? getLiveThreadComments('book', bookId, targetLog.id).length
    : 0;
  const msg = threadCnt > 0
    ? `이 독서 기록을 삭제할까요?\n(연결된 불판 댓글 ${threadCnt}개도 함께 삭제돼요.)`
    : '이 독서 기록을 삭제할까요?';
  if (!confirm(msg)) return;

  const removed = books[idx].history.splice(logIdx, 1)[0];
  saveBooksMaster(books);

  if (removed && removed.id) {
    if (removed.date) removeActivityLogFromFirebase(removed.date, removed.id);
    if (db) {
      const docId = getLiveThreadDocId('book', bookId, removed.id);
      if (window.mingleLiveThreadsCache[docId]) {
        delete window.mingleLiveThreadsCache[docId];
        db.collection('mingle_live_threads').doc(docId).delete().catch(console.error);
      }
    }
  }
  openBookViewModal(bookId);
}

// 📖 독서 책장: 등록 & 수정 모달 제어
function openBookModal() {
  const modal = document.getElementById('bookDetailModal');
  if (!modal) return;

  subscribeBookMetaSettings();
  injectBookSourceManageButton();
  initBookTagsPickerUI();

  document.getElementById('bookEditId').value = '';
  document.getElementById('bookModalTitle').innerHTML = '<span>📚</span> 새 도서 등록';
  document.getElementById('bookModalDeleteBtn')?.classList.add('hidden');

  document.getElementById('bookInputTitle').value = '';
  document.getElementById('bookInputAuthor').value = '';
  if (document.getElementById('bookInputPublisher')) document.getElementById('bookInputPublisher').value = '';
  document.getElementById('bookCoverUrl').value = '';
  previewBookCoverFromUrl('');

  if (document.getElementById('bookInputCategory')) document.getElementById('bookInputCategory').value = '소설·문학';
  if (document.getElementById('bookInputStatus')) document.getElementById('bookInputStatus').value = 'reading';
  if (document.getElementById('bookInputFormat')) document.getElementById('bookInputFormat').value = '전자책';
  const defaultSrc = getBookSourcesList().includes('밀리의 서재') ? '밀리의 서재' : (getBookSourcesList()[0] || '구매·소장');
  syncBookSourceSelectOptions(defaultSrc);

  if (document.getElementById('bookInputTotalPage')) document.getElementById('bookInputTotalPage').value = '';
  if (document.getElementById('bookInputReread')) document.getElementById('bookInputReread').value = '1';
  if (document.getElementById('bookInputStartDate')) document.getElementById('bookInputStartDate').value = '';
  if (document.getElementById('bookInputEndDate')) document.getElementById('bookInputEndDate').value = '';
  if (document.getElementById('bookInputRating')) document.getElementById('bookInputRating').value = '0';

  window.mingleBookSelectedTags = [];
  window.mingleBookTagDropOpen = false;
  const tagSearch = document.getElementById('bookTagSearchInput');
  if (tagSearch) tagSearch.value = '';
  renderBookTagsPickerUI();

  if (document.getElementById('bookInputIntro')) document.getElementById('bookInputIntro').value = '';
  if (document.getElementById('bookInputReview')) document.getElementById('bookInputReview').value = '';

  const logsCont = document.getElementById('bookLogsEditContainer');
  if (logsCont) logsCont.innerHTML = '';

  const qCont = document.getElementById('bookQuotesContainer');
  if (qCont) {
    qCont.innerHTML = '';
    addBookQuoteField();
  }
  updateBookUnitPlaceholders();

  modal.classList.remove('hidden');
}

function openBookEditModal(id) {
  const b = getBooksMaster().find(item => String(item.id) === String(id));
  if (!b) return;

  const modal = document.getElementById('bookDetailModal');
  if (!modal) return;

  subscribeBookMetaSettings();
  injectBookSourceManageButton();
  initBookTagsPickerUI();

  const existingCover = getBookCoverUrl(b);
  document.getElementById('bookEditId').value = b.id;
  document.getElementById('bookModalTitle').innerHTML = '<span>📚</span> 도서 정보 수정';
  document.getElementById('bookModalDeleteBtn')?.classList.remove('hidden');

  let authorVal = b.author || '';
  let publisherVal = b.publisher || '';
  if (!publisherVal && authorVal.includes('/')) {
    const parts = authorVal.split('/');
    authorVal = parts[0].trim();
    publisherVal = parts.slice(1).join('/').trim();
  }

  document.getElementById('bookInputTitle').value = b.title || '';
  document.getElementById('bookInputAuthor').value = authorVal;
  if (document.getElementById('bookInputPublisher')) document.getElementById('bookInputPublisher').value = publisherVal;
  document.getElementById('bookCoverUrl').value = existingCover;
  previewBookCoverFromUrl(existingCover);

  if (document.getElementById('bookInputCategory')) document.getElementById('bookInputCategory').value = b.category || '소설·문학';
  if (document.getElementById('bookInputStatus')) document.getElementById('bookInputStatus').value = b.status || 'reading';
  if (document.getElementById('bookInputFormat')) document.getElementById('bookInputFormat').value = b.format || '종이책';
  syncBookSourceSelectOptions(b.source || '구매·소장');

  if (document.getElementById('bookInputTotalPage')) document.getElementById('bookInputTotalPage').value = b.totalPage || '';
  if (document.getElementById('bookInputReread')) document.getElementById('bookInputReread').value = String(b.reread || '1');
  if (document.getElementById('bookInputStartDate')) document.getElementById('bookInputStartDate').value = b.startDate || '';
  if (document.getElementById('bookInputEndDate')) document.getElementById('bookInputEndDate').value = b.endDate || '';
  if (document.getElementById('bookInputRating')) {
    const isFin = b.status === 'completed' || b.status === 'stopped';
    document.getElementById('bookInputRating').value = isFin ? String(b.rating ?? '0') : '0';
  }

  window.mingleBookSelectedTags = getBookItemTags(b);
  window.mingleBookTagDropOpen = false;
  const tagSearch = document.getElementById('bookTagSearchInput');
  if (tagSearch) tagSearch.value = '';
  renderBookTagsPickerUI();

  const introEl = document.getElementById('bookInputIntro');
  if (introEl) {
    introEl.value = b.intro || '';
    setTimeout(() => {
      introEl.style.height = '';
      introEl.style.height = introEl.scrollHeight + 'px';
    }, 10);
  }

  const reviewEl = document.getElementById('bookInputReview');
  if (reviewEl) {
    reviewEl.value = b.review || '';
    setTimeout(() => {
      reviewEl.style.height = '';
      reviewEl.style.height = reviewEl.scrollHeight + 'px';
    }, 10);
  }

  const logsCont = document.getElementById('bookLogsEditContainer');
  if (logsCont) {
    logsCont.innerHTML = '';
    if (Array.isArray(b.history) && b.history.length > 0) {
      b.history.forEach(h => addBookEditLogField(h));
    }
  }

  const qContainer = document.getElementById('bookQuotesContainer');
  if (qContainer) {
    qContainer.innerHTML = '';
    if (Array.isArray(b.quotes) && b.quotes.length > 0) {
      b.quotes.forEach(q => addBookQuoteField(q.page || '', q.text || ''));
    } else {
      addBookQuoteField();
    }
  }
  updateBookUnitPlaceholders();

  modal.classList.remove('hidden');
}

function closeBookDetailModal() {
  window.mingleBookTagDropOpen = false;
  document.getElementById('bookTagDropdownBox')?.classList.add('hidden');
  document.getElementById('bookDetailModal')?.classList.add('hidden');
}

function addBookEditLogField(logObj = {}) {
  const container = document.getElementById('bookLogsEditContainer');
  if (!container) return;
  const format = document.getElementById('bookInputFormat')?.value || '전자책';
  const isPercentType = format === '전자책' || format === '오디오북';
  const startPh = isPercentType ? '15%' : 'p.12';
  const endPh = isPercentType ? '42%' : 'p.45';

  const rawAmt = String(logObj.amount || '').trim();
  const amtParts = rawAmt.split('~').map(s => s.trim());
  const startAmt = amtParts[0] || '';
  const endAmt = amtParts.length > 1 ? amtParts.slice(1).join('~').trim() : '';

  const row = document.createElement('div');
  row.className = 'book-edit-log-row p-2 bg-white border border-emerald-200/80 rounded-lg space-y-1.5';
  const logId = logObj.id || ('log_' + Date.now() + '_' + Math.floor(Math.random() * 1000));
  row.innerHTML = `
    <input type="hidden" class="edit-book-log-id" value="${escapeBookHtml(logId)}">
    <div class="flex gap-1 items-center">
      <input type="date" value="${escapeBookHtml(logObj.date || currentDate)}" class="edit-book-log-date bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 text-[10px] font-mono">
      <input type="text" inputmode="decimal" value="${escapeBookHtml(startAmt)}" placeholder="${startPh}" onblur="this.value = formatBookPositionUnit(this.value, document.getElementById('bookInputFormat')?.value || '종이책')" class="edit-book-log-start w-14 bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 text-center text-[11px] font-mono font-bold">
      <span class="text-[10px] text-stone-400">~</span>
      <input type="text" inputmode="decimal" value="${escapeBookHtml(endAmt)}" placeholder="${endPh}" onblur="this.value = formatBookPositionUnit(this.value, document.getElementById('bookInputFormat')?.value || '종이책')" class="edit-book-log-end w-14 bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 text-center text-[11px] font-mono font-bold">
      <button type="button" onclick="this.closest('.book-edit-log-row').remove()" class="ml-auto text-stone-300 hover:text-rose-500 text-xs px-1">✕</button>
    </div>
    <div class="flex gap-1 items-center">
      <input type="text" value="${escapeBookHtml(logObj.timeRange || '')}" placeholder="시간(선택)" class="edit-book-log-time w-20 bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 text-[10px] font-mono">
      <input type="text" value="${escapeBookHtml(logObj.note || '')}" placeholder="독서 메모..." class="edit-book-log-note flex-1 min-w-0 bg-stone-50 border border-stone-200 rounded px-2 py-0.5 text-[11px]">
    </div>
  `;
  container.appendChild(row);
}

function autoResizeBookQuote(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

function addBookQuoteField(pageVal = '', textVal = '') {
  const container = document.getElementById('bookQuotesContainer');
  if (!container) return;
  const format = document.getElementById('bookInputFormat')?.value || '전자책';
  const isPercentType = format === '전자책' || format === '오디오북';
  const ph = isPercentType ? '42%' : 'p.42';
  const formattedPos = formatBookPositionUnit(pageVal, format);

  const row = document.createElement('div');
  row.className = 'flex gap-1.5 items-start';
  row.innerHTML = `
    <input type="text" value="${escapeBookHtml(formattedPos)}" onblur="onBookQuotePosBlur(this)" placeholder="${ph}" class="quote-page-input w-14 bg-white border border-amber-200 rounded-lg px-2 py-1.5 text-[11px] text-center font-mono shrink-0">
    <textarea rows="1" oninput="autoResizeBookQuote(this)" placeholder="인상깊은 문장... (엔터 줄바꿈 가능)" class="quote-text-input flex-1 bg-white border border-amber-200 rounded-lg px-2.5 py-1.5 text-[11px] leading-relaxed resize-none overflow-hidden focus:outline-none focus:border-amber-400"></textarea>
    <button type="button" onclick="this.parentElement.remove()" class="text-stone-300 hover:text-rose-500 text-xs px-1 pt-1.5 shrink-0">✕</button>
  `;
  const ta = row.querySelector('.quote-text-input');
  if (ta) ta.value = textVal || '';
  container.appendChild(row);
  if (ta) setTimeout(() => autoResizeBookQuote(ta), 0);
}

function saveBookMaster() {
  const titleEl = document.getElementById('bookInputTitle');
  const title = titleEl ? titleEl.value.trim() : '';
  if (!title) {
    alert('도서명을 입력해주세요!');
    return;
  }

  const formatVal = document.getElementById('bookInputFormat')?.value || '전자책';

  const history = [];
  document.querySelectorAll('.book-edit-log-row').forEach(row => {
    const id = row.querySelector('.edit-book-log-id')?.value || ('log_' + Date.now());
    const date = row.querySelector('.edit-book-log-date')?.value || currentDate;
    const startAmt = row.querySelector('.edit-book-log-start')?.value.trim() || '';
    const endAmt = row.querySelector('.edit-book-log-end')?.value.trim() || '';
    const amount = formatBookRangeAmount(startAmt, endAmt, formatVal);
    const timeRange = row.querySelector('.edit-book-log-time')?.value.trim() || '';
    const note = row.querySelector('.edit-book-log-note')?.value.trim() || '';
    if (amount || note) {
      history.push({ id, date, amount: amount || '독서', timeRange, note });
    }
  });

  const quotes = [];
  const pageInputs = document.querySelectorAll('.quote-page-input');
  const textInputs = document.querySelectorAll('.quote-text-input');
  for (let i = 0; i < pageInputs.length; i++) {
    const page = formatBookPositionUnit(pageInputs[i].value.trim(), formatVal);
    const text = textInputs[i].value.trim();
    if (page || text) quotes.push({ page, text });
  }

  const coverVal = extractOriginalCoverUrl(document.getElementById('bookCoverUrl')?.value.trim() || '');
  const statusVal = document.getElementById('bookInputStatus')?.value || 'reading';
  const rawRating = document.getElementById('bookInputRating')?.value || '0';
  const finalRating = (statusVal === 'completed' || statusVal === 'stopped') ? rawRating : '0';

  syncHiddenBookTagsInput();
  const finalTagsList = [...(window.mingleBookSelectedTags || [])];
  const editId = document.getElementById('bookEditId')?.value || '';
  const books = [...getBooksMaster()];

  const payload = {
    title,
    author: document.getElementById('bookInputAuthor')?.value.trim() || '',
    publisher: document.getElementById('bookInputPublisher')?.value.trim() || '',
    category: document.getElementById('bookInputCategory')?.value || '소설·문학',
    status: statusVal,
    format: formatVal,
    source: document.getElementById('bookInputSource')?.value || '구매·소장',
    totalPage: document.getElementById('bookInputTotalPage')?.value.trim() || '',
    reread: document.getElementById('bookInputReread')?.value || '1',
    startDate: document.getElementById('bookInputStartDate')?.value || '',
    endDate: document.getElementById('bookInputEndDate')?.value || '',
    rating: finalRating,
    tags: finalTagsList.join(', '),
    tagsList: finalTagsList,
    intro: document.getElementById('bookInputIntro')?.value.trim() || '',
    review: document.getElementById('bookInputReview')?.value.trim() || '',
    cover: coverVal,
    coverUrl: coverVal,
    history,
    quotes
  };

  if (editId) {
    const idx = books.findIndex(b => String(b.id) === String(editId));
    if (idx !== -1) {
      books[idx] = { ...books[idx], ...payload };
    }
  } else {
    books.unshift({
      id: 'book_' + Date.now(),
      ...payload
    });
  }

  saveBooksMaster(books);
  closeBookDetailModal();
}

function deleteCurrentBook() {
  const editId = document.getElementById('bookEditId')?.value || '';
  if (!editId) return;
  const threadCnt = getItemTotalLiveThreadCount('book', editId);
  const msg = threadCnt > 0
    ? `이 도서를 독서 책장에서 삭제할까요?\n(연결된 불판 댓글 ${threadCnt}개도 함께 삭제돼요.)`
    : '이 도서를 독서 책장에서 삭제할까요?';
  if (!confirm(msg)) return;

  const books = getBooksMaster().filter(b => String(b.id) !== String(editId));
  saveBooksMaster(books);

  if (db) {
    Object.keys(window.mingleLiveThreadsCache || {}).forEach(docId => {
      const doc = window.mingleLiveThreadsCache[docId];
      if (doc && doc.domain === 'book' && String(doc.itemId) === String(editId)) {
        delete window.mingleLiveThreadsCache[docId];
        db.collection('mingle_live_threads').doc(docId).delete().catch(console.error);
      }
    });
  }
  closeBookDetailModal();
}

var saveBookDetail = saveBookMaster;
var saveBook = saveBookMaster;
window.saveBookDetail = saveBookMaster;
window.saveBook = saveBookMaster;

// -------------------------------------------------------------------------
// 4. 유튜브 메타데이터 자동 추출 (제목·채널명·썸네일) & 채널명 칸 · 포스터 미리보기
// -------------------------------------------------------------------------
window.mingleMediaTags = [];
window.mingleMediaTagsDocExists = false;
window.mingleMediaSelectedTags = [];
window.mingleMediaTagDropOpen = false;
window.mingleMediaTagManageEditIdx = null;
window.currentMediaSearchQuery = '';
window.currentMediaTagFilter = '';
let mediaMetaSubscribed = false;
let mediaLinkFetchTimer = null;
let mediaQuickLogFetchTimer = null;
window._mediaMetaFetchSeq = 0;
window._mediaQuickLogFetchSeq = 0;
window._mediaQuickLogLastAuthor = '';

function escapeMediaHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeMediaJs(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
}

function safeMediaHref(url) {
  const clean = String(url || '').trim();
  return /^https?:\/\//i.test(clean) ? clean : '';
}

function parseMediaTags(tagInput) {
  if (Array.isArray(tagInput)) {
    return Array.from(new Set(
      tagInput.map(t => String(t || '').replace(/^#/, '').trim()).filter(Boolean)
    ));
  }
  const raw = String(tagInput || '').trim();
  if (!raw) return [];
  const parts = (raw.includes(',') || raw.includes('#'))
    ? raw.split(/[#,]+/)
    : raw.split(/\s+/);
  return Array.from(new Set(parts.map(t => t.replace(/^#/, '').trim()).filter(Boolean)));
}

function getMediaItemTags(item) {
  if (!item) return [];
  return Array.isArray(item.tagsList) ? parseMediaTags(item.tagsList) : parseMediaTags(item.tags);
}

function getMediaTagPool() {
  if (window.mingleMediaTagsDocExists) {
    return window.mingleMediaTags || [];
  }
  const set = new Set(window.mingleMediaTags || []);
  (window.mingleMediaList || []).forEach(item => getMediaItemTags(item).forEach(t => set.add(t)));
  return Array.from(set);
}

function subscribeMediaMetaSettings() {
  if (!db || mediaMetaSubscribed) return;
  mediaMetaSubscribed = true;

  db.collection('app_settings').doc('media_tags')
    .onSnapshot(doc => {
      if (doc.exists) {
        window.mingleMediaTagsDocExists = true;
        window.mingleMediaTags = Array.isArray(doc.data()?.tags) ? doc.data().tags : [];
      } else {
        window.mingleMediaTagsDocExists = false;
        window.mingleMediaTags = [];
      }
      renderMediaTagsDropdownOnly();
      renderMediaTagManageModal();
    }, err => console.error('콘텐츠 태그 구독 오류:', err));

  if (typeof subscribeLiveThreadsForDomain === 'function') {
    subscribeLiveThreadsForDomain('media');
  }
}

function saveMediaTagsToFirebase(nextList) {
  window.mingleMediaTagsDocExists = true;
  window.mingleMediaTags = nextList;
  renderMediaTagsDropdownOnly();
  renderMediaTagManageModal();
  if (db) {
    db.collection('app_settings').doc('media_tags').set({ tags: nextList }, { merge: true }).catch(console.error);
  }
}

function extractYoutubeVideoId(url) {
  if (!url) return '';
  const match = String(url).match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|v\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match && match[1] ? match[1] : '';
}

function isYoutubeMedia(itemOrUrl, category = '', platform = '') {
  if (typeof itemOrUrl === 'object' && itemOrUrl !== null) {
    const u = `${itemOrUrl.cover || ''} ${itemOrUrl.linkUrl || ''}`.toLowerCase();
    return itemOrUrl.category === '유튜브' || itemOrUrl.platform === '유튜브' || u.includes('youtube.com') || u.includes('youtu.be') || u.includes('img.youtube.com');
  }
  const u = String(itemOrUrl || '').toLowerCase();
  return category === '유튜브' || platform === '유튜브' || u.includes('youtube.com') || u.includes('youtu.be') || u.includes('img.youtube.com');
}

function formatMediaCoverUrl(url) {
  if (!url) return '';
  return String(url).replace('/hqdefault.jpg', '/mqdefault.jpg');
}

function extractYoutubeThumbnail(url) {
  const id = extractYoutubeVideoId(url);
  return id ? `https://img.youtube.com/vi/${id}/mqdefault.jpg` : '';
}

async function fetchYoutubeOembedMeta(rawUrl) {
  const clean = String(rawUrl || '').trim();
  const ytId = extractYoutubeVideoId(clean);
  if (!ytId) return null;
  try {
    const res = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(clean)}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.error) return null;
    return {
      title: String(data.title || '').trim(),
      author: String(data.author_name || '').trim(),
      thumb: `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`
    };
  } catch (e) {
    console.warn('유튜브 정보 조회 실패:', e);
    return null;
  }
}

function setMediaLinkFetchStatus(text, tone = 'muted') {
  const el = document.getElementById('mediaLinkFetchStatus');
  if (!el) return;
  if (!text) {
    el.className = 'hidden';
    el.innerText = '';
    return;
  }
  const toneCls = tone === 'ok'
    ? 'text-emerald-700'
    : (tone === 'warn' ? 'text-amber-700' : 'text-stone-400');
  el.className = `text-[10px] mt-1 ${toneCls}`;
  el.innerText = text;
}

function injectMediaLinkTools() {
  const inp = document.getElementById('mediaLinkUrl');
  if (!inp || inp.dataset.mlLinkToolsAttached === '1') return;
  inp.dataset.mlLinkToolsAttached = '1';

  const parent = inp.parentElement;
  if (!parent) return;

  const row = document.createElement('div');
  row.className = 'flex items-center gap-1 w-full';
  parent.insertBefore(row, inp);
  inp.classList.add('flex-1', 'min-w-0');
  row.appendChild(inp);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'btnRefetchMediaMeta';
  btn.title = '유튜브 제목·채널명·썸네일 다시 불러오기';
  btn.className = 'px-2 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[10px] font-bold shrink-0 transition';
  btn.innerText = '🔄';
  btn.onclick = () => {
    const val = document.getElementById('mediaLinkUrl')?.value.trim() || '';
    if (!extractYoutubeVideoId(val)) {
      setMediaLinkFetchStatus('유튜브 영상 링크를 입력한 뒤 눌러주세요!', 'warn');
      return;
    }
    triggerMediaYoutubeMetaFetch(val);
  };
  row.appendChild(btn);

  const statusEl = document.createElement('p');
  statusEl.id = 'mediaLinkFetchStatus';
  statusEl.className = 'hidden';
  if (row.nextSibling) parent.insertBefore(statusEl, row.nextSibling);
  else parent.appendChild(statusEl);
}

function injectMediaChannelField() {
  if (document.getElementById('mediaChannelFieldWrap')) return;
  const catSel = document.getElementById('mediaInputCategory');
  const platSel = document.getElementById('mediaInputPlatform');
  if (!catSel && !platSel) return;

  const bindToggle = (el) => {
    if (!el || el.dataset.mlChanBound === '1') return;
    el.dataset.mlChanBound = '1';
    el.addEventListener('change', () => {
      syncMediaChannelFieldVisibility();
      previewMediaCoverFromUrl(document.getElementById('mediaCoverUrl')?.value || '');
    });
  };
  bindToggle(catSel);
  bindToggle(platSel);

  const anchor = (catSel && catSel.closest('.grid')) || (platSel && platSel.closest('.grid')) || (platSel && platSel.parentElement) || (catSel && catSel.parentElement);
  if (!anchor || !anchor.parentElement) return;

  const wrap = document.createElement('div');
  wrap.id = 'mediaChannelFieldWrap';
  wrap.className = 'hidden space-y-1';
  wrap.innerHTML = `
    <label for="mediaInputChannel" class="text-[10px] font-bold text-rose-700 block">▶️ 채널명 <span class="font-normal text-stone-400">(유튜브 링크 입력 시 자동 채우기)</span></label>
    <input type="text" id="mediaInputChannel" placeholder="예: 침착맨, 궤도..." class="w-full bg-rose-50/40 border border-rose-200/80 rounded-xl px-3 py-1.5 text-xs text-stone-800 placeholder:text-stone-300 focus:outline-none focus:border-rose-400">
  `;
  if (anchor.nextSibling) anchor.parentElement.insertBefore(wrap, anchor.nextSibling);
  else anchor.parentElement.appendChild(wrap);
}

function syncMediaChannelFieldVisibility() {
  const wrap = document.getElementById('mediaChannelFieldWrap');
  if (!wrap) return;
  const cat = document.getElementById('mediaInputCategory')?.value || '';
  const plat = document.getElementById('mediaInputPlatform')?.value || '';
  const show = cat === '유튜브' || plat === '유튜브';
  wrap.classList.toggle('hidden', !show);
}

function onMediaLinkInput(url) {
  injectMediaLinkTools();
  injectMediaChannelField();

  const clean = String(url || '').trim();
  const ytThumb = extractYoutubeThumbnail(clean);
  if (!ytThumb) {
    clearTimeout(mediaLinkFetchTimer);
    setMediaLinkFetchStatus('', 'muted');
    return;
  }

  const coverInput = document.getElementById('mediaCoverUrl');
  const catSelect = document.getElementById('mediaInputCategory');
  const platSelect = document.getElementById('mediaInputPlatform');
  if (catSelect) catSelect.value = '유튜브';
  if (platSelect) platSelect.value = '유튜브';
  syncMediaChannelFieldVisibility();

  if (coverInput && (!coverInput.value.trim() || coverInput.value.includes('img.youtube.com') || coverInput.value.includes('i.ytimg.com'))) {
    coverInput.value = ytThumb;
    previewMediaCoverFromUrl(ytThumb);
  }

  clearTimeout(mediaLinkFetchTimer);
  setMediaLinkFetchStatus('⏳ 유튜브 제목·채널명 불러오는 중...', 'muted');
  mediaLinkFetchTimer = setTimeout(() => {
    triggerMediaYoutubeMetaFetch(clean);
  }, 400);
}

async function triggerMediaYoutubeMetaFetch(url) {
  const seq = ++window._mediaMetaFetchSeq;
  const meta = await fetchYoutubeOembedMeta(url);
  if (seq !== window._mediaMetaFetchSeq) return;

  const titleEl = document.getElementById('mediaInputTitle');
  const chanEl = document.getElementById('mediaInputChannel');
  const coverEl = document.getElementById('mediaCoverUrl');

  if (!meta) {
    setMediaLinkFetchStatus('⚠️ 비공개·차단 영상이라 썸네일만 불러왔어요. 제목은 직접 적어주세요!', 'warn');
    return;
  }

  const filled = [];
  if (meta.title && titleEl && !titleEl.value.trim()) {
    titleEl.value = meta.title;
    filled.push('제목');
  }
  if (meta.author && chanEl && !chanEl.value.trim()) {
    chanEl.value = meta.author;
    filled.push('채널명');
  }
  if (meta.thumb && coverEl && (!coverEl.value.trim() || coverEl.value.includes('img.youtube.com') || coverEl.value.includes('i.ytimg.com'))) {
    coverEl.value = meta.thumb;
    previewMediaCoverFromUrl(meta.thumb);
  }

  if (filled.length > 0) {
    setMediaLinkFetchStatus(`✅ ${filled.join('·')} 자동 입력 완료!`, 'ok');
  } else {
    setMediaLinkFetchStatus('ℹ️ 이미 입력된 제목·채널명은 유지했어요 (비우고 🔄 누르면 다시 채워요)', 'muted');
  }
}

function previewMediaCoverFromUrl(url) {
  const clean = formatMediaCoverUrl((url || '').trim());
  const img = document.getElementById('mediaPreviewCover');
  const icon = document.getElementById('mediaPreviewIcon');
  if (!img) return;

  const box = img.parentElement;
  const cat = document.getElementById('mediaInputCategory')?.value || '';
  const plat = document.getElementById('mediaInputPlatform')?.value || '';
  const isYt = isYoutubeMedia(clean, cat, plat);

  if (box) {
    box.className = isYt
      ? 'w-24 h-14 rounded-lg border border-stone-200 shadow-2xs shrink-0 overflow-hidden bg-stone-100 flex flex-col items-center justify-center text-stone-400 transition-all'
      : 'w-14 h-20 rounded-lg border border-stone-200 shadow-2xs shrink-0 overflow-hidden bg-stone-100 flex flex-col items-center justify-center text-stone-400 transition-all';
  }

  if (clean) {
    img.src = clean;
    img.classList.remove('hidden');
    if (icon) icon.classList.add('hidden');
  } else {
    img.src = '';
    img.classList.add('hidden');
    if (icon) {
      icon.innerText = isYt ? '▶️' : '🎬';
      icon.classList.remove('hidden');
    }
  }
}

// -------------------------------------------------------------------------
// 4-1. 콘텐츠 보관함 전용 취향 태그 멀티셀렉트 & 관리 모달 (책장과 별도 관리)
// -------------------------------------------------------------------------
function initMediaTagsPickerUI() {
  const inp = document.getElementById('mediaInputTags');
  if (!inp || inp.dataset.mlTagPickerAttached === '1') return;
  inp.dataset.mlTagPickerAttached = '1';
  inp.classList.add('hidden');

  const wrap = document.createElement('div');
  wrap.id = 'mediaTagsPickerWrap';
  wrap.className = 'w-full space-y-1.5';
  wrap.innerHTML = `
    <div class="w-full bg-white border border-stone-200 focus-within:border-indigo-400 rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-1.5 transition">
      <div class="flex-1 min-w-0 flex flex-wrap items-center gap-1">
        <div id="mediaSelectedTagsChips" class="flex flex-wrap items-center gap-1"></div>
        <input type="text" id="mediaTagSearchInput"
          onfocus="openMediaTagsDropdown()"
          oninput="renderMediaTagsDropdownOnly()"
          onkeydown="onMediaTagSearchKeydown(event)"
          placeholder="태그 선택 또는 새 태그 입력 (Enter)"
          class="flex-1 min-w-[96px] bg-transparent text-[11px] text-stone-800 placeholder:text-stone-300 px-0.5 py-0.5 focus:outline-none">
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" onclick="toggleMediaTagsDropdown()" class="text-[11px] text-indigo-700 hover:bg-indigo-50 px-1 py-0.5 rounded font-bold" title="저장된 보관함 태그 펼치기">▾</button>
        <button type="button" onclick="openMediaTagManageModal()" class="text-[11px] text-stone-400 hover:text-stone-700 px-0.5 leading-none" title="보관함 태그 관리">⚙️</button>
      </div>
    </div>
    <div id="mediaTagDropdownBox" class="hidden bg-stone-50 border border-stone-200 rounded-xl p-2 space-y-1.5"></div>
  `;
  inp.parentElement.insertBefore(wrap, inp.nextSibling);
  renderMediaTagsPickerUI();
}

function syncHiddenMediaTagsInput() {
  const inp = document.getElementById('mediaInputTags');
  if (inp) inp.value = (window.mingleMediaSelectedTags || []).join(', ');
}

function openMediaTagsDropdown() {
  window.mingleMediaTagDropOpen = true;
  renderMediaTagsDropdownOnly();
}

function toggleMediaTagsDropdown() {
  window.mingleMediaTagDropOpen = !window.mingleMediaTagDropOpen;
  renderMediaTagsDropdownOnly();
}

function renderMediaTagsPickerUI() {
  const chipsWrap = document.getElementById('mediaSelectedTagsChips');
  const searchEl = document.getElementById('mediaTagSearchInput');
  const selected = window.mingleMediaSelectedTags || [];
  if (chipsWrap) {
    chipsWrap.innerHTML = selected.map((t, idx) => `
      <span class="inline-flex items-center gap-1 bg-indigo-50 text-indigo-800 border border-indigo-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
        <span>#${escapeMediaHtml(t)}</span>
        <button type="button" onclick="removeSelectedMediaTag(${idx})" class="text-indigo-500 hover:text-rose-500 leading-none">✕</button>
      </span>
    `).join('');
  }
  if (searchEl) {
    searchEl.placeholder = selected.length === 0 ? '태그 선택 또는 새 태그 입력 (Enter)' : '+ 태그 추가';
  }
  syncHiddenMediaTagsInput();
  renderMediaTagsDropdownOnly();
}

function renderMediaTagsDropdownOnly() {
  const box = document.getElementById('mediaTagDropdownBox');
  const searchEl = document.getElementById('mediaTagSearchInput');
  if (!box) return;

  const query = searchEl ? searchEl.value.replace(/^#/, '').trim() : '';
  const qLower = query.toLowerCase();
  if (!window.mingleMediaTagDropOpen && !query) {
    box.classList.add('hidden');
    return;
  }

  const pool = getMediaTagPool();
  const selected = window.mingleMediaSelectedTags || [];
  const filtered = qLower ? pool.filter(t => t.toLowerCase().includes(qLower)) : pool;
  const exactInPool = pool.some(t => t.toLowerCase() === qLower);

  const createHtml = (query && !exactInPool) ? `
    <button type="button" onclick="addAndSelectMediaTag('${escapeMediaJs(query)}')" class="w-full text-left px-2.5 py-1.5 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-950 text-[10px] font-bold transition">
      + '#${escapeMediaHtml(query)}' 새 태그 추가 & 선택
    </button>
  ` : '';

  const chipsHtml = filtered.length > 0 ? `
    <div class="flex flex-wrap gap-1 max-h-28 overflow-y-auto">
      ${filtered.map(t => {
        const isOn = selected.includes(t);
        return `<button type="button" onclick="toggleMediaTagSelection('${escapeMediaJs(t)}')" class="px-2 py-0.5 rounded-full text-[10px] font-bold border transition ${isOn ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-stone-600 border-stone-200 hover:bg-indigo-50 hover:text-indigo-800'}">${isOn ? '✓ ' : '#'} ${escapeMediaHtml(t)}</button>`;
      }).join('')}
    </div>
  ` : (!query ? `<p class="text-[10px] text-stone-400">저장된 보관함 태그가 없어요. 입력 후 Enter를 눌러 추가해보세요!</p>` : '');

  box.innerHTML = `
    ${createHtml}
    ${chipsHtml}
    <div class="flex items-center justify-between text-[9px] text-stone-400 pt-0.5">
      <span>콘텐츠 보관함 전용 태그 목록</span>
      <button type="button" onclick="window.mingleMediaTagDropOpen=false;document.getElementById('mediaTagDropdownBox')?.classList.add('hidden');" class="text-stone-400 hover:text-stone-700 font-bold">접기 ▲</button>
    </div>
  `;
  box.classList.remove('hidden');
}

function onMediaTagSearchKeydown(e) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  addAndSelectMediaTag(e.target.value);
}

function toggleMediaTagSelection(tag) {
  const clean = String(tag || '').replace(/^#/, '').trim();
  if (!clean) return;
  const list = [...(window.mingleMediaSelectedTags || [])];
  const idx = list.indexOf(clean);
  if (idx > -1) list.splice(idx, 1);
  else list.push(clean);
  window.mingleMediaSelectedTags = list;
  renderMediaTagsPickerUI();
}

function removeSelectedMediaTag(idx) {
  const list = [...(window.mingleMediaSelectedTags || [])];
  list.splice(idx, 1);
  window.mingleMediaSelectedTags = list;
  renderMediaTagsPickerUI();
}

function addAndSelectMediaTag(rawVal) {
  const clean = String(rawVal || '').replace(/^#/, '').trim();
  if (!clean) return;

  const pool = [...getMediaTagPool()];
  if (!pool.includes(clean)) {
    pool.push(clean);
    saveMediaTagsToFirebase(pool);
  } else if (!window.mingleMediaTagsDocExists) {
    saveMediaTagsToFirebase(pool);
  }

  if (!window.mingleMediaSelectedTags.includes(clean)) {
    window.mingleMediaSelectedTags = [...window.mingleMediaSelectedTags, clean];
  }
  const searchEl = document.getElementById('mediaTagSearchInput');
  if (searchEl) searchEl.value = '';
  window.mingleMediaTagDropOpen = true;
  renderMediaTagsPickerUI();
}

function openMediaTagManageModal() {
  subscribeMediaMetaSettings();
  window.mingleMediaTagManageEditIdx = null;
  let modal = document.getElementById('modalMediaTagManage');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalMediaTagManage';
    document.body.appendChild(modal);
  }
  modal.className = 'fixed inset-0 z-[110] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.classList.remove('hidden');
  renderMediaTagManageModal();
}

function closeMediaTagManageModal() {
  window.mingleMediaTagManageEditIdx = null;
  document.getElementById('modalMediaTagManage')?.classList.add('hidden');
}

function renderMediaTagManageModal() {
  const modal = document.getElementById('modalMediaTagManage');
  if (!modal || modal.classList.contains('hidden')) return;

  const list = getMediaTagPool();
  const editIdx = window.mingleMediaTagManageEditIdx;

  modal.innerHTML = `
    <div class="bg-white rounded-2xl w-full max-w-sm p-4 shadow-2xl border border-indigo-200/90 space-y-3 max-h-[84vh] flex flex-col overflow-hidden">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5 shrink-0">
        <h4 class="text-xs font-bold text-stone-800">🏷️ 콘텐츠 보관함 태그 관리</h4>
        <button type="button" onclick="closeMediaTagManageModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold transition">✕</button>
      </div>

      <div class="flex gap-1.5 shrink-0">
        <input type="text" id="newMediaMasterTagInput" placeholder="예: 힐링, 밥친구, 추리, 재탕" onkeydown="if(event.key==='Enter'){event.preventDefault();addMediaMasterTagItem();}" class="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-400">
        <button type="button" onclick="addMediaMasterTagItem()" class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold shrink-0">추가</button>
      </div>

      <div class="flex-1 overflow-y-auto no-scrollbar space-y-1.5">
        ${list.length === 0
          ? `<p class="text-[11px] text-stone-400 text-center py-6">등록된 보관함 태그가 없어요 📺</p>`
          : list.map((tag, idx) => {
              if (editIdx === idx) {
                return `
                  <div class="p-2 rounded-xl bg-indigo-50 border border-indigo-300 space-y-1.5 text-xs">
                    <div class="flex items-center gap-1.5">
                      <input type="text" id="editMediaTagInput_${idx}" value="${escapeMediaHtml(tag)}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveEditMediaMasterTagItem(${idx});}" class="flex-1 bg-white border border-indigo-300 rounded-lg px-2 py-1 text-xs font-bold text-stone-800 focus:outline-none">
                      <button type="button" onclick="saveEditMediaMasterTagItem(${idx})" class="bg-stone-800 text-white px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">저장</button>
                      <button type="button" onclick="cancelEditMediaMasterTagItem()" class="bg-white border border-stone-200 text-stone-500 px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">취소</button>
                    </div>
                    <label class="flex items-center gap-1.5 text-[10px] text-indigo-900 cursor-pointer">
                      <input type="checkbox" id="syncRenameMediaTagChk" checked class="rounded accent-indigo-600 w-3 h-3">
                      <span>이미 등록된 작품의 태그명도 함께 변경</span>
                    </label>
                  </div>
                `;
              }
              return `
                <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200/70 text-xs">
                  <span class="font-bold text-indigo-800 truncate flex-1">#${escapeMediaHtml(tag)}</span>
                  <div class="flex items-center gap-1 shrink-0">
                    <button type="button" onclick="moveMediaMasterTagItem(${idx}, -1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="위로">▲</button>
                    <button type="button" onclick="moveMediaMasterTagItem(${idx}, 1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="아래로">▼</button>
                    <button type="button" onclick="startEditMediaMasterTagItem(${idx})" class="text-stone-400 hover:text-amber-600 px-1 text-[11px]" title="수정">✏️</button>
                    <button type="button" onclick="deleteMediaMasterTagItem(${idx})" class="text-stone-300 hover:text-rose-500 px-1 text-xs font-bold" title="삭제">✕</button>
                  </div>
                </div>
              `;
            }).join('')}
      </div>

      <p class="text-[10px] text-stone-400 pt-1 border-t border-stone-100 leading-relaxed shrink-0">
        💡 독서 책장 태그와 따로 관리돼요. 삭제해도 기존 작품에 붙은 태그는 유지돼요.
      </p>
    </div>
  `;

  if (editIdx !== null) {
    setTimeout(() => {
      const el = document.getElementById(`editMediaTagInput_${editIdx}`);
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }, 20);
  }
}

function addMediaMasterTagItem() {
  const inp = document.getElementById('newMediaMasterTagInput');
  const val = inp ? inp.value.replace(/^#/, '').trim() : '';
  if (!val) return;
  const list = [...getMediaTagPool()];
  if (list.includes(val)) {
    alert('이미 등록된 태그예요!');
    return;
  }
  inp.value = '';
  saveMediaTagsToFirebase([...list, val]);
}

function moveMediaMasterTagItem(idx, delta) {
  const list = [...getMediaTagPool()];
  const target = idx + delta;
  if (target < 0 || target >= list.length) return;
  const tmp = list[idx];
  list[idx] = list[target];
  list[target] = tmp;
  window.mingleMediaTagManageEditIdx = null;
  saveMediaTagsToFirebase(list);
}

function startEditMediaMasterTagItem(idx) {
  window.mingleMediaTagManageEditIdx = idx;
  renderMediaTagManageModal();
}

function cancelEditMediaMasterTagItem() {
  window.mingleMediaTagManageEditIdx = null;
  renderMediaTagManageModal();
}

function saveEditMediaMasterTagItem(idx) {
  const inp = document.getElementById(`editMediaTagInput_${idx}`);
  const syncChk = document.getElementById('syncRenameMediaTagChk');
  const nextVal = inp ? inp.value.replace(/^#/, '').trim() : '';
  if (!nextVal) {
    alert('태그 이름을 입력해주세요!');
    inp?.focus();
    return;
  }
  const list = [...getMediaTagPool()];
  const oldVal = list[idx];
  if (oldVal !== nextVal && list.includes(nextVal)) {
    alert('이미 존재하는 태그 이름이에요!');
    return;
  }

  list[idx] = nextVal;
  window.mingleMediaTagManageEditIdx = null;
  if (window.currentMediaTagFilter === oldVal) window.currentMediaTagFilter = nextVal;
  window.mingleMediaSelectedTags = window.mingleMediaSelectedTags.map(t => (t === oldVal ? nextVal : t));
  saveMediaTagsToFirebase(list);
  renderMediaTagsPickerUI();

  if (syncChk && syncChk.checked && oldVal !== nextVal) {
    const items = [...(window.mingleMediaList || [])];
    let changed = false;
    items.forEach(item => {
      const tags = getMediaItemTags(item);
      if (tags.includes(oldVal)) {
        const updated = Array.from(new Set(tags.map(t => (t === oldVal ? nextVal : t))));
        item.tags = updated.join(', ');
        item.tagsList = updated;
        changed = true;
      }
    });
    if (changed) saveMediaListToFirebase(items);
  }
}

function deleteMediaMasterTagItem(idx) {
  const list = [...getMediaTagPool()];
  const removed = list[idx];
  if (!confirm(`'#${removed}' 태그를 목록에서 삭제할까요?\n(기존 작품의 태그는 그대로 남아 있어요.)`)) return;
  list.splice(idx, 1);
  if (window.currentMediaTagFilter === removed) window.currentMediaTagFilter = '';
  window.mingleMediaTagManageEditIdx = null;
  saveMediaTagsToFirebase(list);
}

// -------------------------------------------------------------------------
// 4-2. 콘텐츠 보관함 나홀로 불판 연동 (공용 엔진 재사용)
// -------------------------------------------------------------------------
function openMediaLiveThreadForLog(mediaId, logIdx) {
  const items = [...(window.mingleMediaList || [])];
  const mIdx = items.findIndex(m => String(m.id) === String(mediaId));
  if (mIdx === -1 || !Array.isArray(items[mIdx].logs) || !items[mIdx].logs[logIdx]) return;
  const item = items[mIdx];
  const log = item.logs[logIdx];

  if (!log.id) {
    log.id = `log_${Date.now()}_${logIdx}`;
    saveMediaListToFirebase(items);
  }

  if (typeof openLiveThreadModal === 'function') {
    openLiveThreadModal({
      domain: 'media',
      itemId: String(item.id),
      scopeKey: String(log.id),
      title: item.title || '콘텐츠',
      subtitle: `📜 ${log.date || ''} · ${log.episode || '감상'}`,
      markerType: 'media'
    });
  }
}

function openMediaLiveThreadAll(mediaId) {
  const item = (window.mingleMediaList || []).find(m => String(m.id) === String(mediaId));
  if (!item) return;
  if (typeof openLiveThreadModal === 'function') {
    openLiveThreadModal({
      domain: 'media',
      itemId: String(item.id),
      scopeKey: 'all',
      title: item.title || '콘텐츠',
      subtitle: '📺 작품 전체 불판',
      markerType: 'media'
    });
  }
}

// -------------------------------------------------------------------------
// 5. 콘텐츠보관함 통합 검색 · 필터링 & 렌더링 (상태 + OTT + 태그 + 검색 동시 조합)
// -------------------------------------------------------------------------
function ensureMediaSearchBar() {
  const container = document.getElementById('mediaShelfList');
  if (!container || !container.parentElement) return;
  if (document.getElementById('mediaSearchBarWrap')) return;

  const wrap = document.createElement('div');
  wrap.id = 'mediaSearchBarWrap';
  wrap.className = 'mb-2 relative flex items-center';
  wrap.innerHTML = `
    <input type="text" id="mediaSearchInput" value="${escapeMediaHtml(window.currentMediaSearchQuery)}"
      oninput="onMediaSearchInput(this.value)"
      placeholder="🔍 제목, 채널명, 태그, 위시메모, 회차, 불판 댓글 검색..."
      class="w-full bg-white border border-stone-200 rounded-xl pl-3 pr-14 py-1.5 text-[11px] text-stone-700 placeholder:text-stone-300 focus:outline-none focus:border-indigo-400">
    <span id="mediaSearchCountHint" class="hidden absolute right-7 text-[9px] font-mono font-bold text-indigo-700 pointer-events-none"></span>
    <button type="button" id="mediaSearchClearBtn" onclick="clearMediaSearch()" class="hidden absolute right-2 text-stone-400 hover:text-rose-500 text-xs font-bold px-1">✕</button>
  `;
  const tagBar = document.getElementById('mediaActiveTagBar');
  container.parentElement.insertBefore(wrap, tagBar || container);
}

function onMediaSearchInput(val) {
  window.currentMediaSearchQuery = val || '';
  const clearBtn = document.getElementById('mediaSearchClearBtn');
  if (clearBtn) clearBtn.classList.toggle('hidden', !window.currentMediaSearchQuery.trim());
  renderMediaShelf();
}

function clearMediaSearch() {
  window.currentMediaSearchQuery = '';
  const inp = document.getElementById('mediaSearchInput');
  if (inp) inp.value = '';
  document.getElementById('mediaSearchClearBtn')?.classList.add('hidden');
  renderMediaShelf();
}

function matchesMediaSearch(item, qLower) {
  if (!qLower) return true;
  const tags = getMediaItemTags(item);
  const fields = [
    item.title, item.category, item.platform, item.channel,
    item.wishMemo, tags.join(' '), item.review, item.startDate, item.endDate, item.linkUrl
  ];
  if (fields.some(f => String(f || '').toLowerCase().includes(qLower))) return true;

  if (Array.isArray(item.logs) && item.logs.some(l =>
    String(l.date || '').toLowerCase().includes(qLower) ||
    String(l.episode || '').toLowerCase().includes(qLower) ||
    String(l.note || '').toLowerCase().includes(qLower) ||
    String(l.timeRange || '').toLowerCase().includes(qLower) ||
    String(l.linkUrl || '').toLowerCase().includes(qLower)
  )) return true;

  return typeof searchMatchesItemLiveThreads === 'function'
    ? searchMatchesItemLiveThreads('media', item.id, qLower)
    : false;
}

function filterMediaStatus(status) {
  currentMediaStatusFilter = status;
  document.querySelectorAll('.media-status-btn').forEach(btn => {
    btn.className = btn.dataset.status === status
      ? 'media-status-btn px-2.5 py-1 rounded-full bg-stone-800 text-white font-bold whitespace-nowrap shrink-0'
      : 'media-status-btn px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 font-medium whitespace-nowrap shrink-0';
  });
  renderMediaShelf();
}

function filterMediaPlatform(platform) {
  currentMediaPlatformFilter = platform;
  document.querySelectorAll('.media-plat-btn').forEach(btn => {
    btn.className = btn.dataset.platform === platform
      ? 'media-plat-btn px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-900 font-bold whitespace-nowrap shrink-0'
      : 'media-plat-btn px-2 py-0.5 rounded-md bg-stone-50 text-stone-500 border border-stone-200 whitespace-nowrap shrink-0';
  });
  renderMediaShelf();
}

function filterMediaByTag(tag) {
  window.currentMediaTagFilter = tag || '';
  document.getElementById('modalMediaViewOnly')?.classList.add('hidden');
  renderMediaShelf();
}

function clearMediaTagFilter() {
  window.currentMediaTagFilter = '';
  renderMediaShelf();
}

function canRateMediaItem(item) {
  if (!item) return false;
  return item.status === 'completed' || item.status === 'stopped' || (item.status === 'watching' && item.rewatch === 'ongoing');
}

function getMediaCardSortDate(item) {
  const dates = [];
  const push = d => {
    const s = String(d || '').trim().slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) dates.push(s);
  };
  push(item.endDate);
  push(item.lastWatchedDate);
  push(item.startDate);
  if (Array.isArray(item.logs)) item.logs.forEach(l => l && push(l.date));
  if (dates.length === 0) return '0000-00-00';
  dates.sort((a, b) => b.localeCompare(a));
  return dates[0];
}

function renderMediaShelf() {
  const container = document.getElementById('mediaShelfList');
  if (!container) return;

  subscribeMediaMetaSettings();
  ensureMediaSearchBar();

  const items = window.mingleMediaList || [];

  // 📊 상단 미니 통계 계산
  const thisYear = currentDate.slice(0, 4);
  const thisMonth = currentDate.slice(0, 7);
  const completedThisYear = items.filter(i => i.status === 'completed' && (!i.endDate || i.endDate.startsWith(thisYear))).length;

  let monthLogsCount = 0;
  items.forEach(i => {
    const logsInMonth = (i.logs || []).filter(l => l.date && l.date.startsWith(thisMonth)).length;
    if (logsInMonth > 0) {
      monthLogsCount += logsInMonth;
    } else if (i.status !== 'wish' && ((i.endDate && i.endDate.startsWith(thisMonth)) || (i.startDate && i.startDate.startsWith(thisMonth)))) {
      monthLogsCount += 1;
    }
  });

  const ratedItems = items.filter(i => canRateMediaItem(i) && parseFloat(i.rating) > 0);
  const avgRating = ratedItems.length > 0
    ? (ratedItems.reduce((acc, cur) => acc + parseFloat(cur.rating), 0) / ratedItems.length).toFixed(1)
    : '0.0';

  const elYear = document.getElementById('mediaStatCompletedYear');
  const elMonth = document.getElementById('mediaStatLogsMonth');
  const elAvg = document.getElementById('mediaStatAvgRating');
  if (elYear) elYear.innerText = `${completedThisYear}편`;
  if (elMonth) elMonth.innerText = `${monthLogsCount}회`;
  if (elAvg) elAvg.innerText = `⭐ ${avgRating}`;

  // 필터 적용 (상태 + OTT + 태그 + 통합 검색)
  const qLower = (window.currentMediaSearchQuery || '').trim().toLowerCase();
  const filtered = items.filter(item => {
    const matchStatus = currentMediaStatusFilter === 'all' || item.status === currentMediaStatusFilter;
    const matchPlat = currentMediaPlatformFilter === 'all' || item.platform === currentMediaPlatformFilter;
    const matchTag = !window.currentMediaTagFilter || getMediaItemTags(item).includes(window.currentMediaTagFilter);
    const matchSearch = matchesMediaSearch(item, qLower);
    return matchStatus && matchPlat && matchTag && matchSearch;
  });

  const statusPriority = { watching: 1, completed: 2, wish: 3, stopped: 4 };
  const sortedFiltered = [...filtered].sort((a, b) => {
    const pA = statusPriority[a.status] || 5;
    const pB = statusPriority[b.status] || 5;
    if (pA !== pB) return pA - pB;
    return getMediaCardSortDate(b).localeCompare(getMediaCardSortDate(a));
  });

  const countHint = document.getElementById('mediaSearchCountHint');
  if (countHint) {
    if (qLower) {
      countHint.innerText = `${sortedFiltered.length}편`;
      countHint.classList.remove('hidden');
    } else {
      countHint.classList.add('hidden');
    }
  }

  // 🏷️ 활성 태그 필터 배너 표시/숨김
  let tagBar = document.getElementById('mediaActiveTagBar');
  if (!tagBar && container.parentElement) {
    tagBar = document.createElement('div');
    tagBar.id = 'mediaActiveTagBar';
    container.parentElement.insertBefore(tagBar, container);
  }
  if (tagBar) {
    if (window.currentMediaTagFilter) {
      tagBar.className = 'mb-2 flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-xl px-3 py-1.5 text-[11px]';
      tagBar.innerHTML = `
        <span class="font-bold text-indigo-800">🏷️ #${escapeMediaHtml(window.currentMediaTagFilter)} 모아보기 <span class="font-normal text-indigo-600">(${sortedFiltered.length}편)</span></span>
        <button type="button" onclick="clearMediaTagFilter()" class="text-[10px] bg-white text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-lg font-bold hover:bg-indigo-100">✕ 해제</button>
      `;
    } else {
      tagBar.className = 'hidden';
      tagBar.innerHTML = '';
    }
  }

  if (sortedFiltered.length === 0) {
    const emptyMsg = qLower
      ? `'${escapeMediaHtml(window.currentMediaSearchQuery)}' 검색 결과가 없어요 🔍`
      : (window.currentMediaTagFilter ? `#${escapeMediaHtml(window.currentMediaTagFilter)} 태그가 달린 작품이 없어요 🏷️` : '등록된 콘텐츠가 없어요 📺');
    const emptySub = qLower
      ? '검색어를 지우거나 필터를 [전체]로 바꿔보세요!'
      : (window.currentMediaTagFilter ? '상단 [✕ 해제]를 누르면 전체 목록으로 돌아갑니다.' : '[+ 작품 등록]을 눌러 영화·드라마·유튜브를 추가해보세요!');

    container.innerHTML = `
      <div class="bg-stone-50 rounded-xl p-6 text-center text-stone-400 text-xs border border-stone-200">
        <p>${emptyMsg}</p>
        <p class="text-[10px] mt-1">${emptySub}</p>
      </div>
    `;
    return;
  }

  const statusBadges = {
    wish: '<span class="bg-stone-100 text-stone-600 border border-stone-200 text-[9px] px-1.5 py-0.2 rounded font-bold shrink-0">위시 👀</span>',
    watching: '<span class="bg-indigo-50 text-indigo-800 border border-indigo-200 text-[9px] px-1.5 py-0.2 rounded font-bold shrink-0">보는 중 ▶️</span>',
    completed: '<span class="bg-amber-50 text-amber-900 border border-amber-200 text-[9px] px-1.5 py-0.2 rounded font-bold shrink-0">완주 🏆</span>',
    stopped: '<span class="bg-rose-50 text-rose-800 border border-rose-200 text-[9px] px-1.5 py-0.2 rounded font-bold shrink-0">보류·하차</span>'
  };

  const signalIcons = { green: '🟢', yellow: '🟡', red: '🔴', none: '' };

  container.innerHTML = sortedFiltered.map(item => {
    const latestLog = (item.logs && item.logs.length > 0) ? item.logs[0] : null;
    const sig = signalIcons[item.signal] || '';
    const showRating = canRateMediaItem(item);
    const ratingVal = showRating ? (parseFloat(item.rating) || 0) : 0;
    const rewatchBadge = item.rewatch === 'ongoing'
      ? `<span class="text-[9px] bg-teal-50 text-teal-700 border border-teal-200 px-1 rounded font-bold">🔄상시</span>`
      : (parseInt(item.rewatch, 10) >= 2
        ? `<span class="text-[9px] bg-purple-50 text-purple-700 border border-purple-200 px-1 rounded font-bold">🔁${parseInt(item.rewatch, 10)}회차</span>`
        : '');
    const liveTotal = typeof getItemTotalLiveThreadCount === 'function' ? getItemTotalLiveThreadCount('media', item.id) : 0;
    const liveBadge = liveTotal > 0
      ? `<span class="text-[9px] bg-orange-50 text-orange-700 border border-orange-200 px-1.5 py-0.2 rounded font-bold shrink-0">🔥${liveTotal}</span>`
      : '';
    const isYt = isYoutubeMedia(item);
    const coverSrc = formatMediaCoverUrl(item.cover);

    let dateText = '';
    if (item.startDate && item.endDate && item.startDate !== item.endDate) {
      dateText = `${item.startDate} ~ ${item.endDate}`;
    } else if (item.endDate) {
      dateText = item.endDate;
    } else if (item.startDate) {
      dateText = `${item.startDate}${item.status === 'watching' ? '~' : ''}`;
    } else if (latestLog && latestLog.date) {
      dateText = latestLog.date;
    }

    const tags = getMediaItemTags(item);
    const tagsInlineHtml = tags.length > 0
      ? `<div class="flex flex-wrap gap-1 mt-0.5">${tags.map(t => `<button type="button" onclick="event.stopPropagation(); filterMediaByTag('${escapeMediaJs(t)}')" class="text-[9px] text-indigo-600 bg-indigo-50/70 hover:bg-indigo-100 px-1.5 py-0.2 rounded font-bold transition">#${escapeMediaHtml(t)}</button>`).join('')}</div>`
      : '';

    return `
      <div onclick="openMediaViewModal('${escapeMediaJs(item.id)}')" class="p-3 bg-white rounded-xl border border-stone-200 shadow-2xs hover:border-indigo-300 transition-all cursor-pointer flex items-center gap-3">
        <div class="w-16 h-16 rounded-lg border border-stone-200 bg-stone-100 shrink-0 overflow-hidden relative flex items-center justify-center">
          ${coverSrc
            ? `<img src="${escapeMediaHtml(coverSrc)}" class="absolute inset-0 w-full h-full object-cover blur-[3px] opacity-35 scale-110 pointer-events-none" onerror="this.style.display='none'">
               <img src="${escapeMediaHtml(coverSrc)}" class="relative z-10 w-full h-full object-contain" onerror="this.style.display='none'">`
            : `<span class="text-lg">${isYt ? '▶️' : '🎬'}</span>`}
        </div>
        <div class="flex-1 min-w-0 flex flex-col justify-between gap-1">
          <div class="flex items-center justify-between gap-1">
            <h4 class="font-bold text-xs text-stone-800 truncate">${sig ? sig + ' ' : ''}${escapeMediaHtml(item.title)}</h4>
            <div class="flex items-center gap-1 shrink-0">${liveBadge}${statusBadges[item.status] || ''}</div>
          </div>
          <div class="flex items-center gap-1 flex-wrap text-[10px] text-stone-500">
            <span class="bg-stone-100 px-1.5 py-0.2 rounded font-medium">${escapeMediaHtml(item.category || '드라마')}</span>
            <span class="bg-indigo-50/70 text-indigo-700 px-1.5 py-0.2 rounded font-semibold">${escapeMediaHtml(item.platform || 'OTT')}</span>
            ${item.channel ? `<span class="text-rose-700 bg-rose-50/80 px-1.5 py-0.2 rounded font-medium truncate max-w-[100px]">${escapeMediaHtml(item.channel)}</span>` : ''}
            ${rewatchBadge}
            ${dateText ? `<span class="text-[9px] text-stone-400 font-mono ml-0.5">📅 ${escapeMediaHtml(dateText)}</span>` : ''}
          </div>
          ${tagsInlineHtml}
          <div class="flex items-center justify-between text-[10px]">
            <span>
              ${showRating
                ? (ratingVal > 0 ? `<span class="text-amber-500 font-medium">${getRatingStars(ratingVal)} ${ratingVal.toFixed(1)}</span>` : '<span class="text-stone-300">별점 미등록</span>')
                : ''}
            </span>
            ${latestLog
              ? `<span class="text-indigo-700 bg-indigo-50 px-1.5 py-0.2 rounded font-semibold truncate max-w-[115px]">최근: ${escapeMediaHtml(latestLog.episode)}</span>`
              : (item.wishMemo ? `<span class="text-stone-400 truncate max-w-[115px]">💡 ${escapeMediaHtml(item.wishMemo)}</span>` : '')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// -------------------------------------------------------------------------
// 6. 콘텐츠보관함 등록/수정 모달 제어 (중복 정리 · 채널명 · 태그 멀티셀렉트 · 회차 링크)
// -------------------------------------------------------------------------
function openMediaModal(editId = null) {
  const modal = document.getElementById('mediaDetailModal');
  if (!modal) return;

  subscribeMediaMetaSettings();
  injectMediaLinkTools();
  injectMediaChannelField();
  initMediaTagsPickerUI();
  setMediaLinkFetchStatus('', 'muted');

  document.getElementById('mediaEditId').value = editId || '';
  const logsContainer = document.getElementById('mediaLogsEditContainer');
  if (logsContainer) logsContainer.innerHTML = '';

  const setRewatchSelectValue = (val) => {
    const sel = document.getElementById('mediaInputRewatch');
    if (!sel) return;
    const target = String(val || '1');
    if (!Array.from(sel.options).some(o => o.value === target)) {
      const opt = document.createElement('option');
      opt.value = target;
      opt.textContent = target;
      opt.dataset.isDynamicN = '1';
      sel.appendChild(opt);
    }
    sel.value = target;
  };

  if (editId) {
    const item = (window.mingleMediaList || []).find(m => String(m.id) === String(editId));
    if (!item) return;

    document.getElementById('mediaModalTitle').innerHTML = '<span>📺</span> 작품 정보 수정';
    document.getElementById('mediaModalDeleteBtn')?.classList.remove('hidden');

    document.getElementById('mediaInputTitle').value = item.title || '';
    document.getElementById('mediaLinkUrl').value = item.linkUrl || '';
    document.getElementById('mediaCoverUrl').value = item.cover || '';
    document.getElementById('mediaInputCategory').value = item.category || '드라마';
    document.getElementById('mediaInputPlatform').value = item.platform || '넷플릭스';
    if (document.getElementById('mediaInputChannel')) document.getElementById('mediaInputChannel').value = item.channel || '';
    syncMediaChannelFieldVisibility();
    previewMediaCoverFromUrl(item.cover || '');

    document.getElementById('mediaInputStatus').value = item.status || 'watching';
    setRewatchSelectValue(item.rewatch || '1');
    document.getElementById('mediaInputStartDate').value = item.startDate || '';
    document.getElementById('mediaInputEndDate').value = item.endDate || '';
    document.getElementById('mediaInputSignal').value = item.signal || 'none';
    document.getElementById('mediaInputRating').value = canRateMediaItem(item) ? String(item.rating ?? '0') : '0';
    document.getElementById('mediaInputWishMemo').value = item.wishMemo || '';

    window.mingleMediaSelectedTags = getMediaItemTags(item);
    window.mingleMediaTagDropOpen = false;
    const tagSearch = document.getElementById('mediaTagSearchInput');
    if (tagSearch) tagSearch.value = '';
    renderMediaTagsPickerUI();

    const revEl = document.getElementById('mediaInputReview');
    revEl.value = item.review || '';
    setTimeout(() => { revEl.style.height = ''; revEl.style.height = revEl.scrollHeight + 'px'; }, 10);

    if (Array.isArray(item.logs) && item.logs.length > 0) {
      item.logs.forEach(l => addMediaEditLogField(l));
    }
  } else {
    document.getElementById('mediaModalTitle').innerHTML = '<span>📺</span> 새 작품 등록';
    document.getElementById('mediaModalDeleteBtn')?.classList.add('hidden');

    document.getElementById('mediaInputTitle').value = '';
    document.getElementById('mediaLinkUrl').value = '';
    document.getElementById('mediaCoverUrl').value = '';
    document.getElementById('mediaInputCategory').value = '드라마';
    document.getElementById('mediaInputPlatform').value = '넷플릭스';
    if (document.getElementById('mediaInputChannel')) document.getElementById('mediaInputChannel').value = '';
    syncMediaChannelFieldVisibility();
    previewMediaCoverFromUrl('');

    document.getElementById('mediaInputStatus').value = 'wish';
    setRewatchSelectValue('1');
    document.getElementById('mediaInputStartDate').value = '';
    document.getElementById('mediaInputEndDate').value = '';
    document.getElementById('mediaInputSignal').value = 'none';
    document.getElementById('mediaInputRating').value = '0';
    document.getElementById('mediaInputWishMemo').value = '';

    window.mingleMediaSelectedTags = [];
    window.mingleMediaTagDropOpen = false;
    const tagSearch = document.getElementById('mediaTagSearchInput');
    if (tagSearch) tagSearch.value = '';
    renderMediaTagsPickerUI();

    document.getElementById('mediaInputReview').value = '';
  }

  modal.classList.remove('hidden');
}

function closeMediaDetailModal() {
  clearTimeout(mediaLinkFetchTimer);
  window.mingleMediaTagDropOpen = false;
  document.getElementById('mediaTagDropdownBox')?.classList.add('hidden');
  document.getElementById('mediaDetailModal')?.classList.add('hidden');
}

function addMediaEditLogField(logObj = {}) {
  const container = document.getElementById('mediaLogsEditContainer');
  if (!container) return;
  const row = document.createElement('div');
  row.className = 'media-edit-log-row p-2 bg-white border border-indigo-200/80 rounded-lg space-y-1.5';
  const logId = logObj.id || ('log_' + Date.now() + '_' + Math.floor(Math.random() * 1000));
  row.innerHTML = `
    <input type="hidden" class="edit-log-id" value="${escapeMediaHtml(logId)}">
    <input type="hidden" class="edit-log-cover" value="${escapeMediaHtml(logObj.cover || '')}">
    <div class="flex gap-1 items-center">
      <input type="date" value="${escapeMediaHtml(logObj.date || currentDate)}" class="edit-log-date bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 text-[10px] font-mono">
      <input type="text" value="${escapeMediaHtml(logObj.episode || '')}" placeholder="회차/영상명 (예: 3화)" class="edit-log-ep flex-1 min-w-0 bg-stone-50 border border-stone-200 rounded px-2 py-0.5 text-[11px] font-bold">
      <button type="button" onclick="this.closest('.media-edit-log-row').remove()" class="text-stone-300 hover:text-rose-500 text-xs px-1">✕</button>
    </div>
    <div class="flex gap-1 items-center">
      <input type="text" value="${escapeMediaHtml(logObj.timeRange || '')}" placeholder="시간(선택)" class="edit-log-time w-20 bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 text-[10px] font-mono">
      <input type="text" value="${escapeMediaHtml(logObj.note || '')}" placeholder="이번 회차 감상 메모..." class="edit-log-note flex-1 min-w-0 bg-stone-50 border border-stone-200 rounded px-2 py-0.5 text-[11px]">
    </div>
    <input type="url" value="${escapeMediaHtml(logObj.linkUrl || '')}" placeholder="회차 영상 링크 (선택 · 유튜브 썸네일 자동)" class="edit-log-link w-full bg-stone-50 border border-stone-200 rounded px-2 py-0.5 text-[10px] text-stone-600 focus:outline-none">
  `;
  container.appendChild(row);
}

function saveMediaMaster() {
  const title = document.getElementById('mediaInputTitle').value.trim();
  if (!title) {
    alert('작품명을 입력해주세요!');
    return;
  }

  const logs = [];
  document.querySelectorAll('.media-edit-log-row').forEach(row => {
    const id = row.querySelector('.edit-log-id')?.value || ('log_' + Date.now());
    const date = row.querySelector('.edit-log-date')?.value || currentDate;
    const episode = row.querySelector('.edit-log-ep')?.value.trim() || '';
    const timeRange = row.querySelector('.edit-log-time')?.value.trim() || '';
    const note = row.querySelector('.edit-log-note')?.value.trim() || '';
    const linkUrl = row.querySelector('.edit-log-link')?.value.trim() || '';
    let logCover = row.querySelector('.edit-log-cover')?.value.trim() || '';
    if (linkUrl && (!logCover || logCover.includes('img.youtube.com'))) {
      const yt = extractYoutubeThumbnail(linkUrl);
      if (yt) logCover = yt;
    }
    if (episode || note || linkUrl) {
      logs.push({ id, date, episode: episode || '감상', timeRange, note, linkUrl, cover: logCover });
    }
  });

  const linkUrl = document.getElementById('mediaLinkUrl').value.trim();
  let cover = document.getElementById('mediaCoverUrl').value.trim();
  if (!cover && linkUrl) cover = extractYoutubeThumbnail(linkUrl);

  const statusVal = document.getElementById('mediaInputStatus').value;
  const rewatchVal = document.getElementById('mediaInputRewatch').value;
  const rawRating = document.getElementById('mediaInputRating').value;
  const finalRating = canRateMediaItem({ status: statusVal, rewatch: rewatchVal }) ? rawRating : '0';

  syncHiddenMediaTagsInput();
  const finalTagsList = [...(window.mingleMediaSelectedTags || [])];
  const editId = document.getElementById('mediaEditId').value;
  const items = [...(window.mingleMediaList || [])];

  const payload = {
    title,
    linkUrl,
    cover,
    category: document.getElementById('mediaInputCategory').value,
    platform: document.getElementById('mediaInputPlatform').value,
    channel: document.getElementById('mediaInputChannel')?.value.trim() || '',
    status: statusVal,
    rewatch: rewatchVal,
    startDate: document.getElementById('mediaInputStartDate').value,
    endDate: document.getElementById('mediaInputEndDate').value,
    signal: document.getElementById('mediaInputSignal').value,
    rating: finalRating,
    wishMemo: document.getElementById('mediaInputWishMemo').value.trim(),
    tags: finalTagsList.join(', '),
    tagsList: finalTagsList,
    review: document.getElementById('mediaInputReview').value.trim(),
    logs
  };

  if (editId) {
    const idx = items.findIndex(m => String(m.id) === String(editId));
    if (idx !== -1) {
      items[idx] = { ...items[idx], ...payload };
    }
  } else {
    items.unshift({
      id: 'media_' + Date.now(),
      ...payload
    });
  }

  saveMediaListToFirebase(items);
  closeMediaDetailModal();
}

function deleteCurrentMedia() {
  const editId = document.getElementById('mediaEditId').value;
  if (!editId) return;
  const threadCnt = typeof getItemTotalLiveThreadCount === 'function' ? getItemTotalLiveThreadCount('media', editId) : 0;
  const msg = threadCnt > 0
    ? `이 작품을 콘텐츠 보관함에서 삭제할까요?\n(연결된 불판 댓글 ${threadCnt}개도 함께 삭제돼요.)`
    : '이 작품을 콘텐츠 보관함에서 삭제할까요?';
  if (!confirm(msg)) return;

  const items = (window.mingleMediaList || []).filter(m => String(m.id) !== String(editId));
  saveMediaListToFirebase(items);

  if (db && window.mingleLiveThreadsCache) {
    Object.keys(window.mingleLiveThreadsCache).forEach(docId => {
      const doc = window.mingleLiveThreadsCache[docId];
      if (doc && doc.domain === 'media' && String(doc.itemId) === String(editId)) {
        delete window.mingleLiveThreadsCache[docId];
        db.collection('mingle_live_threads').doc(docId).delete().catch(console.error);
      }
    });
  }
  closeMediaDetailModal();
}

function saveMediaListToFirebase(items) {
  window.mingleMediaList = items;
  renderMediaShelf();
  refreshTodayLogTargetOptions();
  if (db) {
    db.collection('drawer_media').doc('master').set({ items }).catch(console.error);
  }
}

// -------------------------------------------------------------------------
// 7. 콘텐츠보관함: 감상 전용 모달 (전체/회차별 불판 + 회차별 유튜브 링크·썸네일)
// -------------------------------------------------------------------------
function toggleMediaQuickLogForm() {
  const form = document.getElementById('mediaQuickLogForm');
  if (form) form.classList.toggle('hidden');
}

function onMediaQuickLogLinkInput(url) {
  const clean = String(url || '').trim();
  const coverHidden = document.getElementById('mediaLogCoverUrl');
  const prevBox = document.getElementById('mediaQuickLogThumbPreview');
  const prevImg = document.getElementById('mediaQuickLogThumbImg');
  const updateWrap = document.getElementById('mediaQuickLogUpdateCoverWrap');
  const statusEl = document.getElementById('mediaQuickLogFetchStatus');

  const ytThumb = extractYoutubeThumbnail(clean);
  if (!ytThumb) {
    clearTimeout(mediaQuickLogFetchTimer);
    window._mediaQuickLogLastAuthor = '';
    if (coverHidden) coverHidden.value = '';
    if (prevBox) prevBox.classList.add('hidden');
    if (updateWrap) updateWrap.classList.add('hidden');
    if (statusEl) { statusEl.className = 'hidden'; statusEl.innerText = ''; }
    return;
  }

  if (coverHidden) coverHidden.value = ytThumb;
  if (prevImg) prevImg.src = ytThumb;
  if (prevBox) prevBox.classList.remove('hidden');
  if (updateWrap) updateWrap.classList.remove('hidden');
  if (statusEl) {
    statusEl.className = 'text-[9px] text-stone-400';
    statusEl.innerText = '⏳ 회차 제목 불러오는 중...';
  }

  clearTimeout(mediaQuickLogFetchTimer);
  mediaQuickLogFetchTimer = setTimeout(async () => {
    const seq = ++window._mediaQuickLogFetchSeq;
    const meta = await fetchYoutubeOembedMeta(clean);
    if (seq !== window._mediaQuickLogFetchSeq) return;
    if (!meta) {
      if (statusEl) {
        statusEl.className = 'text-[9px] text-amber-700';
        statusEl.innerText = '⚠️ 썸네일만 불러왔어요. 회차 제목을 직접 입력해주세요!';
      }
      return;
    }
    window._mediaQuickLogLastAuthor = meta.author || '';
    const epInp = document.getElementById('mediaLogEpisode');
    if (meta.title && epInp && !epInp.value.trim()) {
      epInp.value = meta.title;
      if (statusEl) {
        statusEl.className = 'text-[9px] text-emerald-700';
        statusEl.innerText = '✅ 영상 제목 자동 입력 완료!';
      }
    } else if (statusEl) {
      statusEl.className = 'text-[9px] text-stone-400';
      statusEl.innerText = 'ℹ️ 기존 회차명 유지됨';
    }
  }, 400);
}

function openMediaViewModal(id) {
  const item = (window.mingleMediaList || []).find(m => String(m.id) === String(id));
  if (!item) return;

  subscribeMediaMetaSettings();
  window._mediaQuickLogLastAuthor = '';

  let modalEl = document.getElementById('modalMediaViewOnly');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalMediaViewOnly';
    document.body.appendChild(modalEl);
  }

  const statusBadges = {
    wish: '<span class="bg-stone-100 text-stone-600 border border-stone-200 text-[10px] px-2 py-0.5 rounded font-bold">👀 보고싶음</span>',
    watching: '<span class="bg-indigo-50 text-indigo-800 border border-indigo-200 text-[10px] px-2 py-0.5 rounded font-bold">▶️ 보는 중</span>',
    completed: '<span class="bg-amber-50 text-amber-900 border border-amber-200 text-[10px] px-2 py-0.5 rounded font-bold">🏆 완주</span>',
    stopped: '<span class="bg-rose-50 text-rose-800 border border-rose-200 text-[10px] px-2 py-0.5 rounded font-bold">⏸️ 보류·하차</span>'
  };
  const signalMap = {
    green: '<span class="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] px-1.5 py-0.5 rounded font-bold">🟢 강추</span>',
    yellow: '<span class="bg-amber-50 text-amber-800 border border-amber-200 text-[10px] px-1.5 py-0.5 rounded font-bold">🟡 무난</span>',
    red: '<span class="bg-rose-50 text-rose-800 border border-rose-200 text-[10px] px-1.5 py-0.5 rounded font-bold">🔴 비추</span>',
    none: ''
  };

  const rewatchTag = item.rewatch === 'ongoing'
    ? `<span class="bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded text-[10px] font-bold">🔄 상시 시청</span>`
    : (parseInt(item.rewatch, 10) >= 2
      ? `<span class="bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded text-[10px] font-bold">🔁${parseInt(item.rewatch, 10)}회차</span>`
      : '');

  const fullDocId = typeof getLiveThreadDocId === 'function' ? getLiveThreadDocId('media', item.id, 'all') : '';
  const fullCnt = typeof getLiveThreadComments === 'function' ? getLiveThreadComments('media', item.id, 'all').length : 0;

  const logs = item.logs || [];
  const logsHtml = logs.length > 0 ? logs.map((l, idx) => {
    const scopeKey = l.id ? String(l.id) : '';
    const logDocId = (scopeKey && typeof getLiveThreadDocId === 'function') ? getLiveThreadDocId('media', item.id, scopeKey) : '';
    const logCnt = (scopeKey && typeof getLiveThreadComments === 'function') ? getLiveThreadComments('media', item.id, scopeKey).length : 0;
    const epHref = safeMediaHref(l.linkUrl);
    const epCover = formatMediaCoverUrl(l.cover || extractYoutubeThumbnail(l.linkUrl || ''));
    return `
      <div class="p-2.5 bg-white rounded-xl border border-indigo-100/80 space-y-1.5">
        <div class="flex items-center justify-between gap-1 text-[10px]">
          <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span class="font-mono text-stone-400 shrink-0">${escapeMediaHtml(l.date)}</span>
            <span class="font-bold text-indigo-800 bg-indigo-50 px-1.5 py-0.2 rounded break-words">${escapeMediaHtml(l.episode)}</span>
            ${l.timeRange ? `<span class="text-stone-400 font-mono">⏱️ ${escapeMediaHtml(l.timeRange)}</span>` : ''}
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" onclick="openMediaLiveThreadForLog('${escapeMediaJs(item.id)}', ${idx})" class="bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 px-1.5 py-0.5 rounded-md text-[9px] font-bold transition">
              🔥 불판<span ${logDocId ? `data-lt-count-doc="${escapeMediaHtml(logDocId)}" data-lt-mode="chip"` : ''}>${logCnt > 0 ? `(${logCnt})` : ''}</span>
            </button>
            <button type="button" onclick="deleteMediaEpisodeLog('${escapeMediaJs(item.id)}', ${idx})" class="text-stone-300 hover:text-rose-500 text-xs px-0.5">✕</button>
          </div>
        </div>
        ${(epCover || epHref) ? `
          <div class="flex items-center gap-2 bg-stone-50 border border-stone-200/70 rounded-lg p-1.5">
            ${epCover ? `<img src="${escapeMediaHtml(epCover)}" class="w-20 aspect-video object-cover rounded border border-stone-200 shrink-0" onerror="this.style.display='none'">` : ''}
            ${epHref ? `<a href="${escapeMediaHtml(epHref)}" target="_blank" rel="noopener noreferrer" class="text-[10px] font-bold text-indigo-700 hover:underline truncate flex-1">🔗 영상 보기 ↗</a>` : ''}
          </div>
        ` : ''}
        ${l.note ? `<p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap">${escapeMediaHtml(l.note)}</p>` : ''}
      </div>
    `;
  }).join('') : '<p class="text-[11px] text-stone-400 py-3 text-center">아직 기록된 회차별 감상이 없어요 🎬</p>';

  const ratingVal = canRateMediaItem(item) ? (parseFloat(item.rating) || 0) : 0;
  const isYt = isYoutubeMedia(item);
  const coverSrc = formatMediaCoverUrl(item.cover);
  const mainHref = safeMediaHref(item.linkUrl);
  const tags = getMediaItemTags(item);

  const headerHtml = isYt ? `
      <div class="pt-8 pb-3 border-b border-stone-100 space-y-2.5">
        ${coverSrc ? `
          <div class="w-full aspect-video rounded-xl border border-stone-200 shadow-xs overflow-hidden bg-stone-100">
            <img src="${escapeMediaHtml(coverSrc)}" class="w-full h-full object-cover">
          </div>
        ` : ''}
        <div class="space-y-1.5">
          <div class="flex flex-wrap gap-1">
            ${statusBadges[item.status] || ''}
            ${signalMap[item.signal] || ''}
            <span class="bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded text-[10px] font-medium">${escapeMediaHtml(item.category)}</span>
            <span class="bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded text-[10px] font-bold">${escapeMediaHtml(item.platform)}</span>
            ${item.channel ? `<span class="bg-white text-rose-700 border border-rose-200 px-1.5 py-0.5 rounded text-[10px] font-bold">${escapeMediaHtml(item.channel)}</span>` : ''}
            ${rewatchTag}
          </div>
          <h4 class="font-bold text-sm text-stone-800 leading-snug break-words">${escapeMediaHtml(item.title)}</h4>
          <div class="flex items-center justify-between pt-0.5">
            <div>${ratingVal > 0 ? `<span class="text-[11px] text-amber-500 font-bold">${getRatingStars(ratingVal)} <span class="text-stone-400">${ratingVal.toFixed(1)}</span></span>` : ''}</div>
            ${mainHref ? `<a href="${escapeMediaHtml(mainHref)}" target="_blank" rel="noopener noreferrer" class="inline-block text-[10px] bg-stone-800 text-white px-2.5 py-1 rounded-lg font-bold hover:bg-stone-900">🔗 보러가기 ↗</a>` : ''}
          </div>
        </div>
      </div>
  ` : `
      <div class="flex gap-3.5 items-start pt-8 pb-3 border-b border-stone-100">
        <div class="w-20 h-28 rounded-lg border border-stone-200 shadow-sm shrink-0 overflow-hidden bg-stone-100 flex items-center justify-center">
          ${coverSrc ? `<img src="${escapeMediaHtml(coverSrc)}" class="w-full h-full object-cover">` : `<span class="text-2xl">🎬</span>`}
        </div>
        <div class="flex-1 space-y-1.5 min-w-0">
          <div class="flex flex-wrap gap-1">
            ${statusBadges[item.status] || ''}
            ${signalMap[item.signal] || ''}
          </div>
          <h4 class="font-bold text-sm text-stone-800 leading-snug break-words">${escapeMediaHtml(item.title)}</h4>
          <div class="flex items-center gap-1 flex-wrap text-[10px] text-stone-500">
            <span class="bg-stone-100 px-1.5 py-0.5 rounded font-medium">${escapeMediaHtml(item.category)}</span>
            <span class="bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-bold">${escapeMediaHtml(item.platform)}</span>
            ${item.channel ? `<span class="bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded font-bold">${escapeMediaHtml(item.channel)}</span>` : ''}
            ${rewatchTag}
          </div>
          ${ratingVal > 0 ? `<div class="text-[11px] text-amber-500 font-bold">${getRatingStars(ratingVal)} <span class="text-stone-400">${ratingVal.toFixed(1)}</span></div>` : ''}
          ${mainHref ? `<a href="${escapeMediaHtml(mainHref)}" target="_blank" rel="noopener noreferrer" class="inline-block text-[10px] bg-stone-800 text-white px-2.5 py-1 rounded-lg font-bold mt-1 hover:bg-stone-900">🔗 보러가기 ↗</a>` : ''}
        </div>
      </div>
  `;

  modalEl.className = 'fixed inset-0 z-[80] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-sm w-full shadow-xl max-h-[88vh] overflow-y-auto no-scrollbar flex flex-col relative space-y-3.5">
      <div class="absolute top-4 right-4 flex gap-1.5">
        <button type="button" onclick="openMediaEditFromView('${escapeMediaJs(item.id)}')" class="bg-stone-100 hover:bg-stone-200 text-stone-600 px-2 py-1.5 rounded-lg text-[10px] font-bold transition">✏️ 수정</button>
        <button type="button" onclick="document.getElementById('modalMediaViewOnly').classList.add('hidden')" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1.5 rounded-lg text-[10px] font-bold transition">✕ 닫기</button>
      </div>

      ${headerHtml}

      <!-- 🔥 작품 전체 나홀로 불판 버튼 -->
      <button type="button" onclick="openMediaLiveThreadAll('${escapeMediaJs(item.id)}')" class="w-full py-2 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-800 flex items-center justify-between text-[11px] font-bold transition shadow-2xs">
        <span>🔥 이 작품의 나홀로 불판</span>
        <span data-lt-count-doc="${escapeMediaHtml(fullDocId)}" data-lt-mode="full" class="text-[10px] bg-white text-orange-700 border border-orange-200 px-2 py-0.5 rounded-full font-mono">${fullCnt > 0 ? `${fullCnt}개` : '시작하기'}</span>
      </button>

      ${item.wishMemo || tags.length > 0 || item.review ? `
        <div class="bg-stone-50 border border-stone-100 p-3 rounded-xl space-y-2 text-xs">
          ${item.wishMemo ? `<p class="text-[11px] text-stone-600 font-medium">💡 ${escapeMediaHtml(item.wishMemo)}</p>` : ''}
          ${tags.length > 0 ? `
            <div class="flex flex-wrap gap-1.5">
              ${tags.map(t => `<button type="button" onclick="filterMediaByTag('${escapeMediaJs(t)}')" class="text-[10px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 px-2 py-0.5 rounded-full font-bold transition">#${escapeMediaHtml(t)}</button>`).join('')}
            </div>
          ` : ''}
          ${item.review ? `<p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap pt-1.5 border-t border-stone-200/60">${escapeMediaHtml(item.review)}</p>` : ''}
        </div>
      ` : ''}

      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <h4 class="text-[11px] font-bold text-stone-600">📜 회차별 감상 기록 (${logs.length}건)</h4>
          <button type="button" onclick="toggleMediaQuickLogForm()" class="text-[10px] bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1 rounded-lg font-bold shadow-2xs transition">+ 회차 추가</button>
        </div>

        <div id="mediaQuickLogForm" class="hidden bg-indigo-50/60 border border-indigo-100 p-3 rounded-xl space-y-2 text-xs">
          <div class="grid grid-cols-2 gap-1.5">
            <input type="date" id="mediaLogDate" value="${currentDate}" class="bg-white border border-indigo-200/80 rounded-lg px-2 py-1 text-[11px]">
            <input type="text" id="mediaLogEpisode" placeholder="회차/영상 제목 (예: 731화)" class="bg-white border border-indigo-200/80 rounded-lg px-2 py-1 text-[11px]">
          </div>
          <div class="space-y-1">
            <input type="url" id="mediaLogLinkUrl" oninput="onMediaQuickLogLinkInput(this.value)" placeholder="회차 영상 링크 (선택 · 유튜브 제목·썸네일 자동)" class="w-full bg-white border border-indigo-200/80 rounded-lg px-2 py-1 text-[11px]">
            <input type="hidden" id="mediaLogCoverUrl" value="">
            <p id="mediaQuickLogFetchStatus" class="hidden"></p>
            <div id="mediaQuickLogThumbPreview" class="hidden flex items-center gap-2 bg-white border border-indigo-100 rounded-lg p-1.5">
              <img id="mediaQuickLogThumbImg" src="" alt="회차 썸네일 미리보기" class="w-20 aspect-video object-cover rounded border border-stone-200 shrink-0">
              <label id="mediaQuickLogUpdateCoverWrap" class="hidden flex items-center gap-1.5 text-[10px] text-indigo-900 font-medium cursor-pointer">
                <input type="checkbox" id="mediaQuickLogUpdateMainCover" class="rounded accent-indigo-600 w-3 h-3">
                <span>대표 썸네일·링크도 이 회차로 교체</span>
              </label>
            </div>
          </div>
          <div class="flex items-center gap-1.5 text-[10px] text-stone-500">
            <span>⏱️ 시청시간(선택):</span>
            <input type="text" id="mediaLogStartTime" maxlength="5" placeholder="21:00" onkeyup="formatSmartTimeInput(this)" class="w-12 bg-white border border-indigo-200/80 rounded-lg px-1 py-1 text-center font-mono text-[11px]">
            <span>~</span>
            <input type="text" id="mediaLogEndTime" maxlength="5" placeholder="22:00" onkeyup="formatSmartTimeInput(this)" class="w-12 bg-white border border-indigo-200/80 rounded-lg px-1 py-1 text-center font-mono text-[11px]">
          </div>
          <textarea id="mediaLogNote" rows="2" placeholder="이번 회차 감상 메모..." class="w-full bg-white border border-indigo-200/80 rounded-lg p-2 text-[11px] resize-none focus:outline-none"></textarea>
          <button type="button" onclick="addMediaEpisodeLog('${escapeMediaJs(item.id)}')" class="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] rounded-lg shadow-2xs transition">
            + 감상 로그 저장하기
          </button>
        </div>

        <div class="space-y-1.5 max-h-52 overflow-y-auto pr-0.5">${logsHtml}</div>
      </div>
    </div>
  `;
  modalEl.classList.remove('hidden');
}

function openMediaEditFromView(id) {
  document.getElementById('modalMediaViewOnly')?.classList.add('hidden');
  openMediaModal(id);
}

async function addMediaEpisodeLog(mediaId) {
  const items = [...(window.mingleMediaList || [])];
  const idx = items.findIndex(m => String(m.id) === String(mediaId));
  if (idx === -1) return;

  const logDate = document.getElementById('mediaLogDate').value || currentDate;
  const episode = document.getElementById('mediaLogEpisode').value.trim();
  const linkUrl = document.getElementById('mediaLogLinkUrl')?.value.trim() || '';
  let cover = document.getElementById('mediaLogCoverUrl')?.value.trim() || '';
  if (!cover && linkUrl) cover = extractYoutubeThumbnail(linkUrl);
  const updateMainCover = !!document.getElementById('mediaQuickLogUpdateMainCover')?.checked;

  const startTime = document.getElementById('mediaLogStartTime').value.trim();
  const endTime = document.getElementById('mediaLogEndTime').value.trim();
  const note = document.getElementById('mediaLogNote').value.trim();

  if (!episode && !note && !linkUrl) {
    alert('회차(또는 영상 제목), 링크, 메모 중 하나는 입력해주세요!');
    return;
  }

  const timeRange = (startTime && endTime) ? `${startTime}~${endTime}` : '';
  const logId = 'log_' + Date.now();
  const newLog = {
    id: logId,
    date: logDate,
    episode: episode || '감상',
    timeRange,
    note,
    linkUrl,
    cover
  };

  if (!Array.isArray(items[idx].logs)) items[idx].logs = [];
  items[idx].logs.unshift(newLog);
  if (items[idx].status === 'wish') items[idx].status = 'watching';

  if (updateMainCover && cover) {
    items[idx].cover = cover;
    if (linkUrl) items[idx].linkUrl = linkUrl;
  }
  if (!items[idx].channel && window._mediaQuickLogLastAuthor && isYoutubeMedia(items[idx])) {
    items[idx].channel = window._mediaQuickLogLastAuthor;
  }

  saveMediaListToFirebase(items);

  await syncActivityAcrossApp({
    logId,
    date: logDate,
    category: 'media',
    itemId: items[idx].id,
    title: items[idx].title,
    amount: episode || '감상',
    note,
    startTime,
    endTime
  });

  openMediaViewModal(mediaId);
}

function deleteMediaEpisodeLog(mediaId, logIdx) {
  const items = [...(window.mingleMediaList || [])];
  const idx = items.findIndex(m => String(m.id) === String(mediaId));
  if (idx === -1 || !Array.isArray(items[idx].logs)) return;

  const targetLog = items[idx].logs[logIdx];
  const threadCnt = (targetLog && targetLog.id && typeof getLiveThreadComments === 'function')
    ? getLiveThreadComments('media', mediaId, targetLog.id).length
    : 0;
  const msg = threadCnt > 0
    ? `이 감상 기록을 삭제할까요?\n(연결된 불판 댓글 ${threadCnt}개도 함께 삭제돼요.)`
    : '이 감상 기록을 삭제할까요?';
  if (!confirm(msg)) return;

  const removed = items[idx].logs.splice(logIdx, 1)[0];
  saveMediaListToFirebase(items);

  if (removed && removed.id) {
    if (removed.date) removeActivityLogFromFirebase(removed.date, removed.id);
    if (db && typeof getLiveThreadDocId === 'function') {
      const docId = getLiveThreadDocId('media', mediaId, removed.id);
      if (window.mingleLiveThreadsCache && window.mingleLiveThreadsCache[docId]) {
        delete window.mingleLiveThreadsCache[docId];
        db.collection('mingle_live_threads').doc(docId).delete().catch(console.error);
      }
    }
  }
  openMediaViewModal(mediaId);
}

// -------------------------------------------------------------------------
// 8. 오늘 페이지 통합 위젯 (독서 · 뜨개 · 콘텐츠) & 서랍/달력/타임테이블 동기화
// -------------------------------------------------------------------------
function setTodayLogCategory(cat) {
  todayLogCategory = cat;
  ['book', 'knit', 'media'].forEach(c => {
    const btn = document.getElementById(`todayLogTab_${c}`);
    if (!btn) return;
    if (c === cat) {
      const colorMap = { book: 'text-emerald-800', knit: 'text-rose-800', media: 'text-indigo-800' };
      btn.className = `py-1.5 rounded-lg bg-white ${colorMap[c]} shadow-2xs transition`;
    } else {
      btn.className = 'py-1.5 rounded-lg text-stone-500 hover:text-stone-700 transition';
    }
  });

  const amtInput = document.getElementById('todayLogAmountInput');
  if (amtInput) {
    if (cat === 'book') amtInput.placeholder = '분량 (예: p.12~45)';
    else if (cat === 'knit') amtInput.placeholder = '진행량 (예: 소매 10단)';
    else amtInput.placeholder = '회차/분량 (예: 3화 시청)';
  }

  refreshTodayLogTargetOptions();
}

function refreshTodayLogTargetOptions() {
  const select = document.getElementById('todayLogTargetSelect');
  if (!select) return;

  let optionsHtml = '<option value="__custom__">✏️ 작품/책 직접 입력...</option>';

  if (todayLogCategory === 'book') {
    const books = window.mingleBooksCache || [];
    const sorted = [...books].sort((a, b) => (a.status === 'reading' ? -1 : 1));
    sorted.forEach(b => {
      optionsHtml += `<option value="${b.id}">📖 ${b.title}</option>`;
    });
  } else if (todayLogCategory === 'knit') {
    const knits = window.mingleKnitsCache || [];
    const sorted = [...knits].sort((a, b) => ((a.status || '').includes('뜨는 중') ? -1 : 1));
    sorted.forEach(k => {
      optionsHtml += `<option value="${k.id}">🧶 ${k.title}</option>`;
    });
  } else if (todayLogCategory === 'media') {
    const medias = window.mingleMediaList || [];
    const sorted = [...medias].sort((a, b) => (a.status === 'watching' ? -1 : 1));
    sorted.forEach(m => {
      optionsHtml += `<option value="${m.id}">📺 ${m.title}</option>`;
    });
  }

  select.innerHTML = optionsHtml;
  onTodayLogTargetChange(select.value);
}

function onTodayLogTargetChange(val) {
  const customInput = document.getElementById('todayLogCustomTitle');
  if (!customInput) return;
  if (val === '__custom__' || !val) {
    customInput.classList.remove('hidden');
  } else {
    customInput.classList.add('hidden');
  }
}

async function saveTodayActivityLog() {
  const select = document.getElementById('todayLogTargetSelect');
  const customTitleEl = document.getElementById('todayLogCustomTitle');
  const amountEl = document.getElementById('todayLogAmountInput');
  const memoEl = document.getElementById('todayLogMemoInput');
  const startEl = document.getElementById('todayLogStartTime');
  const endEl = document.getElementById('todayLogEndTime');

  const selectedId = select ? select.value : '__custom__';
  let title = '';
  let itemId = selectedId !== '__custom__' ? selectedId : '';

  if (selectedId === '__custom__') {
    title = customTitleEl ? customTitleEl.value.trim() : '';
  } else {
    if (todayLogCategory === 'book') {
      const b = (window.mingleBooksCache || []).find(x => String(x.id) === String(selectedId));
      title = b ? b.title : '';
    } else if (todayLogCategory === 'knit') {
      const k = (window.mingleKnitsCache || []).find(x => String(x.id) === String(selectedId));
      title = k ? k.title : '';
    } else if (todayLogCategory === 'media') {
      const m = (window.mingleMediaList || []).find(x => String(x.id) === String(selectedId));
      title = m ? m.title : '';
    }
  }

  const amount = amountEl ? amountEl.value.trim() : '';
  const note = memoEl ? memoEl.value.trim() : '';
  const startTime = startEl ? startEl.value.trim() : '';
  const endTime = endEl ? endEl.value.trim() : '';

  if (!title) {
    alert('작품명이나 책 제목을 선택 또는 입력해주세요!');
    return;
  }
  if (!amount && !note) {
    alert('오늘 진행한 분량이나 짧은 메모를 입력해주세요!');
    return;
  }

  const logId = 'log_' + Date.now();
  const timeRange = (startTime && endTime) ? `${startTime}~${endTime}` : '';

  // 1) 서랍 원본 아이템에도 히스토리/로그 함께 저장!
  if (itemId && db) {
    if (todayLogCategory === 'book') {
      const books = [...(window.mingleBooksCache || [])];
      const bIdx = books.findIndex(b => String(b.id) === String(itemId));
      if (bIdx !== -1) {
        if (!Array.isArray(books[bIdx].history)) books[bIdx].history = [];
        books[bIdx].history.unshift({ id: logId, date: currentDate, amount, note });
        saveBooksMaster(books);
      }
    } else if (todayLogCategory === 'knit') {
      const knits = [...(window.mingleKnitsCache || [])];
      const kIdx = knits.findIndex(k => String(k.id) === String(itemId));
      if (kIdx !== -1) {
        const prevMemo = knits[kIdx].memo || '';
        const newLine = `[${currentDate}] ${amount}${note ? ' - ' + note : ''}`;
        const updatedMemo = prevMemo ? `${newLine}\n${prevMemo}` : newLine;
        db.collection('knitting_showroom').doc(String(itemId)).set({ memo: updatedMemo }, { merge: true }).catch(console.error);
      }
    } else if (todayLogCategory === 'media') {
      const medias = [...(window.mingleMediaList || [])];
      const mIdx = medias.findIndex(m => String(m.id) === String(itemId));
      if (mIdx !== -1) {
        if (!Array.isArray(medias[mIdx].logs)) medias[mIdx].logs = [];
        medias[mIdx].logs.unshift({ id: logId, date: currentDate, episode: amount || '감상', timeRange, note });
        if (medias[mIdx].status === 'wish') medias[mIdx].status = 'watching';
        saveMediaListToFirebase(medias);
      }
    }
  }

  // 2) 오늘 활동 로그 + 달력 스탬프 + 타임테이블 동기화
  await syncActivityAcrossApp({
    logId,
    date: currentDate,
    category: todayLogCategory,
    itemId,
    title,
    amount,
    note,
    startTime,
    endTime
  });

  if (customTitleEl) customTitleEl.value = '';
  if (amountEl) amountEl.value = '';
  if (memoEl) memoEl.value = '';
  if (startEl) startEl.value = '';
  if (endEl) endEl.value = '';
}

async function syncActivityAcrossApp({ logId, date, category, itemId, title, amount, note, startTime, endTime }) {
  if (!db) return;
  const timeRange = (startTime && endTime) ? `${startTime}~${endTime}` : '';

  // A. Firebase activity_logs/{date} 저장
  const logDocRef = db.collection('activity_logs').doc(date);
  const logSnap = await logDocRef.get();
  const existingLogs = logSnap.exists ? (logSnap.data().logs || []) : [];
  existingLogs.unshift({
    id: logId,
    date,
    category,
    itemId: itemId || '',
    title,
    amount,
    note,
    timeRange
  });
  await logDocRef.set({ logs: existingLogs }, { merge: true });

  // B. Firebase diary_days/{date} 달력 스탬프 플래그 & 타임테이블 블록 반영
  const dayDocRef = db.collection('diary_days').doc(date);
  const daySnap = await dayDocRef.get();
  const dayData = daySnap.exists ? (daySnap.data() || {}) : {};
  const timetable = dayData.timetable || {};

  if (startTime && endTime && startTime.includes(':') && endTime.includes(':')) {
    const [sh, sm] = startTime.split(':').map(Number);
    const [eh, em] = endTime.split(':').map(Number);
    const startTotal = sh * 60 + sm;
    const endTotal = eh * 60 + em;
    const blockLabel = `${title}${amount ? ` (${amount})` : ''}`;

    if (endTotal > startTotal) {
      for (let m = startTotal; m < endTotal; m += 10) {
        const h = Math.floor(m / 60);
        const b = Math.floor((m % 60) / 10);
        if (h >= 7 && h <= 24) {
          const hStr = String(h).padStart(2, '0');
          timetable[`${hStr}_${b}`] = { text: blockLabel, category: 'hobby' };
          if (date === currentDate && typeof setBlockData === 'function') {
            setBlockData(hStr, b, blockLabel, 'hobby');
          }
        }
      }
    }
  }

  const stampFlags = {};
  if (category === 'book') stampFlags.hasBookLog = true;
  if (category === 'knit') stampFlags.hasKnitLog = true;
  if (category === 'media') stampFlags.hasMediaLog = true;

  await dayDocRef.set({
    ...stampFlags,
    timetable
  }, { merge: true });

  if (date === currentDate && typeof timetableViewMode !== 'undefined' && timetableViewMode === 'timeline' && typeof renderVerticalTimeline === 'function') {
    renderVerticalTimeline();
  }
}

async function removeActivityLogFromFirebase(dateStr, logId) {
  if (!db) return;
  const logDocRef = db.collection('activity_logs').doc(dateStr);
  const snap = await logDocRef.get();
  if (!snap.exists) return;
  const logs = (snap.data().logs || []).filter(l => String(l.id) !== String(logId));
  await logDocRef.set({ logs }, { merge: true });

  const hasBook = logs.some(l => l.category === 'book');
  const hasKnit = logs.some(l => l.category === 'knit');
  const hasMedia = logs.some(l => l.category === 'media');

  await db.collection('diary_days').doc(dateStr).set({
    hasBookLog: hasBook,
    hasKnitLog: hasKnit,
    hasMediaLog: hasMedia
  }, { merge: true });
}

function renderTodayActivityLogs() {
  const container = document.getElementById('todayActivityLogList');
  if (!container) return;

  const logs = window.mingleTodayLogs || [];
  if (logs.length === 0) {
    container.innerHTML = `<p class="text-[11px] text-stone-300 py-2 text-center">오늘 남긴 독서·뜨개·감상 기록이 없어요 ✨</p>`;
    return;
  }

  const catMeta = {
    book: { icon: '📖', badge: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    knit: { icon: '🧶', badge: 'bg-rose-50 text-rose-800 border-rose-200' },
    media: { icon: '📺', badge: 'bg-indigo-50 text-indigo-800 border-indigo-200' }
  };

  container.innerHTML = logs.map(l => {
    const meta = catMeta[l.category] || catMeta.book;
    return `
      <div class="p-2 rounded-xl bg-stone-50 border border-stone-100 flex items-center justify-between text-xs">
        <div class="min-w-0 flex-1 pr-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span>${meta.icon}</span>
            <span class="font-bold text-stone-800 truncate">${l.title}</span>
            ${l.amount ? `<span class="text-[10px] px-1.5 py-0.2 rounded border font-bold ${meta.badge}">${l.amount}</span>` : ''}
            ${l.timeRange ? `<span class="text-[9px] text-stone-400 font-mono">⏱️${l.timeRange}</span>` : ''}
          </div>
          ${l.note ? `<p class="text-[10px] text-stone-500 mt-0.5 truncate">${l.note}</p>` : ''}
        </div>
        <button type="button" onclick="removeActivityLogFromFirebase('${currentDate}', '${l.id}')" class="text-stone-300 hover:text-rose-500 text-xs px-1 shrink-0">✕</button>
      </div>
    `;
  }).join('');
}

// -------------------------------------------------------------------------
// 9. 달력 타일 스탬프 확장 (📖 독서 · 🧶 뜨개 · 🎬 콘텐츠 통합 표시)
// -------------------------------------------------------------------------
const _origRenderCalendarMedia = typeof renderCalendar === 'function' ? renderCalendar : null;
renderCalendar = function() {
  if (_origRenderCalendarMedia) _origRenderCalendarMedia();

  const grid = document.getElementById('calendarGrid');
  if (!grid) return;

  const cells = grid.querySelectorAll('div[onclick^="selectDateFromCal"]');
  cells.forEach(cell => {
    const onclickAttr = cell.getAttribute('onclick') || '';
    const match = onclickAttr.match(/selectDateFromCal\('([^']+)'\)/);
    if (!match) return;
    const dateKey = match[1];
    const rec = window.mingleCalDaysCache[dateKey];
    if (!rec) return;

    const bottomBar = cell.querySelector('div:last-child span:first-child');
    if (!bottomBar) return;

    let icons = bottomBar.innerHTML || '';
    if (rec.hasKnitLog && !icons.includes('🧶')) icons += '🧶';
    if (rec.hasBookLog && !icons.includes('📖')) icons += '📖';
    if (rec.hasMediaLog && !icons.includes('🎬')) icons += '🎬';
    bottomBar.innerHTML = icons;
  });
};

// -------------------------------------------------------------------------
// 9. 독서 책장 & 콘텐츠 보관함: 인터랙티브 연말/월별/명예의 전당 & 인스타 피드 결산 저장
// -------------------------------------------------------------------------
let currentStatsDomain = 'book';
let currentStatsMode = 'year';
let currentStatsYear = '';
let currentStatsYearTab = 'stack';

function openStatsSummaryModal(domain, mode = 'year') {
  currentStatsDomain = domain;
  currentStatsMode = mode;
  currentStatsYear = currentDate.slice(0, 4);
  currentStatsYearTab = 'stack';

  let modalEl = document.getElementById('modalStatsSummary');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'modalStatsSummary';
    document.body.appendChild(modalEl);
  }
  renderStatsSummaryModal();
  modalEl.classList.remove('hidden');
}

function setStatsModalYear(yr) {
  currentStatsYear = yr;
  renderStatsSummaryModal();
}

function setStatsModalYearTab(tab) {
  currentStatsYearTab = tab;
  renderStatsSummaryModal();
}

function openItemFromStats(domain, id) {
  document.getElementById('modalStatsSummary')?.classList.add('hidden');
  if (domain === 'book') {
    openBookViewModal(id);
  } else {
    openMediaViewModal(id);
  }
}

function renderStatsSummaryModal() {
  const modalEl = document.getElementById('modalStatsSummary');
  if (!modalEl) return;

  const isBook = currentStatsDomain === 'book';
  const rawList = isBook ? getBooksMaster() : (window.mingleMediaList || []);
  const unit = isBook ? '권' : '편';
  const accentBtn = isBook ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white';
  const accentSoft = isBook ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-indigo-50 text-indigo-800 border-indigo-200';

  const thisYear = currentDate.slice(0, 4);
  const thisMonth = currentDate.slice(0, 7);

  const yearSet = new Set([thisYear]);
  rawList.forEach(item => {
    if (isBook) {
      if (item.status === 'completed' && item.endDate && item.endDate.length >= 4) {
        yearSet.add(item.endDate.slice(0, 4));
      }
    } else {
      if (item.endDate && item.endDate.length >= 4) yearSet.add(item.endDate.slice(0, 4));
      if (item.startDate && item.startDate.length >= 4) yearSet.add(item.startDate.slice(0, 4));
    }
  });
  const years = Array.from(yearSet).sort((a, b) => b.localeCompare(a));
  if (!years.includes(currentStatsYear)) currentStatsYear = years[0] || thisYear;

  const missingEndDateBooks = isBook
    ? rawList.filter(item => item.status === 'completed' && !String(item.endDate || '').trim()).length
    : 0;
  const missingNoticeHtml = (isBook && missingEndDateBooks > 0)
    ? `<p class="text-[10px] text-stone-400 text-center pt-1">※ 완독일 미입력 도서 ${missingEndDateBooks}권은 집계에서 제외돼요</p>`
    : '';

  let headerTitle = '';
  let headerActionHtml = '';
  let bodyHtml = '';

  if (currentStatsMode === 'year') {
    headerTitle = isBook ? '📚 연간 독서 결산' : '📺 연간 감상 결산';
    headerActionHtml = `
      <button type="button" id="btnExportAnnualFeed" onclick="exportAnnualStatsImages()" class="${isBook ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border-indigo-200'} border px-2 py-1 rounded-lg text-[10px] font-bold transition">
        📸 피드 저장
      </button>
    `;

    const yearCompleted = rawList.filter(item => {
      if (item.status !== 'completed') return false;
      if (isBook) return Boolean(item.endDate && String(item.endDate).startsWith(currentStatsYear));
      const refDate = item.endDate || item.startDate || thisYear;
      return String(refDate).startsWith(currentStatsYear);
    }).sort((a, b) => (a.endDate || a.startDate || '').localeCompare(b.endDate || b.startDate || ''));

    let funSummary = '';
    if (isBook) {
      const totalPages = yearCompleted.reduce((sum, b) => sum + (parseInt(b.totalPage, 10) || 0), 0);
      const breadCount = (totalPages / 600).toFixed(1);
      funSummary = totalPages > 0
        ? `총 <b>${totalPages.toLocaleString()}p</b> · 식빵 약 <b>${breadCount}봉지</b> 높이 🍞`
        : `올해 완독한 책 <b>${yearCompleted.length}권</b>이 차곡차곡 쌓였어요 📚`;
    } else {
      funSummary = `올해 완주한 작품 <b>${yearCompleted.length}편</b> · 팝콘 <b>${yearCompleted.length}통</b> 클리어 🍿`;
    }

    const spinePalettes = isBook
      ? [
          'bg-emerald-100/90 border-emerald-200 text-emerald-950',
          'bg-amber-100/90 border-amber-200 text-amber-950',
          'bg-rose-100/90 border-rose-200 text-rose-950',
          'bg-teal-100/90 border-teal-200 text-teal-950',
          'bg-orange-100/90 border-orange-200 text-orange-950'
        ]
      : [
          'bg-indigo-100/90 border-indigo-200 text-indigo-950',
          'bg-purple-100/90 border-purple-200 text-purple-950',
          'bg-sky-100/90 border-sky-200 text-sky-950',
          'bg-pink-100/90 border-pink-200 text-pink-950',
          'bg-amber-100/90 border-amber-200 text-amber-950'
        ];

    let tabContentHtml = '';
    if (yearCompleted.length === 0) {
      tabContentHtml = `
        <div class="bg-stone-50 rounded-xl p-8 text-center text-stone-400 text-xs border border-stone-200">
          <p>${currentStatsYear}년에 완독·완주한 기록이 아직 없어요 ✨</p>
        </div>
      `;
    } else if (currentStatsYearTab === 'stack') {
      const widths = ['w-[88%]', 'w-[95%]', 'w-[84%]', 'w-[92%]', 'w-[97%]', 'w-[86%]'];
      const stackHtml = yearCompleted.map((item, idx) => {
        const colorCls = spinePalettes[idx % spinePalettes.length];
        const wCls = widths[idx % widths.length];
        const pages = parseInt(item.totalPage, 10) || 0;
        const padCls = isBook && pages >= 450 ? 'py-3' : (isBook && pages >= 280 ? 'py-2.5' : 'py-2');
        const subBadge = isBook
          ? (pages > 0 ? `${pages}p` : (item.author || ''))
          : (item.category || '');

        return `
          <button type="button" onclick="openItemFromStats('${currentStatsDomain}', '${escapeBookJs(item.id)}')" class="${wCls} ${colorCls} ${padCls} px-3.5 rounded-xl border shadow-2xs flex items-center justify-between gap-2 text-left hover:scale-[1.01] transition">
            <span class="font-bold text-[11px] truncate">${escapeBookHtml(item.title)}</span>
            ${subBadge ? `<span class="text-[9px] opacity-70 font-mono shrink-0">${escapeBookHtml(subBadge)}</span>` : ''}
          </button>
        `;
      }).join('');

      tabContentHtml = `
        <div class="bg-stone-50/80 border border-stone-100 rounded-2xl p-4 flex flex-col items-center">
          <div class="text-center mb-3">
            <span class="inline-block bg-white border border-stone-200 rounded-full px-3 py-1 text-[11px] text-stone-700 shadow-2xs">${funSummary}</span>
            <div class="text-2xl mt-2">${isBook ? '🐱📚' : '🍿🎬'}</div>
          </div>
          <div class="w-full flex flex-col-reverse items-center gap-1 max-h-64 overflow-y-auto py-1">
            ${stackHtml}
          </div>
          <div class="w-full h-2 bg-stone-200 rounded-full mt-1.5"></div>
        </div>
      `;
    } else {
      const byMonth = {};
      yearCompleted.forEach(item => {
        const refDate = item.endDate || item.startDate || '';
        const m = refDate.length >= 7 ? refDate.slice(5, 7) : '기타';
        if (!byMonth[m]) byMonth[m] = [];
        byMonth[m].push(item);
      });

      const monthKeys = Object.keys(byMonth).sort((a, b) => b.localeCompare(a));
      tabContentHtml = `
        <div class="space-y-3 max-h-72 overflow-y-auto pr-0.5">
          ${monthKeys.map(m => {
            const list = byMonth[m];
            const mLabel = m === '기타' ? '날짜 미지정' : `${parseInt(m, 10)}월`;
            return `
              <div class="bg-stone-50 border border-stone-200/80 rounded-xl p-3 space-y-2">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-xs text-stone-800">🗓️ ${mLabel}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${accentSoft}">${list.length}${unit}</span>
                </div>
                <div class="space-y-1.5">
                  ${list.map(item => {
                    const coverSrc = isBook ? getBookCoverUrl(item) : formatMediaCoverUrl(item.cover);
                    const rVal = parseFloat(item.rating) || 0;
                    return `
                      <div onclick="openItemFromStats('${currentStatsDomain}', '${escapeBookJs(item.id)}')" class="bg-white p-2 rounded-lg border border-stone-200/80 flex items-center gap-2.5 cursor-pointer hover:border-stone-400 transition">
                        <div class="w-8 h-10 rounded bg-stone-100 border border-stone-200 overflow-hidden shrink-0 flex items-center justify-center">
                          ${coverSrc ? `<img src="${escapeBookHtml(coverSrc)}" referrerpolicy="no-referrer" class="w-full h-full object-cover">` : `<span class="text-xs">${isBook ? '📖' : '🎬'}</span>`}
                        </div>
                        <div class="flex-1 min-w-0">
                          <div class="font-bold text-[11px] text-stone-800 truncate">${escapeBookHtml(item.title)}</div>
                          <div class="text-[9px] text-stone-400 flex items-center gap-1.5">
                            <span>${escapeBookHtml(item.endDate || item.startDate || '')}</span>
                            ${rVal > 0 ? `<span class="text-amber-500 font-bold">⭐ ${rVal.toFixed(1)}</span>` : ''}
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    bodyHtml = `
      <div class="flex items-center justify-between gap-2">
        <select onchange="setStatsModalYear(this.value)" class="bg-stone-100 border border-stone-200 rounded-xl px-2.5 py-1 text-xs font-extrabold text-stone-800 cursor-pointer">
          ${years.map(y => {
            const cnt = rawList.filter(i => {
              if (i.status !== 'completed') return false;
              if (isBook) return Boolean(i.endDate && String(i.endDate).startsWith(y));
              return String(i.endDate || i.startDate || thisYear).startsWith(y);
            }).length;
            return `<option value="${y}" ${y === currentStatsYear ? 'selected' : ''}>${y}년 (${cnt}${unit})</option>`;
          }).join('')}
        </select>
        <div class="flex bg-stone-100 p-0.5 rounded-xl text-[11px]">
          <button type="button" onclick="setStatsModalYearTab('stack')" class="px-2.5 py-1 rounded-lg font-bold transition ${currentStatsYearTab === 'stack' ? accentBtn : 'text-stone-500'}">🧱 쌓아보기</button>
          <button type="button" onclick="setStatsModalYearTab('monthly')" class="px-2.5 py-1 rounded-lg font-bold transition ${currentStatsYearTab === 'monthly' ? accentBtn : 'text-stone-500'}">📅 월별 보기</button>
        </div>
      </div>
      ${tabContentHtml}
      ${missingNoticeHtml}
    `;
  } else if (currentStatsMode === 'month') {
    const mNum = parseInt(thisMonth.slice(5, 7), 10);

    const monthItems = rawList.filter(item => {
      if (isBook) {
        return item.status === 'completed' && Boolean(item.endDate && String(item.endDate).startsWith(thisMonth));
      }
      const logsArr = item.logs || [];
      const hasLogInMonth = logsArr.some(l => l.date && l.date.startsWith(thisMonth));
      const dateMatch = item.status !== 'wish' && ((item.endDate && item.endDate.startsWith(thisMonth)) || (item.startDate && item.startDate.startsWith(thisMonth)));
      return hasLogInMonth || dateMatch;
    });

    headerTitle = isBook
      ? `📖 ${mNum}월 완독 모아보기 (${monthItems.length}권)`
      : `🎬 ${mNum}월 감상 모아보기`;

    bodyHtml = monthItems.length === 0 ? `
      <div class="bg-stone-50 rounded-xl p-8 text-center text-stone-400 text-xs border border-stone-200">
        <p>${isBook ? `이번 달(${mNum}월)에 완독한 책이 아직 없어요 ✨` : `이번 달(${mNum}월)에 기록된 활동이 아직 없어요 ✨`}</p>
      </div>
      ${missingNoticeHtml}
    ` : `
      <div class="space-y-2 max-h-80 overflow-y-auto pr-0.5">
        ${monthItems.map(item => {
          const coverSrc = isBook ? getBookCoverUrl(item) : formatMediaCoverUrl(item.cover);
          const logsArr = isBook ? (item.history || []) : (item.logs || []);
          const monthLogs = logsArr.filter(l => l.date && l.date.startsWith(thisMonth));
          const isFin = isBook
            ? (item.status === 'completed' || item.status === 'stopped')
            : canRateMediaItem(item);
          const rVal = isFin ? (parseFloat(item.rating) || 0) : 0;

          return `
            <div onclick="openItemFromStats('${currentStatsDomain}', '${escapeBookJs(item.id)}')" class="p-2.5 bg-stone-50 hover:bg-white rounded-xl border border-stone-200 flex items-center gap-3 cursor-pointer transition">
              <div class="w-11 h-14 rounded-lg bg-white border border-stone-200 overflow-hidden shrink-0 flex items-center justify-center">
                ${coverSrc ? `<img src="${escapeBookHtml(coverSrc)}" referrerpolicy="no-referrer" class="w-full h-full object-cover">` : `<span>${isBook ? '📖' : '🎬'}</span>`}
              </div>
              <div class="flex-1 min-w-0 space-y-0.5">
                <div class="font-bold text-xs text-stone-800 truncate">${escapeBookHtml(item.title)}</div>
                <div class="text-[10px] text-stone-500">
                  ${isBook
                    ? `완독일: ${escapeBookHtml(item.endDate || '')}`
                    : (monthLogs.length > 0
                        ? `이번 달 ${monthLogs.length}회 기록 (${monthLogs.map(l => l.episode).filter(Boolean).join(', ')})`
                        : (item.endDate ? `완주: ${item.endDate}` : `시작일: ${item.startDate}`))}
                </div>
                ${rVal > 0 ? `<div class="text-[10px] text-amber-500 font-bold">${getRatingStars(rVal)} ${rVal.toFixed(1)}</div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
      ${missingNoticeHtml}
    `;
  } else {
    headerTitle = isBook ? '🏆 독서 명예의 전당 (별점순)' : '🏆 감상 명예의 전당 (별점순)';
    const ranked = rawList
      .filter(item => {
        const canRate = isBook
          ? (item.status === 'completed' || item.status === 'stopped')
          : canRateMediaItem(item);
        return canRate && parseFloat(item.rating) > 0;
      })
      .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));

    const medals = ['🥇', '🥈', '🥉'];
    bodyHtml = ranked.length === 0 ? `
      <div class="bg-stone-50 rounded-xl p-8 text-center text-stone-400 text-xs border border-stone-200">
        <p>완독·완주 후 별점을 매긴 작품이 아직 없어요 ⭐</p>
      </div>
    ` : `
      <div class="space-y-2 max-h-80 overflow-y-auto pr-0.5">
        ${ranked.map((item, idx) => {
          const coverSrc = isBook ? getBookCoverUrl(item) : formatMediaCoverUrl(item.cover);
          const rVal = parseFloat(item.rating) || 0;
          return `
            <div onclick="openItemFromStats('${currentStatsDomain}', '${escapeBookJs(item.id)}')" class="p-2.5 bg-stone-50 hover:bg-white rounded-xl border border-stone-200 flex items-center gap-2.5 cursor-pointer transition">
              <span class="w-5 text-center font-extrabold text-xs text-stone-500 shrink-0">${medals[idx] || (idx + 1)}</span>
              <div class="w-10 h-12 rounded-lg bg-white border border-stone-200 overflow-hidden shrink-0 flex items-center justify-center">
                ${coverSrc ? `<img src="${escapeBookHtml(coverSrc)}" referrerpolicy="no-referrer" class="w-full h-full object-cover">` : `<span>${isBook ? '📖' : '🎬'}</span>`}
              </div>
              <div class="flex-1 min-w-0">
                <div class="font-bold text-xs text-stone-800 truncate">${escapeBookHtml(item.title)}</div>
                <div class="text-[10px] text-amber-500 font-bold">${getRatingStars(rVal)} ${rVal.toFixed(1)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  modalEl.className = 'fixed inset-0 z-[85] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4';
  modalEl.innerHTML = `
    <div class="bg-white rounded-2xl p-5 max-w-sm w-full shadow-xl max-h-[88vh] overflow-y-auto no-scrollbar flex flex-col space-y-3.5">
      <div class="flex items-center justify-between gap-2 border-b border-stone-100 pb-2.5">
        <h3 class="text-xs font-extrabold text-stone-800">${headerTitle}</h3>
        <div class="flex items-center gap-1.5">
          ${headerActionHtml}
          <button type="button" onclick="document.getElementById('modalStatsSummary').classList.add('hidden')" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-[10px] font-bold transition">✕ 닫기</button>
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;
}
// 📸 인스타 피드용(4:5, 1080x1350) 연간 결산 다중 카드 이미지 생성기
function loadCorsSafeImageForCanvas(url) {
  return new Promise(resolve => {
    if (!url) {
      resolve(null);
      return;
    }
    const tryLoad = (src, isProxy) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      const timer = setTimeout(() => {
        img.onload = null;
        img.onerror = null;
        if (!isProxy) {
          tryLoad(`https://wsrv.nl/?url=${encodeURIComponent(url)}&w=500&output=jpg`, true);
        } else {
          resolve(null);
        }
      }, 4500);

      img.onload = () => {
        clearTimeout(timer);
        resolve(img);
      };
      img.onerror = () => {
        clearTimeout(timer);
        if (!isProxy) {
          tryLoad(`https://wsrv.nl/?url=${encodeURIComponent(url)}&w=500&output=jpg`, true);
        } else {
          resolve(null);
        }
      };
      img.src = src;
    };
    tryLoad(url, false);
  });
}

function drawRoundedRectCanvas(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function fitTextCanvas(ctx, text, maxWidth) {
  const str = String(text || '');
  if (ctx.measureText(str).width <= maxWidth) return str;
  let trimmed = str;
  while (trimmed.length > 0 && ctx.measureText(trimmed + '…').width > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed + '…';
}

window._annualGeneratedImages = [];

function downloadAnnualSingleImage(idx) {
  const item = (window._annualGeneratedImages || [])[idx];
  if (!item) return;
  const link = document.createElement('a');
  link.href = item.dataUrl;
  link.download = item.fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

async function exportAnnualStatsImages() {
  const isBook = currentStatsDomain === 'book';
  const rawList = isBook ? getBooksMaster() : (window.mingleMediaList || []);
  const thisYear = currentDate.slice(0, 4);
  const targetYear = currentStatsYear || thisYear;

  const yearCompleted = rawList.filter(item => {
    if (item.status !== 'completed') return false;
    if (isBook) return Boolean(item.endDate && String(item.endDate).startsWith(targetYear));
    const refDate = item.endDate || item.startDate || thisYear;
    return String(refDate).startsWith(targetYear);
  }).sort((a, b) => (a.endDate || a.startDate || '').localeCompare(b.endDate || b.startDate || ''));
      
  if (yearCompleted.length === 0) {
    alert(`${targetYear}년에 완독·완주한 기록이 아직 없어요!`);
    return;
  }

  const btn = document.getElementById('btnExportAnnualFeed');
  const origBtnHtml = btn ? btn.innerHTML : '';
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '⏳ 이미지 생성 중...';
  }

  try {
    const imgMap = {};
    await Promise.all(yearCompleted.map(async item => {
      const url = isBook ? getBookCoverUrl(item) : formatMediaCoverUrl(item.cover);
      imgMap[item.id] = await loadCorsSafeImageForCanvas(url);
    }));

    const byMonth = {};
    yearCompleted.forEach(item => {
      const refDate = item.endDate || item.startDate || '';
      const m = refDate.length >= 7 ? refDate.slice(5, 7) : '99';
      if (!byMonth[m]) byMonth[m] = [];
      byMonth[m].push(item);
    });
    const monthKeys = Object.keys(byMonth).sort((a, b) => a.localeCompare(b));

    const W = 1080;
    const H = 1350;
    const PAD_X = 64;
    const GAP_X = 22;
    const CARD_W = Math.floor((W - PAD_X * 2 - GAP_X * 2) / 3);
    const CARD_H = 342;
    const GAP_Y = 18;
    const MONTH_HDR_H = 52;
    const MAX_Y = 1245;

    const pages = [];
    let currentPage = { isFirst: true, blocks: [] };
    let cursorY = 308;

    monthKeys.forEach(mKey => {
      const itemsInMonth = byMonth[mKey];
      const monthTitle = mKey === '99' ? '날짜 미지정' : `${parseInt(mKey, 10)}월`;
      const unit = isBook ? '권' : '편';

      if (cursorY + MONTH_HDR_H + 12 + CARD_H > MAX_Y && currentPage.blocks.length > 0) {
        pages.push(currentPage);
        currentPage = { isFirst: false, blocks: [] };
        cursorY = 158;
      }

      currentPage.blocks.push({
        type: 'monthHeader',
        y: cursorY,
        label: `🗓️ ${monthTitle}`,
        countText: `${itemsInMonth.length}${unit}`
      });
      cursorY += MONTH_HDR_H + 12;

      for (let i = 0; i < itemsInMonth.length; i += 3) {
        if (cursorY + CARD_H > MAX_Y && currentPage.blocks.length > 0) {
          pages.push(currentPage);
          currentPage = { isFirst: false, blocks: [] };
          cursorY = 158;
        }
        currentPage.blocks.push({
          type: 'row',
          y: cursorY,
          items: itemsInMonth.slice(i, i + 3)
        });
        cursorY += CARD_H + GAP_Y;
      }
      cursorY += 10;
    });

    if (currentPage.blocks.length > 0) pages.push(currentPage);

    const totalCount = yearCompleted.length;
    const totalPages = isBook ? yearCompleted.reduce((s, b) => s + (parseInt(b.totalPage, 10) || 0), 0) : 0;
    const rated = yearCompleted.filter(i => parseFloat(i.rating) > 0);
    const avgStar = rated.length > 0
      ? (rated.reduce((s, c) => s + parseFloat(c.rating), 0) / rated.length).toFixed(1)
      : '0.0';

    const accentMain = isBook ? '#059669' : '#4F46E5';
    const accentSoft = isBook ? '#ECFDF5' : '#EEF2FF';
    const accentBorder = isBook ? '#A7F3D0' : '#C7D2FE';
    const pastelFallbacks = ['#D1FAE5', '#FEF3C7', '#FFE4E6', '#E0E7FF', '#CCFBF1', '#FFEDD5'];
    const fontBase = 'Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

    const generated = [];

    for (let pIdx = 0; pIdx < pages.length; pIdx++) {
      const page = pages[pIdx];
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#FAF8F5';
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = '#E7E5E4';
      ctx.lineWidth = 3;
      drawRoundedRectCanvas(ctx, 28, 28, W - 56, H - 56, 36);
      ctx.stroke();

      if (page.isFirst) {
        ctx.fillStyle = accentMain;
        ctx.font = `700 22px ${fontBase}`;
        ctx.fillText(`MINGLE LOG · ${targetYear} ${isBook ? 'READING' : 'MEDIA'} RECAP`, PAD_X, 98);

        ctx.fillStyle = '#1C1917';
        ctx.font = `800 50px ${fontBase}`;
        ctx.fillText(`${targetYear}년 연간 ${isBook ? '독서' : '감상'} 결산 ${isBook ? '📚' : '📺'}`, PAD_X, 162);

        ctx.fillStyle = '#FFFFFF';
        drawRoundedRectCanvas(ctx, PAD_X, 192, W - PAD_X * 2, 76, 22);
        ctx.fill();
        ctx.strokeStyle = accentBorder;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        const summaryText = isBook
          ? `총 ${totalCount}권 완독${totalPages > 0 ? `   ·   누적 ${totalPages.toLocaleString()}p` : ''}   ·   평균 ⭐ ${avgStar}`
          : `총 ${totalCount}편 완주   ·   평균 ⭐ ${avgStar}`;

        ctx.fillStyle = '#292524';
        ctx.font = `700 26px ${fontBase}`;
        ctx.textAlign = 'center';
        ctx.fillText(summaryText, W / 2, 239);
        ctx.textAlign = 'left';
      } else {
        ctx.fillStyle = '#78716C';
        ctx.font = `700 24px ${fontBase}`;
        ctx.fillText(`MINGLE LOG · ${targetYear}년 연간 ${isBook ? '독서' : '감상'} 결산 (${pIdx + 1}/${pages.length})`, PAD_X, 112);

        ctx.strokeStyle = '#E7E5E4';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(PAD_X, 132);
        ctx.lineTo(W - PAD_X, 132);
        ctx.stroke();
      }

      page.blocks.forEach(block => {
        if (block.type === 'monthHeader') {
          ctx.fillStyle = '#F5F5F4';
          drawRoundedRectCanvas(ctx, PAD_X, block.y, W - PAD_X * 2, MONTH_HDR_H, 16);
          ctx.fill();

          ctx.fillStyle = '#292524';
          ctx.font = `800 24px ${fontBase}`;
          ctx.fillText(block.label, PAD_X + 20, block.y + 34);

          ctx.font = `700 20px ${fontBase}`;
          const badgeW = ctx.measureText(block.countText).width + 32;
          const badgeX = W - PAD_X - badgeW - 14;
          ctx.fillStyle = accentSoft;
          drawRoundedRectCanvas(ctx, badgeX, block.y + 10, badgeW, 32, 16);
          ctx.fill();
          ctx.strokeStyle = accentBorder;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = accentMain;
          ctx.textAlign = 'center';
          ctx.fillText(block.countText, badgeX + badgeW / 2, block.y + 33);
          ctx.textAlign = 'left';
        } else if (block.type === 'row') {
          block.items.forEach((item, colIdx) => {
            const cx = PAD_X + colIdx * (CARD_W + GAP_X);
            const cy = block.y;

            ctx.fillStyle = '#FFFFFF';
            drawRoundedRectCanvas(ctx, cx, cy, CARD_W, CARD_H, 20);
            ctx.fill();
            ctx.strokeStyle = '#E7E5E4';
            ctx.lineWidth = 2;
            ctx.stroke();

            const imgPad = 14;
            const imgX = cx + imgPad;
            const imgY = cy + imgPad;
            const imgW = CARD_W - imgPad * 2;
            const imgH = 226;

            ctx.save();
            drawRoundedRectCanvas(ctx, imgX, imgY, imgW, imgH, 14);
            ctx.clip();

            const loadedImg = imgMap[item.id];
            if (loadedImg && loadedImg.naturalWidth > 0) {
              ctx.fillStyle = '#F5F5F4';
              ctx.fillRect(imgX, imgY, imgW, imgH);
              const scale = Math.min(imgW / loadedImg.naturalWidth, imgH / loadedImg.naturalHeight);
              const drawW = loadedImg.naturalWidth * scale;
              const drawH = loadedImg.naturalHeight * scale;
              ctx.drawImage(loadedImg, imgX + (imgW - drawW) / 2, imgY + (imgH - drawH) / 2, drawW, drawH);
            } else {
              const bgCol = pastelFallbacks[(colIdx + pIdx) % pastelFallbacks.length];
              ctx.fillStyle = bgCol;
              ctx.fillRect(imgX, imgY, imgW, imgH);

              ctx.fillStyle = '#292524';
              ctx.font = `800 21px ${fontBase}`;
              ctx.textAlign = 'center';
              ctx.fillText(fitTextCanvas(ctx, item.title, imgW - 28), imgX + imgW / 2, imgY + imgH / 2 - 4);
              ctx.fillStyle = '#57534E';
              ctx.font = `600 16px ${fontBase}`;
              ctx.fillText(fitTextCanvas(ctx, item.author || item.platform || '', imgW - 28), imgX + imgW / 2, imgY + imgH / 2 + 26);
              ctx.textAlign = 'left';
            }
            ctx.restore();

            ctx.fillStyle = '#1C1917';
            ctx.font = `700 20px ${fontBase}`;
            ctx.fillText(fitTextCanvas(ctx, item.title, CARD_W - 28), cx + 14, cy + 272);

            const rVal = parseFloat(item.rating) || 0;
            const subLeft = rVal > 0 ? `★ ${rVal.toFixed(1)}` : (isBook ? (item.author || '') : (item.category || ''));
            ctx.fillStyle = rVal > 0 ? '#D97706' : '#78716C';
            ctx.font = `700 17px ${fontBase}`;
            ctx.fillText(fitTextCanvas(ctx, subLeft, 150), cx + 14, cy + 306);

            const dateShort = (item.endDate || item.startDate || '').slice(5).replace('-', '.');
            if (dateShort) {
              ctx.fillStyle = '#A8A29E';
              ctx.font = `600 16px ${fontBase}`;
              ctx.textAlign = 'right';
              ctx.fillText(dateShort, cx + CARD_W - 14, cy + 306);
              ctx.textAlign = 'left';
            }
          });
        }
      });

      ctx.fillStyle = '#A8A29E';
      ctx.font = `600 18px ${fontBase}`;
      ctx.fillText('밍글로그 · Mingle Log', PAD_X, H - 52);
      ctx.textAlign = 'right';
      ctx.fillText(`${pIdx + 1} / ${pages.length}`, W - PAD_X, H - 52);
      ctx.textAlign = 'left';

      const suffix = pages.length > 1 ? `_${pIdx + 1}` : '';
      generated.push({
        dataUrl: canvas.toDataURL('image/png'),
        fileName: `${targetYear}_${isBook ? '독서결산' : '감상결산'}${suffix}.png`
      });
    }

    window._annualGeneratedImages = generated;

    if (generated.length === 1) {
      downloadAnnualSingleImage(0);
      alert('인스타 피드용 결산 이미지 1장이 저장되었어요! 📸');
      return;
    }

    let previewModal = document.getElementById('modalAnnualPreview');
    if (!previewModal) {
      previewModal = document.createElement('div');
      previewModal.id = 'modalAnnualPreview';
      document.body.appendChild(previewModal);
    }

    const btnColor = isBook ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-700';
    previewModal.className = 'fixed inset-0 z-[95] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4';
    previewModal.innerHTML = `
      <div class="bg-white rounded-2xl p-4 max-w-sm w-full shadow-xl max-h-[90vh] overflow-y-auto no-scrollbar space-y-3">
        <div class="flex items-center justify-between border-b border-stone-100 pb-2">
          <h4 class="text-xs font-extrabold text-stone-800">📸 결산 이미지 저장 (${generated.length}장)</h4>
          <button type="button" onclick="document.getElementById('modalAnnualPreview').classList.add('hidden')" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-[10px] font-bold">✕ 닫기</button>
        </div>
        <p class="text-[10px] text-stone-500 bg-stone-50 p-2 rounded-xl border border-stone-200/70">
          💡 폰에서는 여러 장 동시 저장이 차단될 수 있어요. 아래 버튼을 눌러 <b>한 장씩</b> 저장하거나 이미지를 꾹 눌러 저장해 주세요!
        </p>
        <div class="space-y-4">
          ${generated.map((g, i) => `
            <div class="bg-stone-50 p-2.5 rounded-xl border border-stone-200 space-y-2">
              <img src="${g.dataUrl}" class="w-full rounded-lg border border-stone-200 shadow-2xs">
              <button type="button" onclick="downloadAnnualSingleImage(${i})" class="w-full py-2 ${btnColor} text-white font-bold text-xs rounded-xl shadow-2xs transition">
                📥 ${i + 1}번 이미지 저장 (${i + 1}/${generated.length})
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } catch (err) {
    console.error(err);
    alert('결산 이미지 생성 중 오류가 발생했어요.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = origBtnHtml;
    }
  }
}

// =========================================================================
// ✍️ 독서 책장: 인상깊은 구절 자동 높이 확장 & 줄바꿈 지원
// =========================================================================
function autoResizeBookQuote(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

function addBookQuoteField(pageVal = '', textVal = '') {
  const container = document.getElementById('bookQuotesContainer');
  if (!container) return;
  const format = document.getElementById('bookInputFormat')?.value || '전자책';
  const isPercentType = format === '전자책' || format === '오디오북';
  const ph = isPercentType ? '42%' : 'p.42';
  const formattedPos = formatBookPositionUnit(pageVal, format);

  const row = document.createElement('div');
  row.className = 'flex gap-1.5 items-start';
  row.innerHTML = `
    <input type="text" value="${formattedPos}" onblur="onBookQuotePosBlur(this)" placeholder="${ph}" class="quote-page-input w-14 bg-white border border-amber-200 rounded-lg px-2 py-1.5 text-[11px] text-center font-mono shrink-0">
    <textarea rows="1" oninput="autoResizeBookQuote(this)" placeholder="인상깊은 문장... (엔터 줄바꿈 가능)" class="quote-text-input flex-1 bg-white border border-amber-200 rounded-lg px-2.5 py-1.5 text-[11px] leading-relaxed resize-none overflow-hidden focus:outline-none focus:border-amber-400"></textarea>
    <button type="button" onclick="this.parentElement.remove()" class="text-stone-300 hover:text-rose-500 text-xs px-1 pt-1.5 shrink-0">✕</button>
  `;
  const ta = row.querySelector('.quote-text-input');
  if (ta) ta.value = textVal || '';
  container.appendChild(row);
  if (ta) setTimeout(() => autoResizeBookQuote(ta), 0);
}

// =========================================================================
// 🌲 밍글림 (Minglelim): 나만의 비밀 숲 타임라인 & 달력 (100% Firebase)
// =========================================================================
const DEFAULT_MINGLELIM_TOPICS = ['💭 혼잣말', '🐱 냥이', '📚 독서', '🧶 뜨개', '🛍️ 위시'];
const MINGLELIM_AVATAR_PRESETS = ['🐱', '🐶', '🐰', '🐻', '🦊', '🐼', '🐨', '🐸', '🐥', '🧶', '📚', '☕', '🌿', '🍀', '😴', '🥳'];
const MINGLELIM_BLIND_PHRASES = [
  '바람이 소리를 삼켜 둔 이야기',
  '낙엽 아래에 조용히 묻어 둔 생각',
  '짙은 안개 너머의 속마음',
  '이끼 낀 돌 아래 맡겨 둔 혼잣말',
  '밤이슬 속에 잠깐 숨겨 둔 씨앗',
  '깊은 숲이 대신 들어 준 말'
];

let minglelimPosts = [];
let minglelimSettings = {
  topics: [...DEFAULT_MINGLELIM_TOPICS],
  blindTopics: [],
  avatar: '🐱',
  nickname: '밍글',
  bio: '나만 보는 비밀 생각의 숲',
  logAvatarChangeToFeed: true,
  defaultTopic: '',
  calCountMode: 'posts', // 'posts' | 'with_threads'
  avatarHistory: []
};

let minglelimSelectedTopic = '';
let minglelimQuickSelectedTopic = '';
let minglelimComposeBlind = false;
let minglelimComposeBlindAuto = false;
let minglelimQuickBlind = false;
let minglelimQuickBlindAuto = false;
let minglelimQuickReplyToId = null;
let minglelimQuickPrevRevealed = false;
let minglelimRevealedPostId = null;
let minglelimRevealedThreadKey = null;

let minglelimFeedTab = 'all'; // 'all' | 'liked'
let minglelimFilterTopic = 'all';
let minglelimSelectedDate = null;
let minglelimSearchQuery = '';
let minglelimCalYear = new Date().getFullYear();
let minglelimCalMonth = new Date().getMonth();

// 통계 모달 상태
let minglelimStatsMode = 'month'; // 'month' | 'year'
let minglelimStatsYear = new Date().getFullYear();
let minglelimStatsMonth = new Date().getMonth();

// 수정 모달 상태
let minglelimEditTarget = null; // { kind: 'post' | 'thread', postId, threadIdx?, topic, isBlind }

let minglelimSubscribed = false;
let unsubMinglelimPosts = null;
let unsubMinglelimMeta = null;

function escapeMinglelimHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeMinglelimJs(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
}

function autoResizeMinglelimTextarea(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

function getMinglelimNowStrings() {
  const nowObj = new Date();
  const dateStr = `${nowObj.getFullYear()}-${String(nowObj.getMonth() + 1).padStart(2, '0')}-${String(nowObj.getDate()).padStart(2, '0')}`;
  const timeStr = `${String(nowObj.getHours()).padStart(2, '0')}:${String(nowObj.getMinutes()).padStart(2, '0')}`;
  return { dateStr, timeStr, ts: Date.now() };
}

function isMinglelimTopicBlind(topic) {
  if (!topic) return false;
  return Array.isArray(minglelimSettings.blindTopics) && minglelimSettings.blindTopics.includes(topic);
}

function getMinglelimBlindPhrase(item, fallbackSeed = '') {
  if (item && item.topic && String(item.topic).includes('대나무숲')) {
    return '대나무숲에 외치고 나온 말';
  }
  const seed = String(fallbackSeed || (item && item.id) || 'minglelim');
  let sum = 0;
  for (let i = 0; i < seed.length; i++) {
    sum = (sum + seed.charCodeAt(i) * (i + 1)) % 997;
  }
  return MINGLELIM_BLIND_PHRASES[sum % MINGLELIM_BLIND_PHRASES.length];
}

function getMinglelimImageUrls(item) {
  if (!item) return [];
  if (Array.isArray(item.images)) return item.images.filter(Boolean);
  if (item.image) return [item.image];
  if (item.imageUrl) return [item.imageUrl];
  if (item.photo) return [item.photo];
  return [];
}

function renderMinglelimImagesHtml(item, blurred = false) {
  const urls = getMinglelimImageUrls(item);
  if (urls.length === 0) return '';
  const gridClass = urls.length > 1 ? 'grid grid-cols-2 gap-1.5' : 'space-y-1.5';
  const imgClass = blurred
    ? 'w-full max-h-48 object-cover rounded-xl blur-xl scale-110 opacity-45'
    : 'w-full max-h-60 object-cover rounded-xl border border-stone-200/70';
  return `<div class="pt-1 ${gridClass}">${urls.map(url => `<div class="overflow-hidden rounded-xl"><img src="${escapeMinglelimHtml(url)}" alt="씨앗 사진" class="${imgClass}"></div>`).join('')}</div>`;
}

function getMinglelimLatestSeed() {
  return minglelimPosts.find(p => p && p.type !== 'avatar_log') || null;
}

function toggleMinglelimPostReveal(postId) {
  if (minglelimRevealedPostId === postId) {
    minglelimRevealedPostId = null;
    if (minglelimRevealedThreadKey && minglelimRevealedThreadKey.startsWith(postId + ':')) {
      minglelimRevealedThreadKey = null;
    }
  } else {
    minglelimRevealedPostId = postId;
    minglelimRevealedThreadKey = null;
  }
  renderMinglelimFeed();
}

function toggleMinglelimThreadReveal(postId, threadIdx) {
  const key = `${postId}:${threadIdx}`;
  if (minglelimRevealedThreadKey === key) {
    minglelimRevealedThreadKey = null;
  } else {
    if (minglelimRevealedPostId && minglelimRevealedPostId !== postId) {
      minglelimRevealedPostId = null;
    }
    minglelimRevealedThreadKey = key;
  }
  renderMinglelimFeed();
}

function toggleMinglelimQuickPrevReveal() {
  minglelimQuickPrevRevealed = !minglelimQuickPrevRevealed;
  renderMinglelimQuickLatestSeed();
}

function showMinglelimToast(msg) {
  let toast = document.getElementById('minglelimToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'minglelimToast';
    document.body.appendChild(toast);
  }
  toast.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 z-[120] bg-stone-800/95 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg transition-opacity duration-200 pointer-events-none';
  toast.innerText = msg;
  toast.style.opacity = '1';
  clearTimeout(window._mlToastTimer);
  window._mlToastTimer = setTimeout(() => {
    toast.style.opacity = '0';
  }, 1800);
}

function subscribeMinglelimData() {
  if (!db || minglelimSubscribed) return;
  minglelimSubscribed = true;

  unsubMinglelimPosts = db.collection('minglelim_posts')
    .orderBy('createdAt', 'desc')
    .onSnapshot(snapshot => {
      const list = [];
      snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
      minglelimPosts = list;
      renderMinglelimAll();
      renderMinglelimQuickLatestSeed();
      renderMinglelimStatsModalContent();
    }, err => console.error('밍글림 피드 구독 오류:', err));

  unsubMinglelimMeta = db.collection('minglelim_meta').doc('settings')
    .onSnapshot(doc => {
      if (doc.exists) {
        const d = doc.data() || {};
        minglelimSettings = {
          topics: Array.isArray(d.topics) ? d.topics : [...DEFAULT_MINGLELIM_TOPICS],
          blindTopics: Array.isArray(d.blindTopics) ? d.blindTopics : [],
          avatar: d.avatar || '🐱',
          nickname: d.nickname || '밍글',
          bio: d.bio !== undefined ? d.bio : '나만 보는 비밀 생각의 숲',
          logAvatarChangeToFeed: d.logAvatarChangeToFeed !== undefined ? !!d.logAvatarChangeToFeed : true,
          defaultTopic: d.defaultTopic || '',
          calCountMode: d.calCountMode || 'posts',
          avatarHistory: Array.isArray(d.avatarHistory) ? d.avatarHistory : []
        };
      }
      if (!minglelimSelectedTopic && minglelimSettings.defaultTopic && minglelimSettings.topics.includes(minglelimSettings.defaultTopic)) {
        minglelimSelectedTopic = minglelimSettings.defaultTopic;
        if (isMinglelimTopicBlind(minglelimSelectedTopic)) {
          minglelimComposeBlind = true;
          minglelimComposeBlindAuto = true;
        }
      }
      if (!minglelimQuickSelectedTopic && minglelimSettings.defaultTopic && minglelimSettings.topics.includes(minglelimSettings.defaultTopic)) {
        minglelimQuickSelectedTopic = minglelimSettings.defaultTopic;
        if (!minglelimQuickReplyToId && isMinglelimTopicBlind(minglelimQuickSelectedTopic)) {
          minglelimQuickBlind = true;
          minglelimQuickBlindAuto = true;
        }
      }
      renderMinglelimProfileUI();
      renderMinglelimAll();
      syncMinglelimComposeBlindUI();
      renderMinglelimQuickTopics();
      syncMinglelimQuickControls();
      renderMinglelimSettingsModalContent();
    }, err => console.error('밍글림 설정 구독 오류:', err));
}

function saveMinglelimSettingsToFirebase(partial) {
  minglelimSettings = { ...minglelimSettings, ...partial };
  renderMinglelimProfileUI();
  renderMinglelimAll();
  syncMinglelimComposeBlindUI();
  renderMinglelimQuickTopics();
  syncMinglelimQuickControls();
  renderMinglelimSettingsModalContent();
  if (db) {
    db.collection('minglelim_meta').doc('settings').set(minglelimSettings, { merge: true }).catch(console.error);
  }
}

function renderMinglelimProfileUI() {
  const nickEl = document.getElementById('minglelimHeaderNick');
  const bioEl = document.getElementById('minglelimHeaderBio');
  const composeAvBtn = document.getElementById('minglelimComposeAvatarBtn');
  const quickAvBtn = document.getElementById('minglelimQuickAvatarBtn');
  const curAv = minglelimSettings.avatar || '🐱';

  if (nickEl) nickEl.innerText = minglelimSettings.nickname || '밍글림';
  if (bioEl) bioEl.innerText = minglelimSettings.bio || '나만 보는 비밀 생각의 숲';
  if (composeAvBtn) composeAvBtn.innerText = curAv;
  if (quickAvBtn) quickAvBtn.innerText = curAv;
}

function syncMinglelimComposeBlindUI() {
  const chk = document.getElementById('minglelimComposeBlindChk');
  const label = document.getElementById('minglelimComposeBlindLabel');
  if (chk) chk.checked = !!minglelimComposeBlind;
  if (label) {
    label.className = `inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border cursor-pointer select-none transition shrink-0 ${minglelimComposeBlind ? 'bg-[#e6ece4] text-[#3f5240] border-[#b9c8b6]' : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'}`;
  }
}

function onMinglelimComposeBlindToggle(checked) {
  minglelimComposeBlind = !!checked;
  minglelimComposeBlindAuto = false;
  syncMinglelimComposeBlindUI();
}

function syncMinglelimQuickControls() {
  const chk = document.getElementById('minglelimQuickBlindChk');
  const label = document.getElementById('minglelimQuickBlindLabel');
  const input = document.getElementById('minglelimQuickInput');
  const submitBtn = document.getElementById('minglelimQuickSubmitBtn');
  const isReply = Boolean(minglelimQuickReplyToId);

  if (chk) chk.checked = !!minglelimQuickBlind;
  if (label) {
    label.className = `inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border cursor-pointer select-none transition shrink-0 ${minglelimQuickBlind ? 'bg-[#e6ece4] text-[#3f5240] border-[#b9c8b6]' : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'}`;
  }
  if (input) {
    input.placeholder = isReply
      ? '직전 씨앗에 이어서 곁가지를 남겨보세요... 🌿'
      : '지금 스쳐 가는 생각의 씨앗을 심어보세요... 🌱';
  }
  if (submitBtn) {
    submitBtn.innerText = isReply ? '🌿 곁가지 잇기' : '🌱 씨앗 심기';
    submitBtn.className = isReply
      ? 'bg-teal-600 hover:bg-teal-700 text-white px-3.5 py-1.5 rounded-xl text-[11px] font-bold shadow-2xs transition shrink-0'
      : 'bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-xl text-[11px] font-bold shadow-2xs transition shrink-0';
  }
}

function onMinglelimQuickBlindToggle(checked) {
  minglelimQuickBlind = !!checked;
  minglelimQuickBlindAuto = false;
  syncMinglelimQuickControls();
}

function renderMinglelimQuickLatestSeed() {
  const box = document.getElementById('minglelimQuickLatestBox');
  if (!box) return;

  const latest = getMinglelimLatestSeed();
  if (!latest) {
    if (minglelimQuickReplyToId) {
      minglelimQuickReplyToId = null;
      syncMinglelimQuickControls();
    }
    box.className = 'hidden';
    box.innerHTML = '';
    return;
  }

  const isReply = minglelimQuickReplyToId === latest.id;
  const isBlind = !!latest.isBlind;
  const phrase = getMinglelimBlindPhrase(latest, latest.id);
  const timeText = `${(latest.date || '').slice(5).replace('-', '.')} ${latest.time || ''}`;
  const topicBadge = latest.topic
    ? `<span class="text-[9px] bg-white/80 text-emerald-800 border border-emerald-200 px-1.5 py-0.2 rounded-full font-bold shrink-0">${escapeMinglelimHtml(latest.topic)}</span>`
    : '';
  const hasImgs = getMinglelimImageUrls(latest).length > 0;

  let bodyHtml = '';
  if (isBlind && !minglelimQuickPrevRevealed) {
    bodyHtml = `
      <div class="relative overflow-hidden rounded-lg bg-[#e6ece4]/85 border border-[#cfd9cc] px-2.5 py-2 flex items-center justify-between gap-2">
        <span class="text-[10px] font-semibold text-[#475948] truncate">🌫️ 안개에 가려진 씨앗 · ${escapeMinglelimHtml(phrase)}</span>
        <button type="button" onclick="toggleMinglelimQuickPrevReveal()" class="px-2 py-0.5 rounded-full bg-white/90 hover:bg-white text-[#3f5240] border border-[#b9c8b6] text-[9px] font-bold shrink-0 transition">안개 걷기</button>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="space-y-1">
        <p class="text-[11px] text-stone-700 leading-snug line-clamp-2 whitespace-pre-wrap break-words">${escapeMinglelimHtml(latest.text)}${hasImgs ? ' <span class="text-[10px] text-stone-400">📷</span>' : ''}</p>
        ${isBlind ? `<button type="button" onclick="toggleMinglelimQuickPrevReveal()" class="text-[9px] font-bold text-[#475948] hover:underline">🌫️ 다시 숨기기</button>` : ''}
      </div>
    `;
  }

  box.className = `rounded-xl border p-2.5 space-y-1.5 transition ${isReply ? 'bg-teal-50/70 border-teal-300 ring-1 ring-teal-200' : (isBlind ? 'bg-[#eef2ed] border-[#c5d1c2]' : 'bg-stone-50/90 border-stone-200/80')}`;
  box.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-1.5 min-w-0">
        <span class="text-[9px] font-bold ${isReply ? 'text-teal-800' : 'text-stone-500'} shrink-0">직전 씨앗</span>
        <span class="text-[9px] font-mono text-stone-400 shrink-0">${escapeMinglelimHtml(timeText)}</span>
        ${topicBadge}
      </div>
      <button type="button" onclick="toggleMinglelimQuickReplyMode()" class="px-2 py-0.5 rounded-full text-[9px] font-bold border transition shrink-0 ${isReply ? 'bg-teal-600 text-white border-teal-600' : 'bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-50'}">
        ${isReply ? '🌿 잇기 중 ✕' : '🌿 곁가지 잇기'}
      </button>
    </div>
    ${bodyHtml}
  `;
}

function toggleMinglelimQuickReplyMode() {
  const latest = getMinglelimLatestSeed();
  if (!latest) return;

  if (minglelimQuickReplyToId === latest.id) {
    minglelimQuickReplyToId = null;
    if (isMinglelimTopicBlind(minglelimQuickSelectedTopic)) {
      minglelimQuickBlind = true;
      minglelimQuickBlindAuto = true;
    } else if (minglelimQuickBlindAuto) {
      minglelimQuickBlind = false;
      minglelimQuickBlindAuto = false;
    }
  } else {
    minglelimQuickReplyToId = latest.id;
    if (latest.isBlind) {
      minglelimQuickBlind = true;
      minglelimQuickBlindAuto = true;
    } else if (minglelimQuickBlindAuto) {
      minglelimQuickBlind = false;
      minglelimQuickBlindAuto = false;
    }
  }

  renderMinglelimQuickLatestSeed();
  renderMinglelimQuickTopics();
  syncMinglelimQuickControls();
  document.getElementById('minglelimQuickInput')?.focus();
}

// 🌱 숏컷 전용: 빠른 씨앗 심기 미니 팝업
function openMinglelimQuickCompose() {
  if (!minglelimSubscribed) subscribeMinglelimData();
  minglelimQuickReplyToId = null;
  minglelimQuickPrevRevealed = false;
  minglelimQuickSelectedTopic = (minglelimSettings.defaultTopic && (minglelimSettings.topics || []).includes(minglelimSettings.defaultTopic))
    ? minglelimSettings.defaultTopic
    : '';
  minglelimQuickBlind = isMinglelimTopicBlind(minglelimQuickSelectedTopic);
  minglelimQuickBlindAuto = minglelimQuickBlind;

  let modal = document.getElementById('modalMinglelimQuickCompose');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalMinglelimQuickCompose';
    document.body.appendChild(modal);
  }

  modal.className = 'fixed inset-0 z-[90] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="bg-white rounded-2xl w-full max-w-sm p-4 shadow-2xl border border-emerald-200/90 space-y-3">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5">
        <div class="flex items-center gap-1.5">
          <span class="text-base">🌱</span>
          <h4 class="text-xs font-bold text-stone-800">빠른 씨앗 심기</h4>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="closeMinglelimQuickCompose(); openMinglelimModal();" class="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-1 rounded-lg text-[10px] font-bold transition">🌲 전체 숲</button>
          <button type="button" onclick="closeMinglelimQuickCompose()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold transition">✕</button>
        </div>
      </div>

      <div id="minglelimQuickLatestBox" class="hidden"></div>

      <div class="flex items-start gap-2.5">
        <button type="button" id="minglelimQuickAvatarBtn" onclick="openMinglelimAvatarPicker()" title="클릭해서 프사 이모지 변경" class="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 flex items-center justify-center text-base shrink-0 transition shadow-2xs">
          ${escapeMinglelimHtml(minglelimSettings.avatar || '🐱')}
        </button>
        <textarea id="minglelimQuickInput" rows="3" oninput="autoResizeMinglelimTextarea(this)" placeholder="지금 스쳐 가는 생각의 씨앗을 심어보세요... 🌱" class="flex-1 text-xs text-stone-800 placeholder:text-stone-300 leading-relaxed resize-none focus:outline-none bg-transparent pt-1 max-h-48 overflow-y-auto"></textarea>
      </div>

      <div class="space-y-2 pt-2 border-t border-stone-100">
        <div id="minglelimQuickTopics" class="flex items-center gap-1 flex-wrap min-h-[20px]"></div>
        <div class="flex items-center justify-between gap-2">
          <label id="minglelimQuickBlindLabel" class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border cursor-pointer select-none transition shrink-0">
            <input type="checkbox" id="minglelimQuickBlindChk" onchange="onMinglelimQuickBlindToggle(this.checked)" class="rounded accent-[#526953] w-3 h-3">
            <span>🌫️ 블라인드</span>
          </label>
          <button type="button" id="minglelimQuickSubmitBtn" onclick="publishMinglelimQuickSeed()" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-xl text-[11px] font-bold shadow-2xs transition shrink-0">🌱 씨앗 심기</button>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  renderMinglelimQuickLatestSeed();
  renderMinglelimQuickTopics();
  syncMinglelimQuickControls();
  setTimeout(() => document.getElementById('minglelimQuickInput')?.focus(), 50);
}

function closeMinglelimQuickCompose() {
  minglelimQuickReplyToId = null;
  minglelimQuickPrevRevealed = false;
  document.getElementById('modalMinglelimQuickCompose')?.classList.add('hidden');
}

function renderMinglelimQuickTopics() {
  const el = document.getElementById('minglelimQuickTopics');
  if (!el) return;
  if (minglelimQuickReplyToId) {
    el.innerHTML = `<span class="text-[10px] font-bold text-teal-700">🌿 선택한 직전 씨앗 아래 곁가지로 이어져요</span>`;
    return;
  }
  const topics = minglelimSettings.topics || DEFAULT_MINGLELIM_TOPICS;
  el.innerHTML = topics.map(t => {
    const active = minglelimQuickSelectedTopic === t;
    const isBlindChip = isMinglelimTopicBlind(t);
    return `<button type="button" onclick="toggleMinglelimQuickTopic('${escapeMinglelimJs(t)}')" class="px-2 py-0.5 rounded-full text-[10px] font-bold border transition ${active ? (isBlindChip ? 'bg-[#e6ece4] text-[#3f5240] border-[#a8b8a4]' : 'bg-emerald-100 text-emerald-900 border-emerald-300') : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'}">${isBlindChip ? '🌫️ ' : ''}${escapeMinglelimHtml(t)}</button>`;
  }).join('');
}

function toggleMinglelimQuickTopic(topic) {
  minglelimQuickSelectedTopic = (minglelimQuickSelectedTopic === topic) ? '' : topic;
  if (isMinglelimTopicBlind(minglelimQuickSelectedTopic)) {
    minglelimQuickBlind = true;
    minglelimQuickBlindAuto = true;
  } else if (minglelimQuickBlindAuto) {
    minglelimQuickBlind = false;
    minglelimQuickBlindAuto = false;
  }
  renderMinglelimQuickTopics();
  syncMinglelimQuickControls();
}

function publishMinglelimQuickSeed() {
  const input = document.getElementById('minglelimQuickInput');
  const text = input ? input.value.trim() : '';
  if (!text) {
    alert(minglelimQuickReplyToId ? '이어 적을 곁가지 내용을 입력해주세요! 🌿' : '심을 생각의 씨앗 내용을 입력해주세요! 🌱');
    input?.focus();
    return;
  }

  const { dateStr, timeStr, ts } = getMinglelimNowStrings();

  if (minglelimQuickReplyToId) {
    const parent = minglelimPosts.find(p => p.id === minglelimQuickReplyToId);
    if (!parent) {
      alert('연결할 직전 씨앗을 찾을 수 없어요. 다시 확인해주세요!');
      minglelimQuickReplyToId = null;
      renderMinglelimQuickLatestSeed();
      renderMinglelimQuickTopics();
      syncMinglelimQuickControls();
      return;
    }
    const threads = Array.isArray(parent.threads) ? [...parent.threads] : [];
    threads.push({
      id: 'th_' + ts,
      avatar: minglelimSettings.avatar || '🐱',
      text,
      liked: false,
      isBlind: !!minglelimQuickBlind,
      date: dateStr,
      time: timeStr,
      createdAt: ts
    });

    input.value = '';
    closeMinglelimQuickCompose();

    if (db) {
      db.collection('minglelim_posts').doc(parent.id).update({ threads }).catch(console.error);
    }
    showMinglelimToast(minglelimQuickBlind ? '🌫️ 안개 낀 곁가지를 이었어요!' : '🌿 직전 씨앗에 곁가지를 이었어요!');
    return;
  }

  const id = 'ml_' + ts;
  const isBlind = !!minglelimQuickBlind;
  const newPost = {
    id,
    type: 'post',
    avatar: minglelimSettings.avatar || '🐱',
    text,
    topic: minglelimQuickSelectedTopic || '',
    liked: false,
    isBlind,
    date: dateStr,
    time: timeStr,
    createdAt: ts,
    threads: []
  };

  input.value = '';
  closeMinglelimQuickCompose();

  if (db) {
    db.collection('minglelim_posts').doc(id).set(newPost).catch(console.error);
  }
  showMinglelimToast(isBlind ? '🌫️ 안개 속에 씨앗을 숨겨 심었어요!' : '🌱 생각의 씨앗을 심었어요!');
}

// 🌲 전체 밍글림 모달 (달력 + 통계 + 전체 피드 + 하트함)
function openMinglelimModal() {
  if (!minglelimSubscribed) subscribeMinglelimData();
  if (minglelimSettings.defaultTopic && minglelimSettings.topics.includes(minglelimSettings.defaultTopic)) {
    minglelimSelectedTopic = minglelimSettings.defaultTopic;
  }
  minglelimComposeBlind = isMinglelimTopicBlind(minglelimSelectedTopic);
  minglelimComposeBlindAuto = minglelimComposeBlind;
  minglelimRevealedPostId = null;
  minglelimRevealedThreadKey = null;

  let modal = document.getElementById('modalMinglelim');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalMinglelim';
    document.body.appendChild(modal);
  }

  modal.className = 'fixed inset-0 z-[85] bg-black/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4';
  modal.innerHTML = `
    <div class="bg-[#fdfcf9] rounded-2xl w-full max-w-md max-h-[92vh] flex flex-col shadow-2xl border border-emerald-200/80 overflow-hidden">
      <!-- 상단 헤더 -->
      <div class="px-4 py-3 bg-white border-b border-stone-100 flex items-center justify-between shrink-0">
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-lg shrink-0">🌲</span>
          <div class="min-w-0">
            <h3 class="text-sm font-bold text-stone-800 leading-tight truncate"><span id="minglelimHeaderNick">${escapeMinglelimHtml(minglelimSettings.nickname || '밍글림')}</span> <span class="text-[10px] font-normal text-emerald-700 font-mono">@minglelim</span></h3>
            <p id="minglelimHeaderBio" class="text-[10px] text-stone-400 truncate">${escapeMinglelimHtml(minglelimSettings.bio || '나만 보는 비밀 생각의 숲')}</p>
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" onclick="openMinglelimSettings()" class="bg-stone-100 hover:bg-stone-200 text-stone-600 px-2.5 py-1 rounded-lg text-[10px] font-bold transition">⚙️ 설정</button>
          <button type="button" onclick="closeMinglelimModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2.5 py-1 rounded-lg text-xs font-bold transition">✕</button>
        </div>
      </div>

      <!-- 본문 스크롤 영역 -->
      <div class="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5">
        <!-- 🌱 씨앗 심기 작성 카드 -->
        <div class="bg-white rounded-2xl p-3.5 border border-emerald-200/80 shadow-2xs space-y-2.5">
          <div class="flex items-start gap-2.5">
            <button type="button" id="minglelimComposeAvatarBtn" onclick="openMinglelimAvatarPicker()" title="클릭해서 프사 이모지 변경" class="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 flex items-center justify-center text-base shrink-0 relative transition shadow-2xs">
              ${escapeMinglelimHtml(minglelimSettings.avatar || '🐱')}
            </button>
            <textarea id="minglelimPostInput" rows="2" oninput="autoResizeMinglelimTextarea(this)" placeholder="지금 스쳐 가는 생각의 씨앗을 심어보세요... 🌱" class="flex-1 text-xs text-stone-800 placeholder:text-stone-300 leading-relaxed resize-none focus:outline-none bg-transparent pt-1"></textarea>
          </div>
          <div class="space-y-2 pt-2 border-t border-stone-100">
            <div id="minglelimComposeTopics" class="flex items-center gap-1 flex-wrap"></div>
            <div class="flex items-center justify-between gap-2">
              <label id="minglelimComposeBlindLabel" class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border cursor-pointer select-none transition shrink-0">
                <input type="checkbox" id="minglelimComposeBlindChk" onchange="onMinglelimComposeBlindToggle(this.checked)" class="rounded accent-[#526953] w-3 h-3">
                <span>🌫️ 블라인드</span>
              </label>
              <button type="button" onclick="publishMinglelimSeed()" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl text-[11px] font-bold shadow-2xs transition shrink-0">🌱 씨앗 심기</button>
            </div>
          </div>
        </div>

        <!-- 📅 월별 미니 달력 + 통계 요약 바 -->
        <div class="bg-white rounded-2xl p-3 border border-stone-200/80 shadow-2xs space-y-2">
          <div class="flex items-center justify-between">
            <button type="button" onclick="changeMinglelimCalMonth(-1)" class="px-2 py-0.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-bold">◀</button>
            <div class="flex items-center gap-1.5">
              <span id="minglelimCalTitle" class="text-xs font-bold text-stone-800"></span>
              <button type="button" onclick="openMinglelimStatsModal('month')" class="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold transition">📊 통계</button>
            </div>
            <button type="button" onclick="changeMinglelimCalMonth(1)" class="px-2 py-0.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-bold">▶</button>
          </div>
          <div class="grid grid-cols-7 gap-1 text-center text-[9px] font-bold text-stone-400">
            <span class="text-rose-400">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="text-sky-400">토</span>
          </div>
          <div id="minglelimCalGrid" class="grid grid-cols-7 gap-1"></div>
          <div id="minglelimCalSummaryBar" onclick="openMinglelimStatsModal('month')" class="pt-1.5 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-500 cursor-pointer hover:text-emerald-800 transition"></div>
        </div>

        <!-- 🔍 필터 탭 & 검색 -->
        <div class="space-y-2">
          <div class="flex items-center gap-1.5">
            <button type="button" id="minglelimTabAll" onclick="setMinglelimFeedTab('all')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold bg-stone-800 text-white transition">📰 전체 피드</button>
            <button type="button" id="minglelimTabLiked" onclick="setMinglelimFeedTab('liked')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold bg-stone-100 text-stone-500 transition">❤️ 하트함</button>
          </div>

          <div id="minglelimFilterTopicsBar" class="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5"></div>

          <div class="relative">
            <input type="text" id="minglelimSearchInput" value="${escapeMinglelimHtml(minglelimSearchQuery)}" oninput="onMinglelimSearch(this.value)" placeholder="🔍 씨앗 내용, 곁가지, 주제 검색..." class="w-full bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-[11px] text-stone-700 focus:outline-none focus:border-emerald-400">
          </div>

          <div id="minglelimDateFilterBadge" class="hidden"></div>
        </div>

        <!-- 🌿 피드 타임라인 -->
        <div id="minglelimFeedList" class="space-y-2.5 pb-2"></div>
      </div>
    </div>

    <!-- ⚙️ 밍글림 통합 설정 모달 (z-[95]) -->
    <div id="modalMinglelimSettings" class="hidden fixed inset-0 z-[95] bg-black/40 flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl p-4 max-w-sm w-full max-h-[86vh] flex flex-col shadow-xl border border-stone-200 overflow-hidden">
        <div class="flex items-center justify-between border-b border-stone-100 pb-2.5 shrink-0">
          <h4 class="text-xs font-bold text-stone-800">⚙️ 밍글림 설정</h4>
          <button type="button" onclick="closeMinglelimSettings()" class="text-stone-400 hover:text-stone-600 text-sm font-bold">✕</button>
        </div>
        <div id="minglelimSettingsBody" class="flex-1 overflow-y-auto no-scrollbar py-3 space-y-4 text-xs"></div>
        <div class="pt-2.5 border-t border-stone-100 shrink-0">
          <button type="button" onclick="saveAllMinglelimSettings()" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition">
            💾 설정 저장하기
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  renderMinglelimProfileUI();
  syncMinglelimComposeBlindUI();
  renderMinglelimAll();
}

function closeMinglelimModal() {
  minglelimRevealedPostId = null;
  minglelimRevealedThreadKey = null;
  document.getElementById('modalMinglelim')?.classList.add('hidden');
}

// 📊 밍글림 월간 · 연간 통계 모달
function openMinglelimStatsModal(mode = 'month') {
  minglelimStatsMode = mode;
  minglelimStatsYear = minglelimCalYear;
  minglelimStatsMonth = minglelimCalMonth;

  let modal = document.getElementById('modalMinglelimStats');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalMinglelimStats';
    document.body.appendChild(modal);
  }

  modal.className = 'fixed inset-0 z-[100] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="bg-white rounded-2xl p-4 max-w-sm w-full max-h-[86vh] flex flex-col shadow-2xl border border-emerald-200/80 overflow-hidden">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5 shrink-0">
        <h4 class="text-xs font-bold text-stone-800 flex items-center gap-1"><span>📊</span> 밍글림 숲 통계</h4>
        <button type="button" onclick="closeMinglelimStatsModal()" class="text-stone-400 hover:text-stone-600 text-sm font-bold px-1">✕</button>
      </div>

      <div class="flex gap-1.5 pt-3 shrink-0">
        <button type="button" id="mlStatsTabMonth" onclick="setMinglelimStatsMode('month')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold transition">📅 월간 통계</button>
        <button type="button" id="mlStatsTabYear" onclick="setMinglelimStatsMode('year')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold transition">🗓️ 연간 통계</button>
      </div>

      <div class="flex items-center justify-between bg-stone-50 border border-stone-200/70 rounded-xl px-3 py-1.5 mt-2 shrink-0">
        <button type="button" onclick="shiftMinglelimStatsPeriod(-1)" class="text-stone-500 hover:text-stone-800 text-xs font-bold px-1">◀</button>
        <span id="mlStatsPeriodTitle" class="text-xs font-bold text-stone-800"></span>
        <button type="button" onclick="shiftMinglelimStatsPeriod(1)" class="text-stone-500 hover:text-stone-800 text-xs font-bold px-1">▶</button>
      </div>

      <div id="mlStatsBody" class="flex-1 overflow-y-auto no-scrollbar py-3 space-y-3.5 text-xs"></div>
    </div>
  `;

  modal.classList.remove('hidden');
  renderMinglelimStatsModalContent();
}

function closeMinglelimStatsModal() {
  document.getElementById('modalMinglelimStats')?.classList.add('hidden');
}

function setMinglelimStatsMode(mode) {
  minglelimStatsMode = mode;
  renderMinglelimStatsModalContent();
}

function shiftMinglelimStatsPeriod(delta) {
  if (minglelimStatsMode === 'month') {
    minglelimStatsMonth += delta;
    if (minglelimStatsMonth < 0) { minglelimStatsMonth = 11; minglelimStatsYear--; }
    if (minglelimStatsMonth > 11) { minglelimStatsMonth = 0; minglelimStatsYear++; }
  } else {
    minglelimStatsYear += delta;
  }
  renderMinglelimStatsModalContent();
}

function renderMinglelimStatsModalContent() {
  const body = document.getElementById('mlStatsBody');
  const titleEl = document.getElementById('mlStatsPeriodTitle');
  const tabM = document.getElementById('mlStatsTabMonth');
  const tabY = document.getElementById('mlStatsTabYear');
  if (!body || !titleEl) return;

  if (tabM) tabM.className = `flex-1 py-1.5 rounded-xl text-[11px] font-bold transition ${minglelimStatsMode === 'month' ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-500'}`;
  if (tabY) tabY.className = `flex-1 py-1.5 rounded-xl text-[11px] font-bold transition ${minglelimStatsMode === 'year' ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-500'}`;

  const yStr = String(minglelimStatsYear);
  const mStr = String(minglelimStatsMonth + 1).padStart(2, '0');
  const prefix = minglelimStatsMode === 'month' ? `${yStr}-${mStr}` : `${yStr}-`;

  titleEl.innerText = minglelimStatsMode === 'month'
    ? `${minglelimStatsYear}년 ${minglelimStatsMonth + 1}월`
    : `${minglelimStatsYear}년 연간 결산`;

  const realSeeds = minglelimPosts.filter(p => p.type !== 'avatar_log' && (p.date || '').startsWith(prefix));

  let seedCount = realSeeds.length;
  let threadCount = 0;
  let likedCount = 0;
  const activeDates = new Set();
  const dayCounts = {};
  const topicCounts = {};
  const avatarCounts = {};
  const monthlyCounts = Array(12).fill(0);

  realSeeds.forEach(p => {
    if (p.date) {
      activeDates.add(p.date);
      dayCounts[p.date] = (dayCounts[p.date] || 0) + 1;
      const mIdx = parseInt(p.date.slice(5, 7), 10) - 1;
      if (mIdx >= 0 && mIdx < 12) monthlyCounts[mIdx] += 1;
    }
    if (p.liked) likedCount += 1;

    const tKey = p.topic && p.topic.trim() ? p.topic.trim() : '🏷️ 주제 없음';
    topicCounts[tKey] = (topicCounts[tKey] || 0) + 1;

    const avKey = p.avatar || '🐱';
    avatarCounts[avKey] = (avatarCounts[avKey] || 0) + 1;

    const ths = Array.isArray(p.threads) ? p.threads : [];
    threadCount += ths.length;
    ths.forEach(th => {
      if (th.liked) likedCount += 1;
      if (th.date) activeDates.add(th.date);
    });
  });

  let bestDayText = '-';
  let bestDayMax = 0;
  Object.entries(dayCounts).forEach(([d, c]) => {
    if (c > bestDayMax) {
      bestDayMax = c;
      bestDayText = `${d.slice(5).replace('-', '.')} (${c}개)`;
    }
  });

  const sortedTopics = Object.entries(topicCounts).sort((a, b) => b[1] - a[1]);
  const topicBarsHtml = sortedTopics.length > 0 ? sortedTopics.map(([topic, cnt]) => {
    const pct = seedCount > 0 ? Math.round((cnt / seedCount) * 100) : 0;
    return `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-[11px]">
          <span class="font-bold text-stone-700">${escapeMinglelimHtml(topic)}</span>
          <span class="font-mono text-stone-500">${cnt}개 (${pct}%)</span>
        </div>
        <div class="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
          <div class="h-full bg-emerald-500 rounded-full" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }).join('') : '<p class="text-[11px] text-stone-400 text-center py-2">기록된 씨앗이 없어요 🌱</p>';

  const yearlyMonthlyHtml = minglelimStatsMode === 'year' ? `
    <div class="bg-stone-50 p-3 rounded-xl border border-stone-200/80 space-y-2">
      <div class="font-bold text-stone-700 text-[11px]">📈 월별 씨앗 심기 추이</div>
      <div class="grid grid-cols-6 gap-1.5 pt-1">
        ${monthlyCounts.map((cnt, idx) => {
          const isCur = idx === minglelimCalMonth && minglelimStatsYear === minglelimCalYear;
          return `
            <div class="p-1.5 rounded-lg border text-center ${cnt > 0 ? 'bg-emerald-50/90 border-emerald-200' : 'bg-white border-stone-100'} ${isCur ? 'ring-1 ring-emerald-500' : ''}">
              <div class="text-[9px] text-stone-400 font-bold">${idx + 1}월</div>
              <div class="text-[11px] font-mono font-bold ${cnt > 0 ? 'text-emerald-800' : 'text-stone-300'} mt-0.5">${cnt}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  ` : '';

  const sortedAvatars = Object.entries(avatarCounts).sort((a, b) => b[1] - a[1]);
  const avatarChipsHtml = sortedAvatars.length > 0 ? `
    <div class="bg-stone-50 p-3 rounded-xl border border-stone-200/80 space-y-2">
      <div class="font-bold text-stone-700 text-[11px]">🐱 프사 무드 분포</div>
      <div class="flex flex-wrap gap-1.5">
        ${sortedAvatars.map(([av, cnt]) => `
          <span class="inline-flex items-center gap-1 bg-white border border-stone-200 px-2 py-1 rounded-lg text-[11px] font-bold text-stone-700 shadow-2xs">
            <span>${escapeMinglelimHtml(av)}</span>
            <span class="font-mono text-emerald-700">${cnt}</span>
          </span>
        `).join('')}
      </div>
    </div>
  ` : '';

  body.innerHTML = `
    <div class="grid grid-cols-3 gap-2 text-center">
      <div class="bg-emerald-50/70 border border-emerald-200/80 p-2.5 rounded-xl">
        <div class="text-[10px] text-emerald-800 font-bold">🌱 씨앗</div>
        <div class="text-base font-bold font-mono text-emerald-950 mt-0.5">${seedCount}개</div>
      </div>
      <div class="bg-teal-50/70 border border-teal-200/80 p-2.5 rounded-xl">
        <div class="text-[10px] text-teal-800 font-bold">🌿 곁가지</div>
        <div class="text-base font-bold font-mono text-teal-950 mt-0.5">${threadCount}개</div>
      </div>
      <div class="bg-rose-50/70 border border-rose-200/80 p-2.5 rounded-xl">
        <div class="text-[10px] text-rose-700 font-bold">❤️ 하트 찜</div>
        <div class="text-base font-bold font-mono text-rose-900 mt-0.5">${likedCount}개</div>
      </div>
    </div>

    <div class="flex items-center justify-between bg-stone-50 border border-stone-200/70 rounded-xl px-3 py-2 text-[11px]">
      <span class="text-stone-500">숲 방문일 <b class="text-stone-800 font-mono">${activeDates.size}일</b></span>
      <span class="text-stone-300">|</span>
      <span class="text-stone-500">최다 기록일 <b class="text-emerald-800 font-mono">${bestDayText}</b></span>
    </div>

    ${yearlyMonthlyHtml}

    <div class="bg-stone-50 p-3 rounded-xl border border-stone-200/80 space-y-2.5">
      <div class="font-bold text-stone-700 text-[11px]">🏷️ 주제별 씨앗 분포</div>
      ${topicBarsHtml}
    </div>

    ${avatarChipsHtml}
  `;
}

// 🐱 프사 이모지 변경 팝업 (독립 최상단 z-[110])
function openMinglelimAvatarPicker() {
  let picker = document.getElementById('modalMinglelimAvatarPicker');
  if (!picker) {
    picker = document.createElement('div');
    picker.id = 'modalMinglelimAvatarPicker';
    document.body.appendChild(picker);
  }

  picker.className = 'fixed inset-0 z-[110] bg-black/45 flex items-center justify-center p-4';
  picker.innerHTML = `
    <div class="bg-white rounded-2xl p-4 max-w-xs w-full shadow-2xl border border-stone-200 space-y-3">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2">
        <h4 class="text-xs font-bold text-stone-800">🐱 프사 이모지 변경</h4>
        <button type="button" onclick="closeMinglelimAvatarPicker()" class="text-stone-400 hover:text-stone-600 text-sm font-bold">✕</button>
      </div>
      <p class="text-[10px] text-stone-500 leading-relaxed">프사를 바꾸면 이전에 심은 씨앗은 당시 프사로 남고, 새 글부터 바뀐 프사로 기록돼요!</p>
      <div class="grid grid-cols-8 gap-1.5">
        ${MINGLELIM_AVATAR_PRESETS.map(em => `
          <button type="button" onclick="applyMinglelimAvatarChange('${em}')" class="h-8 rounded-lg bg-stone-50 hover:bg-emerald-100 border border-stone-200/80 flex items-center justify-center text-base transition">${em}</button>
        `).join('')}
      </div>
      <div class="flex gap-1.5 pt-1">
        <input type="text" id="customMinglelimAvatarInput" maxlength="4" placeholder="직접 입력 (예: 🦦)" class="flex-1 bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1.5 text-xs text-center focus:outline-none">
        <button type="button" onclick="applyMinglelimAvatarChange(document.getElementById('customMinglelimAvatarInput').value)" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shrink-0">변경</button>
      </div>
    </div>
  `;
  picker.classList.remove('hidden');
}

function closeMinglelimAvatarPicker() {
  document.getElementById('modalMinglelimAvatarPicker')?.classList.add('hidden');
}

function applyMinglelimAvatarChange(rawEmoji) {
  const nextAvatar = String(rawEmoji || '').trim();
  if (!nextAvatar) return;

  const prevAvatar = minglelimSettings.avatar || '🐱';
  closeMinglelimAvatarPicker();
  if (nextAvatar === prevAvatar) return;

  const { dateStr, timeStr, ts } = getMinglelimNowStrings();
  const history = Array.isArray(minglelimSettings.avatarHistory) ? [...minglelimSettings.avatarHistory] : [];
  history.unshift({ from: prevAvatar, to: nextAvatar, date: dateStr, time: timeStr, createdAt: ts });
  if (history.length > 50) history.length = 50;

  const nickInput = document.getElementById('mlSettingNick');
  const bioInput = document.getElementById('mlSettingBio');
  const logChk = document.getElementById('mlSettingLogAvatar');
  const shouldLogToFeed = logChk ? logChk.checked : minglelimSettings.logAvatarChangeToFeed;

  const patch = {
    avatar: nextAvatar,
    avatarHistory: history
  };
  if (nickInput) patch.nickname = nickInput.value.trim() || '밍글';
  if (bioInput) patch.bio = bioInput.value.trim() || '';
  if (logChk) patch.logAvatarChangeToFeed = shouldLogToFeed;

  saveMinglelimSettingsToFirebase(patch);

  if (shouldLogToFeed && db) {
    const logId = 'ml_av_' + ts;
    db.collection('minglelim_posts').doc(logId).set({
      id: logId,
      type: 'avatar_log',
      fromAvatar: prevAvatar,
      toAvatar: nextAvatar,
      text: `프사를 ${prevAvatar} → ${nextAvatar} 으로 변경했어요`,
      topic: '',
      liked: false,
      date: dateStr,
      time: timeStr,
      createdAt: ts,
      threads: []
    }).catch(console.error);
  }
}

function renderMinglelimAll() {
  renderMinglelimTopicSelectors();
  renderMinglelimCalendar();
  renderMinglelimFeed();
}

function renderMinglelimTopicSelectors() {
  const topics = minglelimSettings.topics || DEFAULT_MINGLELIM_TOPICS;
  const composeEl = document.getElementById('minglelimComposeTopics');
  if (composeEl) {
    composeEl.innerHTML = topics.map(t => {
      const active = minglelimSelectedTopic === t;
      const isBlindChip = isMinglelimTopicBlind(t);
      return `<button type="button" onclick="toggleMinglelimComposeTopic('${escapeMinglelimJs(t)}')" class="px-2 py-0.5 rounded-full text-[10px] font-bold border transition ${active ? (isBlindChip ? 'bg-[#e6ece4] text-[#3f5240] border-[#a8b8a4]' : 'bg-emerald-100 text-emerald-900 border-emerald-300') : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'}">${isBlindChip ? '🌫️ ' : ''}${escapeMinglelimHtml(t)}</button>`;
    }).join('');
  }

  const filterEl = document.getElementById('minglelimFilterTopicsBar');
  if (filterEl) {
    const allList = ['all', ...topics];
    filterEl.innerHTML = allList.map(t => {
      const active = minglelimFilterTopic === t;
      const isBlindChip = t !== 'all' && isMinglelimTopicBlind(t);
      const label = t === 'all' ? '전체 주제' : `${isBlindChip ? '🌫️ ' : ''}${t}`;
      return `<button type="button" onclick="setMinglelimFilterTopic('${escapeMinglelimJs(t)}')" class="px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap border transition ${active ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'}">${escapeMinglelimHtml(label)}</button>`;
    }).join('');
  }
}

function toggleMinglelimComposeTopic(topic) {
  minglelimSelectedTopic = (minglelimSelectedTopic === topic) ? '' : topic;
  if (isMinglelimTopicBlind(minglelimSelectedTopic)) {
    minglelimComposeBlind = true;
    minglelimComposeBlindAuto = true;
  } else if (minglelimComposeBlindAuto) {
    minglelimComposeBlind = false;
    minglelimComposeBlindAuto = false;
  }
  renderMinglelimTopicSelectors();
  syncMinglelimComposeBlindUI();
}

function setMinglelimFilterTopic(topic) {
  minglelimFilterTopic = topic;
  renderMinglelimTopicSelectors();
  renderMinglelimFeed();
}

function setMinglelimFeedTab(tab) {
  minglelimFeedTab = tab;
  const btnAll = document.getElementById('minglelimTabAll');
  const btnLiked = document.getElementById('minglelimTabLiked');
  if (btnAll) btnAll.className = `flex-1 py-1.5 rounded-xl text-[11px] font-bold transition ${tab === 'all' ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-500'}`;
  if (btnLiked) btnLiked.className = `flex-1 py-1.5 rounded-xl text-[11px] font-bold transition ${tab === 'liked' ? 'bg-rose-500 text-white' : 'bg-stone-100 text-stone-500'}`;
  renderMinglelimFeed();
}

function onMinglelimSearch(val) {
  minglelimSearchQuery = val || '';
  renderMinglelimFeed();
}

function changeMinglelimCalMonth(delta) {
  minglelimCalMonth += delta;
  if (minglelimCalMonth < 0) { minglelimCalMonth = 11; minglelimCalYear--; }
  if (minglelimCalMonth > 11) { minglelimCalMonth = 0; minglelimCalYear++; }
  renderMinglelimCalendar();
}

function selectMinglelimCalDate(dateStr) {
  minglelimSelectedDate = (minglelimSelectedDate === dateStr) ? null : dateStr;
  renderMinglelimCalendar();
  renderMinglelimFeed();
}

function renderMinglelimCalendar() {
  const titleEl = document.getElementById('minglelimCalTitle');
  const gridEl = document.getElementById('minglelimCalGrid');
  const summaryBarEl = document.getElementById('minglelimCalSummaryBar');
  if (!titleEl || !gridEl) return;

  titleEl.innerText = `${minglelimCalYear}년 ${minglelimCalMonth + 1}월`;

  const yPrefix = `${minglelimCalYear}-`;
  const mPrefix = `${minglelimCalYear}-${String(minglelimCalMonth + 1).padStart(2, '0')}`;
  let monthSeedCnt = 0;
  let monthThreadCnt = 0;
  let yearSeedCnt = 0;

  const countMap = {};
  minglelimPosts.forEach(p => {
    if (p.type === 'avatar_log') return;
    if (p.date) {
      countMap[p.date] = (countMap[p.date] || 0) + 1;
      if (p.date.startsWith(yPrefix)) yearSeedCnt += 1;
      if (p.date.startsWith(mPrefix)) {
        monthSeedCnt += 1;
        monthThreadCnt += Array.isArray(p.threads) ? p.threads.length : 0;
      }
    }
    if (minglelimSettings.calCountMode === 'with_threads' && Array.isArray(p.threads)) {
      p.threads.forEach(th => {
        const thDate = th.date || p.date;
        if (thDate) countMap[thDate] = (countMap[thDate] || 0) + 1;
      });
    }
  });

  if (summaryBarEl) {
    summaryBarEl.innerHTML = `
      <span>🌱 ${minglelimCalMonth + 1}월 씨앗 <b class="text-emerald-800 font-mono">${monthSeedCnt}개</b> · 곁가지 <b class="text-teal-700 font-mono">${monthThreadCnt}개</b></span>
      <span class="font-bold text-stone-600">🗓️ ${minglelimCalYear}년 누적 <b class="text-emerald-800 font-mono">${yearSeedCnt}개</b> ▸</span>
    `;
  }

  const firstDay = new Date(minglelimCalYear, minglelimCalMonth, 1).getDay();
  const lastDate = new Date(minglelimCalYear, minglelimCalMonth + 1, 0).getDate();
  const mStr = String(minglelimCalMonth + 1).padStart(2, '0');

  let html = '';
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="h-11 rounded-lg bg-stone-50/50"></div>`;
  }

  for (let d = 1; d <= lastDate; d++) {
    const dStr = String(d).padStart(2, '0');
    const dateKey = `${minglelimCalYear}-${mStr}-${dStr}`;
    const cnt = countMap[dateKey] || 0;
    const isSelected = minglelimSelectedDate === dateKey;

    let bgClass = 'bg-stone-50 border-stone-100 text-stone-600';
    if (cnt >= 4) bgClass = 'bg-emerald-200/80 border-emerald-300 text-emerald-950';
    else if (cnt >= 2) bgClass = 'bg-emerald-100 border-emerald-200 text-emerald-900';
    else if (cnt === 1) bgClass = 'bg-emerald-50 border-emerald-200/70 text-emerald-800';

    const ringClass = isSelected ? 'ring-2 ring-emerald-600 border-emerald-600' : '';

    html += `
      <button type="button" onclick="selectMinglelimCalDate('${dateKey}')" class="h-11 rounded-lg border ${bgClass} ${ringClass} p-1 flex flex-col items-center justify-between transition hover:scale-105">
        <span class="text-[9px] font-bold leading-none">${d}</span>
        ${cnt > 0
          ? `<span class="text-[8px] font-mono font-bold text-emerald-800 leading-none">🌱${cnt}</span>`
          : `<span class="text-[8px] text-stone-300 leading-none">·</span>`}
      </button>
    `;
  }
  gridEl.innerHTML = html;
}

function publishMinglelimSeed() {
  const input = document.getElementById('minglelimPostInput');
  const text = input ? input.value.trim() : '';
  if (!text) {
    alert('심을 생각의 씨앗 내용을 입력해주세요! 🌱');
    return;
  }

  const { dateStr, timeStr, ts } = getMinglelimNowStrings();
  const id = 'ml_' + ts;
  const isBlind = !!minglelimComposeBlind;

  const newPost = {
    id,
    type: 'post',
    avatar: minglelimSettings.avatar || '🐱',
    text,
    topic: minglelimSelectedTopic || '',
    liked: false,
    isBlind,
    date: dateStr,
    time: timeStr,
    createdAt: ts,
    threads: []
  };

  input.value = '';
  input.style.height = 'auto';
  minglelimSelectedTopic = (minglelimSettings.defaultTopic && (minglelimSettings.topics || []).includes(minglelimSettings.defaultTopic))
    ? minglelimSettings.defaultTopic
    : '';
  minglelimComposeBlind = isMinglelimTopicBlind(minglelimSelectedTopic);
  minglelimComposeBlindAuto = minglelimComposeBlind;
  renderMinglelimTopicSelectors();
  syncMinglelimComposeBlindUI();

  if (db) {
    db.collection('minglelim_posts').doc(id).set(newPost).catch(console.error);
  }
  showMinglelimToast(isBlind ? '🌫️ 안개 속에 씨앗을 숨겨 심었어요!' : '🌱 생각의 씨앗을 심었어요!');
}

function toggleMinglelimLike(postId) {
  const post = minglelimPosts.find(p => p.id === postId);
  if (!post || !db) return;
  db.collection('minglelim_posts').doc(postId).update({ liked: !post.liked }).catch(console.error);
}

function toggleMinglelimThreadLike(postId, threadIdx) {
  const post = minglelimPosts.find(p => p.id === postId);
  if (!post || !Array.isArray(post.threads) || !post.threads[threadIdx] || !db) return;
  const threads = [...post.threads];
  threads[threadIdx] = { ...threads[threadIdx], liked: !threads[threadIdx].liked };
  db.collection('minglelim_posts').doc(postId).update({ threads }).catch(console.error);
}

function deleteMinglelimPost(postId, silent = false) {
  if (!silent && !confirm('이 씨앗과 달린 곁가지들을 모두 삭제할까요?')) return;
  if (minglelimRevealedPostId === postId) minglelimRevealedPostId = null;
  if (minglelimRevealedThreadKey && minglelimRevealedThreadKey.startsWith(postId + ':')) {
    minglelimRevealedThreadKey = null;
  }
  if (db) {
    db.collection('minglelim_posts').doc(postId).delete().catch(console.error);
  }
}

// ✏️ 씨앗 & 곁가지 전용 커스텀 수정 모달 (블라인드 토글 포함)
function openMinglelimEditPost(postId) {
  const post = minglelimPosts.find(p => p.id === postId);
  if (!post) return;
  minglelimEditTarget = {
    kind: 'post',
    postId,
    topic: post.topic || '',
    isBlind: !!post.isBlind
  };
  openMinglelimEditModalUI({
    title: '🌱 씨앗 수정하기',
    subInfo: `${(post.date || '').replace(/-/g, '.')} ${post.time || ''}`,
    text: post.text || '',
    showTopics: true
  });
}

function editMinglelimThread(postId, threadIdx) {
  const post = minglelimPosts.find(p => p.id === postId);
  if (!post || !Array.isArray(post.threads) || !post.threads[threadIdx]) return;
  const th = post.threads[threadIdx];
  minglelimEditTarget = {
    kind: 'thread',
    postId,
    threadIdx,
    topic: '',
    isBlind: !!th.isBlind
  };
  openMinglelimEditModalUI({
    title: '🌿 곁가지 수정하기',
    subInfo: `${(th.date || '').replace(/-/g, '.')} ${th.time || ''}`,
    text: th.text || '',
    showTopics: false
  });
}

function syncMinglelimEditBlindUI() {
  const chk = document.getElementById('minglelimEditBlindChk');
  const label = document.getElementById('minglelimEditBlindLabel');
  const isBlind = !!(minglelimEditTarget && minglelimEditTarget.isBlind);
  if (chk) chk.checked = isBlind;
  if (label) {
    label.className = `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer select-none transition w-full ${isBlind ? 'bg-[#e6ece4] text-[#3f5240] border-[#b9c8b6]' : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'}`;
  }
}

function onMinglelimEditBlindToggle(checked) {
  if (!minglelimEditTarget) return;
  minglelimEditTarget.isBlind = !!checked;
  syncMinglelimEditBlindUI();
}

function openMinglelimEditModalUI({ title, subInfo, text, showTopics }) {
  let modal = document.getElementById('modalMinglelimEdit');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalMinglelimEdit';
    document.body.appendChild(modal);
  }

  modal.className = 'fixed inset-0 z-[105] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="bg-white rounded-2xl w-full max-w-sm p-4 shadow-2xl border border-emerald-200/90 space-y-3">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5">
        <div>
          <h4 class="text-xs font-bold text-stone-800">${title}</h4>
          <p class="text-[10px] text-stone-400 font-mono">${subInfo}</p>
        </div>
        <button type="button" onclick="closeMinglelimEditModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold transition">✕</button>
      </div>

      ${showTopics ? `
        <div class="space-y-1.5">
          <div class="text-[10px] font-bold text-stone-500">🏷️ 주제 분류</div>
          <div id="minglelimEditTopicsBox" class="flex items-center gap-1 flex-wrap"></div>
        </div>
      ` : ''}

      <div class="space-y-1">
        <div class="text-[10px] font-bold text-stone-500">✍️ 내용</div>
        <textarea id="minglelimEditTextarea" rows="4" oninput="autoResizeMinglelimTextarea(this)" class="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs text-stone-800 leading-relaxed resize-none focus:outline-none focus:border-emerald-400 max-h-56 overflow-y-auto"></textarea>
      </div>

      <label id="minglelimEditBlindLabel" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer select-none transition w-full">
        <input type="checkbox" id="minglelimEditBlindChk" onchange="onMinglelimEditBlindToggle(this.checked)" class="rounded accent-[#526953] w-3.5 h-3.5">
        <span>🌫️ 안개 블라인드 처리 (피드에서 가리기)</span>
      </label>

      <div class="flex gap-2 pt-1">
        <button type="button" onclick="closeMinglelimEditModal()" class="flex-1 py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-bold transition">취소</button>
        <button type="button" onclick="saveMinglelimEditModal()" class="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition">💾 수정 저장</button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');

  if (showTopics) renderMinglelimEditTopics();
  syncMinglelimEditBlindUI();
  const ta = document.getElementById('minglelimEditTextarea');
  if (ta) {
    ta.value = text;
    setTimeout(() => {
      autoResizeMinglelimTextarea(ta);
      ta.focus();
    }, 20);
  }
}

function renderMinglelimEditTopics() {
  const box = document.getElementById('minglelimEditTopicsBox');
  if (!box || !minglelimEditTarget) return;
  const topics = minglelimSettings.topics || DEFAULT_MINGLELIM_TOPICS;
  const curTopic = minglelimEditTarget.topic || '';

  const noneBtn = `<button type="button" onclick="selectMinglelimEditTopic('')" class="px-2 py-0.5 rounded-full text-[10px] font-bold border transition ${!curTopic ? 'bg-stone-700 text-white border-stone-700' : 'bg-stone-50 text-stone-500 border-stone-200'}">분류 없음</button>`;
  const topicBtns = topics.map(t => {
    const active = curTopic === t;
    const isBlindChip = isMinglelimTopicBlind(t);
    return `<button type="button" onclick="selectMinglelimEditTopic('${escapeMinglelimJs(t)}')" class="px-2 py-0.5 rounded-full text-[10px] font-bold border transition ${active ? (isBlindChip ? 'bg-[#e6ece4] text-[#3f5240] border-[#a8b8a4]' : 'bg-emerald-100 text-emerald-900 border-emerald-300') : 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-stone-100'}">${isBlindChip ? '🌫️ ' : ''}${escapeMinglelimHtml(t)}</button>`;
  }).join('');

  box.innerHTML = noneBtn + topicBtns;
}

function selectMinglelimEditTopic(topic) {
  if (!minglelimEditTarget) return;
  minglelimEditTarget.topic = topic;
  if (isMinglelimTopicBlind(topic)) {
    minglelimEditTarget.isBlind = true;
    syncMinglelimEditBlindUI();
  }
  renderMinglelimEditTopics();
}

function closeMinglelimEditModal() {
  document.getElementById('modalMinglelimEdit')?.classList.add('hidden');
  minglelimEditTarget = null;
}

function saveMinglelimEditModal() {
  if (!minglelimEditTarget || !db) return;
  const ta = document.getElementById('minglelimEditTextarea');
  const nextText = ta ? ta.value.trim() : '';
  if (!nextText) {
    alert('내용을 입력해주세요!');
    ta?.focus();
    return;
  }

  if (minglelimEditTarget.kind === 'post') {
    const { postId, topic, isBlind } = minglelimEditTarget;
    if (isBlind && minglelimRevealedPostId === postId) {
      minglelimRevealedPostId = null;
      minglelimRevealedThreadKey = null;
    }
    closeMinglelimEditModal();
    db.collection('minglelim_posts').doc(postId).update({
      text: nextText,
      topic: topic || '',
      isBlind: !!isBlind
    }).catch(console.error);
    showMinglelimToast('🌱 씨앗이 수정되었어요!');
  } else if (minglelimEditTarget.kind === 'thread') {
    const { postId, threadIdx, isBlind } = minglelimEditTarget;
    const post = minglelimPosts.find(p => p.id === postId);
    if (isBlind && minglelimRevealedThreadKey === `${postId}:${threadIdx}`) {
      minglelimRevealedThreadKey = null;
    }
    closeMinglelimEditModal();
    if (!post || !Array.isArray(post.threads) || !post.threads[threadIdx]) return;
    const threads = [...post.threads];
    threads[threadIdx] = { ...threads[threadIdx], text: nextText, isBlind: !!isBlind };
    db.collection('minglelim_posts').doc(postId).update({ threads }).catch(console.error);
    showMinglelimToast('🌿 곁가지가 수정되었어요!');
  }
}

function toggleMinglelimThreadForm(postId) {
  const box = document.getElementById(`mlThreadForm_${postId}`);
  if (!box) return;
  const willOpen = box.classList.contains('hidden');
  box.classList.toggle('hidden');
  if (willOpen) {
    const post = minglelimPosts.find(p => p.id === postId);
    const chk = document.getElementById(`mlThreadBlind_${postId}`);
    if (chk) chk.checked = !!(post && post.isBlind);
    box.querySelector('textarea')?.focus();
  }
}

function addMinglelimThread(postId) {
  const post = minglelimPosts.find(p => p.id === postId);
  const ta = document.getElementById(`mlThreadInput_${postId}`);
  const chk = document.getElementById(`mlThreadBlind_${postId}`);
  const text = ta ? ta.value.trim() : '';
  if (!post || !text || !db) return;

  const { dateStr, timeStr, ts } = getMinglelimNowStrings();
  const threads = Array.isArray(post.threads) ? [...post.threads] : [];
  threads.push({
    id: 'th_' + ts,
    avatar: minglelimSettings.avatar || '🐱',
    text,
    liked: false,
    isBlind: chk ? !!chk.checked : !!post.isBlind,
    date: dateStr,
    time: timeStr,
    createdAt: ts
  });

  ta.value = '';
  db.collection('minglelim_posts').doc(postId).update({ threads }).catch(console.error);
}

function deleteMinglelimThread(postId, threadIdx) {
  const post = minglelimPosts.find(p => p.id === postId);
  if (!post || !Array.isArray(post.threads)) return;
  if (!confirm('이 곁가지를 삭제할까요?')) return;

  if (minglelimRevealedThreadKey === `${postId}:${threadIdx}`) {
    minglelimRevealedThreadKey = null;
  }
  const threads = [...post.threads];
  threads.splice(threadIdx, 1);
  if (db) {
    db.collection('minglelim_posts').doc(postId).update({ threads }).catch(console.error);
  }
}

function renderMinglelimThreadContentHtml(postId, th, idx, parentTopic) {
  const isBlind = !!th.isBlind;
  const isRevealed = minglelimRevealedThreadKey === `${postId}:${idx}`;
  const phrase = getMinglelimBlindPhrase({ ...th, topic: th.topic || parentTopic }, `${postId}_th_${idx}`);

  if (isBlind && !isRevealed) {
    return `
      <div class="relative overflow-hidden rounded-lg bg-[#e6ece4]/80 border border-[#cfd9cc] min-h-[54px] flex items-center justify-center p-2">
        <div class="w-full blur-[6px] opacity-35 select-none pointer-events-none" aria-hidden="true">
          <p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap break-words">${escapeMinglelimHtml(th.text)}</p>
          ${renderMinglelimImagesHtml(th, true)}
        </div>
        <div class="absolute inset-0 bg-[#eef2ed]/75 flex items-center justify-between gap-2 px-2.5">
          <span class="text-[10px] font-semibold text-[#475948] truncate">🌫️ ${escapeMinglelimHtml(phrase)}</span>
          <button type="button" onclick="toggleMinglelimThreadReveal('${escapeMinglelimJs(postId)}', ${idx})" class="px-2 py-0.5 rounded-full bg-white/90 hover:bg-white text-[#3f5240] border border-[#b9c8b6] text-[9px] font-bold shrink-0 transition">안개 걷기</button>
        </div>
      </div>
    `;
  }

  return `
    <p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap break-words">${escapeMinglelimHtml(th.text)}</p>
    ${renderMinglelimImagesHtml(th, false)}
    ${isBlind ? `<div class="pt-0.5 flex justify-end"><button type="button" onclick="toggleMinglelimThreadReveal('${escapeMinglelimJs(postId)}', ${idx})" class="text-[9px] font-bold text-[#475948] hover:underline">🌫️ 다시 숨기기</button></div>` : ''}
  `;
}

function renderMinglelimPostCardHtml(p, displayNick) {
  if (p.type === 'avatar_log') {
    return `
      <div class="bg-amber-50/70 border border-amber-200/70 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="shrink-0">✨</span>
          <span class="font-mono text-[10px] text-amber-800/70 shrink-0">${(p.date || '').slice(5).replace('-', '.')} ${p.time || ''}</span>
          <span class="text-amber-950 font-medium truncate">${escapeMinglelimHtml(p.text)}</span>
        </div>
        <button type="button" onclick="deleteMinglelimPost('${escapeMinglelimJs(p.id)}', true)" title="알림 카드 지우기" class="text-amber-400 hover:text-rose-500 text-xs shrink-0 px-1">✕</button>
      </div>
    `;
  }

  const isBlind = !!p.isBlind;
  const isRevealed = minglelimRevealedPostId === p.id;
  const postAvatar = escapeMinglelimHtml(p.avatar || minglelimSettings.avatar || '🐱');
  const threads = Array.isArray(p.threads) ? p.threads : [];
  const safePostId = escapeMinglelimJs(p.id);

  const cardClass = isBlind
    ? (isRevealed ? 'bg-[#f4f7f3] border-[#c5d1c2]' : 'bg-[#eef2ed] border-[#c5d1c2]')
    : 'bg-white border-stone-200/80';

  const threadsHtml = threads.length > 0 ? `
    <div class="mt-2.5 pl-3 border-l-2 ${isBlind ? 'border-[#c5d1c2]' : 'border-emerald-200'} space-y-2">
      ${threads.map((th, idx) => {
        const thAvatar = escapeMinglelimHtml(th.avatar || p.avatar || '🌿');
        const thBlind = !!th.isBlind;
        return `
          <div class="rounded-xl p-2 border space-y-1 ${thBlind ? 'bg-[#eef2ed]/90 border-[#c5d1c2]' : 'bg-emerald-50/40 border-emerald-100/80'}">
            <div class="flex items-center justify-between text-[9px] text-stone-400 font-mono">
              <span class="flex items-center gap-1">${thAvatar} ${th.date} ${th.time}${thBlind ? ' <span class="text-[#526953] font-sans font-bold">🌫️</span>' : ''}</span>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="toggleMinglelimThreadLike('${safePostId}', ${idx})" class="text-[11px] leading-none transition ${th.liked ? 'text-rose-500' : 'text-stone-300 hover:text-rose-400'}" title="곁가지 하트">${th.liked ? '❤️' : '🤍'}</button>
                <button type="button" onclick="editMinglelimThread('${safePostId}', ${idx})" class="hover:text-stone-700" title="수정">✏️</button>
                <button type="button" onclick="deleteMinglelimThread('${safePostId}', ${idx})" class="hover:text-rose-500" title="삭제">✕</button>
              </div>
            </div>
            ${renderMinglelimThreadContentHtml(p.id, th, idx, p.topic)}
          </div>
        `;
      }).join('')}
    </div>
  ` : '';

  let bodySectionHtml = '';
  if (isBlind && !isRevealed) {
    const phrase = getMinglelimBlindPhrase(p, p.id);
    const threadHint = threads.length > 0
      ? `<span class="text-[9px] text-[#5e705f]">곁가지 ${threads.length}개도 안개 속에 있어요</span>`
      : '';
    bodySectionHtml = `
      <div class="relative overflow-hidden rounded-xl bg-[#e6ece4]/80 border border-[#cfd9cc] min-h-[78px] flex items-center justify-center p-3">
        <div class="w-full blur-[7px] opacity-35 select-none pointer-events-none space-y-1.5" aria-hidden="true">
          <p class="text-xs text-stone-700 leading-relaxed whitespace-pre-wrap break-words">${escapeMinglelimHtml(p.text)}</p>
          ${renderMinglelimImagesHtml(p, true)}
        </div>
        <div class="absolute inset-0 bg-gradient-to-b from-[#eef2ed]/65 via-[#e7ede5]/75 to-[#eef2ed]/85 flex flex-col items-center justify-center gap-1 px-3 text-center">
          <p class="text-[11px] font-semibold text-[#475948] tracking-tight">🌫️ ${escapeMinglelimHtml(phrase)}</p>
          ${threadHint}
          <button type="button" onclick="toggleMinglelimPostReveal('${safePostId}')" class="mt-0.5 px-2.5 py-1 rounded-full bg-white/95 hover:bg-white text-[#3f5240] border border-[#b9c8b6] text-[10px] font-bold shadow-2xs transition">안개 걷기</button>
        </div>
      </div>
    `;
  } else {
    bodySectionHtml = `
      <p class="text-xs text-stone-800 leading-relaxed whitespace-pre-wrap break-words">${escapeMinglelimHtml(p.text)}</p>
      ${renderMinglelimImagesHtml(p, false)}
      ${threadsHtml}
    `;
  }

  return `
    <div class="${cardClass} rounded-2xl p-3.5 border shadow-2xs space-y-2 transition-colors">
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="text-xs font-bold text-stone-800">${postAvatar} ${displayNick}</span>
          <span class="text-[10px] text-stone-400 font-mono">${(p.date || '').replace(/-/g, '.')} ${p.time || ''}</span>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${isBlind ? `<span class="text-[9px] bg-[#e2e9e0] text-[#475948] border border-[#c5d1c2] px-1.5 py-0.5 rounded-full font-bold">🌫️ 블라인드</span>` : ''}
          ${p.topic ? `<span class="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-0.5 rounded-full font-bold">${escapeMinglelimHtml(p.topic)}</span>` : ''}
          <button type="button" onclick="openMinglelimEditPost('${safePostId}')" class="text-stone-400 hover:text-stone-600 text-[11px]" title="수정">✏️</button>
          <button type="button" onclick="deleteMinglelimPost('${safePostId}')" class="text-stone-400 hover:text-rose-500 text-xs" title="삭제">✕</button>
        </div>
      </div>

      ${bodySectionHtml}

      <div class="flex items-center gap-3 pt-1.5 border-t ${isBlind ? 'border-[#d6ded4]' : 'border-stone-100'} text-[11px]">
        <button type="button" onclick="toggleMinglelimLike('${safePostId}')" class="flex items-center gap-1 font-bold transition ${p.liked ? 'text-rose-500' : 'text-stone-400 hover:text-rose-400'}">
          <span>${p.liked ? '❤️' : '🤍'}</span>
          <span>${p.liked ? '찜함' : '하트'}</span>
        </button>
        <button type="button" onclick="toggleMinglelimThreadForm('${safePostId}')" class="flex items-center gap-1 text-stone-400 hover:text-emerald-700 font-bold transition">
          <span>🌿 곁가지 달기</span>
          ${threads.length > 0 ? `<span class="text-[10px] font-mono text-emerald-700">(${threads.length})</span>` : ''}
        </button>
        ${isBlind && isRevealed ? `<button type="button" onclick="toggleMinglelimPostReveal('${safePostId}')" class="ml-auto text-[10px] font-bold text-[#475948] hover:underline">🌫️ 다시 숨기기</button>` : ''}
      </div>

      <!-- 🌿 곁가지 입력 폼 -->
      <div id="mlThreadForm_${escapeMinglelimHtml(p.id)}" class="hidden pt-1.5 space-y-1.5">
        <textarea id="mlThreadInput_${escapeMinglelimHtml(p.id)}" rows="2" oninput="autoResizeMinglelimTextarea(this)" placeholder="이 씨앗에 이어서 곁가지(타래) 달기..." class="w-full bg-white/80 border border-emerald-200 rounded-xl p-2 text-[11px] text-stone-800 resize-none focus:outline-none"></textarea>
        <div class="flex items-center justify-between gap-1.5">
          <label class="inline-flex items-center gap-1 text-[10px] font-bold text-[#475948] cursor-pointer select-none">
            <input type="checkbox" id="mlThreadBlind_${escapeMinglelimHtml(p.id)}" ${isBlind ? 'checked' : ''} class="rounded accent-[#526953] w-3 h-3">
            <span>🌫️ 블라인드</span>
          </label>
          <div class="flex gap-1.5">
            <button type="button" onclick="toggleMinglelimThreadForm('${safePostId}')" class="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-500 text-[10px] font-bold">취소</button>
            <button type="button" onclick="addMinglelimThread('${safePostId}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold">🌿 곁가지 심기</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderMinglelimLikedThreadCardHtml(p, th, threadIdx, displayNick) {
  const thAvatar = escapeMinglelimHtml(th.avatar || p.avatar || minglelimSettings.avatar || '🐱');
  const rawParent = String(p.text || '').replace(/\s+/g, ' ').trim();
  const parentSnippet = p.isBlind
    ? '🌫️ 안개에 가려진 씨앗'
    : (rawParent.length > 26 ? rawParent.slice(0, 26) + '...' : rawParent);
  const thBlind = !!th.isBlind;
  const isRevealed = minglelimRevealedThreadKey === `${p.id}:${threadIdx}`;
  const safePostId = escapeMinglelimJs(p.id);

  return `
    <div class="${thBlind ? 'bg-[#eef2ed] border-[#c5d1c2]' : 'bg-white border-rose-200/70'} rounded-2xl p-3.5 border shadow-2xs space-y-2">
      <div class="flex items-center justify-between gap-2 ${thBlind ? 'bg-[#e4ebe2] border-[#cfd9cc] text-[#475948]' : 'bg-emerald-50/60 border-emerald-100 text-emerald-800'} border rounded-lg px-2 py-1 text-[10px]">
        <span class="truncate">🌿 원글 씨앗: ${escapeMinglelimHtml(parentSnippet)}</span>
        ${p.topic ? `<span class="text-[9px] bg-white text-emerald-800 border border-emerald-200 px-1.5 py-0.2 rounded-full font-bold shrink-0">${escapeMinglelimHtml(p.topic)}</span>` : ''}
      </div>

      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="text-xs font-bold text-stone-800">${thAvatar} ${displayNick}</span>
          <span class="text-[10px] text-stone-400 font-mono">${(th.date || p.date || '').replace(/-/g, '.')} ${th.time || ''}</span>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${thBlind ? `<span class="text-[9px] bg-[#e2e9e0] text-[#475948] border border-[#c5d1c2] px-1.5 py-0.5 rounded-full font-bold">🌫️ 블라인드</span>` : ''}
          <button type="button" onclick="editMinglelimThread('${safePostId}', ${threadIdx})" class="text-stone-400 hover:text-stone-600 text-[11px]" title="수정">✏️</button>
          <button type="button" onclick="deleteMinglelimThread('${safePostId}', ${threadIdx})" class="text-stone-400 hover:text-rose-500 text-xs" title="삭제">✕</button>
        </div>
      </div>

      ${thBlind && !isRevealed ? `
        <div class="relative overflow-hidden rounded-xl bg-[#e6ece4]/80 border border-[#cfd9cc] min-h-[68px] flex items-center justify-center p-2.5">
          <div class="w-full blur-[7px] opacity-35 select-none pointer-events-none" aria-hidden="true">
            <p class="text-xs text-stone-700 leading-relaxed whitespace-pre-wrap break-words">${escapeMinglelimHtml(th.text)}</p>
            ${renderMinglelimImagesHtml(th, true)}
          </div>
          <div class="absolute inset-0 bg-[#eef2ed]/75 flex flex-col items-center justify-center gap-1 px-3 text-center">
            <p class="text-[11px] font-semibold text-[#475948]">🌫️ ${escapeMinglelimHtml(getMinglelimBlindPhrase({ ...th, topic: p.topic }, `${p.id}_th_${threadIdx}`))}</p>
            <button type="button" onclick="toggleMinglelimThreadReveal('${safePostId}', ${threadIdx})" class="px-2.5 py-0.5 rounded-full bg-white/95 hover:bg-white text-[#3f5240] border border-[#b9c8b6] text-[10px] font-bold shadow-2xs transition">안개 걷기</button>
          </div>
        </div>
      ` : `
        <p class="text-xs text-stone-800 leading-relaxed whitespace-pre-wrap break-words">${escapeMinglelimHtml(th.text)}</p>
        ${renderMinglelimImagesHtml(th, false)}
      `}

      <div class="flex items-center gap-3 pt-1.5 border-t ${thBlind ? 'border-[#d6ded4]' : 'border-stone-100'} text-[11px]">
        <button type="button" onclick="toggleMinglelimThreadLike('${safePostId}', ${threadIdx})" class="flex items-center gap-1 font-bold text-rose-500 transition">
          <span>❤️</span>
          <span>찜함</span>
        </button>
        ${thBlind && isRevealed ? `<button type="button" onclick="toggleMinglelimThreadReveal('${safePostId}', ${threadIdx})" class="ml-auto text-[10px] font-bold text-[#475948] hover:underline">🌫️ 다시 숨기기</button>` : ''}
      </div>
    </div>
  `;
}

function renderMinglelimFeed() {
  const listEl = document.getElementById('minglelimFeedList');
  const badgeEl = document.getElementById('minglelimDateFilterBadge');
  if (!listEl) return;

  const realSeedPosts = minglelimPosts.filter(p => p.type !== 'avatar_log');
  let likedCount = 0;
  realSeedPosts.forEach(p => {
    if (p.liked) likedCount += 1;
    if (Array.isArray(p.threads)) {
      p.threads.forEach(th => {
        if (th.liked) likedCount += 1;
      });
    }
  });

  const btnAll = document.getElementById('minglelimTabAll');
  const btnLiked = document.getElementById('minglelimTabLiked');
  if (btnAll) btnAll.innerText = `📰 전체 피드 (${realSeedPosts.length})`;
  if (btnLiked) btnLiked.innerText = `❤️ 하트함 (${likedCount})`;

  if (badgeEl) {
    if (minglelimSelectedDate) {
      badgeEl.className = 'flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5 text-[11px]';
      badgeEl.innerHTML = `
        <span class="font-bold text-emerald-900">📅 ${minglelimSelectedDate} 심은 씨앗 모아보기</span>
        <button type="button" onclick="selectMinglelimCalDate('${minglelimSelectedDate}')" class="text-[10px] bg-white border border-emerald-200 text-emerald-800 px-2 py-0.5 rounded-lg font-bold">✕ 해제</button>
      `;
    } else {
      badgeEl.className = 'hidden';
      badgeEl.innerHTML = '';
    }
  }

  const q = minglelimSearchQuery.trim().toLowerCase();
  const displayNick = escapeMinglelimHtml(minglelimSettings.nickname || '밍글');

  if (minglelimFeedTab === 'liked') {
    const likedEntries = [];
    realSeedPosts.forEach(p => {
      if (minglelimFilterTopic !== 'all' && p.topic !== minglelimFilterTopic) return;
      const inMain = (p.text || '').toLowerCase().includes(q) || (p.topic || '').toLowerCase().includes(q);
      const threads = Array.isArray(p.threads) ? p.threads : [];

      if (p.liked) {
        const matchDate = !minglelimSelectedDate || p.date === minglelimSelectedDate ||
          (minglelimSettings.calCountMode === 'with_threads' && threads.some(th => th.date === minglelimSelectedDate));
        const inThreads = threads.some(th => (th.text || '').toLowerCase().includes(q));
        if (matchDate && (!q || inMain || inThreads)) {
          likedEntries.push({ kind: 'post', post: p, sortTs: p.createdAt || 0 });
        }
      } else {
        threads.forEach((th, idx) => {
          if (!th.liked) return;
          const thDate = th.date || p.date;
          if (minglelimSelectedDate && thDate !== minglelimSelectedDate) return;
          if (q && !inMain && !(th.text || '').toLowerCase().includes(q)) return;
          likedEntries.push({ kind: 'thread', post: p, thread: th, threadIdx: idx, sortTs: th.createdAt || p.createdAt || 0 });
        });
      }
    });

    likedEntries.sort((a, b) => b.sortTs - a.sortTs);

    if (likedEntries.length === 0) {
      listEl.innerHTML = `
        <div class="bg-white rounded-2xl p-6 text-center text-stone-400 text-xs border border-stone-200/80">
          <p>하트를 누른 씨앗이나 곁가지가 아직 없어요 🤍</p>
          <p class="text-[10px] mt-1">간직하고 싶은 문장에 하트를 톡 눌러보세요!</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = likedEntries.map(entry => (
      entry.kind === 'post'
        ? renderMinglelimPostCardHtml(entry.post, displayNick)
        : renderMinglelimLikedThreadCardHtml(entry.post, entry.thread, entry.threadIdx, displayNick)
    )).join('');
    return;
  }

  const filtered = minglelimPosts.filter(p => {
    const isLog = p.type === 'avatar_log';
    if (minglelimFilterTopic !== 'all' && (isLog || p.topic !== minglelimFilterTopic)) return false;
    if (minglelimSelectedDate) {
      const matchPostDate = p.date === minglelimSelectedDate;
      const matchThreadDate = !isLog && minglelimSettings.calCountMode === 'with_threads' &&
        Array.isArray(p.threads) && p.threads.some(th => th.date === minglelimSelectedDate);
      if (!matchPostDate && !matchThreadDate) return false;
    }
    if (q) {
      const inMain = (p.text || '').toLowerCase().includes(q) || (p.topic || '').toLowerCase().includes(q);
      const inThreads = (p.threads || []).some(th => (th.text || '').toLowerCase().includes(q));
      if (!inMain && !inThreads) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="bg-white rounded-2xl p-6 text-center text-stone-400 text-xs border border-stone-200/80">
        <p>아직 심어진 생각의 씨앗이 없어요 🌱</p>
        <p class="text-[10px] mt-1">위 입력창에 가볍게 한마디를 남겨보세요!</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered.map(p => renderMinglelimPostCardHtml(p, displayNick)).join('');
}

// ⚙️ 밍글림 통합 설정 모달
function openMinglelimSettings() {
  document.getElementById('modalMinglelimSettings')?.classList.remove('hidden');
  renderMinglelimSettingsModalContent();
}

function closeMinglelimSettings() {
  document.getElementById('modalMinglelimSettings')?.classList.add('hidden');
}

function renderMinglelimSettingsModalContent() {
  const body = document.getElementById('minglelimSettingsBody');
  if (!body) return;

  const topics = minglelimSettings.topics || DEFAULT_MINGLELIM_TOPICS;
  const history = Array.isArray(minglelimSettings.avatarHistory) ? minglelimSettings.avatarHistory : [];

  body.innerHTML = `
    <!-- 1. 프로필 & 프사 변경 로그 설정 -->
    <div class="bg-stone-50 p-3 rounded-xl border border-stone-200/80 space-y-2.5">
      <div class="font-bold text-stone-700 text-[11px]">🐱 프로필 & 프사 설정</div>
      <div class="flex items-center gap-2.5">
        <button type="button" onclick="openMinglelimAvatarPicker()" title="클릭해서 프사 이모지 변경" class="w-11 h-11 rounded-full bg-white hover:bg-emerald-50 border border-emerald-300 flex items-center justify-center text-xl shadow-2xs shrink-0 transition">${escapeMinglelimHtml(minglelimSettings.avatar || '🐱')}</button>
        <div class="flex-1 space-y-1.5">
          <input type="text" id="mlSettingNick" value="${escapeMinglelimHtml(minglelimSettings.nickname || '밍글')}" placeholder="닉네임" class="w-full bg-white border border-stone-200 rounded-lg px-2.5 py-1 text-[11px] font-bold">
          <input type="text" id="mlSettingBio" value="${escapeMinglelimHtml(minglelimSettings.bio || '')}" placeholder="한 줄 소개" class="w-full bg-white border border-stone-200 rounded-lg px-2.5 py-1 text-[10px]">
        </div>
      </div>

      <label class="flex items-center justify-between pt-2 border-t border-stone-200/60 cursor-pointer">
        <div>
          <span class="font-bold text-stone-700 text-[11px] block">✨ 프사 변경 알림 카드 피드 노출</span>
          <span class="text-[9px] text-stone-400">프사를 바꿀 때 타임라인에도 변경 로그 카드 등록</span>
        </div>
        <input type="checkbox" id="mlSettingLogAvatar" ${minglelimSettings.logAvatarChangeToFeed ? 'checked' : ''} class="rounded text-emerald-600 w-4 h-4">
      </label>

      ${history.length > 0 ? `
        <div class="pt-1.5 border-t border-stone-200/60 space-y-1">
          <div class="text-[10px] font-bold text-stone-500">📜 최근 프사 변경 히스토리 (${history.length}건)</div>
          <div class="max-h-20 overflow-y-auto space-y-1 pr-1">
            ${history.slice(0, 15).map(h => `
              <div class="flex items-center justify-between text-[10px] bg-white px-2 py-1 rounded border border-stone-100">
                <span>${escapeMinglelimHtml(h.from)} → ${escapeMinglelimHtml(h.to)}</span>
                <span class="font-mono text-stone-400">${h.date} ${h.time}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>

    <!-- 2. 작성 & 달력 집계 설정 -->
    <div class="bg-stone-50 p-3 rounded-xl border border-stone-200/80 space-y-2.5">
      <div class="font-bold text-stone-700 text-[11px]">📅 작성 & 달력 옵션</div>
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] text-stone-600">기본 선택 주제</span>
        <select id="mlSettingDefaultTopic" class="bg-white border border-stone-200 rounded-lg px-2 py-1 text-[11px] text-stone-700">
          <option value="" ${!minglelimSettings.defaultTopic ? 'selected' : ''}>선택 안 함</option>
          ${topics.map(t => `<option value="${escapeMinglelimHtml(t)}" ${minglelimSettings.defaultTopic === t ? 'selected' : ''}>${escapeMinglelimHtml(t)}</option>`).join('')}
        </select>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] text-stone-600">달력 🌱 개수 기준</span>
        <select id="mlSettingCalCountMode" class="bg-white border border-stone-200 rounded-lg px-2 py-1 text-[11px] text-stone-700">
          <option value="posts" ${minglelimSettings.calCountMode === 'posts' ? 'selected' : ''}>원글 씨앗만</option>
          <option value="with_threads" ${minglelimSettings.calCountMode === 'with_threads' ? 'selected' : ''}>곁가지(타래) 포함</option>
        </select>
      </div>
    </div>

    <!-- 3. 주제 칩 관리 (즉시 반영 · 기본 블라인드 토글 포함) -->
    <div class="bg-stone-50 p-3 rounded-xl border border-stone-200/80 space-y-2">
      <div class="font-bold text-stone-700 text-[11px]">🏷️ 주제 칩 관리 <span class="text-[9px] font-normal text-stone-400">(🌫️=자동 블라인드)</span></div>
      <div class="flex gap-1.5">
        <input type="text" id="newMinglelimTopicInput" placeholder="예: 🎋 대나무숲, ☕ 카페" class="flex-1 bg-white border border-stone-200 rounded-lg px-2.5 py-1.5 text-[11px] focus:outline-none">
        <button type="button" onclick="addMinglelimTopic()" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0">추가</button>
      </div>
      <div class="space-y-1 max-h-44 overflow-y-auto">
        ${topics.map((t, idx) => {
          const isBlindChip = isMinglelimTopicBlind(t);
          return `
            <div class="flex items-center justify-between gap-1.5 p-1.5 rounded-lg bg-white border ${isBlindChip ? 'border-[#b9c8b6]' : 'border-stone-200/80'} text-[11px]">
              <span class="font-bold text-stone-700 truncate flex-1">${escapeMinglelimHtml(t)}</span>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="toggleMinglelimTopicBlind(${idx})" title="선택 시 자동 블라인드 켜기/끄기" class="px-1.5 py-0.5 rounded-md text-[9px] font-bold border transition ${isBlindChip ? 'bg-[#e6ece4] text-[#3f5240] border-[#b9c8b6]' : 'bg-stone-50 text-stone-400 border-stone-200 hover:bg-stone-100'}">${isBlindChip ? '🌫️ 자동' : '🌫️'}</button>
                <button type="button" onclick="moveMinglelimTopic(${idx}, -1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]">▲</button>
                <button type="button" onclick="moveMinglelimTopic(${idx}, 1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]">▼</button>
                <button type="button" onclick="editMinglelimTopic(${idx})" class="text-stone-400 hover:text-amber-600 px-1 text-[11px]">✏️</button>
                <button type="button" onclick="deleteMinglelimTopic(${idx})" class="text-stone-300 hover:text-rose-500 px-1 text-xs font-bold">✕</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- 4. 백업 복사 -->
    <button type="button" onclick="copyMinglelimArchive()" class="w-full py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-xl text-[11px] font-bold transition">
      📋 밍글림 전체 기록 텍스트 복사하기
    </button>
  `;
}

function saveAllMinglelimSettings() {
  const nick = document.getElementById('mlSettingNick')?.value.trim() || '밍글';
  const bio = document.getElementById('mlSettingBio')?.value.trim() || '';
  const logAvatar = !!document.getElementById('mlSettingLogAvatar')?.checked;
  const defaultTopic = document.getElementById('mlSettingDefaultTopic')?.value || '';
  const calCountMode = document.getElementById('mlSettingCalCountMode')?.value || 'posts';

  if (defaultTopic && (minglelimSettings.topics || []).includes(defaultTopic)) {
    minglelimSelectedTopic = defaultTopic;
    minglelimQuickSelectedTopic = defaultTopic;
    minglelimComposeBlind = isMinglelimTopicBlind(defaultTopic);
    minglelimComposeBlindAuto = minglelimComposeBlind;
    if (!minglelimQuickReplyToId) {
      minglelimQuickBlind = isMinglelimTopicBlind(defaultTopic);
      minglelimQuickBlindAuto = minglelimQuickBlind;
    }
  } else if (!defaultTopic) {
    minglelimSelectedTopic = '';
    minglelimQuickSelectedTopic = '';
    if (minglelimComposeBlindAuto) { minglelimComposeBlind = false; minglelimComposeBlindAuto = false; }
    if (!minglelimQuickReplyToId && minglelimQuickBlindAuto) { minglelimQuickBlind = false; minglelimQuickBlindAuto = false; }
  }

  saveMinglelimSettingsToFirebase({
    nickname: nick,
    bio,
    logAvatarChangeToFeed: logAvatar,
    defaultTopic,
    calCountMode
  });

  closeMinglelimSettings();
  showMinglelimToast('🌱 밍글림 설정이 저장되었어요!');
}

function toggleMinglelimTopicBlind(idx) {
  const topics = minglelimSettings.topics || DEFAULT_MINGLELIM_TOPICS;
  const topic = topics[idx];
  if (!topic) return;
  const blindTopics = Array.isArray(minglelimSettings.blindTopics) ? [...minglelimSettings.blindTopics] : [];
  const existingIdx = blindTopics.indexOf(topic);
  if (existingIdx > -1) blindTopics.splice(existingIdx, 1);
  else blindTopics.push(topic);

  if (minglelimSelectedTopic === topic) {
    minglelimComposeBlind = existingIdx === -1;
    minglelimComposeBlindAuto = existingIdx === -1;
  }
  if (!minglelimQuickReplyToId && minglelimQuickSelectedTopic === topic) {
    minglelimQuickBlind = existingIdx === -1;
    minglelimQuickBlindAuto = existingIdx === -1;
  }
  saveMinglelimSettingsToFirebase({ blindTopics });
}

function addMinglelimTopic() {
  const inp = document.getElementById('newMinglelimTopicInput');
  const val = inp ? inp.value.trim() : '';
  if (!val) return;
  const topics = minglelimSettings.topics || DEFAULT_MINGLELIM_TOPICS;
  if (topics.includes(val)) {
    alert('이미 등록된 주제 칩이에요!');
    return;
  }
  inp.value = '';
  saveMinglelimSettingsToFirebase({ topics: [...topics, val] });
}

function editMinglelimTopic(idx) {
  const topics = [...(minglelimSettings.topics || DEFAULT_MINGLELIM_TOPICS)];
  const oldVal = topics[idx];
  const nextVal = prompt('주제 칩 이름을 수정해주세요:', oldVal);
  if (!nextVal || !nextVal.trim() || nextVal.trim() === oldVal) return;
  const trimmed = nextVal.trim();
  topics[idx] = trimmed;
  const blindTopics = (minglelimSettings.blindTopics || []).map(t => (t === oldVal ? trimmed : t));
  const patch = { topics, blindTopics };
  if (minglelimSettings.defaultTopic === oldVal) patch.defaultTopic = trimmed;
  if (minglelimSelectedTopic === oldVal) minglelimSelectedTopic = trimmed;
  if (minglelimQuickSelectedTopic === oldVal) minglelimQuickSelectedTopic = trimmed;
  saveMinglelimSettingsToFirebase(patch);
}

function moveMinglelimTopic(idx, delta) {
  const topics = [...(minglelimSettings.topics || DEFAULT_MINGLELIM_TOPICS)];
  const target = idx + delta;
  if (target < 0 || target >= topics.length) return;
  const tmp = topics[idx];
  topics[idx] = topics[target];
  topics[target] = tmp;
  saveMinglelimSettingsToFirebase({ topics });
}

function deleteMinglelimTopic(idx) {
  if (!confirm('이 주제 칩을 삭제할까요?')) return;
  const topics = [...(minglelimSettings.topics || DEFAULT_MINGLELIM_TOPICS)];
  const removed = topics.splice(idx, 1)[0];
  const blindTopics = (minglelimSettings.blindTopics || []).filter(t => t !== removed);
  const patch = { topics, blindTopics };
  if (minglelimSettings.defaultTopic === removed) patch.defaultTopic = '';
  if (minglelimSelectedTopic === removed) {
    minglelimSelectedTopic = '';
    if (minglelimComposeBlindAuto) { minglelimComposeBlind = false; minglelimComposeBlindAuto = false; }
  }
  if (minglelimQuickSelectedTopic === removed) {
    minglelimQuickSelectedTopic = '';
    if (!minglelimQuickReplyToId && minglelimQuickBlindAuto) { minglelimQuickBlind = false; minglelimQuickBlindAuto = false; }
  }
  saveMinglelimSettingsToFirebase(patch);
}

function copyMinglelimArchive() {
  const seeds = minglelimPosts.filter(p => p.type !== 'avatar_log');
  if (seeds.length === 0) {
    alert('복사할 씨앗 기록이 아직 없어요!');
    return;
  }
  const lines = seeds.map(p => {
    const blindPrefix = p.isBlind ? '[블라인드] ' : '';
    const head = `[${p.date} ${p.time}] ${p.avatar || '🐱'} ${blindPrefix}${p.topic ? `(${p.topic}) ` : ''}${p.text}`;
    const ths = (p.threads || []).map(th => `  └ [${th.date} ${th.time}] ${th.isBlind ? '[블라인드] ' : ''}${th.text}`).join('\n');
    return ths ? `${head}\n${ths}` : head;
  }).join('\n\n');

  navigator.clipboard.writeText(lines).then(() => {
    alert(`총 ${seeds.length}개의 씨앗 기록이 클립보드에 복사되었어요! 📋🌲`);
  }).catch(() => alert('복사 중 오류가 발생했어요.'));
}

// =========================================================================
// 🐾 우측 하단 접이식 플로팅 숏컷 (전체 탭 공통)
// =========================================================================
let mingleShortcutExpanded = false;

function isMingleElVisible(el) {
  return !!(el && !el.classList.contains('hidden') && el.style.display !== 'none');
}

function getActiveDrawerQuickAddMeta() {
  if (!isMingleElVisible(document.getElementById('view-drawer'))) return null;
  if (isMingleElVisible(document.getElementById('drawerBookModule'))) {
    return { type: 'book', label: '도서 등록', bgClass: 'bg-emerald-600 hover:bg-emerald-700' };
  }
  if (isMingleElVisible(document.getElementById('drawerMediaModule'))) {
    return { type: 'media', label: '작품 등록', bgClass: 'bg-indigo-600 hover:bg-indigo-700' };
  }
  return null;
}

function syncMingleQuickAddFab() {
  const btn = document.getElementById('mingleQuickAddFab');
  if (!btn) return;
  const meta = getActiveDrawerQuickAddMeta();
  const shouldShow = Boolean(meta && !mingleShortcutExpanded);
  btn.className = `${shouldShow ? 'flex' : 'hidden'} w-11 h-11 rounded-full ${meta ? meta.bgClass : 'bg-stone-800'} text-white shadow-lg border border-white/25 items-center justify-center transition active:scale-95`;
  if (meta) {
    btn.title = meta.label;
    btn.setAttribute('aria-label', meta.label);
  }
}

function runMingleQuickAdd() {
  const meta = getActiveDrawerQuickAddMeta();
  if (!meta) return;
  if (meta.type === 'book' && typeof openBookModal === 'function') {
    openBookModal();
  } else if (meta.type === 'media' && typeof openMediaModal === 'function') {
    openMediaModal();
  }
}

function observeMingleQuickAddContext() {
  if (window._mingleQuickAddObserver || typeof MutationObserver === 'undefined') return;
  const observer = new MutationObserver(() => syncMingleQuickAddFab());
  ['view-drawer', 'drawerBookModule', 'drawerMediaModule'].forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el, { attributes: true, attributeFilter: ['class', 'style'] });
  });
  window._mingleQuickAddObserver = observer;
}

function toggleMingleFloatingShortcut(forceState) {
  mingleShortcutExpanded = (typeof forceState === 'boolean') ? forceState : !mingleShortcutExpanded;
  const menu = document.getElementById('mingleShortcutMenu');
  const backdrop = document.getElementById('mingleShortcutBackdrop');
  const mainBtn = document.getElementById('mingleShortcutMainBtn');

  if (menu) menu.classList.toggle('hidden', !mingleShortcutExpanded);
  if (backdrop) backdrop.classList.toggle('hidden', !mingleShortcutExpanded);
  if (mainBtn) {
    mainBtn.innerHTML = mingleShortcutExpanded ? '<span class="text-xs font-bold">✕</span>' : '<span>🐾</span>';
  }
  syncMingleQuickAddFab();
}

function runMingleShortcut(action) {
  toggleMingleFloatingShortcut(false);
  if (action === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (action === 'bottom') {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
  } else if (action === 'today') {
    if (typeof switchTab === 'function') switchTab('day');
    if (typeof jumpToRealToday === 'function') jumpToRealToday();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (action === 'minglelim') {
    if (typeof openMinglelimQuickCompose === 'function') openMinglelimQuickCompose();
  }
}

function initMingleFloatingShortcut() {
  if (document.getElementById('mingleFloatingShortcutWrap')) return;

  const backdrop = document.createElement('div');
  backdrop.id = 'mingleShortcutBackdrop';
  backdrop.className = 'hidden fixed inset-0 z-[44] bg-black/15';
  backdrop.onclick = () => toggleMingleFloatingShortcut(false);
  document.body.appendChild(backdrop);

  const wrap = document.createElement('div');
  wrap.id = 'mingleFloatingShortcutWrap';
  wrap.className = 'fixed bottom-20 right-4 z-[45] flex flex-col items-end gap-2';
  wrap.innerHTML = `
    <div id="mingleShortcutMenu" class="hidden flex flex-col items-end gap-1.5 mb-0.5">
      <button type="button" onclick="runMingleShortcut('minglelim')" class="px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-md flex items-center gap-1.5 transition">
        <span>🌲</span><span>밍글림</span>
      </button>
      <button type="button" onclick="runMingleShortcut('today')" class="px-3 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-[11px] font-bold shadow-md flex items-center gap-1.5 transition">
        <span>📅</span><span>오늘로</span>
      </button>
      <button type="button" onclick="runMingleShortcut('top')" class="px-3 py-1.5 rounded-full bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 text-[11px] font-bold shadow-md flex items-center gap-1.5 transition">
        <span>⬆️</span><span>맨 위로</span>
      </button>
      <button type="button" onclick="runMingleShortcut('bottom')" class="px-3 py-1.5 rounded-full bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 text-[11px] font-bold shadow-md flex items-center gap-1.5 transition">
        <span>⬇️</span><span>맨 아래로</span>
      </button>
    </div>
    <button type="button" id="mingleQuickAddFab" onclick="runMingleQuickAdd()" class="hidden w-11 h-11 rounded-full bg-emerald-600 text-white shadow-lg border border-white/25 items-center justify-center transition active:scale-95">
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14"/>
      </svg>
    </button>
    <button type="button" id="mingleShortcutMainBtn" onclick="toggleMingleFloatingShortcut()" title="빠른 이동 메뉴" class="w-11 h-11 rounded-full bg-stone-800/90 hover:bg-stone-900 text-white shadow-lg border border-stone-700/40 flex items-center justify-center text-lg transition active:scale-95">
      <span>🐾</span>
    </button>
  `;
  document.body.appendChild(wrap);
  observeMingleQuickAddContext();
  syncMingleQuickAddFab();
}

window.addEventListener('DOMContentLoaded', () => {
  initMingleFloatingShortcut();
  setTimeout(() => {
    if (typeof subscribeMinglelimData === 'function') subscribeMinglelimData();
  }, 400);
});

// =========================================================================
// 📅 월간 달력(일정 탭) 고도화: diary_days 직결 · OOTD 탭 전용 · 날씨/무드 모달 · 식단/간식 멀티셀렉트
// =========================================================================
let mingleCalViewMode = 'default'; // 'default' | 'weather_mood' | 'ootd'
let mingleCalSelectedDateKey = null;
let mingleCalSearchQuery = '';
let mingleCalSearchOpen = false;
window.mingleCalDaysCache = window.mingleCalDaysCache || {};
let currentSubscribedCalYm = '';
let unsubMingleCalDays = null;

function escMlEnhHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escMlEnhJs(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;')
    .replace(/\n/g, ' ');
}

function stripEmojiAndSpaces(str) {
  return String(str || '')
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D\s]/gu, '')
    .trim();
}

function getActiveTodayDateKey() {
  if (typeof currentDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(currentDate)) {
    return currentDate;
  }
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function extractCalEmoji(rawVal, kind = 'weather') {
  const s = String(rawVal || '').trim();
  if (!s) return '';

  if (kind === 'mood' && typeof MOOD_META !== 'undefined' && MOOD_META[s]) {
    return MOOD_META[s].icon;
  }

  const emojiMatch = s.match(/(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)/u);
  if (emojiMatch && emojiMatch[1]) return emojiMatch[1];

  const lower = s.toLowerCase();
  if (kind === 'weather') {
    if (lower.includes('맑') || lower.includes('sun') || lower.includes('clear')) return '☀️';
    if (lower.includes('구름') || lower.includes('흐림') || lower.includes('cloud')) return '☁️';
    if (lower.includes('비') || lower.includes('rain')) return '🌧️';
    if (lower.includes('눈') || lower.includes('snow')) return '❄️';
    if (lower.includes('바람') || lower.includes('wind')) return '🌬️';
    if (lower.includes('번개') || lower.includes('천둥') || lower.includes('storm')) return '⛈️';
    return '🌤️';
  }
  if (lower.includes('행복') || lower.includes('최고') || lower.includes('신남') || lower.includes('happy')) return '🥰';
  if (lower.includes('좋음') || lower.includes('기쁨') || lower.includes('뿌듯') || lower.includes('good')) return '😊';
  if (lower.includes('설렘') || lower.includes('사랑') || lower.includes('love')) return '🥰';
  if (lower.includes('평온') || lower.includes('무난') || lower.includes('보통') || lower.includes('soso')) return '🌿';
  if (lower.includes('피곤') || lower.includes('졸림') || lower.includes('지침') || lower.includes('tired')) return '🌧️';
  if (lower.includes('우울') || lower.includes('슬픔') || lower.includes('눈물') || lower.includes('sad')) return '💧';
  if (lower.includes('화남') || lower.includes('짜증') || lower.includes('angry')) return '😤';
  if (lower.includes('불안') || lower.includes('걱정') || lower.includes('anxious')) return '😰';
  return '😊';
}

function getMoodDisplayLabel(rawMood) {
  const s = String(rawMood || '').trim();
  if (!s) return '';
  if (typeof MOOD_META !== 'undefined' && MOOD_META[s]) {
    return `${MOOD_META[s].icon} ${MOOD_META[s].label}`;
  }
  const em = extractCalEmoji(s, 'mood');
  return s.includes(em) ? s : `${em} ${s}`.trim();
}

// 👗 원본 diary_days + closet_data/master 직결 OOTD 파서
function extractCalOotdDetails(dayDoc) {
  const calOotdOrder = ['outer', 'top', 'bottom', 'socks', 'shoes', 'bag'];
  const categories = { outer: [], top: [], bottom: [], socks: [], shoes: [], bag: [] };
  const flatItems = [];
  if (!dayDoc) return { color: '', categories, flatItems, memo: '' };

  const closet = typeof getClosetData === 'function' ? getClosetData() : { outer: [], top: [], bottom: [], socks: [], shoes: [], bag: [] };
  const ootd = (dayDoc.ootd && typeof dayDoc.ootd === 'object') ? dayDoc.ootd : {};
  const ootdSel = (dayDoc.ootdSelected && typeof dayDoc.ootdSelected === 'object') ? dayDoc.ootdSelected : {};
  const ootdNames = (dayDoc.ootdNames && typeof dayDoc.ootdNames === 'object') ? dayDoc.ootdNames : {};
  const ootdColors = (dayDoc.ootdColors && typeof dayDoc.ootdColors === 'object') ? dayDoc.ootdColors : {};

  calOotdOrder.forEach(cat => {
    const rawVal = ootdSel[cat] !== undefined ? ootdSel[cat] : ootd[cat];
    let ids = [];
    if (Array.isArray(rawVal)) ids = rawVal.map(String);
    else if (typeof rawVal === 'string' && rawVal.trim()) ids = [rawVal.trim()];

    ids.forEach(id => {
      const cloth = (closet[cat] || []).find(c => String(c.id) === id || c.name === id);
      const savedName = ootdNames[cat] && ootdNames[cat][id];
      const savedColor = ootdColors[cat] && ootdColors[cat][id];

      const name = cloth ? cloth.name : (savedName || (/^\d{8,}$/.test(id) ? '' : id));
      if (!name) return;
      const color = cloth
        ? (cloth.color || (typeof detectClothColor === 'function' ? detectClothColor(name) : ''))
        : (savedColor || (typeof detectClothColor === 'function' ? detectClothColor(name) : ''));

      const entry = { name, color, category: cat };
      categories[cat].push(entry);
      flatItems.push(entry);
    });
  });

  const memo = ootd.memo ? String(ootd.memo).trim() : '';
  const rawColor = String(ootd.color || dayDoc.ootdColor || '').trim();
  const isUntouchedBeige = rawColor.toLowerCase() === '#ecdcc9' && flatItems.length === 0 && !memo;
  const firstColor = (flatItems.find(it => it.color) || {}).color || '';
  const color = isUntouchedBeige
    ? ''
    : (rawColor && rawColor.toLowerCase() !== '#ecdcc9' ? rawColor : (firstColor || (flatItems.length > 0 ? rawColor : '')));

  return { color, categories, flatItems, memo };
}

function subscribeMingleCalMonth(ym) {
  if (!db || !ym || ym === currentSubscribedCalYm) return;
  currentSubscribedCalYm = ym;

  if (typeof unsubMingleCalDays === 'function') {
    unsubMingleCalDays();
    unsubMingleCalDays = null;
  }

  unsubMingleCalDays = db.collection('diary_days')
    .where(firebase.firestore.FieldPath.documentId(), '>=', `${ym}-01`)
    .where(firebase.firestore.FieldPath.documentId(), '<=', `${ym}-31`)
    .onSnapshot(snapshot => {
      snapshot.forEach(doc => {
        const d = doc.data() || {};
        window.mingleCalDaysCache[doc.id] = { ...d, date: doc.id };
        if (window.mingleAllDiaryDaysCache) {
          window.mingleAllDiaryDaysCache[doc.id] = window.mingleCalDaysCache[doc.id];
        }
      });
      enhanceMingleCalendarUI();
    }, err => console.error('달력 월별 diary_days 구독 오류:', err));
}

function setMingleCalViewMode(mode) {
  mingleCalViewMode = mode;
  enhanceMingleCalendarUI();
}

function toggleMingleCalSearch() {
  mingleCalSearchOpen = !mingleCalSearchOpen;
  if (!mingleCalSearchOpen) mingleCalSearchQuery = '';
  enhanceMingleCalendarUI();
  if (mingleCalSearchOpen) {
    setTimeout(() => document.getElementById('mingleCalSearchInput')?.focus(), 30);
  }
}

function onMingleCalSearchInput(val) {
  mingleCalSearchQuery = val || '';
  enhanceMingleCalendarUI();
}

function jumpMingleCalendarToToday() {
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  mingleCalSelectedDateKey = todayStr;
  if (typeof calYear !== 'undefined' && typeof calMonth !== 'undefined') {
    calYear = now.getFullYear();
    calMonth = now.getMonth();
    if (typeof renderCalendar === 'function') renderCalendar();
  }
  enhanceMingleCalendarUI();
}

// 🗓️ 선택한 그 날짜 페이지로 정확히 이동
function openDayFromCalendarBriefing(dateKey) {
  if (!dateKey) return;
  if (typeof selectDateFromCal === 'function') {
    selectDateFromCal(dateKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function extractLegacyCalendarCellItems(cell, dayNum) {
  if (cell.dataset.mlLegacyItems) {
    try { return JSON.parse(cell.dataset.mlLegacyItems); } catch (e) {}
  }

  const rawTokens = [];
  const ignoreSet = new Set([
    String(dayNum),
    '🌿', '🌱', '·', '•',
    '☀️', '☀', '🌤️', '⛅', '🌥️', '☁️', '🌦️', '🌧️', '⛈️', '🌩️', '❄️', '🌨️', '💨', '🌬️', '🌫️', '🌈', '☔', '🥵', '🥶', '🍃'
  ]);

  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const txt = node.textContent.trim();
      if (txt && !ignoreSet.has(txt)) {
        txt.split(/\s+/).forEach(part => {
          const clean = part.trim();
          if (clean && !ignoreSet.has(clean)) rawTokens.push(clean);
        });
      }
      return;
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (!node.textContent.trim()) return;
      node.childNodes.forEach(walk);
    }
  };
  walk(cell);

  const deduped = [];
  rawTokens.forEach(item => {
    if (!deduped.includes(item)) deduped.push(item);
  });

  cell.dataset.mlLegacyItems = JSON.stringify(deduped);
  return deduped;
}

function findMingleCalendarCard() {
  const grid = document.getElementById('calendarGrid');
  if (grid) {
    return { card: grid.closest('.bg-white, .rounded-2xl, .rounded-3xl') || grid.parentElement, grid };
  }
  return null;
}

function enhanceMingleCalendarUI() {
  const found = findMingleCalendarCard();
  if (!found) return;
  const { card, grid } = found;

  const year = (typeof calYear !== 'undefined') ? calYear : new Date().getFullYear();
  const month = (typeof calMonth !== 'undefined') ? (calMonth + 1) : (new Date().getMonth() + 1);
  const ymStr = `${year}-${String(month).padStart(2, '0')}`;

  subscribeMingleCalMonth(ymStr);

  let toolbar = document.getElementById('mingleCalEnhancedToolbar');
  if (!toolbar) {
    toolbar = document.createElement('div');
    toolbar.id = 'mingleCalEnhancedToolbar';
    grid.parentElement.insertBefore(toolbar, grid.previousElementSibling || grid);
  }

  const modeBtnClass = (m) => mingleCalViewMode === m
    ? 'bg-stone-800 text-white border-stone-800 shadow-2xs'
    : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100';

  toolbar.className = 'mb-2.5 space-y-2';
  toolbar.innerHTML = `
    <div class="flex items-center justify-between gap-1.5">
      <div class="flex items-center gap-1 overflow-x-auto no-scrollbar">
        <button type="button" onclick="setMingleCalViewMode('default')" class="px-2.5 py-1 rounded-full text-[10px] font-bold border transition shrink-0 ${modeBtnClass('default')}">📅 기본</button>
        <button type="button" onclick="setMingleCalViewMode('weather_mood')" class="px-2.5 py-1 rounded-full text-[10px] font-bold border transition shrink-0 ${modeBtnClass('weather_mood')}">🌤️ 날씨·무드</button>
        <button type="button" onclick="setMingleCalViewMode('ootd')" class="px-2.5 py-1 rounded-full text-[10px] font-bold border transition shrink-0 ${modeBtnClass('ootd')}">👗 OOTD</button>
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" onclick="jumpMingleCalendarToToday()" class="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold transition">오늘</button>
        <button type="button" onclick="toggleMingleCalSearch()" class="px-2 py-1 rounded-lg ${mingleCalSearchOpen ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'} text-[10px] font-bold transition" title="일정·코디·메모 검색">🔍</button>
      </div>
    </div>
    ${mingleCalSearchOpen ? `
      <div>
        <input type="text" id="mingleCalSearchInput" value="${escMlEnhHtml(mingleCalSearchQuery)}" oninput="onMingleCalSearchInput(this.value)" placeholder="🔍 이번 달 일정, OOTD 코디, 메모 검색..." class="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-[11px] text-stone-700 focus:outline-none focus:border-amber-400">
      </div>
    ` : ''}
  `;

  const now = new Date();
  const realTodayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  if (!mingleCalSelectedDateKey) {
    mingleCalSelectedDateKey = realTodayKey.startsWith(ymStr) ? realTodayKey : `${ymStr}-01`;
  }

  const q = mingleCalSearchQuery.trim().toLowerCase();

  Array.from(grid.children).forEach((cell, idx) => {
    const firstNumMatch = (cell.textContent || '').trim().match(/^(\d{1,2})\b/);
    if (!firstNumMatch) return;
    const dayNum = parseInt(firstNumMatch[1], 10);
    if (isNaN(dayNum) || dayNum < 1 || dayNum > 31) return;

    const dateKey = `${ymStr}-${String(dayNum).padStart(2, '0')}`;
    const legacyItems = extractLegacyCalendarCellItems(cell, dayNum);
    const dayDoc = window.mingleCalDaysCache[dateKey] || {};

    const weatherEmoji = extractCalEmoji(dayDoc.weather, 'weather');
    const moodEmoji = extractCalEmoji(dayDoc.mood, 'mood');
    const ootdInfo = extractCalOotdDetails(dayDoc);
    const memoText = String(dayDoc.memo || '').trim();

    let isSearchMatched = false;
    if (q) {
      const hay = [
        legacyItems.join(' '),
        ootdInfo.flatItems.map(it => it.name).join(' '),
        ootdInfo.memo,
        memoText,
        dayDoc.weather || '',
        getMoodDisplayLabel(dayDoc.mood)
      ].join(' ').toLowerCase();
      isSearchMatched = hay.includes(q);
    }

    const colIdx = idx % 7;
    const isToday = dateKey === realTodayKey;
    const isSelected = dateKey === mingleCalSelectedDateKey;

    const dayColorClass = isToday
      ? 'bg-amber-400 text-stone-900 px-1.5 py-0.2 rounded-full font-extrabold'
      : (colIdx === 0 ? 'text-rose-500 font-bold' : (colIdx === 6 ? 'text-sky-500 font-bold' : 'text-stone-700 font-bold'));

    cell.className = `min-h-[64px] rounded-xl border p-1 flex flex-col justify-between transition cursor-pointer select-none ${
      isSelected
        ? 'bg-amber-50/70 border-amber-400 ring-1 ring-amber-400'
        : 'bg-stone-50/50 hover:bg-stone-100/70 border-stone-100'
    } ${q && !isSearchMatched ? 'opacity-30' : ''}`;

    cell.onclick = (e) => {
      e.stopPropagation();
      if (mingleCalSelectedDateKey === dateKey && e.detail === 2) {
        openDayFromCalendarBriefing(dateKey);
        return;
      }
      mingleCalSelectedDateKey = dateKey;
      enhanceMingleCalendarUI();
    };

    if (mingleCalViewMode === 'weather_mood') {
      cell.innerHTML = `
        <div class="ml-cal-slot flex items-center justify-between w-full leading-none">
          <span class="text-[10px] ${dayColorClass}">${dayNum}</span>
        </div>
        <div class="ml-cal-slot flex-1 flex items-center justify-center gap-0.5 text-sm leading-none">
          ${(weatherEmoji || moodEmoji)
            ? `<span>${weatherEmoji || ''}</span><span>${moodEmoji || ''}</span>`
            : `<span class="text-[10px] text-stone-200">·</span>`}
        </div>
        <div class="ml-cal-slot h-2"></div>
      `;
    } else if (mingleCalViewMode === 'ootd') {
      const hasAnyOotd = !!(ootdInfo.color || ootdInfo.flatItems.length > 0 || ootdInfo.memo);
      cell.innerHTML = `
        <div class="ml-cal-slot flex items-center justify-between w-full leading-none">
          <span class="text-[10px] ${dayColorClass}">${dayNum}</span>
        </div>
        <div class="ml-cal-slot flex-1 flex items-center justify-center">
          ${hasAnyOotd
            ? (ootdInfo.color
                ? `<span class="w-4 h-4 rounded-full border border-black/15 shadow-2xs shrink-0" style="background-color:${ootdInfo.color};"></span>`
                : `<span class="text-xs leading-none">👗</span>`)
            : `<span class="text-[10px] text-stone-200">·</span>`}
        </div>
        <div class="ml-cal-slot h-1.5"></div>
      `;
    } else {
      const visibleItems = legacyItems.slice(0, 2);
      const extraCount = legacyItems.length - visibleItems.length;

      const midHtml = visibleItems.map(tok => {
        if (tok === '휴일') {
          return `<span class="bg-rose-100 text-rose-600 text-[8px] px-1 py-0.2 rounded font-bold leading-none shrink-0">휴일</span>`;
        }
        return `<span class="text-[11px] leading-none truncate max-w-[34px]">${tok}</span>`;
      }).join('') + (extraCount > 0 ? `<span class="text-[8px] font-mono font-bold text-stone-400 leading-none">+${extraCount}</span>` : '');

      cell.innerHTML = `
        <div class="ml-cal-slot flex items-center justify-between w-full leading-none">
          <span class="text-[10px] ${dayColorClass}">${dayNum}</span>
        </div>
        <div class="ml-cal-slot h-5 flex items-center justify-center gap-0.5 overflow-hidden w-full">
          ${midHtml}
        </div>
        <div class="ml-cal-slot h-3.5 flex items-center justify-center gap-1 text-[10px] leading-none w-full">
          ${weatherEmoji ? `<span>${weatherEmoji}</span>` : ''}
          ${moodEmoji ? `<span>${moodEmoji}</span>` : ''}
        </div>
      `;
    }
  });

  renderMingleCalSelectedBriefing(card, grid);
}

function renderMingleCalSelectedBriefing(card, grid) {
  let box = document.getElementById('mingleCalSelectedBriefingBox');
  if (!box) {
    box = document.createElement('div');
    box.id = 'mingleCalSelectedBriefingBox';
    grid.parentElement.appendChild(box);
  }

  if (!mingleCalSelectedDateKey) {
    box.className = 'hidden';
    return;
  }

  const parts = mingleCalSelectedDateKey.split('-');
  const mInt = parseInt(parts[1], 10);
  const dInt = parseInt(parts[2], 10);
  const dObj = new Date(parseInt(parts[0], 10), mInt - 1, dInt);
  const weekNames = ['일', '월', '화', '수', '목', '금', '토'];
  const dateLabel = `${mInt}월 ${dInt}일 (${weekNames[dObj.getDay()]})`;

  const dayDoc = window.mingleCalDaysCache[mingleCalSelectedDateKey] || {};
  const weatherEmoji = extractCalEmoji(dayDoc.weather, 'weather');
  const moodDisplay = getMoodDisplayLabel(dayDoc.mood);
  const ootdInfo = extractCalOotdDetails(dayDoc);
  const memoText = String(dayDoc.memo || '').trim();

  let cellItems = [];
  Array.from(grid.children).forEach(c => {
    const m = (c.textContent || '').trim().match(/^(\d{1,2})\b/);
    if (m && parseInt(m[1], 10) === dInt && c.dataset.mlLegacyItems) {
      try { cellItems = JSON.parse(c.dataset.mlLegacyItems); } catch (e) {}
    }
  });

  const badgesHtml = [
    weatherEmoji ? `<span class="bg-sky-50 text-sky-800 border border-sky-200/80 px-1.5 py-0.5 rounded-md text-[10px] font-bold">${weatherEmoji} ${escMlEnhHtml(dayDoc.weather || '')}</span>` : '',
    moodDisplay ? `<span class="bg-amber-50 text-amber-800 border border-amber-200/80 px-1.5 py-0.5 rounded-md text-[10px] font-bold">${escMlEnhHtml(moodDisplay)}</span>` : ''
  ].filter(Boolean).join('');

  let ootdSectionHtml = '';
  if (mingleCalViewMode === 'ootd') {
    const hasAnyOotd = !!(ootdInfo.color || ootdInfo.flatItems.length > 0 || ootdInfo.memo);
    const catDefs = [
      { key: 'outer', icon: '🧥', label: '외투' },
      { key: 'top', icon: '👕', label: '상의' },
      { key: 'bottom', icon: '👖', label: '하의' },
      { key: 'socks', icon: '🧦', label: '양말' },
      { key: 'shoes', icon: '👟', label: '신발' },
      { key: 'bag', icon: '👜', label: '가방' }
    ];

    if (hasAnyOotd) {
      const rowsHtml = catDefs.map(({ key, icon, label }) => {
        const list = ootdInfo.categories[key] || [];
        return `
          <div class="flex items-center justify-between gap-2 text-[11px] py-0.5">
            <span class="font-bold text-stone-600 w-14 shrink-0">${icon} ${label}</span>
            <div class="flex-1 flex flex-wrap gap-1 justify-start">
              ${list.length > 0
                ? list.map(it => `
                    <span class="inline-flex items-center gap-1 bg-white border border-stone-200 text-stone-700 px-1.5 py-0.5 rounded-md text-[10px] font-medium">
                      ${it.color ? `<span class="w-2 h-2 rounded-full border border-black/15 shrink-0" style="background-color:${it.color};"></span>` : ''}
                      <span>${escMlEnhHtml(it.name)}</span>
                    </span>
                  `).join('')
                : '<span class="text-[10px] text-stone-300">미선택</span>'}
            </div>
          </div>
        `;
      }).join('');

      ootdSectionHtml = `
        <div class="bg-stone-50 border border-stone-200/80 rounded-xl p-2.5 space-y-1">
          <div class="flex items-center justify-between pb-1 border-b border-stone-200/70 mb-1">
            <span class="text-[10px] font-bold text-stone-700">👗 이날의 OOTD</span>
            ${ootdInfo.color ? `<span class="inline-flex items-center gap-1 text-[9px] text-stone-500"><span class="w-2.5 h-2.5 rounded-full border border-black/15" style="background-color:${ootdInfo.color};"></span>대표 컬러</span>` : ''}
          </div>
          ${rowsHtml}
          ${ootdInfo.memo ? `<p class="text-[10px] text-stone-500 pt-1 border-t border-stone-200/60">💬 ${escMlEnhHtml(ootdInfo.memo)}</p>` : ''}
        </div>
      `;
    } else {
      ootdSectionHtml = `<div class="bg-stone-50 border border-stone-200/70 rounded-xl px-2.5 py-1.5 text-[10px] text-stone-400">👗 이 날 기록된 OOTD 착장이 없어요</div>`;
    }
  }

  box.className = 'mt-3 pt-3 border-t border-stone-100 space-y-2 text-xs';
  box.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-1.5 flex-wrap min-w-0">
        <span class="font-bold text-stone-800 text-[11px]">📌 ${dateLabel}</span>
        ${badgesHtml || '<span class="text-[10px] text-stone-400">날씨·무드 미기록</span>'}
      </div>
      <button type="button" onclick="openDayFromCalendarBriefing('${mingleCalSelectedDateKey}')" class="px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300/80 text-[10px] font-bold shrink-0 transition">
        🗓️ ${mInt}/${dInt} 기록 보기 ▸
      </button>
    </div>
    ${ootdSectionHtml}
    ${mingleCalViewMode !== 'ootd' && (cellItems.length > 0 || memoText) ? `
      <p class="text-[11px] text-stone-600 truncate">
        ${cellItems.length > 0 ? `<span class="font-bold text-stone-700 mr-1.5">[${cellItems.join(' · ')}]</span>` : ''}
        ${memoText ? `<span>${escMlEnhHtml(memoText)}</span>` : ''}
      </p>
    ` : ''}
  `;
}

// =========================================================================
// 🌤️ 오늘 페이지: 날씨 · 무드 전용 선택 및 추가/삭제 설정 모달 (diary_days 연동)
// =========================================================================
const DEFAULT_WEATHER_PRESETS = ['☀️ 맑음', '🌤️ 구름조금', '☁️ 흐림', '🌧️ 비', '❄️ 눈', '🌬️ 바람', '⛈️ 천둥번개', '🌫️ 미세먼지'];
const DEFAULT_MOOD_PRESETS = ['🥰 최고', '🌿 평온', '⛅ 보통', '🌧️ 지침', '✨ 뿌듯', '💧 우울', '😢 슬픔', '🩹 아픔'];

let customWeatherOptions = [...DEFAULT_WEATHER_PRESETS];
let customMoodOptions = [...DEFAULT_MOOD_PRESETS];
let wmModalKind = 'weather';
let wmModalManageOpen = false;
let wmPresetsSubscribed = false;

function subscribeWeatherMoodPresets() {
  if (!db || wmPresetsSubscribed) return;
  wmPresetsSubscribed = true;

  db.collection('app_settings').doc('weather_mood')
    .onSnapshot(doc => {
      if (doc.exists) {
        const d = doc.data() || {};
        if (Array.isArray(d.weatherList) && d.weatherList.length > 0) customWeatherOptions = d.weatherList;
        if (Array.isArray(d.moodList) && d.moodList.length > 0) customMoodOptions = d.moodList;
      }
      syncWeatherMoodSelectOptions();
      renderWeatherMoodModalBody();
    }, err => console.error('날씨·무드 설정 구독 오류:', err));
}

function saveWeatherMoodPresetsToFirebase() {
  syncWeatherMoodSelectOptions();
  renderWeatherMoodModalBody();
  if (db) {
    db.collection('app_settings').doc('weather_mood').set({
      weatherList: customWeatherOptions,
      moodList: customMoodOptions
    }, { merge: true }).catch(console.error);
  }
}

function syncWeatherMoodSelectOptions() {
  const wSel = document.getElementById('todayWeatherSelect');
  const mSel = document.getElementById('todayMoodSelect');

  if (wSel) {
    const curW = wSel.value || (window.currentDayData && window.currentDayData.weather) || '';
    const mergedW = curW && !customWeatherOptions.includes(curW) ? [curW, ...customWeatherOptions] : customWeatherOptions;
    wSel.innerHTML = `<option value="">날씨 선택</option>` + mergedW.map(opt => `<option value="${escMlEnhHtml(opt)}">${escMlEnhHtml(opt)}</option>`).join('');
    wSel.value = curW;
  }

  if (mSel) {
    const curM = mSel.value || (window.currentDayData && window.currentDayData.mood) || '';
    const mergedM = curM && !customMoodOptions.includes(curM) ? [curM, ...customMoodOptions] : customMoodOptions;
    mSel.innerHTML = `<option value="">기분 선택</option>` + mergedM.map(opt => `<option value="${escMlEnhHtml(opt)}">${escMlEnhHtml(getMoodDisplayLabel(opt) || opt)}</option>`).join('');
    mSel.value = curM;
  }

  refreshWeatherMoodTriggerButtons();
}

function refreshWeatherMoodTriggerButtons() {
  const wSel = document.getElementById('todayWeatherSelect');
  const mSel = document.getElementById('todayMoodSelect');
  const wBtn = document.getElementById('todayWeatherCustomBtn');
  const mBtn = document.getElementById('todayMoodCustomBtn');

  if (wSel && wBtn) wBtn.innerText = wSel.value || '날씨 선택';
  if (mSel && mBtn) mBtn.innerText = mSel.value ? getMoodDisplayLabel(mSel.value) : '기분 선택';
}

function initCustomWeatherMoodPickers() {
  subscribeWeatherMoodPresets();

  const wSel = document.getElementById('todayWeatherSelect');
  const mSel = document.getElementById('todayMoodSelect');

  if (wSel && !document.getElementById('todayWeatherCustomBtn')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'todayWeatherCustomBtn';
    btn.className = wSel.className.replace(/\bhidden\b/g, '') + ' cursor-pointer';
    btn.onclick = () => openWeatherMoodModal('weather');
    wSel.classList.add('hidden');
    wSel.parentElement.insertBefore(btn, wSel);
  }

  if (mSel && !document.getElementById('todayMoodCustomBtn')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'todayMoodCustomBtn';
    btn.className = mSel.className.replace(/\bhidden\b/g, '') + ' cursor-pointer';
    btn.onclick = () => openWeatherMoodModal('mood');
    mSel.classList.add('hidden');
    mSel.parentElement.insertBefore(btn, mSel);
  }

  syncWeatherMoodSelectOptions();
}

function openWeatherMoodModal(kind = 'weather') {
  wmModalKind = kind;
  wmModalManageOpen = false;

  let modal = document.getElementById('modalWeatherMoodPicker');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalWeatherMoodPicker';
    document.body.appendChild(modal);
  }

  modal.className = 'fixed inset-0 z-[95] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="bg-white rounded-2xl w-full max-w-sm p-4 shadow-2xl border border-amber-200/90 space-y-3 max-h-[85vh] flex flex-col overflow-hidden">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5 shrink-0">
        <h4 id="wmModalTitle" class="text-xs font-bold text-stone-800"></h4>
        <div class="flex items-center gap-1.5">
          <button type="button" id="wmModalManageToggleBtn" onclick="toggleWeatherMoodManageMode()" class="bg-stone-100 hover:bg-stone-200 text-stone-600 px-2.5 py-1 rounded-lg text-[10px] font-bold transition">⚙️ 목록 설정</button>
          <button type="button" onclick="closeWeatherMoodModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold transition">✕</button>
        </div>
      </div>
      <div id="wmModalBody" class="flex-1 overflow-y-auto no-scrollbar space-y-3 text-xs"></div>
    </div>
  `;

  modal.classList.remove('hidden');
  renderWeatherMoodModalBody();
}

function closeWeatherMoodModal() {
  document.getElementById('modalWeatherMoodPicker')?.classList.add('hidden');
}

function toggleWeatherMoodManageMode() {
  wmModalManageOpen = !wmModalManageOpen;
  renderWeatherMoodModalBody();
}

function renderWeatherMoodModalBody() {
  const titleEl = document.getElementById('wmModalTitle');
  const toggleBtn = document.getElementById('wmModalManageToggleBtn');
  const body = document.getElementById('wmModalBody');
  if (!titleEl || !body) return;

  const isWeather = wmModalKind === 'weather';
  const list = isWeather ? customWeatherOptions : customMoodOptions;
  const selEl = document.getElementById(isWeather ? 'todayWeatherSelect' : 'todayMoodSelect');
  const currentVal = selEl ? selEl.value : '';

  titleEl.innerText = isWeather ? '🌤️ 오늘의 날씨 선택' : '😊 오늘의 무드(기분) 선택';
  if (toggleBtn) {
    toggleBtn.innerText = wmModalManageOpen ? '✅ 선택으로 돌아가기' : '⚙️ 목록 설정';
    toggleBtn.className = wmModalManageOpen
      ? 'bg-amber-500 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold transition'
      : 'bg-stone-100 hover:bg-stone-200 text-stone-600 px-2.5 py-1 rounded-lg text-[10px] font-bold transition';
  }

  if (!wmModalManageOpen) {
    body.innerHTML = `
      <div class="grid grid-cols-2 gap-1.5">
        ${list.map(item => {
          const active = currentVal === item || (!isWeather && getMoodDisplayLabel(currentVal) === item);
          return `
            <button type="button" onclick="selectWeatherMoodOption('${escMlEnhJs(item)}')" class="py-2.5 px-3 rounded-xl border text-left text-xs font-bold transition flex items-center justify-between ${
              active
                ? 'bg-amber-100 border-amber-400 text-amber-950 shadow-2xs'
                : 'bg-stone-50 hover:bg-amber-50/60 border-stone-200/80 text-stone-700'
            }">
              <span class="truncate">${escMlEnhHtml(item)}</span>
              ${active ? '<span class="text-amber-600 text-[10px]">✔</span>' : ''}
            </button>
          `;
        }).join('')}
      </div>
      <div class="pt-1 border-t border-stone-100 flex justify-between items-center">
        <span class="text-[10px] text-stone-400">상단 [⚙️ 목록 설정]에서 자유롭게 추가·삭제 가능!</span>
        <button type="button" onclick="selectWeatherMoodOption('')" class="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-rose-50 text-stone-500 hover:text-rose-500 text-[10px] font-bold shrink-0 transition">✕ 선택 해제</button>
      </div>
    `;
  } else {
    body.innerHTML = `
      <div class="bg-stone-50 p-3 rounded-xl border border-stone-200/80 space-y-2.5">
        <div class="text-[11px] font-bold text-stone-700">${isWeather ? '➕ 새 날씨 항목 추가' : '➕ 새 무드 항목 추가'}</div>
        <div class="flex gap-1.5">
          <input type="text" id="newWmItemInput" placeholder="${isWeather ? '예: 🌫️ 미세먼지, 🥶 한파' : '예: 🧶 뜨개모드, 🥳 신남'}" class="flex-1 bg-white border border-stone-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-amber-400">
          <button type="button" onclick="addWeatherMoodOption()" class="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shrink-0">추가</button>
        </div>
      </div>

      <div class="space-y-1.5 max-h-56 overflow-y-auto pr-0.5">
        ${list.map((item, idx) => `
          <div class="flex items-center justify-between p-2 rounded-xl bg-white border border-stone-200/80 text-xs">
            <span class="font-bold text-stone-700 truncate flex-1">${escMlEnhHtml(item)}</span>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" onclick="moveWeatherMoodOption(${idx}, -1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]">▲</button>
              <button type="button" onclick="moveWeatherMoodOption(${idx}, 1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]">▼</button>
              <button type="button" onclick="deleteWeatherMoodOption(${idx})" class="text-stone-300 hover:text-rose-500 px-1.5 text-xs font-bold">✕</button>
            </div>
          </div>
        `).join('')}
      </div>

      <button type="button" onclick="resetWeatherMoodOptions()" class="w-full py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-500 text-[10px] font-bold transition">
        ↺ 기본 목록으로 초기화
      </button>
    `;
  }
}

function selectWeatherMoodOption(val) {
  const isWeather = wmModalKind === 'weather';
  const selEl = document.getElementById(isWeather ? 'todayWeatherSelect' : 'todayMoodSelect');
  if (selEl) {
    if (val && !Array.from(selEl.options).some(o => o.value === val)) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val;
      selEl.appendChild(opt);
    }
    selEl.value = val;
    selEl.dispatchEvent(new Event('change', { bubbles: true }));
  }
  refreshWeatherMoodTriggerButtons();
  closeWeatherMoodModal();
}

function addWeatherMoodOption() {
  const inp = document.getElementById('newWmItemInput');
  const val = inp ? inp.value.trim() : '';
  if (!val) return;
  const list = wmModalKind === 'weather' ? customWeatherOptions : customMoodOptions;
  if (list.includes(val)) {
    alert('이미 등록된 항목이에요!');
    return;
  }
  inp.value = '';
  if (wmModalKind === 'weather') customWeatherOptions = [...customWeatherOptions, val];
  else customMoodOptions = [...customMoodOptions, val];
  saveWeatherMoodPresetsToFirebase();
}

function moveWeatherMoodOption(idx, delta) {
  const list = wmModalKind === 'weather' ? [...customWeatherOptions] : [...customMoodOptions];
  const target = idx + delta;
  if (target < 0 || target >= list.length) return;
  const tmp = list[idx];
  list[idx] = list[target];
  list[target] = tmp;
  if (wmModalKind === 'weather') customWeatherOptions = list;
  else customMoodOptions = list;
  saveWeatherMoodPresetsToFirebase();
}

function deleteWeatherMoodOption(idx) {
  const list = wmModalKind === 'weather' ? [...customWeatherOptions] : [...customMoodOptions];
  if (list.length <= 1) {
    alert('최소 1개 이상의 항목은 남겨두어야 해요!');
    return;
  }
  list.splice(idx, 1);
  if (wmModalKind === 'weather') customWeatherOptions = list;
  else customMoodOptions = list;
  saveWeatherMoodPresetsToFirebase();
}

function resetWeatherMoodOptions() {
  if (!confirm('기본 날씨·무드 목록으로 되돌릴까요?')) return;
  if (wmModalKind === 'weather') customWeatherOptions = [...DEFAULT_WEATHER_PRESETS];
  else customMoodOptions = [...DEFAULT_MOOD_PRESETS];
  saveWeatherMoodPresetsToFirebase();
}

document.addEventListener('change', (e) => {
  const target = e.target;
  if (!target || (target.id !== 'todayWeatherSelect' && target.id !== 'todayMoodSelect')) return;
  const dateKey = getActiveTodayDateKey();
  if (!dateKey) return;

  const field = target.id === 'todayWeatherSelect' ? 'weather' : 'mood';
  const val = target.value || '';

  window.currentDayData = window.currentDayData || { date: dateKey };
  window.currentDayData[field] = val;
  window.mingleCalDaysCache[dateKey] = {
    ...(window.mingleCalDaysCache[dateKey] || {}),
    date: dateKey,
    [field]: val
  };

  refreshWeatherMoodTriggerButtons();

  if (db) {
    db.collection('diary_days').doc(dateKey).set({ [field]: val }, { merge: true }).catch(console.error);
  }
  enhanceMingleCalendarUI();
});

// =========================================================================
// ⏱️ 오늘 페이지 타임테이블 모눈 블록 높이 원복 (28px 고정)
// =========================================================================
function restoreMingleTimetableBlockHeights() {
  const container = document.getElementById('gridRowsContainer');
  if (!container) return;

  container.querySelectorAll('.grid-cell').forEach(el => {
    el.style.minHeight = '28px';
    el.style.height = '28px';
    el.style.display = 'flex';
    el.style.alignItems = 'center';
    el.style.justifyContent = 'center';
  });
}

// =========================================================================
// 📺 콘텐츠 보관함: 보는 중 > 완주일(상시시청 최근일 포함) 최신순 정렬 & n회차 직접 입력
// =========================================================================
function getMediaStatusRank(statusRaw) {
  const s = String(statusRaw || '').trim();
  if (s === 'watching' || s.includes('보는')) return 1;
  if (s === 'completed' || s.includes('완주')) return 2;
  if (s === 'wishlist' || s.includes('보고싶')) return 3;
  if (s === 'paused' || s === 'dropped' || s.includes('보류') || s.includes('하차')) return 4;
  return 5;
}

function getMediaEffectiveSortDate(item) {
  if (!item || typeof item !== 'object') return '0000-00-00';
  const dates = [];
  const pushDate = (d) => {
    const str = String(d || '').trim().slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) dates.push(str);
  };

  pushDate(item.endDate);
  pushDate(item.finishDate);
  pushDate(item.completedDate);
  pushDate(item.lastWatchedDate);
  pushDate(item.latestDate);
  pushDate(item.date);
  pushDate(item.startDate);

  [item.logs, item.episodes, item.watchLogs, item.history].forEach(arr => {
    if (Array.isArray(arr)) {
      arr.forEach(lg => {
        if (lg && typeof lg === 'object') pushDate(lg.date || lg.watchDate || lg.watchedAt);
        else if (typeof lg === 'string') pushDate(lg);
      });
    }
  });

  if (dates.length === 0) return '0000-00-00';
  dates.sort((a, b) => b.localeCompare(a));
  return dates[0];
}

function sortMingleMediaCollectionsInPlace() {
  Object.keys(window).forEach(k => {
    if (!/media|content/i.test(k)) return;
    const arr = window[k];
    if (!Array.isArray(arr) || arr.length === 0) return;
    const sample = arr[0];
    if (!sample || typeof sample !== 'object' || !('status' in sample)) return;

    arr.forEach(item => {
      const latest = getMediaEffectiveSortDate(item);
      const isOngoing = item.isOngoing || item.alwaysWatch || String(item.repeat || item.rewatch || '').includes('상시');
      if (isOngoing && latest !== '0000-00-00') {
        item.lastWatchedDate = latest;
        if (!item.endDate || latest > String(item.endDate).slice(0, 10)) {
          item.endDate = latest;
        }
      }
    });

    arr.sort((a, b) => {
      const rankDiff = getMediaStatusRank(a.status) - getMediaStatusRank(b.status);
      if (rankDiff !== 0) return rankDiff;
      const dateA = getMediaEffectiveSortDate(a);
      const dateB = getMediaEffectiveSortDate(b);
      if (dateA !== dateB) return dateB.localeCompare(dateA);
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  });
}

function enhanceMingleMediaArchive() {
  sortMingleMediaCollectionsInPlace();

  const cardContainers = Array.from(document.querySelectorAll('div')).filter(div => {
    const kids = Array.from(div.children);
    if (kids.length < 2) return false;
    return kids.every(k => {
      const t = k.textContent || '';
      return (t.includes('보는 중') || t.includes('완주') || t.includes('보고싶음') || t.includes('보류')) &&
             (t.includes('넷플릭스') || t.includes('웨이브') || t.includes('디즈니') || t.includes('쿠팡') || t.includes('티빙') || t.includes('유튜브') || t.includes('드라마') || t.includes('영화') || t.includes('예능') || t.includes('애니'));
    });
  });

  cardContainers.forEach(container => {
    const cards = Array.from(container.children);
    cards.sort((elA, elB) => {
      const txtA = elA.textContent || '';
      const txtB = elB.textContent || '';
      const rankA = txtA.includes('보는 중') ? 1 : (txtA.includes('완주') ? 2 : (txtA.includes('보고싶음') ? 3 : 4));
      const rankB = txtB.includes('보는 중') ? 1 : (txtB.includes('완주') ? 2 : (txtB.includes('보고싶음') ? 3 : 4));
      if (rankA !== rankB) return rankA - rankB;

      const datesA = (txtA.match(/\d{4}-\d{2}-\d{2}/g) || []).sort((x, y) => y.localeCompare(x));
      const datesB = (txtB.match(/\d{4}-\d{2}-\d{2}/g) || []).sort((x, y) => y.localeCompare(x));
      return (datesB[0] || '0000-00-00').localeCompare(datesA[0] || '0000-00-00');
    });
    cards.forEach(c => container.appendChild(c));
  });

  document.querySelectorAll('select').forEach(sel => {
    const opts = Array.from(sel.options);
    const plusOpt = opts.find(o => o.textContent.includes('4회차+'));
    if (plusOpt) {
      plusOpt.textContent = '🔢 n회차 (직접 입력)';
      plusOpt.dataset.isCustomN = '1';
    }
    if (plusOpt && !sel.dataset.mlCustomNBound) {
      sel.dataset.mlCustomNBound = '1';
      const customBox = document.createElement('div');
      customBox.className = 'hidden mt-1.5 flex items-center gap-1.5';
      customBox.innerHTML = `
        <input type="number" min="1" max="999" placeholder="회차 숫자 입력 (예: 5)" class="flex-1 bg-stone-50 border border-amber-300 rounded-lg px-2.5 py-1 text-xs font-bold text-stone-800 focus:outline-none">
        <span class="text-xs font-bold text-stone-500 shrink-0">회차</span>
      `;
      sel.parentElement.insertBefore(customBox, sel.nextSibling);

      const numInp = customBox.querySelector('input');
      sel.addEventListener('change', () => {
        const chosen = sel.options[sel.selectedIndex];
        if (chosen && chosen.dataset.isCustomN === '1') {
          customBox.classList.remove('hidden');
          numInp.focus();
        } else if (!chosen || !chosen.dataset.isDynamicN) {
          customBox.classList.add('hidden');
        }
      });

      numInp.addEventListener('input', () => {
        const n = parseInt(numInp.value, 10);
        if (!n || n < 1) return;
        let dynOpt = Array.from(sel.options).find(o => o.dataset.isDynamicN === '1');
        if (!dynOpt) {
          dynOpt = document.createElement('option');
          dynOpt.dataset.isDynamicN = '1';
          sel.appendChild(dynOpt);
        }
        dynOpt.value = `${n}회차`;
        dynOpt.textContent = `${n}회차`;
        sel.value = dynOpt.value;
      });
    }
  });
}

// =========================================================================
// 🥗 오늘 페이지 식단 & 간식: 별도 즐겨찾기 분리 · 순서/수정/삭제 (100% Firebase)
// =========================================================================
const DEFAULT_MEAL_MENU_PRESETS = ['방울토마토', '양배추샐러드', '구운계란', '스트링치즈', '잡곡밥 130g', '곤약도시락'];
const DEFAULT_SNACK_MENU_PRESETS = ['카페라떼', '아메리카노', '콤부차', '아몬드', '방울토마토', '스트링치즈'];

let mingleMealMenuPresets = [...DEFAULT_MEAL_MENU_PRESETS];
let mingleSnackMenuPresets = [...DEFAULT_SNACK_MENU_PRESETS];
let mingleMealPresetsSubscribed = false;
let openMealDropdownKey = null;
let mealManageActiveGroup = 'meal';
let mealManageEditingIdx = null;

function getPresetListByGroup(group) {
  return group === 'snack' ? mingleSnackMenuPresets : mingleMealMenuPresets;
}

function setPresetListByGroup(group, nextList) {
  if (group === 'snack') mingleSnackMenuPresets = nextList;
  else mingleMealMenuPresets = nextList;
}

function subscribeMingleMealPresets() {
  if (!db || mingleMealPresetsSubscribed) return;
  mingleMealPresetsSubscribed = true;

  db.collection('app_settings').doc('meal_presets')
    .onSnapshot(doc => {
      if (doc.exists && Array.isArray(doc.data()?.menus)) {
        mingleMealMenuPresets = doc.data().menus;
      }
      refreshAllNotionMealBoxes(true);
      if (mealManageActiveGroup === 'meal') renderMingleMealManageModal();
    }, err => console.error('식단 메뉴 프리셋 구독 오류:', err));

  db.collection('app_settings').doc('snack_presets')
    .onSnapshot(doc => {
      if (doc.exists && Array.isArray(doc.data()?.menus)) {
        mingleSnackMenuPresets = doc.data().menus;
      }
      refreshAllNotionMealBoxes(true);
      if (mealManageActiveGroup === 'snack') renderMingleMealManageModal();
    }, err => console.error('간식 메뉴 프리셋 구독 오류:', err));
}

function saveMinglePresetsToFirebase(group) {
  const docId = group === 'snack' ? 'snack_presets' : 'meal_presets';
  const menus = getPresetListByGroup(group);
  refreshAllNotionMealBoxes(true);
  renderMingleMealManageModal();
  if (db) {
    db.collection('app_settings').doc(docId).set({ menus }, { merge: true }).catch(console.error);
  }
}

function parseMealStringToArray(rawStr) {
  return String(rawStr || '')
    .split(/[,/\n]+/)
    .map(s => s.trim())
    .filter(Boolean);
}

const MEAL_SLOT_DEFS = [
  { key: 'breakfast', group: 'meal', matchLabel: '아침', inputId: 'mealMenu_1' },
  { key: 'morningSnack', group: 'snack', matchLabel: '오전간식', inputId: 'snackMenu_am' },
  { key: 'lunch', group: 'meal', matchLabel: '점심', inputId: 'mealMenu_2' },
  { key: 'afternoonSnack', group: 'snack', matchLabel: '오후간식', inputId: 'snackMenu_pm' },
  { key: 'dinner', group: 'meal', matchLabel: '저녁', inputId: 'mealMenu_3' },
  { key: 'nightSnack', group: 'snack', matchLabel: '밤간식', inputId: 'snackMenu_night' }
];

function findTodayMealInputs() {
  const found = [];
  MEAL_SLOT_DEFS.forEach(slot => {
    const inputEl = document.getElementById(slot.inputId);
    if (inputEl) found.push({ key: slot.key, group: slot.group, label: slot.matchLabel, inputEl });
  });
  return found;
}

function initMingleNotionMealUI() {
  subscribeMingleMealPresets();
  findTodayMealInputs().forEach(({ key, group, inputEl }) => {
    if (inputEl.dataset.mlNotionMealAttached === '1') return;
    inputEl.dataset.mlNotionMealAttached = '1';
    inputEl.classList.add('hidden');

    const isSnack = group === 'snack';
    const placeholderText = isSnack ? '간식 메뉴 입력 (Enter: 오늘만)' : '식단 메뉴 입력 (Enter: 오늘만)';
    const box = document.createElement('div');
    box.id = `mlNotionMealBox_${key}`;
    box.className = 'w-full relative';
    box.innerHTML = `
      <div class="w-full bg-white border border-stone-200/90 focus-within:border-emerald-400 rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-1.5 transition">
        <div class="flex-1 min-w-0 flex items-center gap-1 flex-wrap">
          <div id="mlMealTags_${key}" class="flex flex-wrap items-center gap-1"></div>
          <input type="text" id="mlMealSearch_${key}"
            data-default-ph="${placeholderText}"
            onfocus="openMingleMealDropdown('${key}')"
            oninput="renderSingleNotionMealDropdown('${key}')"
            onkeydown="onMingleMealSearchKeydown(event, '${key}')"
            placeholder="${placeholderText}"
            class="flex-1 min-w-[76px] bg-transparent text-xs text-stone-800 placeholder:text-stone-300 px-0.5 py-0.5 focus:outline-none">
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" onclick="toggleMingleMealStarDropdown('${key}')" class="text-xs text-amber-500 hover:text-amber-600 px-0.5 leading-none" title="${isSnack ? '자주 먹는 간식 펼치기' : '자주 먹는 식단 펼치기'}">★</button>
          <button type="button" onclick="openMingleMealManageModal('${group}')" class="text-[11px] text-stone-400 hover:text-stone-700 px-0.5 leading-none" title="${isSnack ? '자주 먹는 간식 관리' : '자주 먹는 식단 관리'}">⚙️</button>
        </div>
      </div>
      <div id="mlMealDrop_${key}" class="hidden mt-1 bg-stone-50 border border-stone-200 rounded-xl p-2 space-y-1.5 shadow-sm"></div>
    `;
    inputEl.parentElement.insertBefore(box, inputEl.nextSibling);

    renderSingleNotionMealTags(key, inputEl);
  });
}

function getMealSlotMeta(key) {
  return findTodayMealInputs().find(f => f.key === key) || null;
}

function refreshAllNotionMealBoxes(dropdownOnly = false) {
  MEAL_SLOT_DEFS.forEach(def => {
    const box = document.getElementById(`mlNotionMealBox_${def.key}`);
    if (!box) return;
    if (!dropdownOnly) renderSingleNotionMealTags(def.key);
    if (openMealDropdownKey === def.key) renderSingleNotionMealDropdown(def.key);
  });
}

function renderSingleNotionMealTags(key, inputEl = null) {
  const tagsWrap = document.getElementById(`mlMealTags_${key}`);
  const meta = getMealSlotMeta(key);
  const inp = inputEl || (meta && meta.inputEl);
  const searchEl = document.getElementById(`mlMealSearch_${key}`);
  if (!tagsWrap || !inp) return;

  const isSnack = (meta && meta.group === 'snack');
  const tagClass = isSnack
    ? 'inline-flex items-center gap-1 bg-amber-50 text-amber-950 border border-amber-200 px-2 py-0.5 rounded-md text-[11px] font-bold'
    : 'inline-flex items-center gap-1 bg-emerald-50 text-emerald-900 border border-emerald-200 px-2 py-0.5 rounded-md text-[11px] font-bold';
  const closeBtnClass = isSnack
    ? 'text-amber-600 hover:text-rose-600 text-[10px] leading-none'
    : 'text-emerald-600 hover:text-rose-600 text-[10px] leading-none';

  const selectedMenus = parseMealStringToArray(inp.value);
  tagsWrap.innerHTML = selectedMenus.map((menu, idx) => `
    <span class="${tagClass}">
      <span>${escMlEnhHtml(menu)}</span>
      <button type="button" onclick="removeMingleMealTag('${key}', ${idx})" class="${closeBtnClass}">✕</button>
    </span>
  `).join('');

  if (searchEl) {
    searchEl.placeholder = selectedMenus.length === 0
      ? (searchEl.dataset.defaultPh || '메뉴 입력 (Enter: 오늘만)')
      : '+ 추가';
  }
}

function openMingleMealDropdown(key) {
  if (openMealDropdownKey && openMealDropdownKey !== key) {
    document.getElementById(`mlMealDrop_${openMealDropdownKey}`)?.classList.add('hidden');
  }
  openMealDropdownKey = key;
  renderSingleNotionMealDropdown(key);
}

function toggleMingleMealStarDropdown(key) {
  const drop = document.getElementById(`mlMealDrop_${key}`);
  if (!drop) return;
  if (openMealDropdownKey === key && !drop.classList.contains('hidden')) {
    openMealDropdownKey = null;
    drop.classList.add('hidden');
  } else {
    openMingleMealDropdown(key);
  }
}

function renderSingleNotionMealDropdown(key) {
  const drop = document.getElementById(`mlMealDrop_${key}`);
  const meta = getMealSlotMeta(key);
  const searchEl = document.getElementById(`mlMealSearch_${key}`);
  if (!drop || !meta) return;

  const group = meta.group;
  const isSnack = group === 'snack';
  const presets = getPresetListByGroup(group);

  const queryVal = searchEl ? searchEl.value.trim() : '';
  const qLower = queryVal.toLowerCase();
  const selectedMenus = parseMealStringToArray(meta.inputEl.value);

  const availablePresets = presets.filter(m => !selectedMenus.includes(m));
  const filteredPresets = qLower
    ? availablePresets.filter(m => m.toLowerCase().includes(qLower))
    : availablePresets;

  const exactPresetExists = presets.some(m => m.toLowerCase() === qLower);
  const exactSelectedExists = selectedMenus.some(m => m.toLowerCase() === qLower);

  if (!queryVal && openMealDropdownKey !== key) {
    drop.classList.add('hidden');
    return;
  }

  let actionBtnsHtml = '';
  if (queryVal && !exactSelectedExists) {
    actionBtnsHtml = `
      <div class="flex items-center gap-1.5 flex-wrap">
        <button type="button" onclick="addOneTimeMealTag('${key}', '${escMlEnhJs(queryVal)}')" class="px-2 py-1 rounded-lg bg-stone-800 hover:bg-stone-900 text-white text-[10px] font-bold transition">
          + "${escMlEnhHtml(queryVal)}" 오늘만
        </button>
        ${!exactPresetExists ? `
          <button type="button" onclick="saveFavoriteAndAddMealTag('${key}', '${escMlEnhJs(queryVal)}')" class="px-2 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-[10px] font-bold transition">
            ★ ${isSnack ? '간식 저장' : '식단 저장'}
          </button>
        ` : ''}
      </div>
    `;
  }

  const presetChipsHtml = filteredPresets.length > 0 ? `
    <div class="flex flex-wrap gap-1">
      ${filteredPresets.map(menu => `
        <button type="button" onclick="addOneTimeMealTag('${key}', '${escMlEnhJs(menu)}')" class="px-2 py-0.5 rounded-md bg-white ${isSnack ? 'hover:bg-amber-50 hover:text-amber-950' : 'hover:bg-emerald-50 hover:text-emerald-900'} text-stone-600 border border-stone-200 text-[10px] font-medium transition">
          + ${escMlEnhHtml(menu)}
        </button>
      `).join('')}
    </div>
  ` : (!queryVal ? `<p class="text-[10px] text-stone-400">저장된 ${isSnack ? '간식' : '식단'}이 없어요. 입력 후 [★] 버튼으로 즐겨찾기에 저장해보세요!</p>` : '');

  drop.innerHTML = `
    ${actionBtnsHtml}
    ${presetChipsHtml}
    <div class="text-[9px] text-stone-400 pt-0.5 flex items-center justify-between">
      <span>Enter = 오늘만 추가 · ★ = 자주 먹는 ${isSnack ? '간식' : '식단'}</span>
      <button type="button" onclick="openMealDropdownKey=null;document.getElementById('mlMealDrop_${key}').classList.add('hidden');" class="text-stone-400 hover:text-stone-700 font-bold">접기 ▲</button>
    </div>
  `;
  drop.classList.remove('hidden');
}

function updateUnderlyingMealInput(key, nextArr) {
  const meta = getMealSlotMeta(key);
  if (!meta) return;
  meta.inputEl.value = nextArr.join(', ');
  meta.inputEl.dispatchEvent(new Event('change', { bubbles: true }));
  renderSingleNotionMealTags(key, meta.inputEl);
}

function onMingleMealSearchKeydown(e, key) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const inp = document.getElementById(`mlMealSearch_${key}`);
  const val = inp ? inp.value.trim() : '';
  if (!val) return;
  addOneTimeMealTag(key, val);
}

function addOneTimeMealTag(key, menuName) {
  const clean = String(menuName || '').trim();
  const meta = getMealSlotMeta(key);
  if (!clean || !meta) return;
  const current = parseMealStringToArray(meta.inputEl.value);
  if (!current.includes(clean)) current.push(clean);
  const searchInp = document.getElementById(`mlMealSearch_${key}`);
  if (searchInp) searchInp.value = '';
  updateUnderlyingMealInput(key, current);
  renderSingleNotionMealDropdown(key);
}

function saveFavoriteAndAddMealTag(key, menuName) {
  const clean = String(menuName || '').trim();
  const meta = getMealSlotMeta(key);
  if (!clean || !meta) return;
  const list = getPresetListByGroup(meta.group);
  if (!list.includes(clean)) {
    setPresetListByGroup(meta.group, [clean, ...list]);
    saveMinglePresetsToFirebase(meta.group);
  }
  addOneTimeMealTag(key, clean);
}

function removeMingleMealTag(key, idx) {
  const meta = getMealSlotMeta(key);
  if (!meta) return;
  const current = parseMealStringToArray(meta.inputEl.value);
  current.splice(idx, 1);
  updateUnderlyingMealInput(key, current);
  if (openMealDropdownKey === key) renderSingleNotionMealDropdown(key);
}

document.addEventListener('click', (e) => {
  if (!openMealDropdownKey) return;
  const box = document.getElementById(`mlNotionMealBox_${openMealDropdownKey}`);
  if (box && !box.contains(e.target) && !e.target.closest('#modalMingleMealManage')) {
    document.getElementById(`mlMealDrop_${openMealDropdownKey}`)?.classList.add('hidden');
    openMealDropdownKey = null;
  }
});

function openMingleMealManageModal(group = 'meal') {
  mealManageActiveGroup = (group === 'snack') ? 'snack' : 'meal';
  mealManageEditingIdx = null;
  let modal = document.getElementById('modalMingleMealManage');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalMingleMealManage';
    document.body.appendChild(modal);
  }
  modal.className = 'fixed inset-0 z-[105] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.classList.remove('hidden');
  renderMingleMealManageModal();
}

function switchMingleMealManageGroup(group) {
  mealManageActiveGroup = group;
  mealManageEditingIdx = null;
  renderMingleMealManageModal();
}

function closeMingleMealManageModal() {
  mealManageEditingIdx = null;
  document.getElementById('modalMingleMealManage')?.classList.add('hidden');
}

function renderMingleMealManageModal() {
  const modal = document.getElementById('modalMingleMealManage');
  if (!modal || modal.classList.contains('hidden')) return;

  const isSnack = mealManageActiveGroup === 'snack';
  const list = getPresetListByGroup(mealManageActiveGroup);
  const accentBtn = isSnack ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-600 hover:bg-emerald-700';

  modal.innerHTML = `
    <div class="bg-white rounded-2xl w-full max-w-sm p-4 shadow-2xl border ${isSnack ? 'border-amber-200/90' : 'border-emerald-200/90'} space-y-3 max-h-[84vh] flex flex-col overflow-hidden">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5 shrink-0">
        <h4 class="text-xs font-bold text-stone-800">★ 자주 먹는 메뉴 관리</h4>
        <button type="button" onclick="closeMingleMealManageModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold transition">✕</button>
      </div>

      <div class="flex gap-1.5 shrink-0">
        <button type="button" onclick="switchMingleMealManageGroup('meal')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold transition ${!isSnack ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-500'}">🍚 식단 (${mingleMealMenuPresets.length})</button>
        <button type="button" onclick="switchMingleMealManageGroup('snack')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold transition ${isSnack ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-500'}">🍪 간식 (${mingleSnackMenuPresets.length})</button>
      </div>

      <div class="flex gap-1.5 shrink-0">
        <input type="text" id="newMingleMealPresetInput" placeholder="${isSnack ? '예: 콤부차, 볶은병아리콩' : '예: 닭가슴살 샐러드'}" onkeydown="if(event.key==='Enter'){event.preventDefault();addMingleMealPresetFromModal();}" class="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none">
        <button type="button" onclick="addMingleMealPresetFromModal()" class="${accentBtn} text-white px-3 py-1.5 rounded-xl text-xs font-bold shrink-0">추가</button>
      </div>

      <div class="flex-1 overflow-y-auto no-scrollbar space-y-1.5">
        ${list.length === 0
          ? `<p class="text-[11px] text-stone-400 text-center py-6">자주 먹는 ${isSnack ? '간식' : '식단'}을 추가해보세요!</p>`
          : list.map((m, idx) => {
              if (mealManageEditingIdx === idx) {
                return `
                  <div class="flex items-center gap-1.5 p-1.5 rounded-xl bg-amber-50 border border-amber-300 text-xs">
                    <input type="text" id="mlEditFavInput_${idx}" value="${escMlEnhHtml(m)}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveEditMingleFavoritePreset(${idx});}" class="flex-1 bg-white border border-amber-300 rounded-lg px-2 py-1 text-xs font-bold text-stone-800 focus:outline-none">
                    <button type="button" onclick="saveEditMingleFavoritePreset(${idx})" class="bg-stone-800 text-white px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">저장</button>
                    <button type="button" onclick="cancelEditMingleFavoritePreset()" class="bg-white border border-stone-200 text-stone-500 px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">취소</button>
                  </div>
                `;
              }
              return `
                <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200/70 text-xs">
                  <span class="font-bold text-stone-700 truncate flex-1">${escMlEnhHtml(m)}</span>
                  <div class="flex items-center gap-1 shrink-0">
                    <button type="button" onclick="moveMingleFavoritePreset(${idx}, -1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="위로">▲</button>
                    <button type="button" onclick="moveMingleFavoritePreset(${idx}, 1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="아래로">▼</button>
                    <button type="button" onclick="startEditMingleFavoritePreset(${idx})" class="text-stone-400 hover:text-amber-600 px-1 text-[11px]" title="수정">✏️</button>
                    <button type="button" onclick="deleteMingleMealPreset(${idx})" class="text-stone-300 hover:text-rose-500 px-1 text-xs font-bold" title="삭제">✕</button>
                  </div>
                </div>
              `;
            }).join('')}
      </div>

      <p class="text-[10px] text-stone-400 pt-1 border-t border-stone-100 leading-relaxed shrink-0">
        💡 여기서 수정·삭제해도 이미 지난 날짜에 기록한 식단·간식 내역은 사라지지 않고 그대로 유지돼요!
      </p>
    </div>
  `;

  if (mealManageEditingIdx !== null) {
    setTimeout(() => {
      const el = document.getElementById(`mlEditFavInput_${mealManageEditingIdx}`);
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }, 20);
  }
}

function addMingleMealPresetFromModal() {
  const inp = document.getElementById('newMingleMealPresetInput');
  const val = inp ? inp.value.trim() : '';
  if (!val) return;
  const list = getPresetListByGroup(mealManageActiveGroup);
  if (!list.includes(val)) {
    setPresetListByGroup(mealManageActiveGroup, [val, ...list]);
    saveMinglePresetsToFirebase(mealManageActiveGroup);
  }
  inp.value = '';
}

function moveMingleFavoritePreset(idx, delta) {
  const list = [...getPresetListByGroup(mealManageActiveGroup)];
  const target = idx + delta;
  if (target < 0 || target >= list.length) return;
  const tmp = list[idx];
  list[idx] = list[target];
  list[target] = tmp;
  setPresetListByGroup(mealManageActiveGroup, list);
  saveMinglePresetsToFirebase(mealManageActiveGroup);
}

function startEditMingleFavoritePreset(idx) {
  mealManageEditingIdx = idx;
  renderMingleMealManageModal();
}

function cancelEditMingleFavoritePreset() {
  mealManageEditingIdx = null;
  renderMingleMealManageModal();
}

function saveEditMingleFavoritePreset(idx) {
  const inp = document.getElementById(`mlEditFavInput_${idx}`);
  const nextVal = inp ? inp.value.trim() : '';
  if (!nextVal) {
    alert('메뉴 이름을 입력해주세요!');
    inp?.focus();
    return;
  }
  const list = [...getPresetListByGroup(mealManageActiveGroup)];
  if (list[idx] !== nextVal && list.includes(nextVal)) {
    alert('이미 등록된 메뉴 이름이에요!');
    return;
  }
  list[idx] = nextVal;
  mealManageEditingIdx = null;
  setPresetListByGroup(mealManageActiveGroup, list);
  saveMinglePresetsToFirebase(mealManageActiveGroup);
}

function deleteMingleMealPreset(idx) {
  const list = [...getPresetListByGroup(mealManageActiveGroup)];
  list.splice(idx, 1);
  mealManageEditingIdx = null;
  setPresetListByGroup(mealManageActiveGroup, list);
  saveMinglePresetsToFirebase(mealManageActiveGroup);
}

// =========================================================================
// 🔗 전체 기능 통합 초기화 및 네이티브 렌더 함수 후킹
// =========================================================================
function hookAllMingleEnhancements() {
  if (typeof window.applyDayDataToUI === 'function' && !window.applyDayDataToUI._mlAllWrapped) {
    const origApply = window.applyDayDataToUI;
    const wrappedApply = function (...args) {
      const res = origApply.apply(this, args);
      syncWeatherMoodSelectOptions();
      restoreMingleTimetableBlockHeights();
      refreshAllNotionMealBoxes(false);
      return res;
    };
    wrappedApply._mlAllWrapped = true;
    window.applyDayDataToUI = wrappedApply;
  }

  if (typeof window.renderCalendar === 'function' && !window.renderCalendar._mlCalWrapped) {
    const origRenderCal = window.renderCalendar;
    const wrappedRenderCal = function (...args) {
      const res = origRenderCal.apply(this, args);
      enhanceMingleCalendarUI();
      return res;
    };
    wrappedRenderCal._mlCalWrapped = true;
    window.renderCalendar = wrappedRenderCal;
  }

  ['renderMediaList', 'renderContentsList', 'renderMedia', 'renderContents', 'renderContentList', 'renderMediaArchive'].forEach(fnName => {
    if (typeof window[fnName] === 'function' && !window[fnName]._mlWrapped) {
      const orig = window[fnName];
      const wrapped = function (...args) {
        sortMingleMediaCollectionsInPlace();
        const res = orig.apply(this, args);
        enhanceMingleMediaArchive();
        return res;
      };
      wrapped._mlWrapped = true;
      window[fnName] = wrapped;
    }
  });

  initCustomWeatherMoodPickers();
  initMingleNotionMealUI();
  restoreMingleTimetableBlockHeights();
  enhanceMingleMediaArchive();
  enhanceMingleCalendarUI();
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(hookAllMingleEnhancements, 250);
  setTimeout(hookAllMingleEnhancements, 900);
});
