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

  const searchInp = document.getElementById('ootdNewClothInput');
  if (searchInp) searchInp.value = '';

  preloadAllDiaryDaysForOotd();
  renderClosetModalList('');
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

function renderClosetModalList(searchQuery = null) {
  const container = document.getElementById('ootdClosetList');
  if (!container) return;
  container.innerHTML = '';

  const q = searchQuery === null
    ? (document.getElementById('ootdNewClothInput')?.value.trim() || '')
    : String(searchQuery).trim();
  const qLower = q.toLowerCase();

  const closet = getClosetData();
  const allItems = (closet[activeCategory] || []).slice();
  const list = qLower
    ? allItems.filter(c => String(c.name || '').toLowerCase().includes(qLower))
    : allItems;

  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : REAL_TODAY_STR;
  const dayData = getDayDataForOotd(curDate);
  const selObj = dayData.ootdSelected || dayData.ootd || {};
  let selectedIds = selObj[activeCategory] !== undefined ? selObj[activeCategory] : ((dayData.ootd && dayData.ootd[activeCategory]) || []);
  if (!Array.isArray(selectedIds)) selectedIds = selectedIds ? [String(selectedIds)] : [];

  const exactMatch = allItems.find(c => String(c.name || '').toLowerCase() === qLower);
  if (q && !exactMatch) {
    const addBtn = document.createElement('div');
    addBtn.className = 'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs border cursor-pointer select-none transition-all bg-amber-50 border-amber-300 text-amber-900 font-bold shadow-xs w-full justify-center mb-1.5';
    addBtn.innerHTML = `<span>✨ '${escapeOotdHtml(q)}' 새로 추가하기 (Enter)</span>`;
    addBtn.onclick = () => addNewClothToCloset();
    container.appendChild(addBtn);
  }

  if (list.length === 0) {
    if (!q) {
      container.innerHTML = '<span class="text-[11px] text-stone-400 p-2 w-full text-center">등록된 아이템이 없어요. 검색창에 입력해서 추가해 보세요!</span>';
    }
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
      <span class="w-2.5 h-2.5 rounded-full border border-stone-300 shrink-0 pointer-events-none" style="background-color: ${escapeOotdHtml(item.color || '#E2E8F0')};"></span>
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

  const closet = getClosetData();
  const existing = (closet[activeCategory] || []).find(
    c => String(c.name || '').toLowerCase() === name.toLowerCase()
  );

  let targetId = '';
  if (existing) {
    targetId = String(existing.id);
  } else {
    const color = detectClothColor(name);
    targetId = String(Date.now());
    closet[activeCategory].push({ id: targetId, name, color });
    saveClosetData(closet);
  }

  input.value = '';
  toggleSelectCloth(activeCategory, targetId);
}

function onOotdSearchInput() {
  const q = document.getElementById('ootdNewClothInput')?.value.trim() || '';
  renderClosetModalList(q);
}

function handleOotdEnterKey(event) {
  if (event.key !== 'Enter') return;
  if (event.isComposing || event.keyCode === 229) return;
  const inp = document.getElementById('ootdNewClothInput');
  const q = inp ? inp.value.trim() : '';
  if (!q) return;

  const closet = getClosetData();
  const exactMatch = (closet[activeCategory] || []).find(
    c => String(c.name || '').toLowerCase() === q.toLowerCase()
  );

  if (exactMatch) {
    if (inp) inp.value = '';
    toggleSelectCloth(activeCategory, exactMatch.id);
  } else {
    addNewClothToCloset();
  }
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

// 🏷️ 할인·쿠폰·포인트·기프티콘 공용 헬퍼 (위젯 · 추가/수정 모달 공용)
const AB_DISCOUNT_TYPES = ['쿠폰', '포인트', '기프티콘', '할인'];
const AB_DISCOUNT_META = {
  '쿠폰': { icon: '🎟️', cls: 'bg-sky-50 text-sky-800 border-sky-200/80' },
  '포인트': { icon: '🪙', cls: 'bg-violet-50 text-violet-800 border-violet-200/80' },
  '기프티콘': { icon: '🎁', cls: 'bg-pink-50 text-pink-800 border-pink-200/80' },
  '할인': { icon: '🏷️', cls: 'bg-teal-50 text-teal-800 border-teal-200/80' }
};

function getAbDiscountBadgeHtml(item) {
  if (!item || !item.isDiscounted) return '';
  const type = AB_DISCOUNT_META[item.discountType] ? item.discountType : '할인';
  const meta = AB_DISCOUNT_META[type];
  const saved = Number(item.discountAmount) || 0;
  const label = saved > 0 ? `${type} -${saved.toLocaleString()}` : type;
  const esc = typeof escapeAbHtml === 'function' ? escapeAbHtml : (s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
  return `<span class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold border shrink-0 whitespace-nowrap leading-none ${meta.cls}"><span>${meta.icon}</span><span>${esc(label)}</span></span>`;
}

function renderAbDiscountFieldsHtml(prefix, isDiscounted = false, discountType = '쿠폰', discountAmount = '') {
  const checked = !!isDiscounted;
  const activeType = AB_DISCOUNT_META[discountType] ? discountType : '쿠폰';
  const amtVal = (discountAmount !== undefined && discountAmount !== null && Number(discountAmount) > 0) ? String(discountAmount) : '';
  const esc = typeof escapeAbHtml === 'function' ? escapeAbHtml : (s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
  const typeBtns = AB_DISCOUNT_TYPES.map(t => {
    const meta = AB_DISCOUNT_META[t];
    const isActive = t === activeType;
    return `<button type="button" data-ab-disc-btn="${prefix}" data-ab-disc-val="${t}" onclick="selectAbDiscountType('${prefix}', '${t}')" class="px-2 py-1 rounded-lg border text-[10px] font-bold transition ${isActive ? 'bg-stone-800 text-white border-stone-800 shadow-2xs' : 'bg-white text-stone-500 border-stone-200 hover:bg-stone-50'}">${meta.icon} ${t}</button>`;
  }).join('');

  return `
    <div class="rounded-xl bg-stone-50 border border-stone-200/80 px-2.5 py-2 space-y-2">
      <label class="flex items-center gap-1.5 cursor-pointer select-none">
        <input type="checkbox" id="${prefix}DiscChk" ${checked ? 'checked' : ''} onchange="toggleAbDiscountFields('${prefix}', this.checked)" class="rounded accent-teal-600 w-3.5 h-3.5">
        <span class="text-[11px] font-bold text-stone-700">🏷️ 할인·쿠폰·포인트·기프티콘</span>
      </label>
      <input type="hidden" id="${prefix}DiscType" value="${activeType}">
      <div id="${prefix}DiscBody" class="${checked ? '' : 'hidden'} space-y-1.5">
        <div class="flex flex-wrap gap-1">${typeBtns}</div>
        <div class="flex items-center gap-1.5">
          <span class="text-[10px] text-stone-500 shrink-0">절약 금액 (선택)</span>
          <input type="number" id="${prefix}DiscAmt" value="${esc(amtVal)}" placeholder="예: 500" min="0" class="flex-1 min-w-0 bg-white border border-stone-200 rounded-lg px-2 py-1 text-[11px] font-mono text-stone-800 focus:outline-none focus:border-teal-400">
          <span class="text-[10px] text-stone-400 shrink-0">원</span>
        </div>
      </div>
    </div>
  `;
}

function toggleAbDiscountFields(prefix, checked) {
  const body = document.getElementById(`${prefix}DiscBody`);
  if (body) body.classList.toggle('hidden', !checked);
}

function selectAbDiscountType(prefix, type) {
  const hidden = document.getElementById(`${prefix}DiscType`);
  if (hidden) hidden.value = type;
  document.querySelectorAll(`[data-ab-disc-btn="${prefix}"]`).forEach(btn => {
    const isActive = btn.getAttribute('data-ab-disc-val') === type;
    btn.className = `px-2 py-1 rounded-lg border text-[10px] font-bold transition ${isActive ? 'bg-stone-800 text-white border-stone-800 shadow-2xs' : 'bg-white text-stone-500 border-stone-200 hover:bg-stone-50'}`;
  });
}

function readAbDiscountFields(prefix) {
  const isDiscounted = !!document.getElementById(`${prefix}DiscChk`)?.checked;
  if (!isDiscounted) {
    return { isDiscounted: false, discountType: '', discountAmount: 0 };
  }
  const rawType = document.getElementById(`${prefix}DiscType`)?.value || '할인';
  const discountType = AB_DISCOUNT_META[rawType] ? rawType : '할인';
  const rawAmt = parseInt(document.getElementById(`${prefix}DiscAmt`)?.value, 10);
  const discountAmount = (!isNaN(rawAmt) && rawAmt > 0) ? rawAmt : 0;
  return { isDiscounted: true, discountType, discountAmount };
}

function resetAbWidgetDiscountFields() {
  const chk = document.getElementById('widgetDiscChk');
  if (chk) chk.checked = false;
  toggleAbDiscountFields('widget', false);
  selectAbDiscountType('widget', '쿠폰');
  const amt = document.getElementById('widgetDiscAmt');
  if (amt) amt.value = '';
}

function injectExpenseWidgetDiscountRow() {
  if (document.getElementById('expenseWidgetDiscountRow')) return;
  const itemInp = document.getElementById('expenseItemInput');
  const amtInp = document.getElementById('expenseAmountInput');
  if (!itemInp || !amtInp) return;

  let row = amtInp.parentElement;
  while (row && !row.contains(itemInp)) {
    row = row.parentElement;
  }
  if (!row || !row.parentElement) return;

  const timeInp = document.getElementById('expenseTimeInput');
  const wrap = document.createElement('div');
  wrap.id = 'expenseWidgetDiscountRow';
  wrap.className = 'mt-2 pt-2 border-t border-stone-200/70';
  wrap.innerHTML = renderAbDiscountFieldsHtml('widget', false, '쿠폰', '');
  const innerCard = wrap.firstElementChild;
  if (innerCard) innerCard.className = 'space-y-1.5';

  if (timeInp && row.contains(timeInp)) {
    row.appendChild(wrap);
  } else if (row.nextSibling) {
    row.parentElement.insertBefore(wrap, row.nextSibling);
  } else {
    row.parentElement.appendChild(wrap);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(injectExpenseWidgetDiscountRow, 150);
});

// 오늘 지출 목록 화면 렌더링
function renderExpenseWidget() {
  try {
    injectExpenseWidgetDiscountRow();
    const container = document.getElementById('expenseListContainer');
    const totalChip = document.getElementById('expenseTodayTotalChip');
    if (!container) return;

    const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
    const dayData = (window.currentDayData && window.currentDayData.date === curDate)
      ? window.currentDayData
      : ((window.mingleAbDaysCache && window.mingleAbDaysCache[curDate]) || {});
    const expenses = Array.isArray(dayData.expenses) ? dayData.expenses : [];
    const esc = typeof escapeAbHtml === 'function' ? escapeAbHtml : (s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
    container.innerHTML = '';

    let totalSum = 0;
    let savedSum = 0;
    let savedCount = 0;

    if (expenses.length === 0) {
      container.innerHTML = '<p class="text-[11px] text-stone-300 italic text-center py-2">오늘 지출 내역이 없습니다 ✨</p>';
    } else {
      expenses.forEach((item, idx) => {
        const amt = Number(item.amount) || 0;
        totalSum += amt;
        if (item.isDiscounted) {
          savedCount += 1;
          savedSum += Number(item.discountAmount) || 0;
        }

        const row = document.createElement('div');
        row.className = 'p-2.5 rounded-xl bg-white border border-stone-150 flex items-center justify-between text-xs shadow-2xs hover:bg-stone-50 cursor-pointer transition';
        row.onclick = () => openEditTodayExpenseModal(idx);

        const rawCat = item.category || item.subCategory || '';
        const displaySubCat = item.subCat || (rawCat.includes('/') ? rawCat.split('/').pop().trim() : (rawCat || '기타'));
        const payRaw = item.payMethod || item.payment || '카드';
        const displayPay = typeof payRaw === 'object' ? (payRaw.name || '카드') : payRaw;
        const discBadge = getAbDiscountBadgeHtml(item);

        row.innerHTML = `
          <div class="min-w-0 pr-2 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-bold text-stone-800">${esc(item.title || item.memo || '지출')}</span>
              <span class="text-[9px] bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded font-semibold border border-amber-200/50 leading-none shrink-0">${esc(displaySubCat)}</span>
              <span class="text-[9px] text-stone-500 border border-stone-200 bg-stone-50 px-1.5 py-0.5 rounded leading-none shrink-0">${esc(displayPay)}</span>
              ${discBadge}
            </div>
            <div class="text-[10px] text-stone-400 mt-0.5 font-mono">${esc(item.time || '--:--')}</div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="font-mono font-bold ${amt > 0 ? 'text-stone-900' : 'text-teal-700'} text-xs">${amt.toLocaleString()}원</span>
            <button type="button" onclick="event.stopPropagation(); deleteExpenseEntry(${idx})" class="text-stone-300 hover:text-rose-500 font-bold px-1 text-sm leading-none" title="삭제">&times;</button>
          </div>
        `;
        container.appendChild(row);
      });
    }

    if (totalChip) {
      totalChip.innerText = `총 ${totalSum.toLocaleString()}원`;
      let savedChip = document.getElementById('expenseTodaySavedChip');
      if (!savedChip) {
        savedChip = document.createElement('span');
        savedChip.id = 'expenseTodaySavedChip';
        totalChip.insertAdjacentElement('afterend', savedChip);
      }
      if (savedCount > 0) {
        savedChip.className = 'ml-1 px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/80 text-[10px] font-bold font-mono';
        savedChip.innerText = savedSum > 0 ? `절약 ${savedSum.toLocaleString()}원` : `할인 ${savedCount}건`;
      } else {
        savedChip.className = 'hidden';
        savedChip.innerText = '';
      }
    }

    if (document.getElementById('expenseSubCatSelect')?.options?.length === 0) {
      onExpenseMainCatChange();
    }
    const timeInput = document.getElementById('expenseTimeInput');
    if (timeInput && !timeInput.value) {
      setExpenseNowTime();
    }
  } catch (err) {
    console.warn('renderExpenseWidget 에러 패스:', err);
  }
}

// ✏️ [오늘의 지출] 상세 수정 모달 (소분류 단독 표시 · 할인 · Firebase 직결)
function openEditTodayExpenseModal(idx) {
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
  const dayData = (window.currentDayData && window.currentDayData.date === curDate) ? window.currentDayData : {};
  const list = Array.isArray(dayData.expenses) ? dayData.expenses : [];
  const item = list[idx];
  if (!item) return;

  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : {};
  const payMethods = typeof getAbPayMethodNames === 'function'
    ? getAbPayMethodNames()
    : (typeof getStoredPayMethods === 'function' ? getStoredPayMethods() : ['현금', '카드', '계좌이체', '간편결제']).map(m => typeof m === 'object' ? m.name : m);

  let subCatList = [];
  Object.keys(cats).forEach(k => {
    (cats[k] || []).forEach(s => {
      if (!subCatList.includes(s)) subCatList.push(s);
    });
  });
  if (subCatList.length === 0) subCatList = ['식재료', '외식', '카페·간식', '쇼핑', '대중교통', '생활', '기타지출'];

  const rawCat = item.category || item.subCategory || '';
  const currentSub = item.subCat || (rawCat.includes('/') ? rawCat.split('/').pop().trim() : rawCat);
  const currentPayRaw = item.payMethod || item.payment || '';
  const currentPay = typeof currentPayRaw === 'object' ? (currentPayRaw.name || '') : currentPayRaw;
  const esc = typeof escapeAbHtml === 'function' ? escapeAbHtml : (s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
  const targetId = item.id !== undefined ? String(item.id) : '';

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

      <input type="hidden" id="editTodayExpId" value="${esc(targetId)}">
      <div class="space-y-2.5 text-xs">
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label>
            <input type="text" id="editTodayExpTime" value="${esc(item.time || '')}" onkeyup="if(typeof formatSmartTimeInput==='function') formatSmartTimeInput(this)" maxlength="5" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs">
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">카테고리</label>
            <select id="editTodayExpCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">
              ${subCatList.map(s => `<option value="${esc(s)}" ${s === currentSub ? 'selected' : ''}>${esc(s)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div>
          <label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label>
          <input type="text" id="editTodayExpTitle" value="${esc(item.title || item.memo || '')}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs">
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label>
            <select id="editTodayExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">
              ${payMethods.map(m => `<option value="${esc(m)}" ${m === currentPay ? 'selected' : ''}>${esc(m)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label>
            <input type="number" id="editTodayExpAmt" value="${esc(item.amount !== undefined && item.amount !== null ? item.amount : 0)}" min="0" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs">
          </div>
        </div>

        ${renderAbDiscountFieldsHtml('todayEdit', item.isDiscounted, item.discountType || '쿠폰', item.discountAmount)}
      </div>

      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalTodayExpenseEdit').remove()" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveEditedTodayExpense(${idx})" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">수정 완료</button>
      </div>
    </div>
  `;
}

// 💾 오늘 지출 수정 내용 저장 & Firebase 직결 동기화
async function saveEditedTodayExpense(idx) {
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
  const targetId = document.getElementById('editTodayExpId')?.value || '';
  const newTime = document.getElementById('editTodayExpTime')?.value.trim() || '';
  const newCat = document.getElementById('editTodayExpCat')?.value || '기타';
  const newTitle = document.getElementById('editTodayExpTitle')?.value.trim() || '';
  const newPay = document.getElementById('editTodayExpPay')?.value || '카드';
  const rawAmt = parseFloat(document.getElementById('editTodayExpAmt')?.value);
  const disc = readAbDiscountFields('todayEdit');

  if (isNaN(rawAmt) || (disc.isDiscounted ? rawAmt < 0 : rawAmt <= 0)) {
    alert(disc.isDiscounted ? '금액을 0원 이상으로 올바르게 입력해 주세요!' : '금액을 올바르게 입력해 주세요!');
    document.getElementById('editTodayExpAmt')?.focus();
    return;
  }

  let expenses = [];
  if (typeof db !== 'undefined' && db) {
    try {
      const snap = await db.collection('diary_days').doc(curDate).get();
      if (snap.exists && Array.isArray(snap.data()?.expenses)) {
        expenses = [...snap.data().expenses];
      }
    } catch (e) {
      console.error(e);
    }
  }
  if (expenses.length === 0 && window.currentDayData && window.currentDayData.date === curDate && Array.isArray(window.currentDayData.expenses)) {
    expenses = [...window.currentDayData.expenses];
  }

  let realIdx = targetId ? expenses.findIndex(e => String(e.id) === String(targetId)) : idx;
  if (realIdx < 0 || !expenses[realIdx]) realIdx = idx;
  if (!expenses[realIdx]) return;

  const cats = typeof getStoredCategories === 'function' ? getStoredCategories() : {};
  const matchedMain = Object.keys(cats).find(k => (cats[k] || []).includes(newCat)) || expenses[realIdx].mainCat || '기타';

  expenses[realIdx] = {
    ...expenses[realIdx],
    date: curDate,
    time: newTime,
    mainCat: matchedMain,
    subCat: newCat,
    category: `${matchedMain}/${newCat}`,
    subCategory: newCat,
    title: newTitle || newCat,
    memo: newTitle || newCat,
    payMethod: newPay,
    payment: newPay,
    amount: rawAmt,
    ...disc
  };
  expenses.sort((a, b) => (a.time || '').localeCompare(b.time || ''));

  if (typeof syncAbExpenseToCaches === 'function') syncAbExpenseToCaches(curDate, expenses);
  if (typeof db !== 'undefined' && db) {
    await db.collection('diary_days').doc(curDate).set({ expenses }, { merge: true }).catch(console.error);
  }

  document.getElementById('modalTodayExpenseEdit')?.remove();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
  if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();
}

// 💸 오늘 페이지 지출 새 항목 추가 (할인 · Firebase 직결 · 기존 내역 보존)
async function addExpenseEntry() {
  const timeInput = document.getElementById('expenseTimeInput');
  const mainSelect = document.getElementById('expenseMainCatSelect');
  const subSelect = document.getElementById('expenseSubCatSelect');
  const paySelect = document.getElementById('expensePayMethodSelect');
  const itemInput = document.getElementById('expenseItemInput');
  const amountInput = document.getElementById('expenseAmountInput');

  const disc = readAbDiscountFields('widget');
  const amount = parseInt(amountInput?.value, 10);
  if (isNaN(amount) || (disc.isDiscounted ? amount < 0 : amount <= 0)) {
    alert(disc.isDiscounted ? '금액을 0원 이상으로 올바르게 입력해 주세요!' : '금액을 올바르게 입력해 주세요!');
    amountInput?.focus();
    return;
  }

  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
  const mainCatVal = mainSelect?.value || '기타';
  const subCatVal = subSelect?.value || '일반';
  const payVal = paySelect?.value || '카드';
  const title = (itemInput?.value || '').trim() || subCatVal;
  const timeVal = timeInput?.value || '00:00';

  if (itemInput) itemInput.value = '';
  if (amountInput) amountInput.value = '';
  resetAbWidgetDiscountFields();
  if (typeof setExpenseNowTime === 'function') setExpenseNowTime();

  const newEntry = {
    id: 'exp_' + Date.now(),
    date: curDate,
    time: timeVal,
    mainCat: mainCatVal,
    subCat: subCatVal,
    category: `${mainCatVal}/${subCatVal}`,
    subCategory: subCatVal,
    payMethod: payVal,
    payment: payVal,
    title: title,
    memo: title,
    amount: amount,
    ...disc
  };

  let expenses = [];
  if (typeof db !== 'undefined' && db) {
    try {
      const snap = await db.collection('diary_days').doc(curDate).get();
      if (snap.exists && Array.isArray(snap.data()?.expenses)) {
        expenses = [...snap.data().expenses];
      }
    } catch (e) {
      console.error(e);
    }
  } else if (window.currentDayData && window.currentDayData.date === curDate && Array.isArray(window.currentDayData.expenses)) {
    expenses = [...window.currentDayData.expenses];
  }

  expenses.push(newEntry);
  expenses.sort((a, b) => (a.time || '').localeCompare(b.time || ''));

  if (typeof syncAbExpenseToCaches === 'function') syncAbExpenseToCaches(curDate, expenses);
  if (typeof db !== 'undefined' && db) {
    await db.collection('diary_days').doc(curDate).set({ expenses }, { merge: true }).catch(console.error);
  }

  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
  if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();
}

// 🗑️ 오늘 페이지 지출 항목 삭제 (Firebase 직결)
async function deleteExpenseEntry(idx) {
  const curDate = (typeof currentDate !== 'undefined' && currentDate) ? currentDate : new Date().toISOString().split('T')[0];
  const curList = (window.currentDayData && window.currentDayData.date === curDate && Array.isArray(window.currentDayData.expenses))
    ? window.currentDayData.expenses
    : [];
  const targetId = curList[idx]?.id !== undefined ? String(curList[idx].id) : '';

  let expenses = [];
  if (typeof db !== 'undefined' && db) {
    try {
      const snap = await db.collection('diary_days').doc(curDate).get();
      if (snap.exists && Array.isArray(snap.data()?.expenses)) {
        expenses = [...snap.data().expenses];
      }
    } catch (e) {
      console.error(e);
    }
  } else {
    expenses = [...curList];
  }

  const realIdx = targetId ? expenses.findIndex(e => String(e.id) === targetId) : idx;
  if (realIdx < 0 || realIdx >= expenses.length) return;
  expenses.splice(realIdx, 1);

  if (typeof syncAbExpenseToCaches === 'function') syncAbExpenseToCaches(curDate, expenses);
  if (typeof db !== 'undefined' && db) {
    await db.collection('diary_days').doc(curDate).set({ expenses }, { merge: true }).catch(console.error);
  }

  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
  if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
  if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
  if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();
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
  const fixedExpenses = typeof getStoredFixedExpenses === 'function' ? getStoredFixedExpenses() : [];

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

// ==========================================
// 🛠️ 가계부 치명적 버그 수정 & 시간 자동 포맷 & 지출 통계 추가
// ==========================================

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

function closeBudgetStatsModal() {
  document.getElementById('modalBudgetStats').classList.add('hidden');
}

function onAbAddMainCatChange() {
  const mainVal = document.getElementById('addAbExpMainCat').value;
  const subSelect = document.getElementById('addAbExpSubCat');
  const cats = getStoredCategories();
  const subs = cats[mainVal] || ['기타'];
  subSelect.innerHTML = subs.map(s => `<option value="${s}">${s}</option>`).join('');
}

function onAbEditMainCatChange() {
  const mainVal = document.getElementById('editAbExpMainCat').value;
  const subSelect = document.getElementById('editAbExpSubCat');
  const cats = getStoredCategories();
  const subs = cats[mainVal] || ['기타'];
  subSelect.innerHTML = subs.map(s => `<option value="${s}">${s}</option>`).join('');
}

// ==========================================
// 🚨 완벽 복구 & 카테고리 관리 기능 (순서 변경 포함)
// ==========================================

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

function closeExpenseCategorySettingModal() {
  const modal = document.getElementById('modalExpenseCategorySetting');
  if(modal) modal.classList.add('hidden');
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

// ==========================================
// ☁️ 가계부 환경설정(카테고리, 예산그룹) 기기간 실시간 동기화 로직
// ==========================================

let unsubscribeAbCategories = null;
let unsubscribeAbMaster = null;

// ==========================================
// 💳 결제수단 실적 목표 관리 & 클릭 시 수정 모달 연동
// ==========================================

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

// 3. 결제수단 설정 영역 렌더링 덮어쓰기 (▲▼ 순서 변경 포함)
function movePayMethod(idx, delta) {
  const methods = [...getStoredPayMethods()];
  const targetIdx = idx + delta;
  if (targetIdx < 0 || targetIdx >= methods.length) return;
  const temp = methods[idx];
  methods[idx] = methods[targetIdx];
  methods[targetIdx] = temp;
  saveStoredPayMethods(methods);
}

function renderSettingPayMethods() {
  const container = document.getElementById('settingPayMethodTagList');
  if (!container) return;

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

  const esc = typeof escapeAbHtml === 'function' ? escapeAbHtml : (s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
  const escJs = typeof escapeAbJs === 'function' ? escapeAbJs : (s => String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;'));
  const methods = getStoredPayMethods();

  container.innerHTML = methods.map((m, idx) => `
    <div onclick="openPayMethodModal('${escJs(m.name)}', ${Number(m.target) || 0})" class="flex items-center justify-between gap-2 bg-white border border-stone-200 p-2.5 rounded-xl cursor-pointer hover:border-amber-300 transition shadow-2xs">
      <div class="font-bold text-stone-700 text-[11px] truncate flex-1">${esc(m.name)}</div>
      <div class="flex items-center gap-1.5 shrink-0">
        <div class="text-[10px] text-stone-500 font-mono bg-stone-50 px-1.5 py-0.5 rounded">목표: ${m.target > 0 ? m.target.toLocaleString() + '원' : '없음'}</div>
        <button type="button" onclick="event.stopPropagation(); movePayMethod(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} class="text-[10px] bg-white border border-stone-200 px-1.5 py-0.5 rounded transition ${idx === 0 ? 'text-stone-200 cursor-default' : 'text-stone-500 hover:text-stone-800 hover:bg-stone-50'}" title="위로 이동">▲</button>
        <button type="button" onclick="event.stopPropagation(); movePayMethod(${idx}, 1)" ${idx === methods.length - 1 ? 'disabled' : ''} class="text-[10px] bg-white border border-stone-200 px-1.5 py-0.5 rounded transition ${idx === methods.length - 1 ? 'text-stone-200 cursor-default' : 'text-stone-500 hover:text-stone-800 hover:bg-stone-50'}" title="아래로 이동">▼</button>
      </div>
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

// 5. 지출 통계 모달 덮어쓰기 (카드 실적 + 할인·절약 요약 탑재)
function openBudgetStatsModal() {
  const y = window.abCurrentYear || new Date().getFullYear();
  const m = window.abCurrentMonth || (new Date().getMonth() + 1);
  const data = getMonthExpensesData(y, m);
  const payMethods = getStoredPayMethods();
  const esc = typeof escapeAbHtml === 'function' ? escapeAbHtml : (s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));

  const payHtml = Object.keys(data.payTotals).sort((a, b) => data.payTotals[b] - data.payTotals[a]).map(k => {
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
            <span class="font-bold text-stone-700 text-xs">${esc(k)}</span>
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
    }
    const pctTotal = data.monthTotal > 0 ? Math.round((amt / data.monthTotal) * 100) : 0;
    return `
      <div class="mb-2">
        <div class="flex justify-between text-[11px] mb-1">
          <span class="font-bold text-stone-700">${esc(k)}</span>
          <span class="text-stone-600 font-mono">${amt.toLocaleString()}원 <span class="text-[9px] text-stone-400">(${pctTotal}%)</span></span>
        </div>
        <div class="w-full bg-stone-200 rounded-full h-1.5">
          <div class="bg-stone-400 h-1.5 rounded-full shadow-xs" style="width:${pctTotal}%"></div>
        </div>
      </div>
    `;
  }).join('');

  const catHtml = Object.keys(data.catTotals).sort((a, b) => data.catTotals[b] - data.catTotals[a]).map(k => {
    const amt = data.catTotals[k];
    const pct = data.monthTotal > 0 ? Math.round((amt / data.monthTotal) * 100) : 0;
    return `<div class="mb-2"><div class="flex justify-between text-[11px] mb-1"><span class="font-bold text-stone-700">${esc(k)}</span><span class="text-stone-600 font-mono">${amt.toLocaleString()}원 <span class="text-[9px] text-stone-400">(${pct}%)</span></span></div><div class="w-full bg-stone-200 rounded-full h-1.5"><div class="bg-amber-400 h-1.5 rounded-full shadow-xs" style="width:${pct}%"></div></div></div>`;
  }).join('');

  document.getElementById('statsModalMonthTitle').innerHTML = `<span>📊</span> ${y}년 ${m}월 지출 통계`;
  const totalEl = document.getElementById('statsModalTotal');
  if (totalEl) {
    totalEl.innerText = `${data.monthTotal.toLocaleString()}원`;

    let savedBox = document.getElementById('statsModalSavedSummary');
    if (!savedBox) {
      savedBox = document.createElement('div');
      savedBox.id = 'statsModalSavedSummary';
      const modalContent = document.querySelector('#modalBudgetStats > div');
      let anchor = totalEl.closest('.rounded-xl');
      if (!anchor || anchor === modalContent) anchor = totalEl.parentElement;
      if (anchor && anchor !== modalContent && anchor.parentElement) {
        anchor.insertAdjacentElement('afterend', savedBox);
      } else if (modalContent) {
        modalContent.insertBefore(savedBox, document.getElementById('statsPayContainer')?.parentElement || null);
      }
    }

    const savedCount = data.savedCount || 0;
    const savedTotal = data.savedTotal || 0;
    const savedTypeTotals = data.savedTypeTotals || {};
    if (savedBox) {
      if (savedCount > 0) {
        const typeText = Object.keys(savedTypeTotals)
          .map(t => {
            const info = savedTypeTotals[t];
            return `${esc(t)} ${info.count}건${info.amount > 0 ? `(${info.amount.toLocaleString()}원)` : ''}`;
          })
          .join(' · ');
        savedBox.className = 'bg-teal-50/80 border border-teal-200/80 rounded-xl px-3 py-2 text-[11px] space-y-0.5';
        savedBox.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-teal-900">🏷️ 할인·절약 (${savedCount}건)</span>
            <span class="font-mono font-bold text-teal-700">${savedTotal > 0 ? `${savedTotal.toLocaleString()}원 절약` : '금액 미기재'}</span>
          </div>
          ${typeText ? `<div class="text-[10px] text-teal-700/90">${typeText}</div>` : ''}
        `;
      } else {
        savedBox.className = 'hidden';
        savedBox.innerHTML = '';
      }
    }
  }

  document.getElementById('statsPayContainer').innerHTML = payHtml || '<p class="text-xs text-stone-400 text-center py-2">결제 내역이 없습니다.</p>';
  document.getElementById('statsCatContainer').innerHTML = catHtml || '<p class="text-xs text-stone-400 text-center py-2">지출 내역이 없습니다.</p>';

  document.getElementById('modalBudgetStats').classList.remove('hidden');
}

// ==========================================
// 🛠️ 카테고리 순서 강제 고정 & 새 UI 렌더링 & 지출 추가/삭제 버그 픽스
// ==========================================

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

// ==========================================
// ☁️ 가계부 100% Firebase 직결 통합 엔진 (내역·설정·예산·고정지출 실시간 동기화)
// ==========================================
window.mingleAbDaysCache = window.mingleAbDaysCache || {};
window.mingleAbMonthUnsubs = window.mingleAbMonthUnsubs || {};
window.mingleAbCategories = window.mingleAbCategories || null;
window.mingleAbCategoriesLoaded = window.mingleAbCategoriesLoaded || false;
window.mingleAbPayMethods = window.mingleAbPayMethods || null;
window.mingleAbPayMethodsDocExists = window.mingleAbPayMethodsDocExists || false;
window.mingleAbBudgetGroups = window.mingleAbBudgetGroups || null;
window.mingleAbFixedExpenses = window.mingleAbFixedExpenses || [];
window.mingleAbMonthlyBudget = window.mingleAbMonthlyBudget !== undefined ? window.mingleAbMonthlyBudget : 1000000;
window._abSettingsSubscribed = window._abSettingsSubscribed || false;

function escapeAbHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAbJs(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
}

function getAbYm(year, month) {
  return `${year}-${String(month).padStart(2, '0')}`;
}

function sortAbExpensesByTime(list) {
  return [...(Array.isArray(list) ? list : [])].sort((a, b) => String(a.time || '').localeCompare(String(b.time || '')));
}

function normalizeAbPayMethodList(raw) {
  const fallback = [
    { name: '현금', target: 0 },
    { name: '카드', target: 0 },
    { name: '계좌이체', target: 0 },
    { name: '간편결제', target: 0 }
  ];
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  return raw.map(p => (typeof p === 'string' ? { name: p, target: 0 } : { name: String(p.name || ''), target: Number(p.target) || 0 }))
    .filter(p => p.name);
}

function getAbPayMethodNames() {
  return getStoredPayMethods().map(p => (typeof p === 'object' ? p.name : String(p))).filter(Boolean);
}

function syncAbExpenseToCaches(dateStr, expenses) {
  const nextArr = Array.isArray(expenses) ? expenses : [];
  window.mingleAbDaysCache[dateStr] = {
    ...(window.mingleAbDaysCache[dateStr] || {}),
    date: dateStr,
    expenses: nextArr
  };
  if (window.mingleCalDaysCache && window.mingleCalDaysCache[dateStr]) {
    window.mingleCalDaysCache[dateStr].expenses = nextArr;
  }
  if (window.mingleAllDiaryDaysCache && window.mingleAllDiaryDaysCache[dateStr]) {
    window.mingleAllDiaryDaysCache[dateStr].expenses = nextArr;
  }
  if (window.currentDayData && window.currentDayData.date === dateStr) {
    window.currentDayData.expenses = nextArr;
  }
}

function ensureAbMonthSubscribed(year, month) {
  if (typeof db === 'undefined' || !db || !year || !month) return;
  const ym = getAbYm(year, month);
  if (window.mingleAbMonthUnsubs[ym]) return;

  window.mingleAbMonthUnsubs[ym] = db.collection('diary_days')
    .where(firebase.firestore.FieldPath.documentId(), '>=', `${ym}-01`)
    .where(firebase.firestore.FieldPath.documentId(), '<=', `${ym}-31`)
    .onSnapshot(snapshot => {
      Object.keys(window.mingleAbDaysCache).forEach(k => {
        if (k.startsWith(ym + '-')) delete window.mingleAbDaysCache[k];
      });
      snapshot.forEach(doc => {
        const d = doc.data() || {};
        window.mingleAbDaysCache[doc.id] = { ...d, date: doc.id };
        if (window.currentDayData && window.currentDayData.date === doc.id && Array.isArray(d.expenses)) {
          window.currentDayData.expenses = d.expenses;
        }
      });
      if (typeof renderAccountBookCalendar === 'function') renderAccountBookCalendar();
      if (typeof renderBudgetDashboard === 'function') renderBudgetDashboard();
      if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();
      if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
    }, err => console.error('가계부 월별 구독 오류:', err));
}

function syncMonthlyExpensesFromFirebase(year, month) {
  ensureAbMonthSubscribed(year, month);
}

// ⚙️ 설정 Getter / Setter (100% Firebase + 메모리 캐시)
function getStoredCategories() {
  const src = (window.mingleAbCategories && Object.keys(window.mingleAbCategories).length > 0)
    ? window.mingleAbCategories
    : (window.DEFAULT_EXPENSE_CATS || {
        '식비': ['식재료', '외식', '커피/간식'],
        '생활비': ['생필품', '공과금', '주거비'],
        '교통': ['대중교통', '택시', '주유'],
        '쇼핑': ['의류', '뷰티', '기타'],
        '문화/여가': ['영화/도서', '여행', '모임'],
        '의료/건강': ['병원', '약국', '운동'],
        '가족': ['부모님', '반려동물'],
        '기타': ['기타']
      });
  const ordered = {};
  const orderArr = Array.isArray(src._order) ? src._order : Object.keys(src).filter(k => k !== '_order');
  orderArr.forEach(k => {
    if (k !== '_order' && Array.isArray(src[k])) ordered[k] = src[k];
  });
  Object.keys(src).forEach(k => {
    if (k !== '_order' && !ordered[k] && Array.isArray(src[k])) ordered[k] = src[k];
  });
  return Object.keys(ordered).length > 0 ? ordered : { '기타': ['기타'] };
}

function saveStoredCategories(cats) {
  const saveObj = { ...cats, _order: Object.keys(cats) };
  window.mingleAbCategories = saveObj;
  window.mingleAbCategoriesLoaded = true;
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('categories').set(saveObj).catch(console.error);
  }
  refreshExpenseWidgetDropdowns();
  if (typeof renderSettingCategoryFullList === 'function') renderSettingCategoryFullList();
}

function getStoredPayMethods() {
  return normalizeAbPayMethodList(window.mingleAbPayMethods);
}

function saveStoredPayMethods(methods) {
  const normalized = normalizeAbPayMethodList(methods);
  window.mingleAbPayMethods = normalized;
  window.mingleAbPayMethodsDocExists = true;
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('pay_methods').set({ methods: normalized }, { merge: true }).catch(console.error);
  }
  if (typeof renderSettingPayMethods === 'function') renderSettingPayMethods();
  refreshExpenseWidgetDropdowns();
}

function getBudgetGroups() {
  if (Array.isArray(window.mingleAbBudgetGroups)) return window.mingleAbBudgetGroups;
  return [
    { id: 'g1', name: '생활비 (식비/생활)', amount: 500000, mainCats: ['식비', '생활비'] },
    { id: 'g2', name: '취미/여가 (쇼핑/문화)', amount: 200000, mainCats: ['쇼핑', '문화/여가'] }
  ];
}

function saveBudgetGroups(groups) {
  window.mingleAbBudgetGroups = groups;
  renderAccountBookBudget();
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('master').set({ budgetGroups: groups }, { merge: true }).catch(console.error);
  }
}

function getStoredFixedExpenses() {
  return Array.isArray(window.mingleAbFixedExpenses) ? window.mingleAbFixedExpenses : [];
}

function saveStoredFixedExpenses(list) {
  window.mingleAbFixedExpenses = Array.isArray(list) ? list : [];
  if (typeof renderAccountBookFixed === 'function') renderAccountBookFixed();
  if (typeof checkFixedExpenseAlerts === 'function') checkFixedExpenseAlerts();
  if (typeof updateTodaySpecialBanner === 'function') updateTodaySpecialBanner();
  if (typeof db !== 'undefined' && db) {
    db.collection('account_book_settings').doc('master').set({ fixedExpenses: window.mingleAbFixedExpenses }, { merge: true }).catch(console.error);
  }
}

// ☁️ 통합 설정 구독 (categories + pay_methods + master)
function subscribeAccountBookSettings() {
  if (typeof db === 'undefined' || !db || window._abSettingsSubscribed) return;
  window._abSettingsSubscribed = true;

  unsubscribeAbCategories = db.collection('account_book_settings').doc('categories').onSnapshot(doc => {
    window.mingleAbCategoriesLoaded = true;
    if (doc.exists && Object.keys(doc.data() || {}).length > 0) {
      window.mingleAbCategories = doc.data();
    }
    const sel = document.getElementById('settingMainCatSelect');
    const modal = document.getElementById('modalExpenseCategorySetting');
    if (sel && modal && !modal.classList.contains('hidden')) {
      const cats = getStoredCategories();
      const curVal = sel.value;
      sel.innerHTML = Object.keys(cats).map(k => `<option value="${escapeAbHtml(k)}">${escapeAbHtml(k)}</option>`).join('');
      if (cats[curVal]) sel.value = curVal;
      if (typeof renderSettingSubCats === 'function') renderSettingSubCats();
      if (typeof renderSettingCategoryFullList === 'function') renderSettingCategoryFullList();
    }
    refreshExpenseWidgetDropdowns();
  }, err => console.error('카테고리 동기화 에러:', err));

  db.collection('account_book_settings').doc('pay_methods').onSnapshot(doc => {
    if (doc.exists && Array.isArray(doc.data()?.methods)) {
      window.mingleAbPayMethodsDocExists = true;
      window.mingleAbPayMethods = normalizeAbPayMethodList(doc.data().methods);
    }
    if (typeof renderSettingPayMethods === 'function') renderSettingPayMethods();
    refreshExpenseWidgetDropdowns();
  }, err => console.error('결제수단 동기화 에러:', err));

  unsubscribeAbMaster = db.collection('account_book_settings').doc('master').onSnapshot(doc => {
    if (doc.exists) {
      const data = doc.data() || {};
      if (Array.isArray(data.budgetGroups)) {
        window.mingleAbBudgetGroups = data.budgetGroups;
      }
      if (Array.isArray(data.fixedExpenses)) {
        window.mingleAbFixedExpenses = data.fixedExpenses;
      }
      if (data.monthlyBudgetTarget !== undefined && data.monthlyBudgetTarget !== null) {
        window.mingleAbMonthlyBudget = parseInt(data.monthlyBudgetTarget, 10) || 0;
      }
      if (!window.mingleAbPayMethodsDocExists && Array.isArray(data.payMethods) && data.payMethods.length > 0) {
        window.mingleAbPayMethods = normalizeAbPayMethodList(data.payMethods);
        if (typeof renderSettingPayMethods === 'function') renderSettingPayMethods();
        refreshExpenseWidgetDropdowns();
      }
    }
    if (typeof renderAccountBookBudget === 'function') renderAccountBookBudget();
    if (typeof renderAccountBookFixed === 'function') renderAccountBookFixed();
    if (typeof checkFixedExpenseAlerts === 'function') checkFixedExpenseAlerts();
    if (typeof updateTodaySpecialBanner === 'function') updateTodaySpecialBanner();
    const bgModal = document.getElementById('modalBudgetGroupManage');
    if (bgModal && !bgModal.classList.contains('hidden') && typeof renderBudgetGroupManageList === 'function') {
      renderBudgetGroupManageList();
    }
  }, err => console.error('가계부 설정 동기화 에러:', err));

  const initY = window.abCurrentYear || new Date().getFullYear();
  const initM = window.abCurrentMonth || (new Date().getMonth() + 1);
  ensureAbMonthSubscribed(initY, initM);
}

// 위젯 드롭다운 갱신 (대분류·소분류·결제수단)
function refreshExpenseWidgetDropdowns() {
  const mainSel = document.getElementById('expenseMainCatSelect');
  const subSel = document.getElementById('expenseSubCatSelect');
  if (mainSel && subSel) {
    const cats = getStoredCategories();
    const mainKeys = Object.keys(cats);
    const currentMain = mainSel.value || mainKeys[0];
    mainSel.innerHTML = mainKeys.map(k => `<option value="${escapeAbHtml(k)}">${escapeAbHtml(k)}</option>`).join('');
    if (mainKeys.includes(currentMain)) mainSel.value = currentMain;
    else mainSel.value = mainKeys[0];

    const subKeys = cats[mainSel.value] || ['기타'];
    const currentSub = subSel.value;
    subSel.innerHTML = subKeys.map(k => `<option value="${escapeAbHtml(k)}">${escapeAbHtml(k)}</option>`).join('');
    if (subKeys.includes(currentSub)) subSel.value = currentSub;
    else subSel.value = subKeys[0];
  }

  const paySel = document.getElementById('expensePayMethodSelect');
  if (paySel) {
    const names = getAbPayMethodNames();
    const currentPay = paySel.value;
    paySel.innerHTML = names.map(m => `<option value="${escapeAbHtml(m)}">${escapeAbHtml(m)}</option>`).join('');
    if (names.includes(currentPay)) paySel.value = currentPay;
    else if (names.length > 0) paySel.value = names[0];
  }
}

function refreshPayMethodSelects() {
  refreshExpenseWidgetDropdowns();
}

// 📊 월별 지출 집계 (메모리 캐시 직결 · 할인/절약 집계 포함)
function getMonthExpensesData(year, month) {
  const result = {
    dailyTotals: {},
    dailyCounts: {},
    dailySaved: {},
    monthTotal: 0,
    totalCount: 0,
    savedTotal: 0,
    savedCount: 0,
    savedTypeTotals: {},
    catTotals: {},
    payTotals: {}
  };
  const prefix = `${getAbYm(year, month)}-`;

  Object.keys(window.mingleAbDaysCache || {}).forEach(dateStr => {
    if (!dateStr.startsWith(prefix)) return;
    const dayData = window.mingleAbDaysCache[dateStr] || {};
    const expenses = Array.isArray(dayData.expenses) ? dayData.expenses : [];
    let daySum = 0;
    let dayCnt = 0;
    let daySaved = 0;

    expenses.forEach(item => {
      const amt = Number(item.amount) || 0;
      daySum += amt;
      dayCnt += 1;
      result.monthTotal += amt;
      result.totalCount += 1;

      if (item.isDiscounted) {
        const sAmt = Number(item.discountAmount) || 0;
        const sType = AB_DISCOUNT_META[item.discountType] ? item.discountType : '할인';
        result.savedCount += 1;
        result.savedTotal += sAmt;
        daySaved += sAmt;
        if (!result.savedTypeTotals[sType]) result.savedTypeTotals[sType] = { count: 0, amount: 0 };
        result.savedTypeTotals[sType].count += 1;
        result.savedTypeTotals[sType].amount += sAmt;
      }

      const main = item.mainCat || (item.category && item.category.includes('/') ? item.category.split('/')[0].trim() : '기타');
      result.catTotals[main] = (result.catTotals[main] || 0) + amt;
      const payRaw = item.payMethod || item.payment || '기타';
      const pay = typeof payRaw === 'object' ? (payRaw.name || '기타') : payRaw;
      result.payTotals[pay] = (result.payTotals[pay] || 0) + amt;
    });

    if (dayCnt > 0) result.dailyCounts[dateStr] = dayCnt;
    if (daySum > 0) result.dailyTotals[dateStr] = daySum;
    if (daySaved > 0) result.dailySaved[dateStr] = daySaved;
  });
  return result;
}

// 📅 가계부 달력 & 일별 목록
function changeAccountBookMonth(delta) {
  window.abCurrentMonth += delta;
  if (window.abCurrentMonth < 1) {
    window.abCurrentMonth = 12;
    window.abCurrentYear -= 1;
  } else if (window.abCurrentMonth > 12) {
    window.abCurrentMonth = 1;
    window.abCurrentYear += 1;
  }
  ensureAbMonthSubscribed(window.abCurrentYear, window.abCurrentMonth);
  renderAccountBookCalendar();
}

function renderAccountBookCalendar() {
  const y = window.abCurrentYear || new Date().getFullYear();
  const m = window.abCurrentMonth || (new Date().getMonth() + 1);
  ensureAbMonthSubscribed(y, m);
  const monthData = getMonthExpensesData(y, m);

  const badge = document.getElementById('accountBookMonthBadge');
  if (badge) badge.innerText = `${y}년 ${m}월`;
  const title = document.getElementById('abCalendarMonthTitle');
  if (title) title.innerText = `${y}.${String(m).padStart(2, '0')}`;
  const totalEl = document.getElementById('abMonthTotalExpense');
  if (totalEl) totalEl.innerText = `${monthData.monthTotal.toLocaleString()}원`;
  const countBadge = document.getElementById('abMonthCountBadge');
  if (countBadge) {
    const savedSuffix = monthData.savedCount > 0
      ? (monthData.savedTotal > 0 ? ` · 절약 ${monthData.savedTotal.toLocaleString()}원` : ` · 할인 ${monthData.savedCount}건`)
      : '';
    countBadge.innerText = `총 ${monthData.totalCount}건 기록${savedSuffix}`;
  }

  const grid = document.getElementById('abCalendarGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const firstDayIndex = new Date(y, m - 1, 1).getDay();
  const lastDate = new Date(y, m, 0).getDate();

  for (let b = 0; b < firstDayIndex; b++) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'h-12';
    grid.appendChild(emptyCell);
  }

  for (let d = 1; d <= lastDate; d++) {
    const dateStr = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayTotal = monthData.dailyTotals[dateStr] || 0;
    const dayCount = monthData.dailyCounts[dateStr] || 0;
    const isSelected = window.abSelectedDate === dateStr;

    const cell = document.createElement('div');
    cell.onclick = () => {
      window.abSelectedDate = dateStr;
      renderAccountBookCalendar();
    };
    const borderClass = isSelected ? 'border-amber-500 bg-amber-50/50 font-bold' : 'border-stone-100 hover:border-stone-300 bg-white';
    cell.className = `h-12 border rounded-lg p-0.5 flex flex-col justify-between cursor-pointer transition text-left ${borderClass}`;
    cell.innerHTML = `
      <span class="text-[10px] text-stone-600 leading-none pl-0.5">${d}</span>
      ${dayTotal > 0
        ? `<span class="text-[9px] font-mono font-semibold text-rose-600 truncate text-right pr-0.5 leading-none">-${dayTotal >= 10000 ? Math.round(dayTotal / 10000) + '만' : dayTotal.toLocaleString()}</span>`
        : (dayCount > 0
          ? `<span class="text-[9px] font-mono font-semibold text-teal-600 truncate text-right pr-0.5 leading-none">0원</span>`
          : '<span class="h-2"></span>')}
    `;
    grid.appendChild(cell);
  }

  renderSelectedDayExpenses();
}

function renderSelectedDayExpenses() {
  const targetDate = window.abSelectedDate;
  const labelEl = document.getElementById('abSelectedDateLabel');
  const totalEl = document.getElementById('abSelectedDateTotal');
  const listEl = document.getElementById('abDayExpenseList');
  if (!listEl || !targetDate) return;

  if (labelEl) {
    const parts = targetDate.split('-');
    labelEl.innerText = `${parseInt(parts[1], 10)}월 ${parseInt(parts[2], 10)}일`;
  }
  if (totalEl) {
    totalEl.innerHTML = `<button type="button" onclick="openAddAccountBookExpenseModal('${escapeAbJs(targetDate)}')" class="text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 px-2.5 py-1 rounded-xl transition shadow-2xs">+ 지출 추가</button>`;
  }

  const parts = targetDate.split('-');
  if (parts.length === 3) ensureAbMonthSubscribed(parseInt(parts[0], 10), parseInt(parts[1], 10));

  const dayData = window.mingleAbDaysCache[targetDate]
    || ((window.currentDayData && window.currentDayData.date === targetDate) ? window.currentDayData : {});
  const expenses = sortAbExpensesByTime(dayData.expenses);
  listEl.innerHTML = '';
  let sum = 0;
  let savedSum = 0;
  let savedCount = 0;

  if (expenses.length === 0) {
    listEl.innerHTML = '<p class="text-[11px] text-stone-300 italic text-center py-3">지출 내역이 없습니다 ✨</p>';
    return;
  }

  expenses.forEach((item, idx) => {
    const amt = Number(item.amount) || 0;
    sum += amt;
    if (item.isDiscounted) {
      savedCount += 1;
      savedSum += Number(item.discountAmount) || 0;
    }

    const rawCat = item.category || item.subCategory || '';
    const displaySubCat = item.subCat || (rawCat.includes('/') ? rawCat.split('/').pop().trim() : (rawCat || '기타'));
    const payRaw = item.payMethod || item.payment || '카드';
    const displayPay = typeof payRaw === 'object' ? (payRaw.name || '카드') : payRaw;
    const itemIdJs = escapeAbJs(item.id !== undefined ? String(item.id) : '');
    const discBadge = getAbDiscountBadgeHtml(item);

    const row = document.createElement('div');
    row.className = 'p-2.5 rounded-xl bg-stone-50 border border-stone-150 flex items-center justify-between text-xs hover:bg-stone-100/70 cursor-pointer transition';
    row.onclick = () => openEditAccountBookExpenseModal(targetDate, idx, item.id !== undefined ? String(item.id) : null);
    row.innerHTML = `
      <div class="min-w-0 pr-2 flex-1">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="font-bold text-stone-800">${escapeAbHtml(item.title || item.memo || '지출')}</span>
          <span class="text-[9px] bg-amber-100/60 text-amber-800 px-1.5 py-0.5 rounded font-semibold border border-amber-200/50 leading-none shrink-0">${escapeAbHtml(displaySubCat)}</span>
          <span class="text-[9px] text-stone-500 border border-stone-200 bg-white/80 px-1.5 py-0.5 rounded leading-none shrink-0">${escapeAbHtml(displayPay)}</span>
          ${discBadge}
        </div>
        <div class="text-[10px] text-stone-400 mt-0.5 font-mono">${escapeAbHtml(item.time || '--:--')}</div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <span class="font-mono font-bold ${amt > 0 ? 'text-stone-900' : 'text-teal-700'} text-xs">${amt.toLocaleString()}원</span>
        <button type="button" onclick="event.stopPropagation(); deleteAccountBookExpenseEntry('${escapeAbJs(targetDate)}', ${idx}, '${itemIdJs}')" class="text-stone-300 hover:text-rose-500 font-bold px-1 text-sm leading-none" title="삭제">&times;</button>
      </div>
    `;
    listEl.appendChild(row);
  });

  const totalRow = document.createElement('div');
  totalRow.className = 'flex items-center justify-between pt-2 border-t border-dashed border-stone-200 text-xs px-1 text-stone-500 font-medium';
  totalRow.innerHTML = `
    <span>일별 합계</span>
    <span class="font-mono font-bold text-stone-900 text-sm">${sum.toLocaleString()}원</span>
  `;
  listEl.appendChild(totalRow);

  if (savedCount > 0) {
    const savedRow = document.createElement('div');
    savedRow.className = 'flex items-center justify-between pt-1 text-[11px] px-1 text-teal-700 font-medium';
    savedRow.innerHTML = `
      <span>🏷️ 일별 할인·절약 (${savedCount}건)</span>
      <span class="font-mono font-bold">${savedSum > 0 ? `${savedSum.toLocaleString()}원 절약` : '금액 미기재'}</span>
    `;
    listEl.appendChild(savedRow);
  }
}

// 🗓️ 전체 리스트 타임라인 뷰
function changeBudgetListMonth(delta) {
  budgetListMonth += delta;
  if (budgetListMonth < 1) { budgetListMonth = 12; budgetListYear--; }
  else if (budgetListMonth > 12) { budgetListMonth = 1; budgetListYear++; }
  ensureAbMonthSubscribed(budgetListYear, budgetListMonth);
  renderBudgetDashboard();
}

function renderBudgetDashboard() {
  const container = document.getElementById('budgetList');
  if (!container) return;

  const y = budgetListYear;
  const m = budgetListMonth;
  ensureAbMonthSubscribed(y, m);
  const prefix = `${getAbYm(y, m)}-`;

  let allItems = [];
  let monthTotalSum = 0;
  let monthSavedSum = 0;
  let monthSavedCount = 0;

  Object.keys(window.mingleAbDaysCache || {}).forEach(dateStr => {
    if (!dateStr.startsWith(prefix)) return;
    const dayData = window.mingleAbDaysCache[dateStr] || {};
    (Array.isArray(dayData.expenses) ? dayData.expenses : []).forEach(e => {
      allItems.push({ ...e, _date: dateStr });
      monthTotalSum += Number(e.amount) || 0;
      if (e.isDiscounted) {
        monthSavedCount += 1;
        monthSavedSum += Number(e.discountAmount) || 0;
      }
    });
  });

  allItems.sort((a, b) => {
    const dateA = a.date || a._date;
    const dateB = b.date || b._date;
    if (dateB !== dateA) return dateB.localeCompare(dateA);
    return String(b.time || '').localeCompare(String(a.time || ''));
  });

  let html = `
    <div class="flex items-center justify-between bg-white border border-stone-200 rounded-xl p-2.5 mb-2 shadow-2xs">
      <button type="button" onclick="changeBudgetListMonth(-1)" class="p-1 px-3 text-stone-400 hover:text-stone-700 font-bold bg-stone-50 rounded-lg">◀</button>
      <div class="text-center">
        <div class="font-bold text-stone-800 text-sm">${y}년 ${m}월</div>
        <div class="text-[11px] text-rose-600 font-bold font-mono">총 -${monthTotalSum.toLocaleString()}원</div>
        ${monthSavedCount > 0 ? `<div class="text-[10px] text-teal-700 font-bold font-mono mt-0.5">🏷️ 할인 ${monthSavedCount}건${monthSavedSum > 0 ? ` · ${monthSavedSum.toLocaleString()}원 절약` : ''}</div>` : ''}
      </div>
      <button type="button" onclick="changeBudgetListMonth(1)" class="p-1 px-3 text-stone-400 hover:text-stone-700 font-bold bg-stone-50 rounded-lg">▶</button>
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
        html += `<div class="text-[10px] font-bold text-stone-500 mt-4 mb-1 pl-1">${parseInt(parts[1], 10)}월 ${parseInt(parts[2], 10)}일</div>`;
        lastDate = itemDate;
      }
      const amt = parseFloat(item.amount || 0);
      const rawCat = item.category || item.subCategory || '';
      const displaySubCat = item.subCat || (rawCat.includes('/') ? rawCat.split('/').pop().trim() : (rawCat || '기타'));
      const payRaw = item.payMethod || item.payment || '';
      const displayPay = typeof payRaw === 'object' ? (payRaw.name || '') : payRaw;
      const itemIdJs = escapeAbJs(item.id !== undefined ? String(item.id) : '');
      const discBadge = getAbDiscountBadgeHtml(item);

      html += `
        <div onclick="openEditAccountBookExpenseModal('${escapeAbJs(itemDate)}', 0, '${itemIdJs}')" class="p-3 rounded-xl bg-white border border-stone-200 flex items-center justify-between text-xs cursor-pointer hover:border-amber-300 transition shadow-2xs">
          <div class="min-w-0 pr-2 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-bold text-stone-800">${escapeAbHtml(item.memo || item.title || '지출')}</span>
              <span class="text-[9px] bg-amber-50 text-amber-800 px-1.5 py-0.2 rounded font-semibold border border-amber-200/50">${escapeAbHtml(displaySubCat)}</span>
              ${displayPay ? `<span class="text-[9px] text-stone-400 border border-stone-200 px-1 rounded">${escapeAbHtml(displayPay)}</span>` : ''}
              ${discBadge}
            </div>
            <div class="text-[10px] text-stone-400 mt-0.5 font-mono">${escapeAbHtml(item.time || '')}</div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="font-bold font-mono ${amt > 0 ? 'text-rose-700' : 'text-teal-700'}">${amt > 0 ? `-${amt.toLocaleString()}원` : '0원'}</span>
            <button type="button" onclick="event.stopPropagation(); deleteAccountBookExpenseEntry('${escapeAbJs(itemDate)}', 0, '${itemIdJs}')" class="text-stone-300 hover:text-rose-500 text-sm px-1 font-bold">✕</button>
          </div>
        </div>
      `;
    });
    html += `</div>`;
  }
  container.innerHTML = html;
}

// 🎯 예산 탭 & 목표 금액 설정
function renderAccountBookBudget() {
  const y = window.abCurrentYear || new Date().getFullYear();
  const m = window.abCurrentMonth || (new Date().getMonth() + 1);
  ensureAbMonthSubscribed(y, m);
  const monthData = getMonthExpensesData(y, m);

  const budgetTotal = parseInt(window.mingleAbMonthlyBudget, 10) || 1000000;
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
    const pct = budgetTotal > 0 ? Math.min(100, Math.round((monthData.monthTotal / budgetTotal) * 100)) : 0;
    barEl.style.width = `${pct}%`;
    barEl.className = pct > 90 ? 'bg-rose-500 h-2 rounded-full transition-all duration-300' : 'bg-amber-500 h-2 rounded-full transition-all duration-300';
  }

  const budgetBox = document.querySelector('#abViewBudget > div:first-child');
  if (budgetBox) {
    budgetBox.classList.add('cursor-pointer', 'hover:bg-stone-100', 'transition');
    budgetBox.onclick = function(e) {
      if (e.target.tagName.toLowerCase() === 'button') return;
      openBudgetStatsModal();
    };
    if (!document.getElementById('statsClickHint')) {
      const hint = document.createElement('div');
      hint.id = 'statsClickHint';
      hint.className = 'text-[9px] text-stone-400 text-center mt-2 pt-1 border-t border-dashed border-stone-200';
      hint.innerText = '👆 이 박스를 누르면 카드 실적/통계를 볼 수 있어요!';
      budgetBox.appendChild(hint);
    }

    let abSavedLine = document.getElementById('abMonthSavedSummary');
    if (!abSavedLine) {
      abSavedLine = document.createElement('div');
      abSavedLine.id = 'abMonthSavedSummary';
      const hintEl = document.getElementById('statsClickHint');
      if (hintEl) budgetBox.insertBefore(abSavedLine, hintEl);
      else budgetBox.appendChild(abSavedLine);
    }
    if (monthData.savedCount > 0) {
      abSavedLine.className = 'text-[10px] font-bold text-teal-700 bg-teal-50/80 border border-teal-200/70 rounded-lg px-2.5 py-1 mt-2 flex items-center justify-between';
      abSavedLine.innerHTML = `<span>🏷️ 이번 달 할인·절약 (${monthData.savedCount}건)</span><span class="font-mono">${monthData.savedTotal > 0 ? `${monthData.savedTotal.toLocaleString()}원` : '금액 미기재'}</span>`;
    } else {
      abSavedLine.className = 'hidden';
      abSavedLine.innerHTML = '';
    }
  }

  const catListEl = document.getElementById('abCategoryBudgetList');
  if (!catListEl) return;

  const groups = getBudgetGroups();
  let html = `<div class="flex justify-between items-end mb-2 mt-4"><span class="text-xs font-bold text-stone-600">세부 예산 그룹</span> <button type="button" onclick="openBudgetGroupManageModal()" class="text-[10px] text-stone-500 border border-stone-200 bg-white shadow-2xs px-2 py-1 rounded-lg hover:bg-stone-50 font-bold transition">⚙️ 그룹 관리</button></div>`;
  if (groups.length === 0) {
    html += `<div class="p-4 text-center bg-stone-50 border border-stone-200 border-dashed rounded-xl text-xs text-stone-400">우측 상단 <b>그룹 관리</b>를 눌러<br>생활비, 반려케어 등 세부 예산을 설정해보세요!</div>`;
  } else {
    groups.forEach(g => {
      let spent = 0;
      (g.mainCats || []).forEach(cat => { spent += (monthData.catTotals[cat] || 0); });
      const pct = g.amount > 0 ? Math.round((spent / g.amount) * 100) : 0;
      const isOver = spent > g.amount;
      const barColor = isOver ? 'bg-rose-500' : (pct > 80 ? 'bg-orange-400' : 'bg-emerald-400');
      html += `
        <div class="bg-stone-50 border border-stone-200/60 p-2.5 rounded-xl space-y-1.5 mb-2 shadow-2xs">
          <div class="flex justify-between items-center text-xs">
            <span class="font-bold text-stone-700 flex items-center gap-1">🎯 ${escapeAbHtml(g.name)} <span class="text-[9px] font-normal text-stone-400">(${escapeAbHtml((g.mainCats || []).join(', '))})</span></span>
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

function openSetTotalBudgetModal() {
  const current = String(window.mingleAbMonthlyBudget !== undefined ? window.mingleAbMonthlyBudget : 1000000);
  const val = prompt('이번 달 총 목표 예산 금액을 입력하세요 (숫자만):', current);
  if (val === null) return;
  const num = parseInt(val.replace(/[^0-9]/g, ''), 10);
  if (!isNaN(num) && num >= 0) {
    window.mingleAbMonthlyBudget = num;
    renderAccountBookBudget();
    if (typeof db !== 'undefined' && db) {
      db.collection('account_book_settings').doc('master').set({ monthlyBudgetTarget: num }, { merge: true }).catch(console.error);
    }
  }
}

// ➕✏️ 가계부 서랍 지출 추가·수정·삭제 (할인 · Firebase 직결)
function openAddAccountBookExpenseModal(defaultDate) {
  subscribeAccountBookSettings();
  const cats = getStoredCategories();
  const mainCats = Object.keys(cats);
  const defaultMain = mainCats[0] || '식비';
  const defaultSubs = cats[defaultMain] || ['기타'];
  const payMethods = getAbPayMethodNames();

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
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label><input type="date" id="addAbExpDate" value="${escapeAbHtml(defaultDate)}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label><input type="text" id="addAbExpTime" value="${curTime}" onkeyup="if(typeof formatSmartTimeInput==='function') formatSmartTimeInput(this)" maxlength="5" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs"></div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label><select id="addAbExpMainCat" onchange="onAbAddMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${mainCats.map(m => `<option value="${escapeAbHtml(m)}">${escapeAbHtml(m)}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label><select id="addAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${defaultSubs.map(s => `<option value="${escapeAbHtml(s)}">${escapeAbHtml(s)}</option>`).join('')}</select></div>
        </div>
        <div><label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label><input type="text" id="addAbExpTitle" placeholder="예: 맛있는 점심" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label><select id="addAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">${payMethods.map(m => `<option value="${escapeAbHtml(m)}">${escapeAbHtml(m)}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label><input type="number" id="addAbExpAmt" placeholder="0" min="0" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs"></div>
        </div>
        ${renderAbDiscountFieldsHtml('abAdd', false, '쿠폰', '')}
      </div>
      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseAdd').classList.add('hidden')" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveNewAccountBookExpense()" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">추가하기</button>
      </div>
    </div>
  `;
  modalEl.classList.remove('hidden');
  const timeInp = document.getElementById('addAbExpTime');
  if (timeInp) timeInp.onfocus = function() { this.value = ''; };
}

async function saveNewAccountBookExpense() {
  const dateVal = document.getElementById('addAbExpDate').value;
  const timeVal = document.getElementById('addAbExpTime').value.trim() || '12:00';
  const mainCat = document.getElementById('addAbExpMainCat').value;
  const subCat = document.getElementById('addAbExpSubCat').value;
  const titleVal = document.getElementById('addAbExpTitle').value.trim();
  const payVal = document.getElementById('addAbExpPay').value;
  const amtVal = parseFloat(document.getElementById('addAbExpAmt').value);
  const disc = readAbDiscountFields('abAdd');

  if (!dateVal) return alert('날짜를 입력해주세요.');
  if (isNaN(amtVal) || (disc.isDiscounted ? amtVal < 0 : amtVal <= 0)) {
    return alert(disc.isDiscounted ? '금액을 0원 이상으로 입력해주세요.' : '금액을 입력해주세요.');
  }

  let expenses = [];
  if (typeof db !== 'undefined' && db) {
    try {
      const snap = await db.collection('diary_days').doc(dateVal).get();
      if (snap.exists && Array.isArray(snap.data()?.expenses)) {
        expenses = [...snap.data().expenses];
      }
    } catch (e) {
      console.error(e);
    }
  }

  expenses.push({
    id: 'exp_' + Date.now(),
    date: dateVal,
    time: timeVal,
    mainCat,
    subCat,
    category: `${mainCat}/${subCat}`,
    subCategory: subCat,
    title: titleVal || subCat,
    memo: titleVal || subCat,
    payMethod: payVal,
    payment: payVal,
    amount: amtVal,
    ...disc
  });
  expenses.sort((a, b) => String(a.time || '').localeCompare(String(b.time || '')));

  syncAbExpenseToCaches(dateVal, expenses);
  window.abSelectedDate = dateVal;
  const parts = dateVal.split('-');
  if (parts.length === 3) ensureAbMonthSubscribed(parseInt(parts[0], 10), parseInt(parts[1], 10));

  if (typeof db !== 'undefined' && db) {
    await db.collection('diary_days').doc(dateVal).set({ expenses }, { merge: true }).catch(console.error);
  }

  document.getElementById('modalAbExpenseAdd')?.classList.add('hidden');
  renderAccountBookCalendar();
  renderBudgetDashboard();
  renderAccountBookBudget();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

function openEditAccountBookExpenseModal(dateStr, idx, expId = null) {
  const dayData = window.mingleAbDaysCache[dateStr]
    || ((window.currentDayData && window.currentDayData.date === dateStr) ? window.currentDayData : {});
  const rawList = Array.isArray(dayData.expenses) ? dayData.expenses : [];
  if (rawList.length === 0) return;

  let item = null;
  if (expId) item = rawList.find(e => String(e.id) === String(expId));
  if (!item) {
    const sorted = sortAbExpensesByTime(rawList);
    item = sorted[idx] || rawList[idx];
  }
  if (!item) return;

  const cats = getStoredCategories();
  const mainCats = Object.keys(cats);
  const payMethods = getAbPayMethodNames();

  const rawCat = item.category || item.subCategory || '';
  let curMain = item.mainCat || '';
  let curSub = item.subCat || '';
  if (rawCat.includes('/')) {
    const parts = rawCat.split('/');
    if (!curMain) curMain = parts[0].trim();
    if (!curSub) curSub = parts[1].trim();
  } else if (!curSub) {
    curSub = rawCat;
  }
  if (!curMain) {
    curMain = mainCats.find(k => (cats[k] || []).includes(curSub)) || mainCats[0] || '식비';
  }
  const subOptions = cats[curMain] || [curSub || '기타'];
  const curPayRaw = item.payMethod || item.payment || '';
  const curPay = typeof curPayRaw === 'object' ? (curPayRaw.name || '') : curPayRaw;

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
        <input type="hidden" id="editAbExpId" value="${escapeAbHtml(item.id)}">
        <input type="hidden" id="editAbExpOldDate" value="${escapeAbHtml(dateStr)}">
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">날짜</label><input type="date" id="editAbExpDate" value="${escapeAbHtml(item.date || dateStr)}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">시간</label><input type="text" id="editAbExpTime" value="${escapeAbHtml(item.time || '')}" onkeyup="if(typeof formatSmartTimeInput==='function') formatSmartTimeInput(this)" maxlength="5" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono text-xs"></div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">대분류</label><select id="editAbExpMainCat" onchange="onAbEditMainCatChange()" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${mainCats.map(m => `<option value="${escapeAbHtml(m)}" ${m === curMain ? 'selected' : ''}>${escapeAbHtml(m)}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">소분류</label><select id="editAbExpSubCat" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs font-medium">${subOptions.map(s => `<option value="${escapeAbHtml(s)}" ${s === curSub ? 'selected' : ''}>${escapeAbHtml(s)}</option>`).join('')}</select></div>
        </div>
        <div><label class="text-[10px] text-stone-500 font-medium block mb-1">지출 내용</label><input type="text" id="editAbExpTitle" value="${escapeAbHtml(item.title || item.memo || '')}" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 text-xs"></div>
        <div class="grid grid-cols-2 gap-2">
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">결제수단</label><select id="editAbExpPay" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 bg-white text-xs">${payMethods.map(m => `<option value="${escapeAbHtml(m)}" ${m === curPay ? 'selected' : ''}>${escapeAbHtml(m)}</option>`).join('')}</select></div>
          <div><label class="text-[10px] text-stone-500 font-medium block mb-1">금액 (원)</label><input type="number" id="editAbExpAmt" value="${escapeAbHtml(item.amount !== undefined && item.amount !== null ? item.amount : 0)}" min="0" class="w-full border border-stone-200 rounded-lg px-2 py-1 text-stone-800 font-mono font-bold text-xs"></div>
        </div>
        ${renderAbDiscountFieldsHtml('abEdit', item.isDiscounted, item.discountType || '쿠폰', item.discountAmount)}
      </div>
      <div class="flex gap-2 pt-1.5">
        <button type="button" onclick="document.getElementById('modalAbExpenseEdit').classList.add('hidden')" class="flex-1 py-1.5 bg-stone-100 text-stone-600 rounded-xl hover:bg-stone-200 font-medium text-xs">취소</button>
        <button type="button" onclick="saveEditedAccountBookExpenseSafe()" class="flex-1 py-1.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 font-bold text-xs shadow-sm">수정 완료</button>
      </div>
    </div>
  `;
  modalEl.classList.remove('hidden');
}

async function saveEditedAccountBookExpenseSafe() {
  const targetId = document.getElementById('editAbExpId').value;
  const oldDate = document.getElementById('editAbExpOldDate').value;
  const newDate = document.getElementById('editAbExpDate').value || oldDate;
  const newTime = document.getElementById('editAbExpTime').value.trim();
  const mainCat = document.getElementById('editAbExpMainCat').value;
  const subCat = document.getElementById('editAbExpSubCat').value;
  const newTitle = document.getElementById('editAbExpTitle').value.trim();
  const newPay = document.getElementById('editAbExpPay').value;
  const newAmt = parseFloat(document.getElementById('editAbExpAmt').value);
  const disc = readAbDiscountFields('abEdit');

  if (isNaN(newAmt) || (disc.isDiscounted ? newAmt < 0 : newAmt <= 0)) {
    return alert(disc.isDiscounted ? '금액을 0원 이상으로 입력해주세요.' : '금액을 입력해주세요.');
  }

  let oldExpenses = [];
  if (typeof db !== 'undefined' && db) {
    try {
      const snap = await db.collection('diary_days').doc(oldDate).get();
      if (snap.exists && Array.isArray(snap.data()?.expenses)) oldExpenses = [...snap.data().expenses];
    } catch (e) { console.error(e); }
  }
  const realIdx = oldExpenses.findIndex(e => String(e.id) === String(targetId));
  if (realIdx === -1) return;

  const updatedFields = {
    date: newDate,
    time: newTime,
    mainCat,
    subCat,
    category: `${mainCat}/${subCat}`,
    subCategory: subCat,
    title: newTitle || subCat,
    memo: newTitle || subCat,
    payMethod: newPay,
    payment: newPay,
    amount: newAmt,
    ...disc
  };

  if (newDate === oldDate) {
    oldExpenses[realIdx] = { ...oldExpenses[realIdx], ...updatedFields };
    oldExpenses.sort((a, b) => String(a.time || '').localeCompare(String(b.time || '')));
    syncAbExpenseToCaches(oldDate, oldExpenses);
    if (typeof db !== 'undefined' && db) {
      await db.collection('diary_days').doc(oldDate).set({ expenses: oldExpenses }, { merge: true }).catch(console.error);
    }
  } else {
    const movedItem = { ...oldExpenses.splice(realIdx, 1)[0], ...updatedFields };
    syncAbExpenseToCaches(oldDate, oldExpenses);
    if (typeof db !== 'undefined' && db) {
      await db.collection('diary_days').doc(oldDate).set({ expenses: oldExpenses }, { merge: true }).catch(console.error);
    }

    let newExpenses = [];
    if (typeof db !== 'undefined' && db) {
      try {
        const snap2 = await db.collection('diary_days').doc(newDate).get();
        if (snap2.exists && Array.isArray(snap2.data()?.expenses)) newExpenses = [...snap2.data().expenses];
      } catch (e) { console.error(e); }
    }
    newExpenses.push(movedItem);
    newExpenses.sort((a, b) => String(a.time || '').localeCompare(String(b.time || '')));
    syncAbExpenseToCaches(newDate, newExpenses);
    if (typeof db !== 'undefined' && db) {
      await db.collection('diary_days').doc(newDate).set({ expenses: newExpenses }, { merge: true }).catch(console.error);
    }
    window.abSelectedDate = newDate;
    const parts = newDate.split('-');
    if (parts.length === 3) ensureAbMonthSubscribed(parseInt(parts[0], 10), parseInt(parts[1], 10));
  }

  document.getElementById('modalAbExpenseEdit')?.classList.add('hidden');
  renderAccountBookCalendar();
  renderBudgetDashboard();
  renderAccountBookBudget();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

async function deleteAccountBookExpenseEntry(dateStr, idx, expId = null) {
  if (!confirm('이 지출 내역을 삭제할까요?')) return;

  let expenses = [];
  if (typeof db !== 'undefined' && db) {
    try {
      const snap = await db.collection('diary_days').doc(dateStr).get();
      if (snap.exists && Array.isArray(snap.data()?.expenses)) expenses = [...snap.data().expenses];
    } catch (e) { console.error(e); }
  }
  if (expenses.length === 0) return;

  let realIdx = expId ? expenses.findIndex(e => String(e.id) === String(expId)) : -1;
  if (realIdx === -1) {
    const sorted = sortAbExpensesByTime(expenses);
    const targetItem = sorted[idx] || expenses[idx];
    realIdx = targetItem ? expenses.findIndex(e => String(e.id) === String(targetItem.id)) : idx;
  }
  if (realIdx < 0 || realIdx >= expenses.length) return;

  expenses.splice(realIdx, 1);
  syncAbExpenseToCaches(dateStr, expenses);
  if (typeof db !== 'undefined' && db) {
    await db.collection('diary_days').doc(dateStr).set({ expenses }, { merge: true }).catch(console.error);
  }

  renderAccountBookCalendar();
  renderBudgetDashboard();
  renderAccountBookBudget();
  if (typeof renderExpenseWidget === 'function') renderExpenseWidget();
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    subscribeAccountBookSettings();
    refreshExpenseWidgetDropdowns();
  }, 500);
}); 

// ==========================================
// ☁️ 2. 책장 파이어베이스 연동(동기화) 누락 완벽 픽스
// ==========================================
function subscribeArchives() {
  if (typeof renderBookShelf === 'function') renderBookShelf();
  if (typeof renderKnittingShowroom === 'function') renderKnittingShowroom();

  if (!db) return;

  if (typeof window.mingleUnsubBooks === 'function') window.mingleUnsubBooks();
  window.mingleUnsubBooks = db.collection('drawer_book').doc('master').onSnapshot((doc) => {
    window.mingleBooksLoaded = true;
    window.mingleBooksCache = doc.exists ? (doc.data().books || []) : [];
    if (typeof renderBookShelf === 'function') renderBookShelf();
    if (typeof refreshTodayLogTargetOptions === 'function') refreshTodayLogTargetOptions();
  }, err => console.error('독서 책장 구독 오류:', err));

  if (typeof unsubscribeKnits !== 'undefined' && unsubscribeKnits) unsubscribeKnits();
  unsubscribeKnits = db.collection('knitting_showroom').onSnapshot((snapshot) => {
    const knits = [];
    snapshot.forEach(doc => knits.push({ id: doc.id, ...doc.data() }));
    window.mingleKnitsCache = knits;
    localStorage.setItem('mingle_knitting_showroom', JSON.stringify(knits));
    if (typeof renderKnittingShowroom === 'function') renderKnittingShowroom();
    if (typeof refreshTodayLogTargetOptions === 'function') refreshTodayLogTargetOptions();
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
window.mingleBookCategories = null;
window.mingleBookCategoriesFallback = ['소설·문학', '에세이·시', '인문·사회', '자기계발', '경제·경영', '과학·IT', '만화·그래픽', '웹소설'];
window.mingleBookExcludeWebNovel = true;
window.mingleBookTags = [];
window.mingleBookTagsDocExists = false;
window.mingleBookSelectedTags = [];
window.mingleBookTagDropOpen = false;
window.mingleBookTagManageEditIdx = null;
window.mingleBookSourceManageEditIdx = null;
window.mingleBookCategoryManageEditIdx = null;
let bookMetaSubscribed = false;
let lastRenderedBookSubSig = '';
let lastRenderedBookCatSig = '';

function isWebNovelBook(b) {
  return Boolean(b && String(b.category || '').trim() === '웹소설');
}

function getBookSerialStatusBadgeHtml(status, size = 'xs') {
  const clean = String(status || '').trim();
  if (!clean) return '';
  const pad = size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-[9px] px-1.5 py-0.2';
  const clsMap = {
    '연재중': 'bg-sky-50 text-sky-800 border-sky-200',
    '완결': 'bg-emerald-50 text-emerald-800 border-emerald-200',
    '휴재': 'bg-stone-100 text-stone-600 border-stone-200'
  };
  const cls = clsMap[clean] || 'bg-stone-100 text-stone-600 border-stone-200';
  return `<span class="border rounded font-bold shrink-0 ${pad} ${cls}">${escapeBookHtml(clean)}</span>`;
}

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

function formatBookPositionUnit(val, format, category = '') {
  const raw = String(val || '').trim();
  if (!raw) return '';
  const effectiveCat = category || (document.getElementById('bookInputCategory')?.value || '');
  if (effectiveCat === '웹소설' && /^\d+(\.\d+)?$/.test(raw)) {
    return `${raw}화`;
  }
  const isPercentType = format === '전자책' || format === '오디오북';
  if (/^\d+(\.\d+)?$/.test(raw)) {
    return isPercentType ? `${raw}%` : `p.${raw}`;
  }
  return raw;
}

function updateBookUnitPlaceholders() {
  const format = document.getElementById('bookInputFormat')?.value || '전자책';
  const category = document.getElementById('bookInputCategory')?.value || '';
  const isWebNovel = category === '웹소설';
  const isPercentType = !isWebNovel && (format === '전자책' || format === '오디오북');
  const ph = isWebNovel ? '42화' : (isPercentType ? '42%' : 'p.42');
  document.querySelectorAll('.quote-page-input').forEach(inp => {
    inp.placeholder = ph;
    if (inp.value.trim()) {
      inp.value = formatBookPositionUnit(inp.value, format, category);
    }
  });
  document.querySelectorAll('.edit-book-log-start').forEach(inp => {
    inp.placeholder = isWebNovel ? '1화' : (isPercentType ? '15%' : 'p.12');
  });
  document.querySelectorAll('.edit-book-log-end').forEach(inp => {
    inp.placeholder = isWebNovel ? '15화' : (isPercentType ? '42%' : 'p.45');
  });
}

function onBookQuotePosBlur(inputEl) {
  const format = document.getElementById('bookInputFormat')?.value || '전자책';
  const category = document.getElementById('bookInputCategory')?.value || '';
  inputEl.value = formatBookPositionUnit(inputEl.value, format, category);
}

function calcBookProgressPercent(b) {
  if (!b || b.status !== 'reading') return 0;
  const logs = Array.isArray(b.history) ? b.history : [];
  if (logs.length === 0) return 0;

  const isWebNovel = isWebNovelBook(b);
  const isPercentType = !isWebNovel && (b.format === '전자책' || b.format === '오디오북');
  for (let i = 0; i < logs.length; i++) {
    const amt = String(logs[i].amount || '').trim();
    if (!amt) continue;
    if (amt.includes('%')) {
      const m = amt.match(/(\d+(?:\.\d+)?)\s*%/g);
      if (m && m.length > 0) {
        const lastNum = parseFloat(m[m.length - 1]);
        if (!isNaN(lastNum)) return Math.min(100, Math.max(0, Math.round(lastNum)));
      }
    } else if (!isWebNovel && !isPercentType && parseInt(b.totalPage, 10) > 0) {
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

function captureInitialBookCategories() {
  if (window._bookInitialCatsCaptured) return;
  const sel = document.getElementById('bookInputCategory');
  if (!sel) return;
  const existing = Array.from(sel.options).map(o => o.value.trim()).filter(Boolean);
  if (existing.length > 0) {
    const merged = Array.from(new Set(existing));
    if (!merged.includes('웹소설')) merged.push('웹소설');
    window.mingleBookCategoriesFallback = merged;
  }
  window._bookInitialCatsCaptured = true;
}

function getBookSourcesList() {
  if (Array.isArray(window.mingleBookSources) && window.mingleBookSources.length > 0) {
    return window.mingleBookSources;
  }
  return window.mingleBookSourcesFallback || [...DEFAULT_BOOK_SOURCES_FALLBACK];
}

function getBookCategoriesList() {
  if (Array.isArray(window.mingleBookCategories) && window.mingleBookCategories.length > 0) {
    return window.mingleBookCategories;
  }
  return window.mingleBookCategoriesFallback || ['소설·문학', '에세이·시', '인문·사회', '자기계발', '경제·경영', '과학·IT', '만화·그래픽', '웹소설'];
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
  captureInitialBookCategories();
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

  db.collection('app_settings').doc('book_categories')
    .onSnapshot(doc => {
      if (doc.exists && Array.isArray(doc.data()?.categories) && doc.data().categories.length > 0) {
        window.mingleBookCategories = doc.data().categories;
      } else {
        window.mingleBookCategories = [...getBookCategoriesList()];
      }
      syncBookCategorySelectOptions();
      syncBookCategoryFilterBar(true);
      renderBookCategoryManageModal();
    }, err => console.error('독서 분야 구독 오류:', err));

  db.collection('app_settings').doc('book_prefs')
    .onSnapshot(doc => {
      if (doc.exists && typeof doc.data()?.excludeWebNovel === 'boolean') {
        window.mingleBookExcludeWebNovel = doc.data().excludeWebNovel;
      }
      if (typeof renderBookShelf === 'function') renderBookShelf();
      const sModal = document.getElementById('modalStatsSummary');
      if (sModal && !sModal.classList.contains('hidden') && currentStatsDomain === 'book' && typeof renderStatsSummaryModal === 'function') {
        renderStatsSummaryModal();
      }
    }, err => console.error('독서 설정 구독 오류:', err));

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

function saveBookCategoriesToFirebase(nextList) {
  window.mingleBookCategories = nextList;
  syncBookCategorySelectOptions();
  syncBookCategoryFilterBar(true);
  renderBookCategoryManageModal();
  if (typeof renderBookShelf === 'function') renderBookShelf();
  if (db) {
    db.collection('app_settings').doc('book_categories').set({ categories: nextList }, { merge: true }).catch(console.error);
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

function toggleBookExcludeWebNovel() {
  const next = !window.mingleBookExcludeWebNovel;
  window.mingleBookExcludeWebNovel = next;
  if (typeof renderBookShelf === 'function') renderBookShelf();
  const sModal = document.getElementById('modalStatsSummary');
  if (sModal && !sModal.classList.contains('hidden') && currentStatsDomain === 'book' && typeof renderStatsSummaryModal === 'function') {
    renderStatsSummaryModal();
  }
  if (db) {
    db.collection('app_settings').doc('book_prefs').set({ excludeWebNovel: next }, { merge: true }).catch(console.error);
  }
}

// ── 독서 분야 드롭다운 · 필터 바 · 관리 모달 · 웹소설 연재 상태 ──
function injectBookCategoryManageButton() {
  const sel = document.getElementById('bookInputCategory');
  if (!sel || document.getElementById('btnOpenBookCategoryManage')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'btnOpenBookCategoryManage';
  btn.onclick = openBookCategoryManageModal;
  btn.title = '독서 분야 추가·수정·삭제';
  btn.className = 'px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-[10px] font-bold shrink-0 transition';
  btn.innerText = '⚙️';

  const parent = sel.parentElement;
  if (!parent) return;

  const wrap = document.createElement('div');
  wrap.className = 'flex items-center gap-1 w-full';
  parent.insertBefore(wrap, sel);
  sel.classList.add('flex-1', 'min-w-0');
  wrap.appendChild(sel);
  wrap.appendChild(btn);

  if (sel.dataset.mlCatChangeBound !== '1') {
    sel.dataset.mlCatChangeBound = '1';
    sel.addEventListener('change', () => {
      syncBookSerialStatusVisibility();
      updateBookUnitPlaceholders();
    });
  }
}

function injectBookSerialStatusField() {
  if (document.getElementById('bookSerialStatusWrap')) return;
  const sel = document.getElementById('bookInputCategory');
  if (!sel) return;
  const anchor = sel.closest('.grid') || sel.parentElement;
  if (!anchor || !anchor.parentElement) return;

  const wrap = document.createElement('div');
  wrap.id = 'bookSerialStatusWrap';
  wrap.className = 'hidden bg-sky-50/70 border border-sky-200/80 rounded-xl px-3 py-2 flex items-center justify-between gap-2';
  wrap.innerHTML = `
    <label for="bookInputSerialStatus" class="text-[10px] font-bold text-sky-900 shrink-0">📕 웹소설 연재 상태</label>
    <select id="bookInputSerialStatus" class="bg-white border border-sky-200 rounded-lg px-2 py-1 text-[11px] font-bold text-stone-700 focus:outline-none">
      <option value="">미지정</option>
      <option value="연재중">📝 연재중</option>
      <option value="완결">✅ 완결</option>
      <option value="휴재">⏸️ 휴재</option>
    </select>
  `;
  if (anchor.nextSibling) anchor.parentElement.insertBefore(wrap, anchor.nextSibling);
  else anchor.parentElement.appendChild(wrap);
}

function syncBookSerialStatusVisibility() {
  const wrap = document.getElementById('bookSerialStatusWrap');
  if (!wrap) return;
  const cat = document.getElementById('bookInputCategory')?.value || '';
  wrap.classList.toggle('hidden', cat !== '웹소설');
}

function syncBookCategorySelectOptions(preferredValue = null) {
  const sel = document.getElementById('bookInputCategory');
  if (!sel) return;
  const cats = getBookCategoriesList();
  const currentVal = preferredValue !== null ? preferredValue : sel.value;
  const options = [...cats];
  if (currentVal && !options.includes(currentVal)) options.push(currentVal);
  sel.innerHTML = options.map(cat => `<option value="${escapeBookHtml(cat)}">${escapeBookHtml(cat)}</option>`).join('');
  if (currentVal && options.includes(currentVal)) sel.value = currentVal;
  else if (options.length > 0) sel.value = options[0];
  syncBookSerialStatusVisibility();
}

function syncBookCategoryFilterBar(force = false) {
  const container = document.querySelector('#drawerBookModule .book-cat-btn, #drawerBookModule button[onclick^="filterBookCategory"]')?.parentElement;
  if (!container) return;

  const cats = getBookCategoriesList();
  const sig = `${currentBookCategoryFilter}|${cats.join('||')}`;
  if (!force && lastRenderedBookCatSig === sig) return;
  lastRenderedBookCatSig = sig;

  const chipCls = (active) => active
    ? 'book-cat-btn px-2.5 py-1 rounded-full bg-stone-800 text-white font-bold whitespace-nowrap shrink-0'
    : 'book-cat-btn px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 font-medium whitespace-nowrap shrink-0';

  const allHtml = `<button type="button" data-cat="전체" onclick="filterBookCategory(this.dataset.cat)" class="${chipCls(currentBookCategoryFilter === '전체' || currentBookCategoryFilter === 'all')}">전체</button>`;
  const itemsHtml = cats.map(cat =>
    `<button type="button" data-cat="${escapeBookHtml(cat)}" onclick="filterBookCategory(this.dataset.cat)" class="${chipCls(currentBookCategoryFilter === cat)}">${escapeBookHtml(cat)}</button>`
  ).join('');
  const manageHtml = `<button type="button" onclick="openBookCategoryManageModal()" class="px-2 py-1 rounded-full bg-white hover:bg-emerald-50 text-stone-500 hover:text-emerald-900 border border-stone-200 text-[10px] font-bold whitespace-nowrap shrink-0 transition" title="분야 관리">⚙️ 분야</button>`;

  container.innerHTML = allHtml + itemsHtml + manageHtml;
}

function openBookCategoryManageModal() {
  subscribeBookMetaSettings();
  window.mingleBookCategoryManageEditIdx = null;
  let modal = document.getElementById('modalBookCategoryManage');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalBookCategoryManage';
    document.body.appendChild(modal);
  }
  modal.className = 'fixed inset-0 z-[110] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4';
  modal.classList.remove('hidden');
  renderBookCategoryManageModal();
}

function closeBookCategoryManageModal() {
  window.mingleBookCategoryManageEditIdx = null;
  document.getElementById('modalBookCategoryManage')?.classList.add('hidden');
}

function renderBookCategoryManageModal() {
  const modal = document.getElementById('modalBookCategoryManage');
  if (!modal || modal.classList.contains('hidden')) return;

  const list = getBookCategoriesList();
  const editIdx = window.mingleBookCategoryManageEditIdx;

  modal.innerHTML = `
    <div class="bg-white rounded-2xl w-full max-w-sm p-4 shadow-2xl border border-emerald-200/90 space-y-3 max-h-[84vh] flex flex-col overflow-hidden">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5 shrink-0">
        <h4 class="text-xs font-bold text-stone-800">📚 독서 분야 관리</h4>
        <button type="button" onclick="closeBookCategoryManageModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold transition">✕</button>
      </div>

      <div class="flex gap-1.5 shrink-0">
        <input type="text" id="newBookCategoryInput" placeholder="예: 웹소설, 추리·미스터리, 예술" onkeydown="if(event.key==='Enter'){event.preventDefault();addBookCategoryItem();}" class="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-400">
        <button type="button" onclick="addBookCategoryItem()" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold shrink-0">추가</button>
      </div>

      <div class="flex-1 overflow-y-auto no-scrollbar space-y-1.5">
        ${list.map((cat, idx) => {
          if (editIdx === idx) {
            return `
              <div class="p-2 rounded-xl bg-emerald-50 border border-emerald-300 space-y-1.5 text-xs">
                <div class="flex items-center gap-1.5">
                  <input type="text" id="editBookCategoryInput_${idx}" value="${escapeBookHtml(cat)}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveEditBookCategoryItem(${idx});}" class="flex-1 bg-white border border-emerald-300 rounded-lg px-2 py-1 text-xs font-bold text-stone-800 focus:outline-none">
                  <button type="button" onclick="saveEditBookCategoryItem(${idx})" class="bg-stone-800 text-white px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">저장</button>
                  <button type="button" onclick="cancelEditBookCategoryItem()" class="bg-white border border-stone-200 text-stone-500 px-2 py-1 rounded-lg text-[10px] font-bold shrink-0">취소</button>
                </div>
                <label class="flex items-center gap-1.5 text-[10px] text-emerald-900 cursor-pointer">
                  <input type="checkbox" id="syncRenameBookCategoryChk" checked class="rounded accent-emerald-600 w-3 h-3">
                  <span>이미 등록된 도서의 분야명도 함께 변경</span>
                </label>
              </div>
            `;
          }
          return `
            <div class="flex items-center justify-between gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200/70 text-xs">
              <span class="font-bold text-stone-700 truncate flex-1">${cat === '웹소설' ? '📕 ' : ''}${escapeBookHtml(cat)}</span>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="moveBookCategoryItem(${idx}, -1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="위로">▲</button>
                <button type="button" onclick="moveBookCategoryItem(${idx}, 1)" class="text-stone-400 hover:text-stone-700 px-1 text-[10px]" title="아래로">▼</button>
                <button type="button" onclick="startEditBookCategoryItem(${idx})" class="text-stone-400 hover:text-amber-600 px-1 text-[11px]" title="수정">✏️</button>
                <button type="button" onclick="deleteBookCategoryItem(${idx})" class="text-stone-300 hover:text-rose-500 px-1 text-xs font-bold" title="삭제">✕</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <p class="text-[10px] text-stone-400 pt-1 border-t border-stone-100 leading-relaxed shrink-0">
        💡 <b>웹소설</b> 분야를 고르면 연재중·완결 구분과 통계 제외 토글이 자동으로 연결돼요. 삭제해도 기존 도서의 분야 표시는 유지돼요.
      </p>
    </div>
  `;

  if (editIdx !== null) {
    setTimeout(() => {
      const el = document.getElementById(`editBookCategoryInput_${editIdx}`);
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    }, 20);
  }
}

function addBookCategoryItem() {
  const inp = document.getElementById('newBookCategoryInput');
  const val = inp ? inp.value.trim() : '';
  if (!val) return;
  const list = [...getBookCategoriesList()];
  if (list.includes(val)) {
    alert('이미 등록된 분야예요!');
    return;
  }
  inp.value = '';
  saveBookCategoriesToFirebase([...list, val]);
}

function moveBookCategoryItem(idx, delta) {
  const list = [...getBookCategoriesList()];
  const target = idx + delta;
  if (target < 0 || target >= list.length) return;
  const tmp = list[idx];
  list[idx] = list[target];
  list[target] = tmp;
  window.mingleBookCategoryManageEditIdx = null;
  saveBookCategoriesToFirebase(list);
}

function startEditBookCategoryItem(idx) {
  window.mingleBookCategoryManageEditIdx = idx;
  renderBookCategoryManageModal();
}

function cancelEditBookCategoryItem() {
  window.mingleBookCategoryManageEditIdx = null;
  renderBookCategoryManageModal();
}

function saveEditBookCategoryItem(idx) {
  const inp = document.getElementById(`editBookCategoryInput_${idx}`);
  const syncChk = document.getElementById('syncRenameBookCategoryChk');
  const nextVal = inp ? inp.value.trim() : '';
  if (!nextVal) {
    alert('분야 이름을 입력해주세요!');
    inp?.focus();
    return;
  }
  const list = [...getBookCategoriesList()];
  const oldVal = list[idx];
  if (oldVal !== nextVal && list.includes(nextVal)) {
    alert('이미 존재하는 분야 이름이에요!');
    return;
  }

  list[idx] = nextVal;
  window.mingleBookCategoryManageEditIdx = null;
  if (currentBookCategoryFilter === oldVal) currentBookCategoryFilter = nextVal;

  const sel = document.getElementById('bookInputCategory');
  const prevSel = sel ? sel.value : '';
  saveBookCategoriesToFirebase(list);
  if (prevSel === oldVal && sel) sel.value = nextVal;

  if (syncChk && syncChk.checked && oldVal !== nextVal) {
    const books = [...getBooksMaster()];
    let changed = false;
    books.forEach(b => {
      if (b.category === oldVal) {
        b.category = nextVal;
        changed = true;
      }
    });
    if (changed) saveBooksMaster(books);
  }
}

function deleteBookCategoryItem(idx) {
  const list = [...getBookCategoriesList()];
  if (list.length <= 1) {
    alert('최소 1개 이상의 분야는 남겨두어야 해요!');
    return;
  }
  const removed = list[idx];
  if (!confirm(`'${removed}' 분야를 목록에서 삭제할까요?\n(기존 도서의 분야 표시는 유지돼요.)`)) return;
  list.splice(idx, 1);
  if (currentBookCategoryFilter === removed) currentBookCategoryFilter = '전체';
  window.mingleBookCategoryManageEditIdx = null;
  saveBookCategoriesToFirebase(list);
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    subscribeBookMetaSettings();
    injectBookSourceManageButton();
    injectBookCategoryManageButton();
    injectBookSerialStatusField();
    initBookTagsPickerUI();
    syncBookSourceFilterBar(true);
    syncBookCategoryFilterBar(true);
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
// -------------------------------------------------------------------------
// 3-4. 공용 나홀로 불판 엔진 (통합 타임라인 · 회차 선택 · Enter 즉시 전송)
// -------------------------------------------------------------------------
let liveThreadShiftHeld = false;
let liveThreadLastSubmitTs = 0;

function getLiveThreadDocId(domain, itemId, scopeKey = 'all') {
  const safeItem = String(itemId || '').replace(/\//g, '_');
  const safeScope = String(scopeKey || 'all').replace(/\//g, '_');
  return `${domain}_${safeItem}__${safeScope}`;
}

function parseMediaEpisodeNumbers(str) {
  const raw = String(str || '').trim();
  if (!raw) return [];
  const nums = new Set();

  // 범위: 1~4화, 1-4회
  const rangeRe = /(\d+)\s*[~\-]\s*(\d+)\s*(?:화|회)/g;
  let m;
  while ((m = rangeRe.exec(raw)) !== null) {
    const start = parseInt(m[1], 10);
    const end = parseInt(m[2], 10);
    if (!isNaN(start) && !isNaN(end) && start > 0 && start <= end && (end - start) <= 200) {
      for (let i = start; i <= end; i++) nums.add(i);
    }
  }

  // 쉼표 나열: 1, 2, 3화
  const listRe = /(\d+(?:\s*,\s*\d+)+)\s*(?:화|회)/g;
  while ((m = listRe.exec(raw)) !== null) {
    m[1].split(',').forEach(part => {
      const n = parseInt(part.trim(), 10);
      if (!isNaN(n) && n > 0) nums.add(n);
    });
  }

  // 단건: 12화, 3회, EP.4
  const singleRe = /(?:^|[^\d])(\d+)\s*(?:화|회)/g;
  while ((m = singleRe.exec(raw)) !== null) {
    const n = parseInt(m[1], 10);
    if (!isNaN(n) && n > 0) nums.add(n);
  }
  const epRe = /ep\.?\s*(\d+)/gi;
  while ((m = epRe.exec(raw)) !== null) {
    const n = parseInt(m[1], 10);
    if (!isNaN(n) && n > 0) nums.add(n);
  }

  return Array.from(nums).sort((a, b) => a - b);
}

function formatSelectedEpisodeNumbers(numArr) {
  const unique = Array.from(new Set(
    (Array.isArray(numArr) ? numArr : []).map(n => parseInt(n, 10)).filter(n => !isNaN(n) && n > 0)
  )).sort((a, b) => a - b);
  if (unique.length === 0) return '';

  const ranges = [];
  let start = unique[0];
  let end = unique[0];
  for (let i = 1; i < unique.length; i++) {
    if (unique[i] === end + 1) {
      end = unique[i];
    } else {
      ranges.push(start === end ? `${start}화` : `${start}~${end}화`);
      start = unique[i];
      end = unique[i];
    }
  }
  ranges.push(start === end ? `${start}화` : `${start}~${end}화`);
  return ranges.join(', ');
}

function getLiveThreadParentItem(domain, itemId) {
  const targetId = String(itemId);
  if (domain === 'media') {
    return (window.mingleMediaList || []).find(m => String(m.id) === targetId) || null;
  }
  if (domain === 'book') {
    return getBooksMaster().find(b => String(b.id) === targetId) || null;
  }
  return null;
}

function resolveLegacyScopeLabel(domain, item, scopeKey) {
  if (!item || !scopeKey || scopeKey === 'all') return '';
  if (domain === 'media') {
    const log = (Array.isArray(item.logs) ? item.logs : []).find(l => String(l.id) === String(scopeKey));
    return log ? String(log.episode || '').trim() : '';
  }
  if (domain === 'book') {
    const log = (Array.isArray(item.history) ? item.history : []).find(l => String(l.id) === String(scopeKey));
    return log ? String(log.amount || log.date || '독서').trim() : '';
  }
  return '';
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
        renderLiveThreadTagBar();
        renderLiveThreadModalComments();
      }
    }, err => console.error('나홀로 불판 구독 오류:', err));
}

function getLiveThreadComments(domain, itemId, scopeKey = 'all') {
  const docId = getLiveThreadDocId(domain, itemId, scopeKey);
  const doc = window.mingleLiveThreadsCache[docId];
  return (doc && Array.isArray(doc.comments)) ? doc.comments : [];
}

function getItemMergedLiveThreadComments(domain, itemId) {
  const targetId = String(itemId);
  const item = getLiveThreadParentItem(domain, targetId);
  const merged = [];

  Object.values(window.mingleLiveThreadsCache || {}).forEach(doc => {
    if (!doc || doc.domain !== domain || String(doc.itemId) !== targetId || !Array.isArray(doc.comments)) return;
    const resolvedScopeLabel = resolveLegacyScopeLabel(domain, item, doc.scopeKey);
    doc.comments.forEach(c => {
      if (!c) return;
      const label = String(c.epLabel || resolvedScopeLabel || '').trim();
      const tagKey = String(c.tagKey || (doc.scopeKey && doc.scopeKey !== 'all' ? doc.scopeKey : '') || label).trim();
      merged.push({
        ...c,
        _docId: doc.id,
        _scopeKey: doc.scopeKey || 'all',
        _resolvedLabel: label,
        _resolvedTagKey: tagKey
      });
    });
  });

  merged.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  return merged;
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

function doesScopeHaveLiveThread(domain, itemId, scopeKey, epLabel = '') {
  const targetId = String(itemId);
  const item = getLiveThreadParentItem(domain, targetId);
  const totalEp = domain === 'media' ? (parseInt(item?.totalEpisodes, 10) || 0) : 0;
  const targetEpNums = (domain === 'media' && totalEp > 0) ? parseMediaEpisodeNumbers(epLabel) : [];

  const comments = getItemMergedLiveThreadComments(domain, targetId);
  return comments.some(c => {
    if (scopeKey && (c._scopeKey === String(scopeKey) || c.tagKey === String(scopeKey))) return true;
    if (epLabel && (c._resolvedLabel === epLabel || c.epLabel === epLabel || c.tagKey === epLabel)) return true;
    if (targetEpNums.length > 0) {
      const cNums = parseMediaEpisodeNumbers(c._resolvedLabel || c.epLabel || '');
      if (cNums.some(n => targetEpNums.includes(n))) return true;
    }
    return false;
  });
}

function searchMatchesItemLiveThreads(domain, itemId, qLower) {
  if (!qLower) return false;
  return getItemMergedLiveThreadComments(domain, itemId).some(c =>
    String(c.text || '').toLowerCase().includes(qLower) ||
    String(c.marker || '').toLowerCase().includes(qLower) ||
    String(c._resolvedLabel || '').toLowerCase().includes(qLower) ||
    String(c.date || '').toLowerCase().includes(qLower)
  );
}

function syncLiveThreadCountsInOpenModals() {
  // 메인 불판 버튼: 숫자 없이 상태 텍스트만 갱신
  document.querySelectorAll('[data-lt-main-item]').forEach(el => {
    const domain = el.getAttribute('data-lt-main-domain');
    const itemId = el.getAttribute('data-lt-main-item');
    const cnt = getItemTotalLiveThreadCount(domain, itemId);
    el.innerText = cnt > 0 ? '열기 ▸' : '시작하기';
  });

  // 회차/독서 기록별 버튼: 숫자 없이 불판 유무만 표시
  document.querySelectorAll('[data-lt-scope-item]').forEach(btn => {
    const domain = btn.getAttribute('data-lt-scope-domain');
    const itemId = btn.getAttribute('data-lt-scope-item');
    const scopeKey = btn.getAttribute('data-lt-scope-key') || '';
    const epLabel = btn.getAttribute('data-lt-scope-ep') || '';
    const hasThread = doesScopeHaveLiveThread(domain, itemId, scopeKey, epLabel);
    btn.className = hasThread
      ? 'bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 px-1.5 py-0.5 rounded-md text-[9px] font-bold transition'
      : 'bg-stone-50 hover:bg-orange-50 text-stone-400 hover:text-orange-700 border border-stone-200 hover:border-orange-200 px-1.5 py-0.5 rounded-md text-[9px] font-bold transition';
    btn.innerText = hasThread ? '🔥 불판' : '불판';
  });

  // 모달 내부 상단 제목 옆: 전체 불판 총개수만 표시
  if (window.activeLiveThreadCtx) {
    const badgeEl = document.getElementById('liveThreadCountBadge');
    if (badgeEl) {
      badgeEl.innerText = `${getItemTotalLiveThreadCount(window.activeLiveThreadCtx.domain, window.activeLiveThreadCtx.itemId)}`;
    }
  }
}

function getLiveThreadTagChoices(ctx) {
  if (!ctx) return [];
  const item = getLiveThreadParentItem(ctx.domain, ctx.itemId);
  const choices = [];
  const seen = new Set();

  const pushChoice = (key, label) => {
    const cleanKey = String(key || '').trim();
    const cleanLabel = String(label || '').trim();
    if (!cleanKey || !cleanLabel || seen.has(cleanKey)) return;
    seen.add(cleanKey);
    choices.push({ key: cleanKey, label: cleanLabel });
  };

  if (ctx.domain === 'media') {
    const totalEp = parseInt(item?.totalEpisodes, 10) || 0;
    for (let i = 1; i <= totalEp; i++) {
      pushChoice(`${i}화`, `${i}화`);
    }
    if (Array.isArray(item?.logs)) {
      item.logs.forEach(l => {
        const ep = String(l?.episode || '').trim();
        if (!ep) return;
        if (totalEp > 0) {
          const nums = parseMediaEpisodeNumbers(ep);
          if (nums.length === 1 && nums[0] >= 1 && nums[0] <= totalEp && ep === `${nums[0]}화`) return;
        }
        pushChoice(ep, ep);
      });
    }
    // 기존 댓글에만 남아 있는 라벨 보전
    getItemMergedLiveThreadComments('media', ctx.itemId).forEach(c => {
      if (c._resolvedLabel && !seen.has(c._resolvedLabel)) {
        pushChoice(c._resolvedLabel, c._resolvedLabel);
      }
    });
  } else if (ctx.domain === 'book') {
    if (Array.isArray(item?.history)) {
      item.history.forEach(l => {
        if (!l || !l.id) return;
        const lbl = [l.amount || '독서', l.date ? String(l.date).slice(5).replace('-', '.') : ''].filter(Boolean).join(' · ');
        pushChoice(String(l.id), lbl);
      });
    }
  }

  return choices;
}

function commentMatchesLiveThreadFilter(c, ctx) {
  if (!ctx || !ctx.filterActive || !ctx.selectedTag) return true;
  const filterKey = String(ctx.selectedTag);
  const filterLabel = String(ctx.selectedTagLabel || ctx.selectedTag);

  if (String(c.tagKey || '') === filterKey) return true;
  if (String(c._scopeKey || '') === filterKey) return true;
  if (String(c._resolvedLabel || '') === filterLabel || String(c.epLabel || '') === filterLabel) return true;

  if (ctx.domain === 'media') {
    const item = getLiveThreadParentItem('media', ctx.itemId);
    const totalEp = parseInt(item?.totalEpisodes, 10) || 0;
    if (totalEp > 0) {
      const targetNums = parseMediaEpisodeNumbers(filterLabel);
      const commentNums = parseMediaEpisodeNumbers(c._resolvedLabel || c.epLabel || '');
      if (targetNums.length > 0 && commentNums.length > 0 && commentNums.some(n => targetNums.includes(n))) {
        return true;
      }
    }
  }

  return false;
}

function formatLiveThreadMarkerInput(el, markerType, format, category = '') {
  if (!el) return;
  if (markerType === 'book') {
    const effCat = category || (window.activeLiveThreadCtx && window.activeLiveThreadCtx.category) || '';
    el.value = formatBookPositionUnit(el.value, format || '종이책', effCat);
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

  const label = [log.amount || '독서', log.date ? String(log.date).slice(5).replace('-', '.') : ''].filter(Boolean).join(' · ');
  openLiveThreadModal({
    domain: 'book',
    itemId: String(book.id),
    title: book.title || '도서',
    subtitle: '📚 통합 독서 불판',
    markerType: 'book',
    format: book.format || '종이책',
    category: book.category || '',
    selectedTag: String(log.id),
    selectedTagLabel: label,
    filterActive: true
  });
}

function openBookLiveThreadAll(bookId) {
  const book = getBooksMaster().find(b => String(b.id) === String(bookId));
  if (!book) return;
  openLiveThreadModal({
    domain: 'book',
    itemId: String(book.id),
    title: book.title || '도서',
    subtitle: '📚 통합 독서 불판',
    markerType: 'book',
    format: book.format || '종이책',
    category: book.category || '',
    selectedTag: '',
    selectedTagLabel: '',
    filterActive: false
  });
}

function selectLiveThreadTag(tagKey, tagLabel = '') {
  const ctx = window.activeLiveThreadCtx;
  if (!ctx) return;
  ctx.selectedTag = tagKey || '';
  ctx.selectedTagLabel = tagKey ? (tagLabel || tagKey) : '';
  if (!ctx.selectedTag) ctx.filterActive = false;
  renderLiveThreadTagBar();
  renderLiveThreadModalComments();
}

function setLiveThreadFilterActive(isActive) {
  const ctx = window.activeLiveThreadCtx;
  if (!ctx) return;
  ctx.filterActive = Boolean(isActive && ctx.selectedTag);
  renderLiveThreadTagBar();
  renderLiveThreadModalComments();
}

function renderLiveThreadTagBar() {
  const ctx = window.activeLiveThreadCtx;
  const barEl = document.getElementById('liveThreadTagBarWrap');
  const filterWrapEl = document.getElementById('liveThreadFilterToggleWrap');
  if (!ctx) return;

  const choices = getLiveThreadTagChoices(ctx);
  if (barEl) {
    if (choices.length === 0) {
      barEl.className = 'hidden';
      barEl.innerHTML = '';
    } else {
      const labelTitle = ctx.domain === 'media' ? '📺 회차' : '📜 기록';
      const noneActive = !ctx.selectedTag;
      const noneBtn = `<button type="button" data-lt-tag-key="" data-lt-tag-label="" class="px-2 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap shrink-0 transition ${noneActive ? 'bg-stone-800 text-white border-stone-800' : 'bg-white text-stone-500 border-orange-200/80 hover:bg-orange-100/60'}">전체</button>`;
      const chipsHtml = choices.map(ch => {
        const active = ctx.selectedTag === ch.key;
        return `<button type="button" data-lt-tag-key="${escapeBookHtml(ch.key)}" data-lt-tag-label="${escapeBookHtml(ch.label)}" class="px-2 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap shrink-0 transition ${active ? 'bg-orange-500 text-white border-orange-500 shadow-2xs' : 'bg-white text-stone-600 border-orange-200/80 hover:bg-orange-100/60'}">${escapeBookHtml(ch.label)}</button>`;
      }).join('');

      barEl.className = 'flex items-center gap-1.5';
      barEl.innerHTML = `
        <span class="text-[10px] font-bold text-orange-800 shrink-0">${labelTitle}</span>
        <div class="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 flex-1 min-w-0">
          ${noneBtn}${chipsHtml}
        </div>
      `;
      barEl.querySelectorAll('[data-lt-tag-key]').forEach(btn => {
        btn.onclick = () => selectLiveThreadTag(btn.getAttribute('data-lt-tag-key'), btn.getAttribute('data-lt-tag-label'));
      });
    }
  }

  if (filterWrapEl) {
    if (!ctx.selectedTag) {
      filterWrapEl.className = 'hidden';
      filterWrapEl.innerHTML = '';
    } else {
      const shortLbl = ctx.selectedTagLabel.length > 14 ? ctx.selectedTagLabel.slice(0, 14) + '…' : ctx.selectedTagLabel;
      filterWrapEl.className = 'px-3 py-1.5 bg-white border-b border-stone-100 flex items-center justify-between gap-2 shrink-0';
      filterWrapEl.innerHTML = `
        <span class="text-[10px] text-stone-500 truncate">새 댓글 태그: <b class="text-orange-700">${escapeBookHtml(ctx.selectedTagLabel)}</b></span>
        <div class="flex bg-stone-100 p-0.5 rounded-lg text-[10px] shrink-0">
          <button type="button" onclick="setLiveThreadFilterActive(false)" class="px-2 py-0.5 rounded-md font-bold transition ${!ctx.filterActive ? 'bg-white text-stone-800 shadow-2xs' : 'text-stone-500'}">전체 보기</button>
          <button type="button" onclick="setLiveThreadFilterActive(true)" class="px-2 py-0.5 rounded-md font-bold transition ${ctx.filterActive ? 'bg-orange-500 text-white shadow-2xs' : 'text-stone-500'}">${escapeBookHtml(shortLbl)}만</button>
        </div>
      `;
    }
  }
}

function openLiveThreadModal(ctx) {
  if (!ctx || !ctx.domain || !ctx.itemId) return;
  subscribeLiveThreadsForDomain(ctx.domain);

  window.activeLiveThreadCtx = {
    domain: ctx.domain,
    itemId: String(ctx.itemId),
    title: ctx.title || '',
    subtitle: ctx.subtitle || '',
    markerType: ctx.markerType || (ctx.domain === 'book' ? 'book' : 'media'),
    format: ctx.format || '종이책',
    category: ctx.category || '',
    selectedTag: ctx.selectedTag || '',
    selectedTagLabel: ctx.selectedTagLabel || ctx.selectedTag || '',
    filterActive: Boolean(ctx.filterActive && ctx.selectedTag)
  };
  liveThreadEditingId = null;
  liveThreadShiftHeld = false;

  let modal = document.getElementById('modalLiveThread');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalLiveThread';
    document.body.appendChild(modal);
  }

  const isBook = window.activeLiveThreadCtx.markerType === 'book';
  const isWebNovel = isBook && window.activeLiveThreadCtx.category === '웹소설';
  const isPct = isBook && !isWebNovel && (window.activeLiveThreadCtx.format === '전자책' || window.activeLiveThreadCtx.format === '오디오북');
  const markerPh = isWebNovel ? '화수 42화' : (isPct ? '진행률 42%' : '쪽수 p.52');


  modal.className = 'fixed inset-0 z-[115] bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4';
  modal.innerHTML = `
    <div class="bg-[#fffdfb] rounded-2xl w-full max-w-md max-h-[88vh] flex flex-col shadow-2xl border border-orange-200/90 overflow-hidden">
      <!-- 상단 헤더 (전체 불판 총개수만 모달 안에 표시) -->
      <div class="px-4 py-3 bg-white border-b border-stone-100 flex items-center justify-between gap-2 shrink-0">
        <div class="min-w-0">
          <h4 class="text-xs font-extrabold text-stone-800 truncate flex items-center gap-1">
            <span>🔥</span>
            <span class="truncate">${escapeBookHtml(window.activeLiveThreadCtx.title)}</span>
            <span id="liveThreadCountBadge" class="text-[10px] font-mono text-orange-600 bg-orange-50 border border-orange-200 px-1.5 py-0.2 rounded-full shrink-0">0</span>
          </h4>
          <p class="text-[10px] text-stone-400 truncate mt-0.5">${escapeBookHtml(window.activeLiveThreadCtx.subtitle || '')}</p>
        </div>
        <button type="button" onclick="closeLiveThreadModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-xs font-bold shrink-0 transition">✕</button>
      </div>

      <!-- 상단 고정 입력창 -->
      <div class="p-3 bg-orange-50/60 border-b border-orange-100 space-y-2 shrink-0">
        <div id="liveThreadTagBarWrap" class="hidden"></div>
        ${isBook ? `
          <div class="flex items-center gap-1.5">
            <span class="text-[11px] text-orange-700 font-bold shrink-0">🔖</span>
            <input type="text" id="liveThreadMarkerInput" placeholder="${markerPh} (선택)" onblur="formatLiveThreadMarkerInput(this, 'book', '${escapeBookJs(window.activeLiveThreadCtx.format)}')" class="w-32 bg-white border border-orange-200/90 rounded-lg px-2 py-1 text-[11px] font-mono text-stone-700 focus:outline-none focus:border-orange-400">
            <span class="ml-auto text-[9px] text-stone-400">Enter 등록 · 시각 자동 기록</span>
          </div>
        ` : ''}
                <div class="flex items-end gap-1.5">
          <textarea id="liveThreadTextInput" rows="1" enterkeyhint="send" placeholder="불판 댓글 입력 (Enter 등록) 🔥" class="flex-1 bg-white border border-orange-200/90 rounded-xl px-3 py-2 text-xs text-stone-800 placeholder:text-stone-300 leading-relaxed resize-none focus:outline-none focus:border-orange-400 max-h-32 overflow-y-auto"></textarea>
          <button type="button" onclick="addLiveThreadComment()" class="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-2xs shrink-0 transition">🔥 달기</button>
        </div>
        <div id="liveThreadAutoLogNotice" class="hidden text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-lg px-2.5 py-1 text-center">
        </div>

      <!-- 전체 보기 / 해당 회차·기록만 토글 -->
      <div id="liveThreadFilterToggleWrap" class="hidden"></div>

      <!-- 최신순 통합 댓글 피드 -->
      <div id="liveThreadCommentsList" class="flex-1 overflow-y-auto no-scrollbar p-3 space-y-2"></div>
    </div>
  `;

  const ta = document.getElementById('liveThreadTextInput');
  if (ta) {
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') liveThreadShiftHeld = !!e.shiftKey;
      if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      addLiveThreadComment();
    });
    ta.addEventListener('keyup', (e) => {
      if (e.key === 'Enter' || e.key === 'Shift') liveThreadShiftHeld = !!e.shiftKey;
    });
    ta.addEventListener('beforeinput', (e) => {
      if ((e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph') && !liveThreadShiftHeld && !e.isComposing && e.cancelable) {
        e.preventDefault();
        addLiveThreadComment();
      }
    });
    ta.addEventListener('input', (e) => {
      if ((e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph') && !liveThreadShiftHeld) {
        addLiveThreadComment();
        return;
      }
      autoResizeLiveThreadTextarea(ta);
    });
  }

  modal.classList.remove('hidden');
  renderLiveThreadTagBar();
  renderLiveThreadModalComments();
  setTimeout(() => document.getElementById('liveThreadTextInput')?.focus(), 40);
}

function showLiveThreadAutoNotice(msg) {
  const el = document.getElementById('liveThreadAutoLogNotice');
  if (!el || !msg) return;
  el.innerText = msg;
  el.classList.remove('hidden');
  clearTimeout(window._ltAutoNoticeTimer);
  window._ltAutoNoticeTimer = setTimeout(() => {
    const cur = document.getElementById('liveThreadAutoLogNotice');
    if (cur) cur.classList.add('hidden');
  }, 2400);
}

function autoLinkLiveThreadToLog({ domain, itemId, date, tagKey, tagLabel, marker }) {
  if (!db || !domain || !itemId || !date) return;

  if (domain === 'media') {
    const cleanLabel = String(tagLabel || '').trim();
    if (!cleanLabel) return; // '전체' 탭에서는 애매한 '감상' 로그 자동 생성 안 함

    const items = [...(window.mingleMediaList || [])];
    const idx = items.findIndex(m => String(m.id) === String(itemId));
    if (idx === -1) return;

    const item = items[idx];
    const logs = Array.isArray(item.logs) ? [...item.logs] : [];
    const totalEp = parseInt(item.totalEpisodes, 10) || 0;
    const targetNums = totalEp > 0 ? parseMediaEpisodeNumbers(cleanLabel) : [];

    const alreadyLogged = logs.some(l => {
      if (!l || l.date !== date) return false;
      if (String(l.episode || '').trim() === cleanLabel) return true;
      if (targetNums.length > 0) {
        const lNums = parseMediaEpisodeNumbers(l.episode);
        if (lNums.length > 0 && targetNums.every(n => lNums.includes(n))) return true;
      }
      return false;
    });
    if (alreadyLogged) return;

    const logId = 'log_' + Date.now() + '_auto';
    logs.unshift({
      id: logId,
      date,
      episode: cleanLabel,
      epNums: targetNums,
      timeRange: '',
      note: '',
      linkUrl: '',
      cover: ''
    });

    items[idx] = {
      ...item,
      logs,
      status: item.status === 'wish' ? 'watching' : item.status
    };
    window._mlAutoRefreshMediaViewId = String(itemId);
    saveMediaListToFirebase(items);

    if (typeof syncActivityAcrossApp === 'function') {
      syncActivityAcrossApp({
        logId,
        date,
        category: 'media',
        itemId: items[idx].id,
        title: items[idx].title,
        amount: cleanLabel,
        note: '',
        startTime: '',
        endTime: ''
      }).catch(console.error);
    }
    showLiveThreadAutoNotice(`✅ ${cleanLabel} 회차 기록 자동 추가됨`);
    return;
  }

  if (domain === 'book') {
    if (!window.mingleBooksLoaded) return;
    if (tagKey) return; // 특정 과거 독서 기록에 댓글 달 때는 오늘 기록 새로 안 만듦

    const books = [...getBooksMaster()];
    const idx = books.findIndex(b => String(b.id) === String(itemId));
    if (idx === -1) return;

    const book = books[idx];
    const history = Array.isArray(book.history) ? [...book.history] : [];
    const alreadyLogged = history.some(l => l && l.date === date);
    if (alreadyLogged) return;

    const amount = String(marker || '').trim() || '독서';
    const logId = 'log_' + Date.now() + '_auto';
    history.unshift({
      id: logId,
      date,
      amount,
      timeRange: '',
      note: ''
    });

    books[idx] = {
      ...book,
      history,
      status: book.status === 'wish' ? 'reading' : book.status
    };
    window._mlAutoRefreshBookViewId = String(itemId);
    saveBooksMaster(books);

    if (typeof syncActivityAcrossApp === 'function') {
      syncActivityAcrossApp({
        logId,
        date,
        category: 'book',
        itemId: books[idx].id,
        title: books[idx].title,
        amount,
        note: '',
        startTime: '',
        endTime: ''
      }).catch(console.error);
    }
    renderLiveThreadTagBar();
    showLiveThreadAutoNotice(`✅ 오늘 독서 기록(${amount}) 자동 추가됨`);
  }
}

function autoLinkLogToLiveThread({ domain, itemId, tagKey, tagLabel, date, text, fromLogId }) {
  if (!db || !domain || !itemId) return;
  const cleanText = String(text || '').trim();
  if (!cleanText) return;

  const { date: nowDate, time: nowTime, ts } = getMingleNowDateTime();
  const docId = getLiveThreadDocId(domain, itemId, 'all');
  const existing = getLiveThreadComments(domain, itemId, 'all');
  if (fromLogId && existing.some(c => String(c.fromLogId || '') === String(fromLogId))) return;

  const newComment = {
    id: `lt_${ts}_${Math.floor(Math.random() * 1000)}`,
    text: cleanText,
    marker: '',
    tagKey: String(tagKey || ''),
    epLabel: String(tagLabel || ''),
    date: date || nowDate,
    time: nowTime,
    createdAt: ts,
    fromLogId: fromLogId ? String(fromLogId) : ''
  };
  const nextComments = [newComment, ...existing];
  const nextDoc = {
    domain,
    itemId: String(itemId),
    scopeKey: 'all',
    updatedAt: ts,
    comments: nextComments
  };

  window.mingleLiveThreadsCache[docId] = { id: docId, ...nextDoc };
  if (domain === 'book' && typeof renderBookShelf === 'function') renderBookShelf();
  if (domain === 'media' && typeof renderMediaShelf === 'function') renderMediaShelf();
  syncLiveThreadCountsInOpenModals();
  db.collection('mingle_live_threads').doc(docId).set(nextDoc, { merge: true }).catch(console.error);
}

function closeLiveThreadModal() {
  window.activeLiveThreadCtx = null;
  liveThreadEditingId = null;
  liveThreadShiftHeld = false;
  document.getElementById('modalLiveThread')?.classList.add('hidden');
  syncLiveThreadCountsInOpenModals();

  if (window._mlAutoRefreshMediaViewId) {
    const refreshId = window._mlAutoRefreshMediaViewId;
    window._mlAutoRefreshMediaViewId = null;
    const mModal = document.getElementById('modalMediaViewOnly');
    if (mModal && !mModal.classList.contains('hidden') && typeof openMediaViewModal === 'function') {
      openMediaViewModal(refreshId);
    }
  }
  if (window._mlAutoRefreshBookViewId) {
    const refreshId = window._mlAutoRefreshBookViewId;
    window._mlAutoRefreshBookViewId = null;
    const bModal = document.getElementById('modalBookViewOnly');
    if (bModal && !bModal.classList.contains('hidden') && typeof openBookViewModal === 'function') {
      openBookViewModal(refreshId);
    }
  }
}

function renderLiveThreadModalComments() {
  const ctx = window.activeLiveThreadCtx;
  const listEl = document.getElementById('liveThreadCommentsList');
  const badgeEl = document.getElementById('liveThreadCountBadge');
  if (!ctx || !listEl) return;

  const allComments = getItemMergedLiveThreadComments(ctx.domain, ctx.itemId);
  if (badgeEl) badgeEl.innerText = `${allComments.length}`;

  const comments = allComments.filter(c => commentMatchesLiveThreadFilter(c, ctx));

  if (comments.length === 0) {
    const emptyMsg = (ctx.filterActive && ctx.selectedTagLabel)
      ? `[${escapeBookHtml(ctx.selectedTagLabel)}] 불판 댓글이 아직 없어요 🔥`
      : '아직 달린 불판 댓글이 없어요 🔥';
    listEl.innerHTML = `
      <div class="text-center text-stone-400 text-xs py-10 space-y-1">
        <p>${emptyMsg}</p>
        <p class="text-[10px]">위 입력창에 적고 Enter를 누르면 바로 등록돼요!</p>
      </div>
    `;
    return;
  }

  const isBook = ctx.markerType === 'book';
  const choices = getLiveThreadTagChoices(ctx);

  listEl.innerHTML = comments.map(c => {
    const cid = escapeBookJs(c.id);
    if (liveThreadEditingId === c.id) {
      const curTagVal = c._resolvedTagKey || c.tagKey || c._resolvedLabel || '';
      const hasCurInChoices = choices.some(ch => ch.key === curTagVal || ch.label === (c._resolvedLabel || ''));
      const tagSelectHtml = (choices.length > 0 || (c._resolvedLabel && !isBook)) ? `
        <select id="ltEditTag_${escapeBookHtml(c.id)}" class="bg-white border border-orange-300 rounded-lg px-2 py-0.5 text-[10px] font-bold text-stone-700 max-w-[160px]">
          <option value="">태그 없음</option>
          ${choices.map(ch => `<option value="${escapeBookHtml(ch.key)}" ${ch.key === curTagVal || ch.label === c._resolvedLabel ? 'selected' : ''}>${escapeBookHtml(ch.label)}</option>`).join('')}
          ${!hasCurInChoices && c._resolvedLabel ? `<option value="${escapeBookHtml(curTagVal || c._resolvedLabel)}" selected>${escapeBookHtml(c._resolvedLabel)}</option>` : ''}
        </select>
      ` : '';

      return `
        <div class="bg-orange-50 border border-orange-300 rounded-xl p-2.5 space-y-1.5 text-xs">
          <div class="flex items-center gap-1.5 flex-wrap">
            ${tagSelectHtml}
            ${isBook ? `<input type="text" id="ltEditMarker_${escapeBookHtml(c.id)}" value="${escapeBookHtml(c.marker || '')}" onblur="formatLiveThreadMarkerInput(this, 'book', '${escapeBookJs(ctx.format || '종이책')}')" placeholder="🔖 위치(선택)" class="w-24 bg-white border border-orange-300 rounded-lg px-2 py-0.5 text-[10px] font-mono">` : ''}
          </div>
          <textarea id="ltEditText_${escapeBookHtml(c.id)}" rows="2" oninput="autoResizeLiveThreadTextarea(this)" class="w-full bg-white border border-orange-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 resize-none focus:outline-none">${escapeBookHtml(c.text || '')}</textarea>
          <div class="flex justify-end gap-1.5">
            <button type="button" onclick="cancelEditLiveThreadComment()" class="px-2.5 py-1 rounded-lg bg-white border border-stone-200 text-stone-500 text-[10px] font-bold">취소</button>
            <button type="button" onclick="saveEditLiveThreadComment('${cid}')" class="px-2.5 py-1 rounded-lg bg-stone-800 text-white text-[10px] font-bold">저장</button>
          </div>
        </div>
      `;
    }

    const labelBadge = c._resolvedLabel
      ? `<span class="${isBook ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-indigo-50 text-indigo-800 border-indigo-200'} border px-1.5 py-0.2 rounded font-bold text-[9px] shrink-0">${escapeBookHtml(c._resolvedLabel)}</span>`
      : '';
    const markerBadge = c.marker
      ? `<span class="bg-orange-50 text-orange-800 border border-orange-200 px-1.5 py-0.2 rounded font-mono font-bold text-[9px] shrink-0">${isBook ? '🔖' : '⏱️'} ${escapeBookHtml(c.marker)}</span>`
      : '';

    return `
      <div class="bg-white border border-stone-200/80 rounded-xl px-3 py-2.5 shadow-2xs space-y-1">
        <div class="flex items-center justify-between gap-2 text-[10px]">
          <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span class="font-mono font-bold text-stone-400 shrink-0">${escapeBookHtml(formatLiveThreadClock(c))}</span>
            ${labelBadge}
            ${markerBadge}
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
  if (Date.now() - liveThreadLastSubmitTs < 150) return;

  const isBook = ctx.markerType === 'book';
  const markerEl = isBook ? document.getElementById('liveThreadMarkerInput') : null;
  const textEl = document.getElementById('liveThreadTextInput');
  if (markerEl && markerEl.value.trim()) {
    formatLiveThreadMarkerInput(markerEl, 'book', ctx.format || '종이책');
  }

  const marker = markerEl ? markerEl.value.trim() : '';
  const text = textEl ? textEl.value.trim() : '';
  if (!text) {
    if (textEl) {
      textEl.value = '';
      textEl.style.height = 'auto';
      textEl.focus();
    }
    return;
  }

  liveThreadLastSubmitTs = Date.now();
  const { date, time, ts } = getMingleNowDateTime();
  const docId = getLiveThreadDocId(ctx.domain, ctx.itemId, 'all');
  const existing = getLiveThreadComments(ctx.domain, ctx.itemId, 'all');
  const newComment = {
    id: `lt_${ts}_${Math.floor(Math.random() * 1000)}`,
    text,
    marker,
    tagKey: ctx.selectedTag || '',
    epLabel: ctx.selectedTagLabel || '',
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
    scopeKey: 'all',
    updatedAt: ts,
    comments: nextComments
  };
  window.mingleLiveThreadsCache[docId] = { id: docId, ...nextDoc };
  renderLiveThreadModalComments();
  syncLiveThreadCountsInOpenModals();
  if (ctx.domain === 'book' && typeof renderBookShelf === 'function') renderBookShelf();
  if (ctx.domain === 'media' && typeof renderMediaShelf === 'function') renderMediaShelf();

  db.collection('mingle_live_threads').doc(docId).set(nextDoc, { merge: true }).catch(console.error);

  // 🔄 불판 → 회차/독서 기록 자동 연동
  autoLinkLiveThreadToLog({
    domain: ctx.domain,
    itemId: ctx.itemId,
    date,
    tagKey: ctx.selectedTag || '',
    tagLabel: ctx.selectedTagLabel || '',
    marker
  });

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

  const isBook = ctx.markerType === 'book';
  const textEl = document.getElementById(`ltEditText_${commentId}`);
  const markerEl = isBook ? document.getElementById(`ltEditMarker_${commentId}`) : null;
  const tagEl = document.getElementById(`ltEditTag_${commentId}`);
  if (markerEl && markerEl.value.trim()) {
    formatLiveThreadMarkerInput(markerEl, 'book', ctx.format || '종이책');
  }

  const nextText = textEl ? textEl.value.trim() : '';
  if (!nextText) {
    alert('댓글 내용을 입력해주세요!');
    textEl?.focus();
    return;
  }

  const mergedTarget = getItemMergedLiveThreadComments(ctx.domain, ctx.itemId)
    .find(c => String(c.id) === String(commentId));
  if (!mergedTarget || !mergedTarget._docId) return;

  const targetDocId = mergedTarget._docId;
  const targetDoc = window.mingleLiveThreadsCache[targetDocId];
  if (!targetDoc || !Array.isArray(targetDoc.comments)) return;

  const nextComments = [...targetDoc.comments];
  const idx = nextComments.findIndex(c => String(c.id) === String(commentId));
  if (idx === -1) return;

  const updated = { ...nextComments[idx], text: nextText, updatedAt: Date.now() };
  if (isBook && markerEl) updated.marker = markerEl.value.trim();
  if (tagEl) {
    const selectedOpt = tagEl.options[tagEl.selectedIndex];
    updated.tagKey = tagEl.value || '';
    updated.epLabel = (tagEl.value && selectedOpt) ? selectedOpt.textContent.trim() : '';
  }

  nextComments[idx] = updated;
  liveThreadEditingId = null;
  targetDoc.comments = nextComments;

  renderLiveThreadModalComments();
  syncLiveThreadCountsInOpenModals();
  db.collection('mingle_live_threads').doc(targetDocId).set({
    domain: targetDoc.domain,
    itemId: String(targetDoc.itemId),
    scopeKey: String(targetDoc.scopeKey || 'all'),
    updatedAt: Date.now(),
    comments: nextComments
  }, { merge: true }).catch(console.error);
}

function deleteLiveThreadComment(commentId) {
  const ctx = window.activeLiveThreadCtx;
  if (!ctx || !db) return;
  if (!confirm('이 불판 댓글을 삭제할까요?')) return;

  const mergedTarget = getItemMergedLiveThreadComments(ctx.domain, ctx.itemId)
    .find(c => String(c.id) === String(commentId));
  if (!mergedTarget || !mergedTarget._docId) return;

  const targetDocId = mergedTarget._docId;
  const targetDoc = window.mingleLiveThreadsCache[targetDocId];
  if (!targetDoc || !Array.isArray(targetDoc.comments)) return;

  const nextComments = targetDoc.comments.filter(c => String(c.id) !== String(commentId));
  if (nextComments.length === 0) {
    delete window.mingleLiveThreadsCache[targetDocId];
    renderLiveThreadTagBar();
    renderLiveThreadModalComments();
    syncLiveThreadCountsInOpenModals();
    if (ctx.domain === 'book' && typeof renderBookShelf === 'function') renderBookShelf();
    if (ctx.domain === 'media' && typeof renderMediaShelf === 'function') renderMediaShelf();
    db.collection('mingle_live_threads').doc(targetDocId).delete().catch(console.error);
  } else {
    targetDoc.comments = nextComments;
    renderLiveThreadTagBar();
    renderLiveThreadModalComments();
    syncLiveThreadCountsInOpenModals();
    if (ctx.domain === 'book' && typeof renderBookShelf === 'function') renderBookShelf();
    if (ctx.domain === 'media' && typeof renderMediaShelf === 'function') renderMediaShelf();
    db.collection('mingle_live_threads').doc(targetDocId).set({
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
    b.title, b.author, b.publisher, b.category, b.serialStatus, b.format, b.source,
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
  syncBookCategoryFilterBar(true);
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
  syncBookCategoryFilterBar(false);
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

  // 📊 상단 미니 통계: 웹소설 제외 설정 반영 (목록 필터와는 별개)
  const webNovelCount = books.filter(b => isWebNovelBook(b)).length;
  const statsPool = window.mingleBookExcludeWebNovel ? books.filter(b => !isWebNovelBook(b)) : books;
  const thisYear = currentDate.slice(0, 4);
  const thisMonth = currentDate.slice(0, 7);
  const completedThisYear = statsPool.filter(b => b.status === 'completed' && Boolean(b.endDate && String(b.endDate).startsWith(thisYear))).length;
  const completedThisMonth = statsPool.filter(b => b.status === 'completed' && Boolean(b.endDate && String(b.endDate).startsWith(thisMonth))).length;

  const ratedBooks = statsPool.filter(b => (b.status === 'completed' || b.status === 'stopped') && parseFloat(b.rating) > 0);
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

  // 웹소설이 1권 이상 있거나 제외가 해제된 경우에만 얇은 토글 칩 표시 (깔끔함 유지)
  const statsGrid = elYear ? elYear.closest('.grid') : null;
  if (statsGrid && statsGrid.parentElement) {
    let toggleWrap = document.getElementById('bookMiniStatsExcludeWrap');
    if (!toggleWrap) {
      toggleWrap = document.createElement('div');
      toggleWrap.id = 'bookMiniStatsExcludeWrap';
      statsGrid.parentElement.insertBefore(toggleWrap, statsGrid.nextSibling);
    }
    if (webNovelCount > 0 || !window.mingleBookExcludeWebNovel) {
      toggleWrap.className = 'flex justify-end mt-1 px-0.5';
      toggleWrap.innerHTML = `
        <button type="button" onclick="toggleBookExcludeWebNovel()" class="text-[9px] font-bold px-2 py-0.5 rounded-full border transition ${window.mingleBookExcludeWebNovel ? 'bg-stone-50 text-stone-500 border-stone-200 hover:bg-emerald-50 hover:text-emerald-800' : 'bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100'}">
          ${window.mingleBookExcludeWebNovel ? '통계: 웹소설 제외 · 포함하기' : '통계: 웹소설 포함 · 제외하기'}
        </button>
      `;
    } else {
      toggleWrap.className = 'hidden';
      toggleWrap.innerHTML = '';
    }
  }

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
    const serialBadge = isWebNovelBook(b) ? getBookSerialStatusBadgeHtml(b.serialStatus, 'xs') : '';
    const liveTotal = getItemTotalLiveThreadCount('book', b.id);
    const liveBadge = liveTotal > 0
      ? `<span class="text-[10px] bg-orange-50 border border-orange-200 px-1 py-0.2 rounded leading-none shrink-0" title="불판 기록 있음">🔥</span>`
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
            : `<span class="text-lg">${isWebNovelBook(b) ? '📕' : '📖'}</span>`}
        </div>
        <div class="flex-1 min-w-0 flex flex-col justify-between gap-1">
          <div class="flex items-center justify-between gap-1">
            <h4 class="font-bold text-xs text-stone-800 truncate">${escapeBookHtml(b.title)}</h4>
            <div class="flex items-center gap-1 shrink-0">${liveBadge}${statusBadges[b.status] || statusBadges.reading}</div>
          </div>
          <div class="flex items-center gap-1 flex-wrap text-[10px] text-stone-500">
            ${b.category ? `<span class="${isWebNovelBook(b) ? 'bg-sky-50 text-sky-800' : 'bg-stone-100'} px-1.5 py-0.2 rounded font-medium">${escapeBookHtml(b.category)}</span>` : ''}
            ${serialBadge}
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
                : (b.totalPage && progressPct === 0 ? `<span class="text-stone-400 font-mono">총 ${escapeBookHtml(b.totalPage)}${isWebNovelBook(b) ? '화' : 'p'}</span>` : '')}
            </span>
            ${latestLog
              ? `<span class="text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded font-semibold truncate max-w-[115px]">최근: ${escapeBookHtml(latestLog.amount || '독서')}</span>`
              : (isFinished && b.totalPage ? `<span class="text-stone-400 font-mono">${escapeBookHtml(b.totalPage)}${isWebNovelBook(b) ? '화' : 'p'}</span>` : '')}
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
function formatBookRangeAmount(startVal, endVal, format, category = '') {
  const s = formatBookPositionUnit(startVal, format, category);
  const e = formatBookPositionUnit(endVal, format, category);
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

  const isWebNovel = isWebNovelBook(b);
  const serialBadge = isWebNovel ? getBookSerialStatusBadgeHtml(b.serialStatus, 'sm') : '';
  const totalLiveCnt = getItemTotalLiveThreadCount('book', b.id);

  const logs = b.history || [];
  const logsHtml = logs.length > 0 ? logs.map((l, idx) => {
    const scopeKey = l.id ? String(l.id) : '';
    const hasLogThread = scopeKey ? doesScopeHaveLiveThread('book', b.id, scopeKey, '') : false;
    return `
      <div class="p-2.5 bg-white rounded-xl border border-emerald-100/80 space-y-1">
        <div class="flex items-center justify-between gap-1 text-[10px]">
          <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span class="font-mono text-stone-400">${escapeBookHtml(l.date || '')}</span>
            <span class="font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded">${escapeBookHtml(l.amount || '독서')}</span>
            ${l.timeRange ? `<span class="text-stone-400 font-mono">⏱️ ${escapeBookHtml(l.timeRange)}</span>` : ''}
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-lt-scope-domain="book" data-lt-scope-item="${escapeBookHtml(b.id)}" data-lt-scope-key="${escapeBookHtml(scopeKey)}" data-lt-scope-ep="" onclick="openBookLiveThreadForLog('${escapeBookJs(b.id)}', ${idx})" class="${hasLogThread ? 'bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200' : 'bg-stone-50 hover:bg-orange-50 text-stone-400 hover:text-orange-700 border border-stone-200 hover:border-orange-200'} px-1.5 py-0.5 rounded-md text-[9px] font-bold transition">
              ${hasLogThread ? '🔥 불판' : '불판'}
            </button>
            <button type="button" onclick="deleteBookReadingLog('${escapeBookJs(b.id)}', ${idx})" class="text-stone-300 hover:text-rose-500 text-xs px-0.5">✕</button>
          </div>
        </div>
        ${l.note ? `<p class="text-[11px] text-stone-700 leading-relaxed whitespace-pre-wrap">${escapeBookHtml(l.note)}</p>` : ''}
      </div>
    `;
  }).join('') : '<p class="text-[11px] text-stone-400 py-3 text-center">아직 기록된 독서 진도가 없어요 📖</p>';

  const quotesHtml = (Array.isArray(b.quotes) && b.quotes.length > 0) ? b.quotes.map(q => {
    const pos = formatBookPositionUnit(q.page, b.format || '종이책', b.category || '');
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
  const bookCat = b.category || '';
  const isPercentType = !isWebNovel && (bookFmt === '전자책' || bookFmt === '오디오북');
  const unitLabel = isWebNovel ? '📕 읽은 화수:' : (isPercentType ? '📱 진행률(%):' : '📖 읽은 쪽수:');
  const startPh = isWebNovel ? '1화' : (isPercentType ? '15%' : 'p.12');
  const endPh = isWebNovel ? '15화' : (isPercentType ? '42%' : 'p.45');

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
          ${coverSrc ? `<img src="${escapeBookHtml(coverSrc)}" referrerpolicy="no-referrer" data-orig-src="${escapeBookHtml(coverSrc)}" class="w-full h-full object-cover" onerror="handleCoverImgError(this)">` : `<span class="text-2xl">${isWebNovel ? '📕' : '📖'}</span>`}
        </div>
        <div class="flex-1 space-y-1.5 min-w-0">
          <div class="flex flex-wrap gap-1">
            ${statusBadges[b.status] || statusBadges.reading}
            ${serialBadge}
            ${b.format ? `<span class="bg-teal-50 text-teal-800 border border-teal-200 text-[10px] px-1.5 py-0.5 rounded font-bold">${escapeBookHtml(b.format)}</span>` : ''}
            ${b.source ? `<span class="bg-amber-50 text-amber-800 border border-amber-200 text-[10px] px-1.5 py-0.5 rounded font-medium">${escapeBookHtml(b.source)}</span>` : ''}
            ${parseInt(b.reread, 10) >= 2 ? `<span class="bg-purple-50 text-purple-700 border border-purple-200 text-[10px] px-1.5 py-0.5 rounded font-bold">🔁${b.reread}회독</span>` : ''}
          </div>
          <h4 class="font-bold text-sm text-stone-800 leading-snug break-words">${escapeBookHtml(b.title)}</h4>
          <div class="flex items-center gap-1 flex-wrap text-[10px] text-stone-500">
            ${b.category ? `<span class="${isWebNovel ? 'bg-sky-50 text-sky-800' : 'bg-stone-100'} px-1.5 py-0.5 rounded font-medium">${escapeBookHtml(b.category)}</span>` : ''}
            ${authorPubText ? `<span class="font-medium text-stone-600">${escapeBookHtml(authorPubText)}</span>` : ''}
            ${b.totalPage ? `<span class="text-stone-400 font-mono">(${escapeBookHtml(b.totalPage)}${isWebNovel ? '화' : 'p'})</span>` : ''}
          </div>
          ${ratingVal > 0 ? `<div class="text-[11px] text-amber-500 font-bold">${getRatingStars(ratingVal)} <span class="text-stone-400">${ratingVal.toFixed(1)}</span></div>` : ''}
          ${(b.startDate || b.endDate) ? `<div class="text-[10px] text-stone-400 font-mono">📅 ${escapeBookHtml(b.startDate || '')}${b.endDate ? ' ~ ' + escapeBookHtml(b.endDate) : ''}</div>` : ''}
        </div>
      </div>

      <!-- 🔥 통합 나홀로 불판 버튼 (숫자 숨김) -->
      <button type="button" onclick="openBookLiveThreadAll('${escapeBookJs(b.id)}')" class="w-full py-2 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-800 flex items-center justify-between text-[11px] font-bold transition shadow-2xs">
        <span>🔥 이 책의 나홀로 불판</span>
        <span data-lt-main-domain="book" data-lt-main-item="${escapeBookHtml(b.id)}" class="text-[10px] bg-white text-orange-700 border border-orange-200 px-2 py-0.5 rounded-full">${totalLiveCnt > 0 ? '열기 ▸' : '시작하기'}</span>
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
            <span>${unitLabel}</span>
            <input type="text" inputmode="decimal" id="bookLogStartAmt" placeholder="${startPh}" onblur="this.value = formatBookPositionUnit(this.value, '${escapeBookJs(bookFmt)}', '${escapeBookJs(bookCat)}')" class="w-16 bg-white border border-emerald-200/80 rounded-lg px-1.5 py-1 text-center font-mono text-[11px] text-stone-800">
            <span>~</span>
            <input type="text" inputmode="decimal" id="bookLogEndAmt" placeholder="${endPh}" onblur="this.value = formatBookPositionUnit(this.value, '${escapeBookJs(bookFmt)}', '${escapeBookJs(bookCat)}')" class="w-16 bg-white border border-emerald-200/80 rounded-lg px-1.5 py-1 text-center font-mono text-[11px] text-stone-800">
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
  const amount = formatBookRangeAmount(startAmt, endAmt, books[idx].format || '종이책', books[idx].category || '');
  const startTime = document.getElementById('bookLogStartTime').value.trim();
  const endTime = document.getElementById('bookLogEndTime').value.trim();
  const note = document.getElementById('bookLogNote').value.trim();

  if (!amount && !note) {
    alert('읽은 분량이나 메모를 입력해주세요!');
    return;
  }

  const timeRange = (startTime && endTime) ? `${startTime}~${endTime}` : '';
  const logId = 'log_' + Date.now();
  const finalAmount = amount || '독서';
  const newLog = { id: logId, date: logDate, amount: finalAmount, timeRange, note };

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
    amount: finalAmount,
    note,
    startTime,
    endTime
  });

  // 🔄 독서 기록 메모 → 통합 불판 자동 추가
  if (note && typeof autoLinkLogToLiveThread === 'function') {
    const label = [finalAmount, logDate ? String(logDate).slice(5).replace('-', '.') : ''].filter(Boolean).join(' · ');
    autoLinkLogToLiveThread({
      domain: 'book',
      itemId: String(books[idx].id),
      tagKey: logId,
      tagLabel: label,
      date: logDate,
      text: note,
      fromLogId: logId
    });
  }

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
  injectBookCategoryManageButton();
  injectBookSerialStatusField();
  initBookTagsPickerUI();

  document.getElementById('bookEditId').value = '';
  document.getElementById('bookModalTitle').innerHTML = '<span>📚</span> 새 도서 등록';
  document.getElementById('bookModalDeleteBtn')?.classList.add('hidden');

  document.getElementById('bookInputTitle').value = '';
  document.getElementById('bookInputAuthor').value = '';
  if (document.getElementById('bookInputPublisher')) document.getElementById('bookInputPublisher').value = '';
  document.getElementById('bookCoverUrl').value = '';
  previewBookCoverFromUrl('');

  syncBookCategorySelectOptions(getBookCategoriesList()[0] || '소설·문학');
  if (document.getElementById('bookInputSerialStatus')) document.getElementById('bookInputSerialStatus').value = '연재중';
  syncBookSerialStatusVisibility();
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
  injectBookCategoryManageButton();
  injectBookSerialStatusField();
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

  syncBookCategorySelectOptions(b.category || '소설·문학');
  if (document.getElementById('bookInputSerialStatus')) document.getElementById('bookInputSerialStatus').value = b.serialStatus || '';
  syncBookSerialStatusVisibility();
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
  const category = document.getElementById('bookInputCategory')?.value || '';
  const isWebNovel = category === '웹소설';
  const isPercentType = !isWebNovel && (format === '전자책' || format === '오디오북');
  const startPh = isWebNovel ? '1화' : (isPercentType ? '15%' : 'p.12');
  const endPh = isWebNovel ? '15화' : (isPercentType ? '42%' : 'p.45');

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
      <input type="text" inputmode="decimal" value="${escapeBookHtml(startAmt)}" placeholder="${startPh}" onblur="this.value = formatBookPositionUnit(this.value, document.getElementById('bookInputFormat')?.value || '종이책', document.getElementById('bookInputCategory')?.value || '')" class="edit-book-log-start w-14 bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 text-center text-[11px] font-mono font-bold">
      <span class="text-[10px] text-stone-400">~</span>
      <input type="text" inputmode="decimal" value="${escapeBookHtml(endAmt)}" placeholder="${endPh}" onblur="this.value = formatBookPositionUnit(this.value, document.getElementById('bookInputFormat')?.value || '종이책', document.getElementById('bookInputCategory')?.value || '')" class="edit-book-log-end w-14 bg-stone-50 border border-stone-200 rounded px-1.5 py-0.5 text-center text-[11px] font-mono font-bold">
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
  const category = document.getElementById('bookInputCategory')?.value || '';
  const isWebNovel = category === '웹소설';
  const isPercentType = !isWebNovel && (format === '전자책' || format === '오디오북');
  const ph = isWebNovel ? '42화' : (isPercentType ? '42%' : 'p.42');
  const formattedPos = formatBookPositionUnit(pageVal, format, category);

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
  if (!window.mingleBooksLoaded) {
    alert('독서 책장 데이터를 불러오는 중이에요. 잠시 후 다시 시도해주세요!');
    return;
  }

  const titleEl = document.getElementById('bookInputTitle');
  const title = titleEl ? titleEl.value.trim() : '';
  if (!title) {
    alert('도서명을 입력해주세요!');
    return;
  }

  const formatVal = document.getElementById('bookInputFormat')?.value || '전자책';
  const categoryVal = document.getElementById('bookInputCategory')?.value || '소설·문학';
  const serialStatusVal = categoryVal === '웹소설'
    ? (document.getElementById('bookInputSerialStatus')?.value || '')
    : '';

  const history = [];
  document.querySelectorAll('.book-edit-log-row').forEach(row => {
    const id = row.querySelector('.edit-book-log-id')?.value || ('log_' + Date.now());
    const date = row.querySelector('.edit-book-log-date')?.value || currentDate;
    const startAmt = row.querySelector('.edit-book-log-start')?.value.trim() || '';
    const endAmt = row.querySelector('.edit-book-log-end')?.value.trim() || '';
    const amount = formatBookRangeAmount(startAmt, endAmt, formatVal, categoryVal);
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
    const page = formatBookPositionUnit(pageInputs[i].value.trim(), formatVal, categoryVal);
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
    category: categoryVal,
    serialStatus: serialStatusVal,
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
// 4-2. 콘텐츠 보관함 나홀로 불판 연동 (통합 타임라인 · 회차 선택)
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

  const epLabel = String(log.episode || '감상').trim();
  if (typeof openLiveThreadModal === 'function') {
    openLiveThreadModal({
      domain: 'media',
      itemId: String(item.id),
      title: item.title || '콘텐츠',
      subtitle: '📺 통합 작품 불판',
      markerType: 'media',
      selectedTag: epLabel,
      selectedTagLabel: epLabel,
      filterActive: true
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
      title: item.title || '콘텐츠',
      subtitle: '📺 통합 작품 불판',
      markerType: 'media',
      selectedTag: '',
      selectedTagLabel: '',
      filterActive: false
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
      ? `<span class="text-[10px] bg-orange-50 border border-orange-200 px-1 py-0.2 rounded leading-none shrink-0" title="불판 기록 있음">🔥</span>`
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

function injectMediaTotalEpisodesField() {
  if (document.getElementById('mediaTotalEpFieldWrap')) return;
  const chanWrap = document.getElementById('mediaChannelFieldWrap');
  const catSel = document.getElementById('mediaInputCategory');
  const platSel = document.getElementById('mediaInputPlatform');
  const anchor = chanWrap || (catSel && catSel.closest('.grid')) || (platSel && platSel.closest('.grid')) || (catSel && catSel.parentElement);
  if (!anchor || !anchor.parentElement) return;

  const wrap = document.createElement('div');
  wrap.id = 'mediaTotalEpFieldWrap';
  wrap.className = 'space-y-1';
  wrap.innerHTML = `
    <label for="mediaInputTotalEpisodes" class="text-[10px] font-bold text-indigo-700 block">🎬 총 부작 수 <span class="font-normal text-stone-400">(선택 · 입력 시 1화~N화 선택 버튼 생성)</span></label>
    <div class="flex items-center gap-1.5">
      <input type="number" id="mediaInputTotalEpisodes" min="1" max="999" inputmode="numeric" placeholder="예: 12" class="w-28 bg-indigo-50/40 border border-indigo-200/80 rounded-xl px-3 py-1.5 text-xs font-mono font-bold text-stone-800 placeholder:text-stone-300 focus:outline-none focus:border-indigo-400">
      <span class="text-[11px] font-bold text-stone-500">부작 (화)</span>
    </div>
  `;
  if (anchor.nextSibling) anchor.parentElement.insertBefore(wrap, anchor.nextSibling);
  else anchor.parentElement.appendChild(wrap);
}

function openMediaModal(editId = null) {
  const modal = document.getElementById('mediaDetailModal');
  if (!modal) return;

  subscribeMediaMetaSettings();
  injectMediaLinkTools();
  injectMediaChannelField();
  injectMediaTotalEpisodesField();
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
    if (document.getElementById('mediaInputTotalEpisodes')) {
      document.getElementById('mediaInputTotalEpisodes').value = (parseInt(item.totalEpisodes, 10) > 0) ? String(item.totalEpisodes) : '';
    }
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
    if (document.getElementById('mediaInputTotalEpisodes')) document.getElementById('mediaInputTotalEpisodes').value = '';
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

  const rawTotalEp = parseInt(document.getElementById('mediaInputTotalEpisodes')?.value, 10);
  const totalEpisodes = (!isNaN(rawTotalEp) && rawTotalEp > 0) ? Math.min(999, rawTotalEp) : 0;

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
    totalEpisodes,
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

window._mediaQuickLogSelectedEps = [];
window._mediaQuickLogActiveItemId = null;

function getLoggedMediaEpisodeSet(item) {
  const set = new Set();
  if (!item || !Array.isArray(item.logs)) return set;
  item.logs.forEach(l => {
    parseMediaEpisodeNumbers(l?.episode).forEach(n => set.add(n));
  });
  return set;
}

function renderMediaQuickLogEpPicker() {
  const wrap = document.getElementById('mediaQuickLogEpChipsWrap');
  const summaryEl = document.getElementById('mediaQuickLogEpSummary');
  if (!wrap) return;

  const item = (window.mingleMediaList || []).find(m => String(m.id) === String(window._mediaQuickLogActiveItemId));
  const totalEp = parseInt(item?.totalEpisodes, 10) || 0;
  if (totalEp <= 0) return;

  const loggedSet = getLoggedMediaEpisodeSet(item);
  const selectedSet = new Set(window._mediaQuickLogSelectedEps || []);

  let html = '';
  for (let i = 1; i <= totalEp; i++) {
    const isSel = selectedSet.has(i);
    const isLogged = loggedSet.has(i);
    const cls = isSel
      ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
      : (isLogged
        ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
        : 'bg-white text-stone-600 border-stone-200 hover:bg-indigo-50');
    html += `<button type="button" onclick="toggleMediaQuickLogEp(${i})" class="px-2 py-1 rounded-lg border text-[10px] font-bold font-mono transition ${cls}">${isLogged && !isSel ? '✓' : ''}${i}화</button>`;
  }
  wrap.innerHTML = html;

  if (summaryEl) {
    const formatted = formatSelectedEpisodeNumbers(window._mediaQuickLogSelectedEps);
    summaryEl.innerText = formatted ? `선택: ${formatted}` : '여러 화 동시 선택 가능 (✓=기록됨)';
  }
}

function toggleMediaQuickLogEp(epNum) {
  const arr = [...(window._mediaQuickLogSelectedEps || [])];
  const idx = arr.indexOf(epNum);
  if (idx > -1) arr.splice(idx, 1);
  else arr.push(epNum);
  arr.sort((a, b) => a - b);
  window._mediaQuickLogSelectedEps = arr;

  const epInp = document.getElementById('mediaLogEpisode');
  if (epInp) epInp.value = formatSelectedEpisodeNumbers(arr);
  renderMediaQuickLogEpPicker();
}

function clearMediaQuickLogEps() {
  window._mediaQuickLogSelectedEps = [];
  const epInp = document.getElementById('mediaLogEpisode');
  if (epInp) epInp.value = '';
  renderMediaQuickLogEpPicker();
}

function openMediaViewModal(id) {
  const item = (window.mingleMediaList || []).find(m => String(m.id) === String(id));
  if (!item) return;

  subscribeMediaMetaSettings();
  window._mediaQuickLogLastAuthor = '';
  window._mediaQuickLogSelectedEps = [];
  window._mediaQuickLogActiveItemId = String(item.id);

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

  const totalEp = parseInt(item.totalEpisodes, 10) || 0;
  const rewatchTag = item.rewatch === 'ongoing'
    ? `<span class="bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded text-[10px] font-bold">🔄 상시 시청</span>`
    : (parseInt(item.rewatch, 10) >= 2
      ? `<span class="bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded text-[10px] font-bold">🔁${parseInt(item.rewatch, 10)}회차</span>`
      : '');
  const totalEpTag = totalEp > 0
    ? `<span class="bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded text-[10px] font-bold font-mono">${totalEp}부작</span>`
    : '';

  const totalLiveCnt = typeof getItemTotalLiveThreadCount === 'function' ? getItemTotalLiveThreadCount('media', item.id) : 0;

  const logs = item.logs || [];
  const logsHtml = logs.length > 0 ? logs.map((l, idx) => {
    const scopeKey = l.id ? String(l.id) : '';
    const epLabel = String(l.episode || '감상').trim();
    const hasLogThread = typeof doesScopeHaveLiveThread === 'function'
      ? doesScopeHaveLiveThread('media', item.id, scopeKey, epLabel)
      : false;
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
            <button type="button" data-lt-scope-domain="media" data-lt-scope-item="${escapeMediaHtml(item.id)}" data-lt-scope-key="${escapeMediaHtml(scopeKey)}" data-lt-scope-ep="${escapeMediaHtml(epLabel)}" onclick="openMediaLiveThreadForLog('${escapeMediaJs(item.id)}', ${idx})" class="${hasLogThread ? 'bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200' : 'bg-stone-50 hover:bg-orange-50 text-stone-400 hover:text-orange-700 border border-stone-200 hover:border-orange-200'} px-1.5 py-0.5 rounded-md text-[9px] font-bold transition">
              ${hasLogThread ? '🔥 불판' : '불판'}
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
            ${totalEpTag}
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
            ${totalEpTag}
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

      <!-- 🔥 통합 나홀로 불판 버튼 (숫자 숨김) -->
      <button type="button" onclick="openMediaLiveThreadAll('${escapeMediaJs(item.id)}')" class="w-full py-2 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-800 flex items-center justify-between text-[11px] font-bold transition shadow-2xs">
        <span>🔥 이 작품의 나홀로 불판</span>
        <span data-lt-main-domain="media" data-lt-main-item="${escapeMediaHtml(item.id)}" class="text-[10px] bg-white text-orange-700 border border-orange-200 px-2 py-0.5 rounded-full">${totalLiveCnt > 0 ? '열기 ▸' : '시작하기'}</span>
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
          ${totalEp > 0 ? `
            <div class="space-y-1.5 bg-white/80 border border-indigo-100 rounded-lg p-2">
              <div class="flex items-center justify-between gap-2 text-[10px]">
                <span id="mediaQuickLogEpSummary" class="font-bold text-indigo-800 truncate">여러 화 동시 선택 가능 (✓=기록됨)</span>
                <button type="button" onclick="clearMediaQuickLogEps()" class="text-[9px] text-stone-400 hover:text-rose-500 font-bold shrink-0">선택 해제</button>
              </div>
              <div id="mediaQuickLogEpChipsWrap" class="flex flex-wrap gap-1 max-h-28 overflow-y-auto"></div>
            </div>
          ` : ''}
          <div class="grid grid-cols-2 gap-1.5">
            <input type="date" id="mediaLogDate" value="${currentDate}" class="bg-white border border-indigo-200/80 rounded-lg px-2 py-1 text-[11px]">
            <input type="text" id="mediaLogEpisode" placeholder="${totalEp > 0 ? '위 화수 선택 또는 직접 입력' : '회차/영상 제목 (예: 731화)'}" class="bg-white border border-indigo-200/80 rounded-lg px-2 py-1 text-[11px]">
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
  if (totalEp > 0) renderMediaQuickLogEpPicker();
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
  const typedEp = document.getElementById('mediaLogEpisode').value.trim();
  const selectedEpText = formatSelectedEpisodeNumbers(window._mediaQuickLogSelectedEps);
  const episode = typedEp || selectedEpText;
  const epNums = parseMediaEpisodeNumbers(episode);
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
  const finalEpisode = episode || '감상';
  const newLog = {
    id: logId,
    date: logDate,
    episode: finalEpisode,
    epNums,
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

  window._mediaQuickLogSelectedEps = [];
  saveMediaListToFirebase(items);

  await syncActivityAcrossApp({
    logId,
    date: logDate,
    category: 'media',
    itemId: items[idx].id,
    title: items[idx].title,
    amount: finalEpisode,
    note,
    startTime,
    endTime
  });

  // 🔄 회차 기록 메모 → 통합 불판 자동 추가
  if (note && typeof autoLinkLogToLiveThread === 'function') {
    autoLinkLogToLiveThread({
      domain: 'media',
      itemId: String(items[idx].id),
      tagKey: episode ? finalEpisode : '',
      tagLabel: episode ? finalEpisode : '',
      date: logDate,
      text: note,
      fromLogId: logId
    });
  }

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
  const allRawList = isBook ? getBooksMaster() : (window.mingleMediaList || []);
  const excludedWnCount = (isBook && window.mingleBookExcludeWebNovel)
    ? allRawList.filter(item => isWebNovelBook(item)).length
    : 0;
  const rawList = (isBook && window.mingleBookExcludeWebNovel)
    ? allRawList.filter(item => !isWebNovelBook(item))
    : allRawList;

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
      <button type="button" id="btnExportAnnualFeed" onclick="openRecapStudioModal('year')" class="${isBook ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border-indigo-200'} border px-2 py-1 rounded-lg text-[10px] font-bold transition">
        📸 이미지 저장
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
    headerActionHtml = `
      <button type="button" onclick="openRecapStudioModal('month')" class="${isBook ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border-indigo-200'} border px-2 py-1 rounded-lg text-[10px] font-bold transition">
        📸 이미지 저장
      </button>
    `;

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
      ${isBook ? `
        <div class="flex items-center justify-between bg-stone-50 border border-stone-200/70 rounded-xl px-2.5 py-1.5 text-[10px]">
          <span class="text-stone-500 font-bold">📕 웹소설 집계 ${window.mingleBookExcludeWebNovel ? `<span class="text-stone-400 font-normal">(제외${excludedWnCount > 0 ? ` · ${excludedWnCount}권` : ''})</span>` : `<span class="text-sky-700">(포함)</span>`}</span>
          <button type="button" onclick="toggleBookExcludeWebNovel()" class="px-2 py-0.5 rounded-lg border font-bold transition ${window.mingleBookExcludeWebNovel ? 'bg-white text-stone-600 border-stone-200 hover:bg-emerald-50 hover:text-emerald-800' : 'bg-sky-100 text-sky-900 border-sky-200'}">
            ${window.mingleBookExcludeWebNovel ? '포함하기' : '제외하기'}
          </button>
        </div>
      ` : ''}
      ${bodyHtml}
    </div>
  `;
}

// 📸 결산 이미지 스튜디오 (연간·월별 · 4:5/9:16/1:1 · 5종 스타일 · 표지 대표색 자동 추출)
const RECAP_FONT_BASE = 'Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const RECAP_RATIO_SPECS = {
  '4:5': { key: '4:5', w: 1080, h: 1350, label: '4:5 피드' },
  '9:16': { key: '9:16', w: 1080, h: 1920, label: '9:16 스토리' },
  '1:1': { key: '1:1', w: 1080, h: 1080, label: '1:1 정사각' }
};
const RECAP_CAT_PASTELS = {
  '소설·문학': '#88B39C',
  '에세이·시': '#E5BE7B',
  '인문·사회': '#D9999B',
  '자기계발': '#89ADC9',
  '경제·경영': '#A3B584',
  '과학·IT': '#7FA9B2',
  '만화·그래픽': '#B4A0CA',
  '드라마': '#8E9AD8',
  '영화': '#D89BA9',
  '예능': '#E6C077',
  '애니': '#7FB8A8',
  '유튜브': '#DB8D89'
};
const RECAP_FALLBACK_PASTELS = ['#A3BEAA', '#E2C799', '#CFA0A4', '#97B1C8', '#B7A6CE', '#94B8B0', '#D9A78C', '#7F9FB2'];
const RECAP_CHART_COLORS = ['#059669', '#EAB308', '#E17B8B', '#3B82F6', '#8B5CF6', '#94A3B8'];
const RECAP_CHART_COLORS_MEDIA = ['#4F46E5', '#EC4899', '#F59E0B', '#0EA5E9', '#10B981', '#94A3B8'];

window._annualGeneratedImages = [];
window._recapImgCache = window._recapImgCache || {};
window._recapColorCache = window._recapColorCache || {};
window._recapStudioState = window._recapStudioState || {
  domain: 'book',
  scope: 'year',
  year: '',
  month: 1,
  ratio: '4:5',
  styles: { card: true, bar: true, shelf: true, collage: true, poster: true }
};

function escapeRecapHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hashRecapSeed(str) {
  const s = String(str || 'mingle');
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function loadCorsSafeImageForCanvas(url) {
  return new Promise(resolve => {
    if (!url) {
      resolve(null);
      return;
    }
    if (window._recapImgCache[url]) {
      resolve(window._recapImgCache[url]);
      return;
    }
    const saveAndResolve = (img) => {
      if (img && img.naturalWidth > 0) {
        window._recapImgCache[url] = img;
        resolve(img);
      } else {
        resolve(null);
      }
    };
    const isDataUrl = String(url).startsWith('data:');
    const origForProxy = (typeof unwrapProxyUrl === 'function') ? unwrapProxyUrl(url) : url;

    const tryLoad = (src, isProxy) => {
      const img = new Image();
      if (!isDataUrl) img.crossOrigin = 'anonymous';
      const timer = setTimeout(() => {
        img.onload = null;
        img.onerror = null;
        if (!isProxy && !isDataUrl) {
          tryLoad(`https://wsrv.nl/?url=${encodeURIComponent(origForProxy)}&w=600&output=jpg`, true);
        } else {
          resolve(null);
        }
      }, 4500);

      img.onload = () => {
        clearTimeout(timer);
        saveAndResolve(img);
      };
      img.onerror = () => {
        clearTimeout(timer);
        if (!isProxy && !isDataUrl) {
          tryLoad(`https://wsrv.nl/?url=${encodeURIComponent(origForProxy)}&w=600&output=jpg`, true);
        } else {
          resolve(null);
        }
      };
      img.src = src;
    };
    tryLoad(url, false);
  });
}

function hexToRgbTuple(hex) {
  const clean = String(hex || '#94A3B8').replace('#', '');
  const full = clean.length === 3
    ? clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2]
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r, g, b) {
  const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
  return '#' + [clamp(r), clamp(g), clamp(b)].map(v => v.toString(16).padStart(2, '0')).join('');
}

function mixHex(hexA, hexB, ratioB) {
  const [r1, g1, b1] = hexToRgbTuple(hexA);
  const [r2, g2, b2] = hexToRgbTuple(hexB);
  const t = Math.max(0, Math.min(1, ratioB));
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

function getRecapContrastText(hex) {
  const [r, g, b] = hexToRgbTuple(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.56 ? '#FAF8F5' : '#292524';
}

function getRecapItemFallbackColor(item, idx = 0) {
  const cat = item && item.category;
  if (cat && RECAP_CAT_PASTELS[cat]) return RECAP_CAT_PASTELS[cat];
  const h = hashRecapSeed((item && (item.id || item.title)) || idx);
  return RECAP_FALLBACK_PASTELS[h % RECAP_FALLBACK_PASTELS.length];
}

function extractDominantColorFromImage(img, urlKey, fallbackHex) {
  if (urlKey && window._recapColorCache[urlKey]) return window._recapColorCache[urlKey];
  if (!img || !img.naturalWidth) return fallbackHex;
  try {
    const c = document.createElement('canvas');
    const S = 24;
    c.width = S;
    c.height = S;
    const tctx = c.getContext('2d');
    tctx.drawImage(img, 0, 0, S, S);
    const data = tctx.getImageData(0, 0, S, S).data;
    const buckets = {};
    let bestKey = '';
    let bestScore = -1;
    let sumR = 0, sumG = 0, sumB = 0, cnt = 0;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
      if (a < 180) continue;
      sumR += r; sumG += g; sumB += b; cnt++;
      if (r > 238 && g > 238 && b > 238) continue;
      if (r < 22 && g < 22 && b < 22) continue;

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const sat = max === 0 ? 0 : (max - min) / max;
      const qr = Math.round(r / 24) * 24;
      const qg = Math.round(g / 24) * 24;
      const qb = Math.round(b / 24) * 24;
      const key = `${qr},${qg},${qb}`;
      const weight = 1 + sat * 2.2;
      if (!buckets[key]) buckets[key] = { score: 0, r: 0, g: 0, b: 0, n: 0 };
      buckets[key].score += weight;
      buckets[key].r += r;
      buckets[key].g += g;
      buckets[key].b += b;
      buckets[key].n += 1;
      if (buckets[key].score > bestScore) {
        bestScore = buckets[key].score;
        bestKey = key;
      }
    }

    let hex = fallbackHex;
    if (bestKey && buckets[bestKey].n > 0) {
      const bk = buckets[bestKey];
      hex = rgbToHex(bk.r / bk.n, bk.g / bk.n, bk.b / bk.n);
    } else if (cnt > 0) {
      const avgLum = (sumR + sumG + sumB) / (cnt * 3);
      hex = avgLum > 200 ? '#E8E2D8' : '#44403C';
    }
    const harmonized = mixHex(hex, '#FAF8F5', 0.12);
    if (urlKey) window._recapColorCache[urlKey] = harmonized;
    return harmonized;
  } catch (e) {
    return fallbackHex;
  }
}

function drawRoundedRectCanvas(ctx, x, y, w, h, r) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function fitTextCanvas(ctx, text, maxWidth) {
  const str = String(text || '');
  if (maxWidth <= 0) return '';
  if (ctx.measureText(str).width <= maxWidth) return str;
  let trimmed = str;
  while (trimmed.length > 0 && ctx.measureText(trimmed + '…').width > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed + '…';
}

function drawRecapCoverFit(ctx, img, item, x, y, w, h, radius, mode = 'contain', colorHex = '') {
  ctx.save();
  drawRoundedRectCanvas(ctx, x, y, w, h, radius);
  ctx.clip();

  const bgFallback = colorHex || getRecapItemFallbackColor(item, 0);
  if (img && img.naturalWidth > 0) {
    if (mode === 'cover') {
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = mixHex(bgFallback, '#F5F5F4', 0.72);
      ctx.fillRect(x, y, w, h);
      const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    }
  } else {
    ctx.fillStyle = bgFallback;
    ctx.fillRect(x, y, w, h);
    const txtCol = getRecapContrastText(bgFallback);
    ctx.fillStyle = txtCol;
    const fSize = Math.max(10, Math.min(20, Math.round(w * 0.12)));
    ctx.font = `800 ${fSize}px ${RECAP_FONT_BASE}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const label = w < 64 ? String(item.title || '').slice(0, 2) : fitTextCanvas(ctx, item.title || '', w - 16);
    ctx.fillText(label, x + w / 2, y + h / 2 - (h > 90 ? fSize * 0.45 : 0));
    if (h > 90 && w >= 90) {
      const sub = item.author || item.platform || '';
      if (sub) {
        ctx.globalAlpha = 0.75;
        ctx.font = `600 ${Math.max(10, fSize - 4)}px ${RECAP_FONT_BASE}`;
        ctx.fillText(fitTextCanvas(ctx, sub, w - 16), x + w / 2, y + h / 2 + fSize * 0.85);
        ctx.globalAlpha = 1;
      }
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
  }
  ctx.restore();
}

function getRecapFrame(W, H) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FAF8F5';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#E7E5E4';
  ctx.lineWidth = 3;
  drawRoundedRectCanvas(ctx, 24, 24, W - 48, H - 48, 34);
  ctx.stroke();
  return { canvas, ctx };
}

function drawRecapFooter(ctx, W, H, rightText = '') {
  ctx.fillStyle = '#A8A29E';
  ctx.font = `600 17px ${RECAP_FONT_BASE}`;
  ctx.textAlign = 'left';
  ctx.fillText('밍글로그 · Mingle Log', 56, H - 44);
  if (rightText) {
    ctx.textAlign = 'right';
    ctx.fillText(rightText, W - 56, H - 44);
    ctx.textAlign = 'left';
  }
}

function getRecapTheme(domain) {
  const isBook = domain === 'book';
  return {
    isBook,
    unit: isBook ? '권' : '편',
    accentMain: isBook ? '#059669' : '#4F46E5',
    accentSoft: isBook ? '#ECFDF5' : '#EEF2FF',
    accentBorder: isBook ? '#A7F3D0' : '#C7D2FE',
    chartColors: isBook ? RECAP_CHART_COLORS : RECAP_CHART_COLORS_MEDIA,
    btnClass: isBook ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-700'
  };
}

function getRecapAvailableYears(domain) {
  const isBook = domain === 'book';
   (window.mingleMediaList || []);
  const thisYear = currentDate.slice(0, 4);
  const yearSet = new Set([thisYear]);
  rawList.forEach(item => {
    if (isBook) {
      if (item.status === 'completed' && item.endDate && String(item.endDate).length >= 4) {
        yearSet.add(String(item.endDate).slice(0, 4));
      }
    } else {
      if (item.endDate && String(item.endDate).length >= 4) yearSet.add(String(item.endDate).slice(0, 4));
      if (item.startDate && String(item.startDate).length >= 4) yearSet.add(String(item.startDate).slice(0, 4));
      (Array.isArray(item.logs) ? item.logs : []).forEach(l => {
        if (l && l.date && String(l.date).length >= 4) yearSet.add(String(l.date).slice(0, 4));
      });
    }
  });
  return Array.from(yearSet).sort((a, b) => b.localeCompare(a));
}

function getRecapItemDateInScope(item, scope, ymStr, isBook) {
  if (isBook) return String(item.endDate || '');
  if (scope === 'month') {
    const matchLog = (Array.isArray(item.logs) ? item.logs : []).find(l => l && l.date && String(l.date).startsWith(ymStr));
    if (matchLog && matchLog.date) return String(matchLog.date);
    if (item.endDate && String(item.endDate).startsWith(ymStr)) return String(item.endDate);
    if (item.startDate && String(item.startDate).startsWith(ymStr)) return String(item.startDate);
  }
  return String(item.endDate || item.startDate || '');
}

function getRecapItems(domain, scope, year, month, excludeWebNovel = null) {
  const isBook = domain === 'book';
  const shouldExcludeWn = isBook && (
    excludeWebNovel !== null
      ? !!excludeWebNovel
      : !!(window._recapStudioState && window._recapStudioState.excludeWebNovel)
  );
  const rawList = (isBook ? getBooksMaster() : (window.mingleMediaList || []))
    .filter(item => !(shouldExcludeWn && isWebNovelBook(item)));
  const yStr = String(year || currentDate.slice(0, 4));
  const ymStr = `${yStr}-${String(month || 1).padStart(2, '0')}`;

  return rawList.filter(item => {
    if (isBook) {
      if (item.status !== 'completed') return false;
      const prefix = scope === 'month' ? ymStr : yStr;
      return Boolean(item.endDate && String(item.endDate).startsWith(prefix));
    }
    if (scope === 'year') {
      if (item.status !== 'completed') return false;
      const ref = item.endDate || item.startDate || '';
      return String(ref).startsWith(yStr);
    }
    const logsArr = Array.isArray(item.logs) ? item.logs : [];
    const hasLog = logsArr.some(l => l && l.date && String(l.date).startsWith(ymStr));
    const dateMatch = item.status !== 'wish' && (
      (item.endDate && String(item.endDate).startsWith(ymStr)) ||
      (item.startDate && String(item.startDate).startsWith(ymStr))
    );
    return hasLog || dateMatch;
  }).sort((a, b) => {
    const da = getRecapItemDateInScope(a, scope, ymStr, isBook);
    const dbDate = getRecapItemDateInScope(b, scope, ymStr, isBook);
    return da.localeCompare(dbDate);
  });
}

function getRecapSummaryData(items, meta) {
  const theme = getRecapTheme(meta.domain);
  const totalCount = items.length;
  const totalPages = theme.isBook
    ? items.reduce((s, b) => s + (parseInt(b.totalPage, 10) || 0), 0)
    : 0;
  const rated = items.filter(i => parseFloat(i.rating) > 0);
  const avgStar = rated.length > 0
    ? (rated.reduce((s, c) => s + parseFloat(c.rating), 0) / rated.length).toFixed(1)
    : '0.0';
  const verb = theme.isBook ? '완독' : (meta.scope === 'year' ? '완주' : '감상');
  const titleMain = meta.scope === 'month'
    ? `${meta.year}년 ${meta.month}월 ${theme.isBook ? '독서' : '감상'} 결산`
    : `${meta.year}년 ${theme.isBook ? '독서' : '감상'} 결산`;
  const eyebrow = meta.scope === 'month'
    ? `MINGLE LOG · ${meta.year}.${String(meta.month).padStart(2, '0')} ${theme.isBook ? 'READING' : 'MEDIA'} RECAP`
    : `MINGLE LOG · ${meta.year} ${theme.isBook ? 'READING' : 'MEDIA'} RECAP`;
  const pillText = theme.isBook
    ? `총 ${totalCount}권 ${verb}${totalPages > 0 ? `  ·  ${totalPages.toLocaleString()}p` : ''}  ·  평균 ★ ${avgStar}`
    : `총 ${totalCount}편 ${verb}  ·  평균 ★ ${avgStar}`;
  const filePrefix = meta.scope === 'month'
    ? `${meta.year}_${String(meta.month).padStart(2, '0')}_${theme.isBook ? '독서결산' : '감상결산'}`
    : `${meta.year}_${theme.isBook ? '독서결산' : '감상결산'}`;

  return { totalCount, totalPages, avgStar, verb, titleMain, eyebrow, pillText, filePrefix, theme };
}

function drawRecapCenteredHeader(ctx, W, summary, topY, compact = false) {
  const { eyebrow, titleMain, pillText, theme } = summary;
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accentMain;
  ctx.font = `700 ${compact ? 18 : 21}px ${RECAP_FONT_BASE}`;
  ctx.fillText(eyebrow, W / 2, topY);

  ctx.fillStyle = '#1C1917';
  ctx.font = `800 ${compact ? 42 : 50}px ${RECAP_FONT_BASE}`;
  ctx.fillText(titleMain, W / 2, topY + (compact ? 48 : 58));

  const pillY = topY + (compact ? 66 : 80);
  const pillH = compact ? 46 : 56;
  ctx.font = `700 ${compact ? 21 : 24}px ${RECAP_FONT_BASE}`;
  const pillW = Math.min(W - 112, ctx.measureText(pillText).width + 64);
  const pillX = (W - pillW) / 2;

  ctx.fillStyle = '#FFFFFF';
  drawRoundedRectCanvas(ctx, pillX, pillY, pillW, pillH, pillH / 2);
  ctx.fill();
  ctx.strokeStyle = theme.accentBorder;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#292524';
  ctx.fillText(pillText, W / 2, pillY + pillH / 2 + (compact ? 7 : 8));
  ctx.textAlign = 'left';
  return pillY + pillH;
}

// ── ① 월별 카드형 (3줄 압축, 빈 줄 다음 달 이어 채우기) ──
function buildRecapCardPages(items, imgMap, colorMap, meta, spec) {
  const summary = getRecapSummaryData(items, meta);
  const { theme } = summary;
  const { w: W, h: H } = spec;
  const ymStr = `${meta.year}-${String(meta.month).padStart(2, '0')}`;

  const byMonth = {};
  items.forEach(item => {
    const refDate = getRecapItemDateInScope(item, meta.scope, ymStr, theme.isBook);
    const mKey = refDate.length >= 7 ? refDate.slice(5, 7) : '99';
    if (!byMonth[mKey]) byMonth[mKey] = [];
    byMonth[mKey].push(item);
  });
  const monthKeys = Object.keys(byMonth).sort((a, b) => a.localeCompare(b));

  const PAD_X = 56;
  const GAP_X = 20;
  const CARD_W = Math.floor((W - PAD_X * 2 - GAP_X * 2) / 3);
  const isSquare = spec.key === '1:1';
  const isTall = spec.key === '9:16';

  const CARD_H = isSquare ? 228 : (isTall ? 296 : 276);
  const IMG_PAD = isSquare ? 9 : 12;
  const IMG_H = isSquare ? 150 : (isTall ? 206 : 188);
  const GAP_Y = isSquare ? 12 : (isTall ? 16 : 14);
  const MONTH_HDR_H = isSquare ? 36 : 42;
  const HDR_GAP = isSquare ? 8 : 10;
  const MONTH_END_GAP = isSquare ? 8 : 10;
  const MAX_Y = H - 72;

  const firstStartY = isSquare ? 198 : (isTall ? 256 : 230);
  const nextStartY = isSquare ? 110 : 122;

  const pages = [];
  let currentPage = { isFirst: true, blocks: [] };
  let cursorY = firstStartY;

  monthKeys.forEach(mKey => {
    const list = byMonth[mKey];
    const mLabel = mKey === '99' ? '날짜 미지정' : `${parseInt(mKey, 10)}월`;

    if (cursorY + MONTH_HDR_H + HDR_GAP + CARD_H > MAX_Y && currentPage.blocks.length > 0) {
      pages.push(currentPage);
      currentPage = { isFirst: false, blocks: [] };
      cursorY = nextStartY;
    }

    currentPage.blocks.push({ type: 'monthHeader', y: cursorY, label: mLabel, countText: `${list.length}${theme.unit}` });
    cursorY += MONTH_HDR_H + HDR_GAP;

    for (let i = 0; i < list.length; i += 3) {
      if (cursorY + CARD_H > MAX_Y && currentPage.blocks.length > 0) {
        pages.push(currentPage);
        currentPage = { isFirst: false, blocks: [] };
        cursorY = nextStartY;
      }
      currentPage.blocks.push({ type: 'row', y: cursorY, items: list.slice(i, i + 3) });
      cursorY += CARD_H + GAP_Y;
    }
    cursorY += MONTH_END_GAP;
  });
  if (currentPage.blocks.length > 0) pages.push(currentPage);

  return pages.map((page, pIdx) => {
    const { canvas, ctx } = getRecapFrame(W, H);

    if (page.isFirst) {
      ctx.fillStyle = theme.accentMain;
      ctx.font = `700 ${isSquare ? 17 : 20}px ${RECAP_FONT_BASE}`;
      ctx.fillText(summary.eyebrow, PAD_X, isSquare ? 68 : 78);

      ctx.fillStyle = '#1C1917';
      ctx.font = `800 ${isSquare ? 38 : 44}px ${RECAP_FONT_BASE}`;
      ctx.fillText(summary.titleMain, PAD_X, isSquare ? 114 : 130);

      const pillY = isSquare ? 132 : 150;
      const pillH = isSquare ? 46 : 56;
      ctx.fillStyle = '#FFFFFF';
      drawRoundedRectCanvas(ctx, PAD_X, pillY, W - PAD_X * 2, pillH, 18);
      ctx.fill();
      ctx.strokeStyle = theme.accentBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#292524';
      ctx.font = `700 ${isSquare ? 20 : 23}px ${RECAP_FONT_BASE}`;
      ctx.textAlign = 'center';
      ctx.fillText(summary.pillText, W / 2, pillY + pillH / 2 + 7);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = '#78716C';
      ctx.font = `700 21px ${RECAP_FONT_BASE}`;
      ctx.fillText(`${summary.titleMain} (${pIdx + 1}/${pages.length})`, PAD_X, isSquare ? 78 : 88);
      ctx.strokeStyle = '#E7E5E4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(PAD_X, isSquare ? 94 : 104);
      ctx.lineTo(W - PAD_X, isSquare ? 94 : 104);
      ctx.stroke();
    }

    page.blocks.forEach(block => {
      if (block.type === 'monthHeader') {
        ctx.fillStyle = '#F5F5F4';
        drawRoundedRectCanvas(ctx, PAD_X, block.y, W - PAD_X * 2, MONTH_HDR_H, 12);
        ctx.fill();

        ctx.fillStyle = '#292524';
        ctx.font = `800 ${isSquare ? 19 : 21}px ${RECAP_FONT_BASE}`;
        ctx.fillText(block.label, PAD_X + 16, block.y + MONTH_HDR_H / 2 + 7);

        ctx.font = `700 ${isSquare ? 16 : 18}px ${RECAP_FONT_BASE}`;
        const bw = ctx.measureText(block.countText).width + 26;
        const bx = W - PAD_X - bw - 10;
        ctx.fillStyle = theme.accentSoft;
        drawRoundedRectCanvas(ctx, bx, block.y + (MONTH_HDR_H - 26) / 2, bw, 26, 13);
        ctx.fill();
        ctx.strokeStyle = theme.accentBorder;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = theme.accentMain;
        ctx.textAlign = 'center';
        ctx.fillText(block.countText, bx + bw / 2, block.y + MONTH_HDR_H / 2 + 6);
        ctx.textAlign = 'left';
      } else {
        block.items.forEach((item, colIdx) => {
          const cx = PAD_X + colIdx * (CARD_W + GAP_X);
          const cy = block.y;

          ctx.fillStyle = '#FFFFFF';
          drawRoundedRectCanvas(ctx, cx, cy, CARD_W, CARD_H, 16);
          ctx.fill();
          ctx.strokeStyle = '#E7E5E4';
          ctx.lineWidth = 1.8;
          ctx.stroke();

          drawRecapCoverFit(ctx, imgMap[item.id], item, cx + IMG_PAD, cy + IMG_PAD, CARD_W - IMG_PAD * 2, IMG_H, 11, 'contain', colorMap[item.id]);

          ctx.fillStyle = '#1C1917';
          ctx.font = `700 ${isSquare ? 16 : 18}px ${RECAP_FONT_BASE}`;
          ctx.fillText(fitTextCanvas(ctx, item.title, CARD_W - 24), cx + 12, cy + IMG_PAD + IMG_H + (isSquare ? 25 : 29));

          const rVal = parseFloat(item.rating) || 0;
          const subLeft = rVal > 0 ? `★ ${rVal.toFixed(1)}` : (theme.isBook ? (item.author || '') : (item.category || ''));
          ctx.fillStyle = rVal > 0 ? '#D97706' : '#78716C';
          ctx.font = `700 ${isSquare ? 14 : 15}px ${RECAP_FONT_BASE}`;
          ctx.fillText(fitTextCanvas(ctx, subLeft, CARD_W - 86), cx + 12, cy + CARD_H - (isSquare ? 14 : 17));

          const refDate = getRecapItemDateInScope(item, meta.scope, ymStr, theme.isBook);
          const dateShort = refDate.length >= 10 ? refDate.slice(5).replace('-', '.') : '';
          if (dateShort) {
            ctx.fillStyle = '#A8A29E';
            ctx.font = `600 ${isSquare ? 13 : 14}px ${RECAP_FONT_BASE}`;
            ctx.textAlign = 'right';
            ctx.fillText(dateShort, cx + CARD_W - 12, cy + CARD_H - (isSquare ? 14 : 17));
            ctx.textAlign = 'left';
          }
        });
      }
    });

    drawRecapFooter(ctx, W, H, pages.length > 1 ? `${pIdx + 1} / ${pages.length}` : '');
    const suffix = pages.length > 1 ? `_${pIdx + 1}` : '';
    return {
      styleKey: 'card',
      label: pages.length > 1 ? `월별 카드형 (${pIdx + 1}/${pages.length})` : '월별 카드형 (3줄)',
      dataUrl: canvas.toDataURL('image/png'),
      fileName: `${summary.filePrefix}_카드형${suffix}.png`
    };
  });
}

// ── ② 표지 막대형 (리더스식: 연간 상·하반기 2단 카드 / 월별 1~5주) ──
function buildRecapBarImage(items, imgMap, colorMap, meta, spec) {
  const summary = getRecapSummaryData(items, meta);
  const { theme } = summary;
  const { w: W, h: H } = spec;
  const { canvas, ctx } = getRecapFrame(W, H);
  const isSquare = spec.key === '1:1';
  const isTall = spec.key === '9:16';
  const isYear = meta.scope === 'year';
  const ymStr = `${meta.year}-${String(meta.month).padStart(2, '0')}`;

  const headerBottom = drawRecapCenteredHeader(
    ctx,
    W,
    summary,
    isTall ? 102 : (isSquare ? 64 : 68),
    !isTall
  );

  const PAD_X = 56;
  const innerW = W - PAD_X * 2;
  const areaTop = headerBottom + (isSquare ? 20 : (isTall ? 38 : 24));
  const areaBottom = H - (isSquare ? 72 : 82);

  const drawBarTierCard = (cardY, cardH, cols, startLabelNum, isMonthlyCols, tierTitle, tierCount, globalMaxCount) => {
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRectCanvas(ctx, PAD_X, cardY, innerW, cardH, 24);
    ctx.fill();
    ctx.strokeStyle = '#E7E5E4';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 티어 헤더
    ctx.fillStyle = '#1C1917';
    ctx.font = `800 ${isSquare ? 20 : 22}px ${RECAP_FONT_BASE}`;
    ctx.textAlign = 'left';
    ctx.fillText(tierTitle, PAD_X + 28, cardY + (isSquare ? 34 : 38));

    const countBadgeText = `${tierCount}${theme.unit}`;
    ctx.font = `700 ${isSquare ? 15 : 17}px ${RECAP_FONT_BASE}`;
    const bw = ctx.measureText(countBadgeText).width + 24;
    const bx = PAD_X + innerW - 28 - bw;
    ctx.fillStyle = theme.accentSoft;
    drawRoundedRectCanvas(ctx, bx, cardY + (isSquare ? 16 : 19), bw, isSquare ? 24 : 26, 13);
    ctx.fill();
    ctx.strokeStyle = theme.accentBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = theme.accentMain;
    ctx.textAlign = 'center';
    ctx.fillText(countBadgeText, bx + bw / 2, cardY + (isSquare ? 33 : 38));

    const colCount = cols.length;
    const cardPadX = 32;
    const chartW = innerW - cardPadX * 2;
    const colGap = colCount === 6 ? 16 : 22;
    const colW = Math.floor((chartW - (colCount - 1) * colGap) / colCount);
    const tierHdrH = isSquare ? 38 : 44;
    const countHead = 26;
    const labelArea = isSquare ? 38 : 42;
    const baseY = cardY + cardH - labelArea;
    const maxBarH = Math.max(80, baseY - (cardY + tierHdrH + countHead));

    const targetAspect = theme.isBook ? 0.72 : 0.82;
    const coverGap = globalMaxCount >= 7 ? 4 : (isSquare ? 5 : 7);
    const maxCoverHByVert = Math.floor((maxBarH - (globalMaxCount - 1) * coverGap) / globalMaxCount);
    const idealHByColW = Math.floor(colW / targetAspect);
    const coverH = Math.max(16, Math.min(maxCoverHByVert, idealHByColW));
    const coverW = Math.max(16, Math.min(colW, Math.round(coverH * targetAspect)));
    const rad = coverW >= 80 ? 10 : 6;

    // 옅은 수평 가이드선
    ctx.strokeStyle = '#F5F5F4';
    ctx.lineWidth = 1.5;
    for (let i = 1; i <= Math.min(4, globalMaxCount); i++) {
      const ly = baseY - Math.round((maxBarH / Math.min(4, globalMaxCount)) * i);
      ctx.beginPath();
      ctx.moveTo(PAD_X + cardPadX, ly);
      ctx.lineTo(PAD_X + innerW - cardPadX, ly);
      ctx.stroke();
    }

    // 기준선
    ctx.strokeStyle = '#D6D3D1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(PAD_X + cardPadX - 4, baseY + 5);
    ctx.lineTo(PAD_X + innerW - cardPadX + 4, baseY + 5);
    ctx.stroke();

    cols.forEach((colItems, cIdx) => {
      const slotX = PAD_X + cardPadX + cIdx * (colW + colGap);
      const cx = slotX + Math.floor((colW - coverW) / 2);

      colItems.forEach((item, rIdx) => {
        const cy = baseY - (rIdx + 1) * coverH - rIdx * coverGap;
        drawRecapCoverFit(ctx, imgMap[item.id], item, cx, cy, coverW, coverH, rad, 'cover', colorMap[item.id]);
        ctx.strokeStyle = 'rgba(0,0,0,0.08)';
        ctx.lineWidth = 1;
        drawRoundedRectCanvas(ctx, cx, cy, coverW, coverH, rad);
        ctx.stroke();
      });

      if (colItems.length > 0) {
        const topY = baseY - colItems.length * coverH - (colItems.length - 1) * coverGap;
        ctx.fillStyle = '#1C1917';
        ctx.font = `800 ${isSquare ? 16 : 19}px ${RECAP_FONT_BASE}`;
        ctx.textAlign = 'center';
        ctx.fillText(String(colItems.length), slotX + colW / 2, topY - 8);
      }

      ctx.fillStyle = '#57534E';
      ctx.font = `700 ${isSquare ? 16 : 18}px ${RECAP_FONT_BASE}`;
      ctx.textAlign = 'center';
      const xLabel = isMonthlyCols ? `${startLabelNum + cIdx}주` : `${startLabelNum + cIdx}월`;
      ctx.fillText(xLabel, slotX + colW / 2, baseY + (isSquare ? 28 : 30));
    });
    ctx.textAlign = 'left';
  };

  if (isYear) {
    const allCols = Array.from({ length: 12 }, () => []);
    items.forEach(item => {
      const dStr = getRecapItemDateInScope(item, meta.scope, ymStr, theme.isBook);
      const mNum = dStr.length >= 7 ? parseInt(dStr.slice(5, 7), 10) : 1;
      allCols[Math.min(11, Math.max(0, (mNum || 1) - 1))].push(item);
    });
    const globalMax = Math.max(1, ...allCols.map(c => c.length));
    const firstCols = allCols.slice(0, 6);
    const secondCols = allCols.slice(6, 12);
    const firstCnt = firstCols.reduce((s, c) => s + c.length, 0);
    const secondCnt = secondCols.reduce((s, c) => s + c.length, 0);

    const tierGap = isSquare ? 18 : (isTall ? 36 : 24);
    const tierH = Math.floor((areaBottom - areaTop - tierGap) / 2);

    drawBarTierCard(areaTop, tierH, firstCols, 1, false, '상반기 (1~6월)', firstCnt, globalMax);
    drawBarTierCard(areaTop + tierH + tierGap, tierH, secondCols, 7, false, '하반기 (7~12월)', secondCnt, globalMax);
  } else {
    const weekCols = Array.from({ length: 5 }, () => []);
    items.forEach(item => {
      const dStr = getRecapItemDateInScope(item, meta.scope, ymStr, theme.isBook);
      const dayNum = dStr.length >= 10 ? parseInt(dStr.slice(8, 10), 10) : 1;
      const wIdx = Math.min(4, Math.max(0, Math.ceil((dayNum || 1) / 7) - 1));
      weekCols[wIdx].push(item);
    });
    const globalMax = Math.max(1, ...weekCols.map(c => c.length));
    drawBarTierCard(areaTop, areaBottom - areaTop, weekCols, 1, true, `${meta.month}월 주차별 기록`, items.length, globalMax);
  }

  drawRecapFooter(ctx, W, H, '');
  return {
    styleKey: 'bar',
    label: isYear ? '표지 막대형 (상·하반기 2단)' : '주차별 표지 막대형',
    dataUrl: canvas.toDataURL('image/png'),
    fileName: `${summary.filePrefix}_막대형.png`
  };
}

// ── ③ 감성 책장형 (12칸 큐브 책장 · 원색 톤다운 · 미니 소품) ──
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
  ];
}

function toneDownSpineColor(hex) {
  const [r, g, b] = hexToRgbTuple(hex);
  let [h, s, l] = rgbToHsl(r, g, b);
  if (s > 0.1) s = Math.min(0.36, s * 0.52);
  if (l > 0.78) l = 0.78;
  if (l < 0.27) l = 0.27;
  if (h >= 0.10 && h <= 0.19 && l > 0.66) l = 0.66;
  const [nr, ng, nb] = hslToRgb(h, s, l);
  return mixHex(rgbToHex(nr, ng, nb), '#EFE6D5', 0.18);
}

function drawCubeDecoProp(ctx, kind, cx, floorY, scale = 1) {
  ctx.save();
  ctx.translate(cx, floorY);
  ctx.scale(scale, scale);

  if (kind === 'cat') {
    // 1. 잠든 삼색 고양이
    ctx.fillStyle = '#F7F1E7';
    ctx.strokeStyle = '#8C7A68';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(6, -13, 28, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D9A06C';
    ctx.beginPath();
    ctx.ellipse(14, -18, 9, 6, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6B625A';
    ctx.beginPath();
    ctx.ellipse(24, -11, 6, 5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F7F1E7';
    ctx.beginPath();
    ctx.arc(-13, -15, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-20, -24); ctx.lineTo(-22, -33); ctx.lineTo(-13, -26); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-10, -26); ctx.lineTo(-4, -33); ctx.lineTo(-3, -23); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#57534E';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(-16, -14, 2.5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(-8, -14, 2.5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    ctx.strokeStyle = '#8C7A68';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(30, -8); ctx.quadraticCurveTo(44, -6, 40, -18); ctx.stroke();
  } else if (kind === 'fern') {
    // 2. 고사리 화분
    ctx.strokeStyle = '#688F6F';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    const stems = [
      [-6, -28, -22, -44],
      [0, -34, -10, -56],
      [6, -34, 8, -58],
      [12, -28, 28, -46],
      [16, -20, 32, -30]
    ];
    stems.forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.quadraticCurveTo(x1, -30 + y1, x2, -30 + y2);
      ctx.stroke();
      ctx.fillStyle = '#82AB88';
      ctx.beginPath();
      ctx.arc(x2, -30 + y2, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#EAE2D5';
    drawRoundedRectCanvas(ctx, -20, -34, 40, 34, 6);
    ctx.fill();
    ctx.strokeStyle = '#C9BFB0';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (kind === 'mug') {
    // 3. 머그컵 & 스팀
    ctx.strokeStyle = '#C7BCB0';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    [-8, 0, 8].forEach((ox, i) => {
      ctx.beginPath();
      ctx.moveTo(ox, -42);
      ctx.quadraticCurveTo(ox + (i % 2 === 0 ? -4 : 4), -52, ox, -62);
      ctx.stroke();
    });
    ctx.fillStyle = '#E6DDD0';
    drawRoundedRectCanvas(ctx, -24, -6, 48, 6, 3);
    ctx.fill();
    ctx.strokeStyle = '#9C7E65';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(17, -21, 9, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.fillStyle = '#FAF5EC';
    drawRoundedRectCanvas(ctx, -17, -36, 34, 30, 6);
    ctx.fill();
    ctx.strokeStyle = '#B8A898';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#C7A98E';
    ctx.fillRect(-15, -24, 30, 5);
  } else if (kind === 'stack') {
    // 4. 눕힌 책 더미 + 작은 꽃병
    const layers = [
      { w: 72, h: 14, col: '#95AA9A', ox: 0 },
      { w: 62, h: 13, col: '#D6B89C', ox: -3 },
      { w: 54, h: 12, col: '#B7A9C2', ox: 2 }
    ];
    let y = 0;
    layers.forEach(ly => {
      y -= ly.h;
      ctx.fillStyle = ly.col;
      drawRoundedRectCanvas(ctx, ly.ox - ly.w / 2, y, ly.w, ly.h, 3);
      ctx.fill();
      ctx.strokeStyle = 'rgba(44,36,30,0.22)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(ly.ox - ly.w / 2 + 5, y + 3, 18, ly.h - 6);
    });
    ctx.strokeStyle = '#688F6F';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, y - 16);
    ctx.lineTo(-4, y - 34);
    ctx.stroke();
    ctx.fillStyle = '#E6B8B8';
    ctx.beginPath(); ctx.arc(-4, y - 36, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F5EFE6';
    drawRoundedRectCanvas(ctx, -9, y - 20, 18, 20, 6);
    ctx.fill();
    ctx.strokeStyle = '#C9BFB0';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  } else if (kind === 'lamp') {
    // 5. 미니 스탠드 조명
    ctx.fillStyle = 'rgba(251, 226, 155, 0.35)';
    ctx.beginPath();
    ctx.moveTo(-18, -42); ctx.lineTo(18, -42); ctx.lineTo(28, -4); ctx.lineTo(-28, -4); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#A88E72';
    drawRoundedRectCanvas(ctx, -18, -7, 36, 7, 3);
    ctx.fill();
    ctx.strokeStyle = '#8C745A';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(0, -44); ctx.stroke();
    ctx.fillStyle = '#82A089';
    ctx.beginPath();
    ctx.moveTo(-14, -64); ctx.lineTo(14, -64); ctx.lineTo(22, -42); ctx.lineTo(-22, -42); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5C7461';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  } else if (kind === 'teapot') {
    // 6. 따뜻한 티팟(찻주전자)
    ctx.fillStyle = '#E8DDD0';
    drawRoundedRectCanvas(ctx, -26, -5, 52, 5, 2.5);
    ctx.fill();
    // 주둥이
    ctx.strokeStyle = '#9C7E65';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-16, -22); ctx.quadraticCurveTo(-29, -24, -30, -34); ctx.stroke();
    // 손잡이
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(17, -23, 9, -Math.PI * 0.55, Math.PI * 0.55); ctx.stroke();
    // 몸체
    ctx.fillStyle = '#D5A98A';
    ctx.strokeStyle = '#8F6A52';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -21, 20, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // 뚜껑 & 꼭지
    ctx.fillStyle = '#EFE6D8';
    ctx.beginPath(); ctx.ellipse(0, -36, 12, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -42, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (kind === 'candle') {
    // 7. 유리컵 향초
    ctx.fillStyle = 'rgba(253, 224, 130, 0.34)';
    ctx.beginPath(); ctx.arc(0, -54, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6B5D4D';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, -47); ctx.stroke();
    // 불꽃
    ctx.fillStyle = '#F2B84B';
    ctx.beginPath();
    ctx.moveTo(0, -64); ctx.quadraticCurveTo(6, -54, 0, -48); ctx.quadraticCurveTo(-6, -54, 0, -64);
    ctx.fill();
    // 컵 몸체
    ctx.fillStyle = '#FAF5EC';
    drawRoundedRectCanvas(ctx, -18, -36, 36, 36, 6);
    ctx.fill();
    ctx.strokeStyle = '#C4B6A4';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#E5D3B8';
    ctx.fillRect(-16, -24, 32, 12);
    ctx.fillStyle = '#D9C3A3';
    drawRoundedRectCanvas(ctx, -19, -4, 38, 4, 2);
    ctx.fill();
  } else if (kind === 'terrarium') {
    // 8. 유리병 테라리움
    ctx.fillStyle = '#EAF1EC';
    ctx.strokeStyle = '#9BB0A1';
    ctx.lineWidth = 2;
    drawRoundedRectCanvas(ctx, -20, -48, 40, 48, 12);
    ctx.fill();
    ctx.stroke();
    // 코르크 뚜껑
    ctx.fillStyle = '#C49F75';
    drawRoundedRectCanvas(ctx, -10, -56, 20, 9, 3);
    ctx.fill();
    ctx.strokeStyle = '#91724E';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // 흙 & 이끼
    ctx.fillStyle = '#A88E72';
    drawRoundedRectCanvas(ctx, -17, -14, 34, 11, 5);
    ctx.fill();
    ctx.fillStyle = '#88B088';
    ctx.beginPath(); ctx.ellipse(-5, -15, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(7, -15, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
    // 미니 새싹
    ctx.strokeStyle = '#5D8763';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, -34); ctx.stroke();
    ctx.fillStyle = '#73A67C';
    ctx.beginPath(); ctx.ellipse(-6, -32, 6, 3.5, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(6, -30, 6, 3.5, 0.5, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 'yarn') {
    // 9. 뜨개 털실 바구니
    // 바늘
    ctx.strokeStyle = '#9C7E65';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-12, -26); ctx.lineTo(-24, -60); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -28); ctx.lineTo(24, -56); ctx.stroke();
    // 털실 뭉치
    ctx.fillStyle = '#D9A7AE';
    ctx.beginPath(); ctx.arc(-9, -30, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#A3BDD1';
    ctx.beginPath(); ctx.arc(10, -28, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(-9, -30, 8, 0.2, 2.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(10, -28, 7, 1.0, 3.2); ctx.stroke();
    // 바구니
    ctx.fillStyle = '#D8BE9A';
    ctx.strokeStyle = '#A88B63';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-24, -24); ctx.lineTo(24, -24); ctx.lineTo(18, 0); ctx.lineTo(-18, 0); ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(130,98,64,0.35)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(22, -16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-20, -8); ctx.lineTo(20, -8); ctx.stroke();
  } else if (kind === 'cactus') {
    // 10. 미니 선인장 토분
    ctx.fillStyle = '#7FA37F';
    ctx.strokeStyle = '#537054';
    ctx.lineWidth = 1.8;
    // 옆 팔
    drawRoundedRectCanvas(ctx, -20, -48, 11, 18, 5.5); ctx.fill(); ctx.stroke();
    drawRoundedRectCanvas(ctx, 10, -44, 10, 15, 5); ctx.fill(); ctx.stroke();
    // 몸체
    drawRoundedRectCanvas(ctx, -11, -60, 22, 36, 11); ctx.fill(); ctx.stroke();
    // 작은 꽃
    ctx.fillStyle = '#E6A8B2';
    ctx.beginPath(); ctx.arc(0, -63, 4.8, 0, Math.PI * 2); ctx.fill();
    // 토분
    ctx.fillStyle = '#CF9578';
    ctx.strokeStyle = '#9C6950';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-17, -24); ctx.lineTo(17, -24); ctx.lineTo(12, 0); ctx.lineTo(-12, 0); ctx.closePath();
    ctx.fill(); ctx.stroke();
    drawRoundedRectCanvas(ctx, -19, -28, 38, 6, 3); ctx.fill(); ctx.stroke();
  } else if (kind === 'hourglass') {
    // 11. 원목 모래시계
    ctx.fillStyle = '#FAF5EC';
    ctx.strokeStyle = '#B8A898';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-13, -52); ctx.lineTo(13, -52); ctx.lineTo(2, -30); ctx.lineTo(13, -8); ctx.lineTo(-13, -8); ctx.lineTo(-2, -30); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // 모래
    ctx.fillStyle = '#DFC498';
    ctx.beginPath(); ctx.moveTo(-7, -42); ctx.lineTo(7, -42); ctx.lineTo(1, -32); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-11, -8); ctx.lineTo(11, -8); ctx.lineTo(0, -21); ctx.closePath(); ctx.fill();
    // 기둥 & 받침
    ctx.strokeStyle = '#9C7E65';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-15, -52); ctx.lineTo(-15, -8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(15, -52); ctx.lineTo(15, -8); ctx.stroke();
    ctx.fillStyle = '#A8896C';
    drawRoundedRectCanvas(ctx, -19, -58, 38, 6, 3); ctx.fill();
    drawRoundedRectCanvas(ctx, -19, -6, 38, 6, 3); ctx.fill();
  } else {
    // 12. 미니 지구본
    ctx.fillStyle = '#A8896C';
    drawRoundedRectCanvas(ctx, -16, -6, 32, 6, 3); ctx.fill();
    ctx.strokeStyle = '#8C7056';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, -18); ctx.stroke();
    // 기울어진 고리
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(0, -40, 24, -Math.PI * 0.28, Math.PI * 0.72); ctx.stroke();
    // 지구 구체
    ctx.fillStyle = '#A7C7D4';
    ctx.beginPath(); ctx.arc(0, -40, 19, 0, Math.PI * 2); ctx.fill();
    // 대륙 무늬
    ctx.fillStyle = '#8EB08E';
    ctx.beginPath(); ctx.ellipse(-6, -45, 7, 5, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(7, -34, 6, 8, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6E8894';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, -40, 19, 0, Math.PI * 2); ctx.stroke();
  }

  ctx.restore();
}

function drawSingleBookSpine(ctx, b, bx, floorY, bw, bh, spineColor, leanAngle = 0) {
  const textColor = getRecapContrastText(spineColor);
  const rating = parseFloat(b.rating) || 0;

  ctx.save();
  if (leanAngle !== 0) {
    ctx.translate(bx + bw, floorY);
    ctx.rotate(leanAngle);
    ctx.translate(-bw, -bh);
  } else {
    ctx.translate(bx, floorY - bh);
  }

  // 책등 본체
  ctx.fillStyle = spineColor;
  drawRoundedRectCanvas(ctx, 0, 0, bw, bh, bw >= 22 ? 4 : 3);
  ctx.fill();
  ctx.strokeStyle = mixHex(spineColor, '#292018', 0.22);
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // 좌측 은은한 광택
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
  ctx.fillRect(1.5, 3, Math.max(2, Math.round(bw * 0.14)), bh - 6);

  // 상·하 띠지 장식
  const bandCol = rating >= 4.5 ? 'rgba(229,184,78,0.78)' : 'rgba(255,255,255,0.34)';
  ctx.fillStyle = bandCol;
  ctx.fillRect(2, 11, Math.max(0, bw - 4), 3.5);
  ctx.fillRect(2, bh - 14, Math.max(0, bw - 4), 3.5);

  if (rating >= 4.0 && bw >= 16) {
    ctx.fillStyle = rating >= 4.5 ? '#FDE68A' : 'rgba(255,255,255,0.88)';
    ctx.font = `700 ${Math.min(14, Math.max(9, bw - 7))}px ${RECAP_FONT_BASE}`;
    ctx.textAlign = 'center';
    ctx.fillText('★', bw / 2, 29);
  }

  // 정자 세로쓰기 (책 / 제 / 목 · 자동 축소 후 넘치면 ⋮)
  if (bw >= 17) {
    const topStart = rating >= 4.0 ? 38 : 22;
    const botPad = 20;
    const availH = bh - topStart - botPad;
    const rawTitle = String(b.title || '').trim();
    if (rawTitle && availH >= 28) {
      const chars = Array.from(rawTitle);
      const isSpace = ch => /\s/.test(ch);
      const isSmallPunct = ch => /[·.,'"`:;!?~\-—()\[\]<>]/.test(ch);

      const computePlan = (fs) => {
        const lineH = fs * 1.08;
        const spaceH = fs * 0.34;
        const punctH = fs * 0.72;
        const stepOf = ch => isSpace(ch) ? spaceH : (isSmallPunct(ch) ? punctH : lineH);
        const total = chars.reduce((s, ch) => s + stepOf(ch), 0);
        return { fs, stepOf, total };
      };

      const maxFs = Math.max(10, Math.min(15, Math.round(bw * 0.44)));
      const minFs = 9;
      let plan = computePlan(maxFs);

      for (let fs = maxFs; fs >= minFs; fs -= 0.5) {
        const p = computePlan(fs);
        plan = p;
        if (p.total <= availH) break;
      }

      let drawChars = chars;
      let truncated = false;
      if (plan.total > availH) {
        const ellipH = plan.fs * 0.95;
        let used = 0;
        const fitted = [];
        for (let i = 0; i < chars.length; i++) {
          const ch = chars[i];
          const step = plan.stepOf(ch);
          if (used + step + ellipH > availH) {
            truncated = true;
            break;
          }
          fitted.push(ch);
          used += step;
        }
        while (fitted.length > 0 && isSpace(fitted[fitted.length - 1])) fitted.pop();
        drawChars = fitted;
      }

      const finalH = drawChars.reduce((s, ch) => s + plan.stepOf(ch), 0) + (truncated ? plan.fs * 0.95 : 0);
      let cy = topStart + Math.max(0, (availH - finalH) / 2);

      ctx.fillStyle = textColor;
      ctx.font = `700 ${plan.fs}px ${RECAP_FONT_BASE}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      drawChars.forEach(ch => {
        const step = plan.stepOf(ch);
        if (!isSpace(ch)) {
          if (/[:\-—~()\[\]<>]/.test(ch)) {
            ctx.save();
            ctx.translate(bw / 2, cy + step / 2);
            ctx.rotate(Math.PI / 2);
            ctx.fillText(ch, 0, 0);
            ctx.restore();
          } else {
            ctx.fillText(ch, bw / 2, cy + step / 2);
          }
        }
        cy += step;
      });

      if (truncated) {
        ctx.fillText('⋮', bw / 2, cy + plan.fs * 0.45);
      }
      ctx.textBaseline = 'alphabetic';
    }
  }

  ctx.restore();
}

function drawShelfCubeNameplate(ctx, monthLabel, count, cx, cy, maxW) {
  const plateText = count > 0 ? `${monthLabel} · ${count}` : monthLabel;
  ctx.font = `800 13px ${RECAP_FONT_BASE}`;
  const pw = Math.min(maxW - 12, Math.max(58, ctx.measureText(plateText).width + 20));
  const ph = 20;
  const px = cx - pw / 2;
  const py = cy - ph / 2;

  ctx.fillStyle = '#FCF9F2';
  drawRoundedRectCanvas(ctx, px, py, pw, ph, 10);
  ctx.fill();
  ctx.strokeStyle = '#BA9B72';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.fillStyle = count > 0 ? '#4A3A2E' : '#A18E7A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(plateText, cx, cy + 0.5);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function buildRecapShelfImage(items, imgMap, colorMap, meta, spec) {
  const summary = getRecapSummaryData(items, meta);
  const { w: W, h: H } = spec;
  const { canvas, ctx } = getRecapFrame(W, H);
  const isSquare = spec.key === '1:1';
  const isTall = spec.key === '9:16';
  const isYear = meta.scope === 'year';

  const headerBottom = drawRecapCenteredHeader(
    ctx,
    W,
    summary,
    isTall ? 102 : (isSquare ? 64 : 68),
    !isTall
  );

  const SHELF_X = 56;
  const SHELF_W = W - SHELF_X * 2;
  const shelfTop = headerBottom + (isSquare ? 22 : (isTall ? 38 : 26));
  const shelfBottom = H - (isSquare ? 72 : 82);
  const SHELF_H = shelfBottom - shelfTop;

  const FRAME_SIDE = 18;
  const FRAME_TOP = 18;
  const FRAME_BOT = 32;
  const DIV_X = 14;
  const DIV_Y = 28;

  ctx.fillStyle = '#D5B891';
  drawRoundedRectCanvas(ctx, SHELF_X, shelfTop, SHELF_W, SHELF_H, 16);
  ctx.fill();
  ctx.strokeStyle = '#B89468';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const cols = isYear ? (isTall ? 3 : 4) : 1;
  const rows = isYear ? (isTall ? 4 : 3) : 1;

  const cellW = (SHELF_W - FRAME_SIDE * 2 - (cols - 1) * DIV_X) / cols;
  const cellH = (SHELF_H - FRAME_TOP - FRAME_BOT - (rows - 1) * DIV_Y) / rows;

  const byMonth = Array.from({ length: 12 }, () => []);
  items.forEach(b => {
    const mNum = (b.endDate && String(b.endDate).length >= 7) ? parseInt(String(b.endDate).slice(5, 7), 10) : 1;
    byMonth[Math.min(11, Math.max(0, (mNum || 1) - 1))].push(b);
  });

  // 12종 소품 중복 없는 연도별 셔플 큐
  const baseProps = ['cat', 'fern', 'mug', 'stack', 'lamp', 'teapot', 'candle', 'terrarium', 'yarn', 'cactus', 'hourglass', 'globe'];
  const buildShuffledProps = (seedOffset = 0) => {
    const arr = [...baseProps];
    let s = (hashRecapSeed(meta.year) + seedOffset * 97 + 13) % 2147483647;
    if (s <= 0) s += 2147483646;
    const nextRand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  };
  let shuffleRound = 0;
  let decoQueue = buildShuffledProps(shuffleRound++);
  const takeCubeProp = (allowCat = true) => {
    if (decoQueue.length === 0) decoQueue = buildShuffledProps(shuffleRound++);
    if (!allowCat) {
      let idx = decoQueue.findIndex(k => k !== 'cat');
      if (idx === -1) {
        decoQueue = [...decoQueue, ...buildShuffledProps(shuffleRound++)];
        idx = decoQueue.findIndex(k => k !== 'cat');
      }
      return decoQueue.splice(idx, 1)[0];
    }
    return decoQueue.shift();
  };

  const cellsToDraw = isYear
    ? Array.from({ length: 12 }, (_, mIdx) => ({ list: byMonth[mIdx], label: `${mIdx + 1}월` }))
    : [{ list: items, label: `${meta.month}월` }];

  cellsToDraw.forEach((cellInfo, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const cx = SHELF_X + FRAME_SIDE + c * (cellW + DIV_X);
    const cy = shelfTop + FRAME_TOP + r * (cellH + DIV_Y);

    ctx.save();
    drawRoundedRectCanvas(ctx, cx, cy, cellW, cellH, 6);
    ctx.clip();
    ctx.fillStyle = '#F3ECE0';
    ctx.fillRect(cx, cy, cellW, cellH);

    const topGrad = ctx.createLinearGradient(0, cy, 0, cy + 22);
    topGrad.addColorStop(0, 'rgba(92,73,60,0.12)');
    topGrad.addColorStop(1, 'rgba(92,73,60,0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(cx, cy, cellW, 22);

    const sideGrad = ctx.createLinearGradient(cx, 0, cx + 10, 0);
    sideGrad.addColorStop(0, 'rgba(92,73,60,0.06)');
    sideGrad.addColorStop(1, 'rgba(92,73,60,0)');
    ctx.fillStyle = sideGrad;
    ctx.fillRect(cx, cy, 10, cellH);

    const floorY = cy + cellH;
    const list = cellInfo.list;
    const padX = isYear ? 12 : 34;
    const availW = cellW - padX * 2;
    const maxBookH = cellH - (isYear ? 28 : 48);

    if (list.length === 0) {
      const kind = takeCubeProp(true);
      const propScale = isYear ? Math.min(1.08, Math.min(cellW / 185, cellH / 205)) : 1.3;
      drawCubeDecoProp(ctx, kind, cx + cellW / 2, floorY, propScale);
    } else {
      const spineGap = list.length >= 9 ? 3 : (isYear ? 5 : 9);
      const baseW = isYear ? (isTall ? 46 : 38) : 64;
      const rawWidths = list.map(b => {
        const p = parseInt(b.totalPage, 10) || 260;
        return Math.round(baseW * Math.max(0.75, Math.min(1.42, p / 260)));
      });
      let totalW = rawWidths.reduce((a, b) => a + b, 0) + Math.max(0, list.length - 1) * spineGap;
      let widths = rawWidths;
      if (totalW > availW) {
        const usable = Math.max(list.length * 8, availW - Math.max(0, list.length - 1) * spineGap);
        const rawOnly = rawWidths.reduce((a, b) => a + b, 0);
        widths = rawWidths.map(w => Math.max(8, Math.floor((w / rawOnly) * usable)));
        totalW = widths.reduce((a, b) => a + b, 0) + Math.max(0, list.length - 1) * spineGap;
      }

      const remainW = availW - totalW;
      const miniThreshold = isYear ? 64 : 110;
      const hasMiniProp = list.length <= (isYear ? 2 : 9) && remainW >= miniThreshold;
      const startX = hasMiniProp ? (cx + padX) : (cx + padX + Math.floor(Math.max(0, remainW) / 2));

      let cursorX = startX;
      list.forEach((b, bIdx) => {
        const bw = widths[bIdx];
        const titleLen = String(b.title || '').trim().length;
        const hBase = 0.76 + ((hashRecapSeed(b.id || b.title) % 19) / 100);
        const hVar = titleLen >= 10 ? Math.max(0.88, hBase) : hBase;
        const bh = Math.round(maxBookH * Math.min(1, hVar));
        const rawCol = colorMap[b.id] || getRecapItemFallbackColor(b, bIdx);
        const spineCol = toneDownSpineColor(rawCol);
        const isLast = bIdx === list.length - 1;
        const canLean = isLast && !hasMiniProp && list.length >= 2 && list.length <= 5 && remainW >= 46;
        drawSingleBookSpine(ctx, b, cursorX, floorY, bw, bh, spineCol, canLean ? 0.065 : 0);
        cursorX += bw + spineGap;
      });

      if (hasMiniProp) {
        const freeRight = (cx + cellW - padX) - cursorX;
        const propKind = takeCubeProp(freeRight >= 88);
        const propScale = propKind === 'cat'
          ? Math.min(isYear ? 0.92 : 1.15, (freeRight - 6) / 96)
          : Math.min(isYear ? 0.92 : 1.05, (freeRight - 6) / 76);
        const propCenterX = cursorX + freeRight / 2;
        drawCubeDecoProp(ctx, propKind, propCenterX, floorY, propScale);
      }
    }
    ctx.restore();

    ctx.strokeStyle = 'rgba(130,98,64,0.22)';
    ctx.lineWidth = 1.4;
    drawRoundedRectCanvas(ctx, cx, cy, cellW, cellH, 6);
    ctx.stroke();

    const plankCenterY = cy + cellH + (r === rows - 1 ? FRAME_BOT : DIV_Y) / 2;
    drawShelfCubeNameplate(ctx, cellInfo.label, list.length, cx + cellW / 2, plankCenterY, cellW);
  });

  drawRecapFooter(ctx, W, H, '');
  return {
    styleKey: 'shelf',
    label: isYear ? '12칸 큐브 책장형 (월별 책등)' : '감성 책장형 (월별 책등)',
    dataUrl: canvas.toDataURL('image/png'),
    fileName: `${summary.filePrefix}_책장형.png`
  };
}

// ── ④ 표지 콜라주형 (모자이크 격자 + 빈칸 요약 타일 자동 채움) ──
function buildRecapCollageImage(items, imgMap, colorMap, meta, spec) {
  const summary = getRecapSummaryData(items, meta);
  const { theme } = summary;
  const { w: W, h: H } = spec;
  const { canvas, ctx } = getRecapFrame(W, H);
  const count = items.length;
  const PAD_X = 56;
  const gridW = W - PAD_X * 2;

  const drawStatTile = (x, y, tw, th, filled, bigText, smallText = '') => {
    ctx.fillStyle = filled ? theme.accentMain : '#FFFFFF';
    drawRoundedRectCanvas(ctx, x, y, tw, th, 16);
    ctx.fill();
    ctx.strokeStyle = filled ? theme.accentMain : theme.accentBorder;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = filled ? '#FFFFFF' : '#1C1917';
    const bigFont = Math.max(20, Math.min(34, Math.round(tw * 0.18)));
    ctx.font = `800 ${bigFont}px ${RECAP_FONT_BASE}`;
    if (smallText) {
      ctx.fillText(smallText, x + tw / 2, y + th / 2 - bigFont * 0.62);
      ctx.fillText(bigText, x + tw / 2, y + th / 2 + bigFont * 0.56);
    } else {
      ctx.fillText(bigText, x + tw / 2, y + th / 2);
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
  };

  let gridTop = 62;
  let gridBottom = H - 78;
  let cols = 5, rows = 6, useHeader = false, statTiles = [];

  if (count <= 4) {
    useHeader = true;
    cols = count === 1 ? 1 : 2;
    rows = Math.ceil(count / cols);
  } else {
    const statPool = [
      { filled: true, big: meta.scope === 'month' ? `${meta.month}월` : `${meta.year}년`, small: meta.scope === 'month' ? `${meta.year}` : '' },
      { filled: false, big: `총 ${count}${theme.unit}`, small: '' },
      theme.isBook && summary.totalPages > 0
        ? { filled: true, big: `${summary.totalPages.toLocaleString()}p`, small: '' }
        : { filled: true, big: summary.verb, small: meta.scope === 'month' ? '이달의 기록' : '연간 기록' },
      { filled: false, big: `★ ${summary.avgStar}`, small: '평균' }
    ];

    const gridHNoHdr = gridBottom - gridTop;
    const gridRatio = gridW / gridHNoHdr;
    const targetTileRatio = theme.isBook ? 0.8 : 0.92;
    let best = null;

    for (let c = 3; c <= 8; c++) {
      const rBase = Math.ceil(count / c);
      const rCandidates = [rBase];
      if (rBase * c - count < 4) rCandidates.push(Math.ceil((count + 4) / c));
      rCandidates.forEach(r => {
        const free = c * r - count;
        const tileR = (gridW / c) / (gridHNoHdr / r);
        if (tileR < 0.56 || tileR > 1.35) return;
        const ratioErr = Math.abs((c * targetTileRatio) / r - gridRatio);
        const bonus = free === 4 ? -0.25 : (free === 0 ? -0.18 : (free >= 1 && free <= 3 ? -0.08 : 0.35));
        const score = ratioErr + bonus + (free > 6 ? 1 : 0);
        if (!best || score < best.score) best = { c, r, free, score };
      });
    }

    if (best && best.free >= 1 && best.free <= 4) {
      cols = best.c;
      rows = best.r;
      statTiles = statPool.slice(0, best.free);
    } else {
      useHeader = true;
      cols = best ? best.c : Math.min(6, Math.max(3, Math.ceil(Math.sqrt(count))));
      rows = Math.ceil(count / cols);
    }
  }

  if (useHeader) {
    const hdrBottom = drawRecapCenteredHeader(ctx, W, summary, spec.key === '1:1' ? 68 : 88, true);
    gridTop = hdrBottom + 32;
  }

  const gap = cols >= 6 ? 14 : 18;
  const availH = gridBottom - gridTop;
  const tileW = Math.floor((gridW - (cols - 1) * gap) / cols);
  let tileH = Math.floor((availH - (rows - 1) * gap) / rows);
  if (useHeader && count <= 4) {
    tileH = Math.min(tileH, Math.round(tileW * 1.32));
  }
  const actualTotalH = rows * tileH + (rows - 1) * gap;
  const startY = gridTop + Math.max(0, Math.floor((availH - actualTotalH) / 2));

  // 요약 타일 위치 선정 (충돌 없음 보장)
  const statPosMap = {};
  if (statTiles.length > 0) {
    const totalSlots = cols * rows;
    const picked = [];
    const tryPick = (idx) => {
      if (idx >= 0 && idx < totalSlots && !picked.includes(idx) && picked.length < statTiles.length) picked.push(idx);
    };
    tryPick(0);
    if (statTiles.length >= 2) tryPick(1);
    if (statTiles.length >= 3) tryPick(Math.floor(rows / 2) * cols + Math.max(0, cols - 2));
    if (statTiles.length >= 4) tryPick(Math.min(rows - 1, Math.floor(rows / 2) + 1) * cols + Math.max(0, cols - 2));
    for (let k = totalSlots - 1; picked.length < statTiles.length && k >= 0; k--) tryPick(k);
    picked.forEach((slotIdx, i) => { statPosMap[slotIdx] = statTiles[i]; });
  }

  let itemIdx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const slotIdx = r * cols + c;
      const x = PAD_X + c * (tileW + gap);
      const y = startY + r * (tileH + gap);

      if (statPosMap[slotIdx]) {
        const st = statPosMap[slotIdx];
        drawStatTile(x, y, tileW, tileH, st.filled, st.big, st.small);
      } else if (itemIdx < count) {
        const item = items[itemIdx++];
        drawRecapCoverFit(ctx, imgMap[item.id], item, x, y, tileW, tileH, 14, 'contain', colorMap[item.id]);
        ctx.strokeStyle = 'rgba(0,0,0,0.06)';
        ctx.lineWidth = 1.2;
        drawRoundedRectCanvas(ctx, x, y, tileW, tileH, 14);
        ctx.stroke();
      }
    }
  }

  drawRecapFooter(ctx, W, H, '');
  return {
    styleKey: 'collage',
    label: '표지 콜라주형 (모자이크)',
    dataUrl: canvas.toDataURL('image/png'),
    fileName: `${summary.filePrefix}_콜라주.png`
  };
}

// ── ⑤ 통계 포스터형 (인포그래픽: 미니 표지 + 월별/주차별 막대 + 분야 도넛 + 요약 바) ──
function buildRecapPosterImage(items, imgMap, colorMap, meta, spec) {
  const summary = getRecapSummaryData(items, meta);
  const { theme } = summary;
  const { w: W, h: H } = spec;
  const { canvas, ctx } = getRecapFrame(W, H);
  const isSquare = spec.key === '1:1';
  const isTall = spec.key === '9:16';
  const PAD_X = 56;
  const innerW = W - PAD_X * 2;
  const ymStr = `${meta.year}-${String(meta.month).padStart(2, '0')}`;

  // 헤더
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accentMain;
  ctx.font = `700 ${isSquare ? 18 : 21}px ${RECAP_FONT_BASE}`;
  ctx.fillText(summary.eyebrow, W / 2, isSquare ? 72 : 90);
  ctx.fillStyle = '#1C1917';
  ctx.font = `800 ${isSquare ? 42 : 50}px ${RECAP_FONT_BASE}`;
  ctx.fillText(summary.titleMain, W / 2, isSquare ? 120 : 148);
  ctx.textAlign = 'left';

  // 상단 미니 표지 컬렉션 카드
  const coverCardY = isSquare ? 146 : (isTall ? 196 : 186);
  const coverCardH = isSquare ? 172 : (isTall ? 286 : 254);
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRectCanvas(ctx, PAD_X, coverCardY, innerW, coverCardH, 24);
  ctx.fill();
  ctx.strokeStyle = '#E7E5E4';
  ctx.lineWidth = 2;
  ctx.stroke();

  const innerPadX = 24, innerPadY = 20;
  const stripW = innerW - innerPadX * 2;
  const stripH = coverCardH - innerPadY * 2;
  const cCount = items.length;
  const thumbRows = cCount <= 13 ? (cCount <= 7 ? 1 : (isSquare ? 1 : 2)) : (cCount <= 28 ? 2 : 3);
  const thumbCols = Math.ceil(cCount / thumbRows);
  const tg = thumbCols > 10 ? 8 : 12;
  let tw = Math.floor((stripW - (thumbCols - 1) * tg) / thumbCols);
  let th = Math.floor((stripH - (thumbRows - 1) * tg) / thumbRows);
  const maxTw = Math.round(th * (theme.isBook ? 0.78 : 0.92));
  if (tw > maxTw) tw = maxTw;
  const totalBlockH = thumbRows * th + (thumbRows - 1) * tg;
  const stripStartY = coverCardY + innerPadY + Math.floor((stripH - totalBlockH) / 2);

  for (let r = 0; r < thumbRows; r++) {
    const rowSlice = items.slice(r * thumbCols, (r + 1) * thumbCols);
    const rw = rowSlice.length * tw + Math.max(0, rowSlice.length - 1) * tg;
    const rx = PAD_X + innerPadX + Math.floor((stripW - rw) / 2);
    const ry = stripStartY + r * (th + tg);
    rowSlice.forEach((item, idx) => {
      drawRecapCoverFit(ctx, imgMap[item.id], item, rx + idx * (tw + tg), ry, tw, th, 6, 'cover', colorMap[item.id]);
    });
  }

  // 중단 좌/우 통계 카드
  const midY = coverCardY + coverCardH + (isSquare ? 22 : 30);
  const midH = isSquare ? 556 : (isTall ? 670 : 636);
  const halfGap = 24;
  const halfW = Math.floor((innerW - halfGap) / 2);

  // 좌측: 막대 차트 (연간=1~12월 / 월별=1~5주)
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRectCanvas(ctx, PAD_X, midY, halfW, midH, 24);
  ctx.fill();
  ctx.strokeStyle = '#E7E5E4';
  ctx.lineWidth = 2;
  ctx.stroke();

  const isYear = meta.scope === 'year';
  ctx.fillStyle = '#1C1917';
  ctx.font = `800 24px ${RECAP_FONT_BASE}`;
  ctx.fillText(isYear ? (theme.isBook ? '월별 독서량' : '월별 감상량') : '주차별 기록', PAD_X + 28, midY + 46);

  const bBins = isYear ? 12 : 5;
  const bCounts = Array(bBins).fill(0);
  items.forEach(item => {
    const dStr = getRecapItemDateInScope(item, meta.scope, ymStr, theme.isBook);
    if (isYear) {
      const m = dStr.length >= 7 ? parseInt(dStr.slice(5, 7), 10) : 1;
      bCounts[Math.min(11, Math.max(0, (m || 1) - 1))] += 1;
    } else {
      const d = dStr.length >= 10 ? parseInt(dStr.slice(8, 10), 10) : 1;
      bCounts[Math.min(4, Math.max(0, Math.ceil((d || 1) / 7) - 1))] += 1;
    }
  });
  const maxBin = Math.max(1, ...bCounts);
  const chartX = PAD_X + 28;
  const chartW = halfW - 56;
  const chartTop = midY + 98;
  const chartBottom = midY + midH - 64;
  const chartH = chartBottom - chartTop;

  ctx.strokeStyle = '#F5F5F4';
  ctx.lineWidth = 1.5;
  for (let i = 0; i <= 4; i++) {
    const ly = chartTop + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(chartX, ly);
    ctx.lineTo(chartX + chartW, ly);
    ctx.stroke();
  }

  const slotW = chartW / bBins;
  const barW = isYear ? Math.max(12, Math.floor(slotW * 0.62)) : Math.max(26, Math.floor(slotW * 0.56));
  bCounts.forEach((cnt, idx) => {
    const bx = chartX + idx * slotW + (slotW - barW) / 2;
    const bh = cnt > 0 ? Math.max(14, Math.round((cnt / maxBin) * (chartH - 18))) : 4;
    ctx.fillStyle = cnt === maxBin && cnt > 0 ? theme.accentMain : (cnt > 0 ? mixHex(theme.accentMain, '#FFFFFF', 0.42) : '#E7E5E4');
    drawRoundedRectCanvas(ctx, bx, chartBottom - bh, barW, bh, 7);
    ctx.fill();

    if (cnt > 0) {
      ctx.fillStyle = '#44403C';
      ctx.font = `700 ${isYear ? 15 : 18}px ${RECAP_FONT_BASE}`;
      ctx.textAlign = 'center';
      ctx.fillText(String(cnt), bx + barW / 2, chartBottom - bh - 8);
    }
    ctx.fillStyle = '#78716C';
    ctx.font = `600 ${isYear ? 14 : 17}px ${RECAP_FONT_BASE}`;
    ctx.textAlign = 'center';
    ctx.fillText(isYear ? `${idx + 1}` : `${idx + 1}주`, bx + barW / 2, chartBottom + 28);
  });
  ctx.textAlign = 'left';

  // 우측: 분야별 비중 도넛 차트
  const rightX = PAD_X + halfW + halfGap;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRectCanvas(ctx, rightX, midY, halfW, midH, 24);
  ctx.fill();
  ctx.strokeStyle = '#E7E5E4';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#1C1917';
  ctx.font = `800 24px ${RECAP_FONT_BASE}`;
  ctx.fillText('분야별 비중', rightX + 28, midY + 46);

  const catMap = {};
  items.forEach(item => {
    const k = String(item.category || '기타').trim() || '기타';
    catMap[k] = (catMap[k] || 0) + 1;
  });
  const sortedCats = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const topCats = sortedCats.slice(0, 5);
  if (sortedCats.length > 5) {
    const rest = sortedCats.slice(5).reduce((s, [, v]) => s + v, 0);
    topCats.push(['기타', rest]);
  }

  const donutCX = rightX + halfW / 2;
  const donutR = isSquare ? 116 : 132;
  const donutCY = midY + (isSquare ? 214 : 244);
  let angle = -Math.PI / 2;
  topCats.forEach(([, val], idx) => {
    const slice = (val / Math.max(1, items.length)) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(donutCX, donutCY);
    ctx.arc(donutCX, donutCY, donutR, angle, angle + slice);
    ctx.closePath();
    ctx.fillStyle = theme.chartColors[idx % theme.chartColors.length];
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.stroke();
    angle += slice;
  });
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(donutCX, donutCY, donutR * 0.54, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1C1917';
  ctx.textAlign = 'center';
  ctx.font = `800 28px ${RECAP_FONT_BASE}`;
  ctx.fillText(`${items.length}${theme.unit}`, donutCX, donutCY + 8);
  ctx.textAlign = 'left';

  // 범례 (2열)
  const legendY0 = donutCY + donutR + (isSquare ? 42 : 52);
  topCats.forEach(([label, val], idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const lx = rightX + 32 + col * Math.floor((halfW - 44) / 2);
    const ly = legendY0 + row * 40;
    const pct = Math.round((val / Math.max(1, items.length)) * 100);
    ctx.fillStyle = theme.chartColors[idx % theme.chartColors.length];
    ctx.beginPath();
    ctx.arc(lx + 7, ly - 5, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#44403C';
    ctx.font = `700 17px ${RECAP_FONT_BASE}`;
    ctx.fillText(fitTextCanvas(ctx, `${label} ${pct}%`, Math.floor((halfW - 60) / 2) - 20), lx + 22, ly + 1);
  });

  // 9:16 스토리 전용: 베스트 TOP 3 카드
  let stripTopY = midY + midH + (isSquare ? 22 : 30);
  if (isTall) {
    const topCardH = 420;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRectCanvas(ctx, PAD_X, stripTopY, innerW, topCardH, 24);
    ctx.fill();
    ctx.strokeStyle = '#E7E5E4';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#1C1917';
    ctx.font = `800 24px ${RECAP_FONT_BASE}`;
    ctx.fillText(meta.scope === 'month' ? '🏆 이달의 베스트 TOP 3' : '🏆 올해의 베스트 TOP 3', PAD_X + 28, stripTopY + 46);

    const bestList = [...items].sort((a, b) => (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0)).slice(0, 3);
    const bGap = 24;
    const bCardW = Math.floor((innerW - 56 - bGap * 2) / 3);
    const medals = ['🥇', '🥈', '🥉'];
    bestList.forEach((item, idx) => {
      const bx = PAD_X + 28 + idx * (bCardW + bGap);
      const by = stripTopY + 74;
      drawRecapCoverFit(ctx, imgMap[item.id], item, bx, by, bCardW, 246, 12, 'contain', colorMap[item.id]);
      ctx.fillStyle = '#1C1917';
      ctx.font = `700 19px ${RECAP_FONT_BASE}`;
      ctx.textAlign = 'center';
      ctx.fillText(fitTextCanvas(ctx, `${medals[idx]} ${item.title || ''}`, bCardW), bx + bCardW / 2, by + 280);
      const rv = parseFloat(item.rating) || 0;
      ctx.fillStyle = '#D97706';
      ctx.font = `700 18px ${RECAP_FONT_BASE}`;
      ctx.fillText(rv > 0 ? `★ ${rv.toFixed(1)}` : (item.category || ''), bx + bCardW / 2, by + 310);
      ctx.textAlign = 'left';
    });
    stripTopY += topCardH + 34;
  }

  // 하단 요약 바 (식빵 / 팝콘 환산)
  const stripH2 = isSquare ? 78 : 98;
  ctx.fillStyle = theme.accentSoft;
  drawRoundedRectCanvas(ctx, PAD_X, stripTopY, innerW, stripH2, 22);
  ctx.fill();
  ctx.strokeStyle = theme.accentBorder;
  ctx.lineWidth = 2;
  ctx.stroke();

  const tagCounts = {};
  items.forEach(item => {
    const tags = theme.isBook ? getBookItemTags(item) : getMediaItemTags(item);
    tags.forEach(t => {
      const clean = String(t || '').trim();
      if (clean) tagCounts[clean] = (tagCounts[clean] || 0) + 1;
    });
  });
  const topTagEntry = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0];
  const topTagTail = topTagEntry ? `  ·  최다 #${topTagEntry[0]}` : '';
  const bottomSummaryText = `${summary.pillText}${topTagTail}`;
  ctx.fillStyle = '#292524';
  ctx.font = `800 ${isSquare ? 22 : 25}px ${RECAP_FONT_BASE}`;
  ctx.textAlign = 'center';
  ctx.fillText(fitTextCanvas(ctx, bottomSummaryText, innerW - 40), W / 2, stripTopY + stripH2 / 2 + 8);
  ctx.textAlign = 'left';

  drawRecapFooter(ctx, W, H, '');
  return {
    styleKey: 'poster',
    label: '통계 포스터형 (인포그래픽)',
    dataUrl: canvas.toDataURL('image/png'),
    fileName: `${summary.filePrefix}_통계포스터.png`
  };
}

// ── 다운로드 & 스튜디오 UI 제어 ──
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

function openRecapStudioModal(initialScope = 'year') {
  const domain = currentStatsDomain || 'book';
  const isBook = domain === 'book';
  const years = getRecapAvailableYears(domain);
  const defaultYear = (initialScope === 'year' && currentStatsYear && years.includes(currentStatsYear))
    ? currentStatsYear
    : (currentDate.slice(0, 4) || years[0]);
  const defaultMonth = parseInt(currentDate.slice(5, 7), 10) || 1;

  window._recapStudioState = {
    domain,
    scope: initialScope === 'month' ? 'month' : 'year',
    year: defaultYear,
    month: defaultMonth,
    ratio: (window._recapStudioState && RECAP_RATIO_SPECS[window._recapStudioState.ratio]) ? window._recapStudioState.ratio : '4:5',
    excludeWebNovel: isBook ? !!window.mingleBookExcludeWebNovel : false,
    styles: { card: true, bar: true, shelf: isBook, collage: true, poster: true }
  };

  let modal = document.getElementById('modalRecapStudio');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modalRecapStudio';
    document.body.appendChild(modal);
  }
  modal.className = 'fixed inset-0 z-[95] bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4';
  modal.classList.remove('hidden');
  renderRecapStudioModal();
}

function closeRecapStudioModal() {
  document.getElementById('modalRecapStudio')?.classList.add('hidden');
}

function setRecapStudioScope(scope) {
  window._recapStudioState.scope = scope;
  renderRecapStudioModal();
}

function setRecapStudioYear(year) {
  window._recapStudioState.year = year;
  renderRecapStudioModal();
}

function setRecapStudioMonth(month) {
  window._recapStudioState.month = parseInt(month, 10) || 1;
  renderRecapStudioModal();
}

function setRecapStudioRatio(ratio) {
  window._recapStudioState.ratio = ratio;
  renderRecapStudioModal();
}

function toggleRecapStudioStyle(styleKey, checked) {
  window._recapStudioState.styles[styleKey] = !!checked;
}

function toggleRecapStudioExcludeWebNovel(checked) {
  window._recapStudioState.excludeWebNovel = !!checked;
  renderRecapStudioModal();
}

function renderRecapStudioModal() {
  const modal = document.getElementById('modalRecapStudio');
  if (!modal) return;
  const st = window._recapStudioState;
  const theme = getRecapTheme(st.domain);
  const years = getRecapAvailableYears(st.domain);
  const previewCount = getRecapItems(st.domain, st.scope, st.year, st.month, st.excludeWebNovel).length;

  const styleDefs = [
    { key: 'card', label: '월별 카드형 (3줄 압축)' },
    { key: 'bar', label: st.scope === 'year' ? '표지 막대형 (상·하반기 2단)' : '주차별 표지 막대형' },
    ...(theme.isBook ? [{ key: 'shelf', label: '12칸 큐브 책장형 (월별 책등)' }] : []),
    { key: 'collage', label: '표지 콜라주형 (모자이크)' },
    { key: 'poster', label: '통계 포스터형 (인포그래픽)' }
  ];

  const ratioBtns = Object.values(RECAP_RATIO_SPECS).map(spec => {
    const active = st.ratio === spec.key;
    return `<button type="button" onclick="setRecapStudioRatio('${spec.key}')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold border transition ${active ? `${theme.btnClass} text-white border-transparent shadow-2xs` : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'}">${spec.label}</button>`;
  }).join('');

  const yearOpts = years.map(y => {
    const cnt = getRecapItems(st.domain, 'year', y, 1, st.excludeWebNovel).length;
    return `<option value="${y}" ${y === st.year ? 'selected' : ''}>${y}년 (${cnt}${theme.unit})</option>`;
  }).join('');

  const monthOpts = Array.from({ length: 12 }, (_, idx) => {
    const m = idx + 1;
    const cnt = getRecapItems(st.domain, 'month', st.year, m, st.excludeWebNovel).length;
    return `<option value="${m}" ${m === st.month ? 'selected' : ''}>${m}월 (${cnt}${theme.unit})</option>`;
  }).join('');

  modal.innerHTML = `
    <div class="bg-white rounded-2xl p-4 max-w-sm w-full shadow-2xl max-h-[90vh] flex flex-col overflow-hidden border border-stone-200">
      <div class="flex items-center justify-between border-b border-stone-100 pb-2.5 shrink-0">
        <h4 class="text-xs font-extrabold text-stone-800">📸 ${theme.isBook ? '독서' : '감상'} 결산 이미지 스튜디오</h4>
        <button type="button" onclick="closeRecapStudioModal()" class="bg-stone-100 hover:bg-rose-100 hover:text-rose-500 text-stone-500 px-2 py-1 rounded-lg text-[10px] font-bold">✕ 닫기</button>
      </div>

      <div id="recapStudioScrollBody" class="flex-1 overflow-y-auto no-scrollbar py-3 space-y-3 text-xs">
        <!-- 기간 선택 -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-bold text-stone-500">📅 결산 기간</span>
            <span class="text-[10px] font-bold ${theme.isBook ? 'text-emerald-700' : 'text-indigo-700'} font-mono">대상 ${previewCount}${theme.unit}</span>
          </div>
          <div class="flex gap-1.5">
            <button type="button" onclick="setRecapStudioScope('year')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold border transition ${st.scope === 'year' ? 'bg-stone-800 text-white border-stone-800' : 'bg-stone-50 text-stone-600 border-stone-200'}">🗓️ 연간 전체</button>
            <button type="button" onclick="setRecapStudioScope('month')" class="flex-1 py-1.5 rounded-xl text-[11px] font-bold border transition ${st.scope === 'month' ? 'bg-stone-800 text-white border-stone-800' : 'bg-stone-50 text-stone-600 border-stone-200'}">📖 월별 선택</button>
          </div>
          <div class="flex gap-1.5">
            <select onchange="setRecapStudioYear(this.value)" class="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-1.5 text-[11px] font-bold text-stone-800">${yearOpts}</select>
            ${st.scope === 'month' ? `<select onchange="setRecapStudioMonth(this.value)" class="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-1.5 text-[11px] font-bold text-stone-800">${monthOpts}</select>` : ''}
          </div>
        </div>
        ${theme.isBook ? `
          <label class="flex items-center justify-between gap-2 bg-stone-50 border border-stone-200/80 rounded-xl px-2.5 py-1.5 text-[11px] font-bold text-stone-700 cursor-pointer select-none">
            <span>📕 웹소설 제외하고 집계</span>
            <input type="checkbox" ${st.excludeWebNovel ? 'checked' : ''} onchange="toggleRecapStudioExcludeWebNovel(this.checked)" class="rounded accent-emerald-600 w-3.5 h-3.5">
          </label>
        ` : ''}

        <!-- 비율 선택 -->
        <div class="space-y-1.5">
          <span class="text-[10px] font-bold text-stone-500 block">📐 이미지 비율</span>
          <div class="flex gap-1.5">${ratioBtns}</div>
        </div>

        <!-- 스타일 버전 선택 -->
        <div class="space-y-1.5 bg-stone-50 border border-stone-200/80 rounded-xl p-2.5">
          <span class="text-[10px] font-bold text-stone-500 block">🎨 생성할 버전 선택 (기본 전체)</span>
          <div class="grid grid-cols-1 gap-1.5">
            ${styleDefs.map(def => `
              <label class="flex items-center gap-2 text-[11px] font-bold text-stone-700 cursor-pointer select-none">
                <input type="checkbox" ${st.styles[def.key] ? 'checked' : ''} onchange="toggleRecapStudioStyle('${def.key}', this.checked)" class="rounded ${theme.isBook ? 'accent-emerald-600' : 'accent-indigo-600'} w-3.5 h-3.5">
                <span>${def.label}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <button type="button" id="btnRunRecapGenerate" onclick="runRecapStudioGenerate()" class="w-full py-2.5 ${theme.btnClass} text-white font-bold text-xs rounded-xl shadow-sm transition">
          ✨ 선택한 버전 이미지 만들기
        </button>

        <div id="recapStudioResults" class="space-y-3 pt-1"></div>
      </div>
    </div>
  `;
}

async function runRecapStudioGenerate() {
  const st = window._recapStudioState;
  const theme = getRecapTheme(st.domain);
  const spec = RECAP_RATIO_SPECS[st.ratio] || RECAP_RATIO_SPECS['4:5'];
  const items = getRecapItems(st.domain, st.scope, st.year, st.month, st.excludeWebNovel);

  if (items.length === 0) {
    alert(`선택한 기간(${st.scope === 'month' ? `${st.year}년 ${st.month}월` : `${st.year}년`})에 기록된 내역이 없어요!`);
    return;
  }

  const wanted = ['card', 'bar', 'shelf', 'collage', 'poster'].filter(k => {
    if (k === 'shelf' && !theme.isBook) return false;
    return !!st.styles[k];
  });
  if (wanted.length === 0) {
    alert('최소 1개 이상의 스타일 버전을 체크해 주세요!');
    return;
  }

  const btn = document.getElementById('btnRunRecapGenerate');
  const resultsEl = document.getElementById('recapStudioResults');
  const origTxt = btn ? btn.innerText : '';
  if (btn) {
    btn.disabled = true;
    btn.innerText = '⏳ 표지 불러와서 이미지 생성 중...';
  }
  if (resultsEl) resultsEl.innerHTML = '';

  try {
    const imgMap = {};
    const colorMap = {};
    await Promise.all(items.map(async (item, idx) => {
      const url = theme.isBook ? getBookCoverUrl(item) : formatMediaCoverUrl(item.cover);
      const img = await loadCorsSafeImageForCanvas(url);
      imgMap[item.id] = img;
      colorMap[item.id] = extractDominantColorFromImage(img, url, getRecapItemFallbackColor(item, idx));
    }));

    const generated = [];
    if (wanted.includes('card')) generated.push(...buildRecapCardPages(items, imgMap, colorMap, st, spec));
    if (wanted.includes('bar')) generated.push(buildRecapBarImage(items, imgMap, colorMap, st, spec));
    if (wanted.includes('shelf') && theme.isBook) generated.push(buildRecapShelfImage(items, imgMap, colorMap, st, spec));
    if (wanted.includes('collage')) generated.push(buildRecapCollageImage(items, imgMap, colorMap, st, spec));
    if (wanted.includes('poster')) generated.push(buildRecapPosterImage(items, imgMap, colorMap, st, spec));

    window._annualGeneratedImages = generated;

    if (resultsEl) {
      resultsEl.innerHTML = `
        <p class="text-[10px] text-stone-500 bg-stone-50 p-2 rounded-xl border border-stone-200/70">
          💡 총 <b>${generated.length}장</b> 완성 (${spec.label})! 아래에서 마음에 드는 이미지만 <b>한 장씩 저장</b>하거나 꾹 눌러 저장해 주세요.
        </p>
        ${generated.map((g, i) => `
          <div class="bg-stone-50 p-2.5 rounded-xl border border-stone-200 space-y-2">
            <div class="flex items-center justify-between text-[11px] font-bold text-stone-700 px-0.5">
              <span>${escapeRecapHtml(g.label)}</span>
              <span class="text-[10px] font-mono text-stone-400">${i + 1}/${generated.length}</span>
            </div>
            <img src="${g.dataUrl}" class="w-full rounded-lg border border-stone-200 shadow-2xs">
            <button type="button" onclick="downloadAnnualSingleImage(${i})" class="w-full py-2 ${theme.btnClass} text-white font-bold text-xs rounded-xl shadow-2xs transition">
              📥 이 이미지 저장
            </button>
          </div>
        `).join('')}
      `;
      resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } catch (err) {
    console.error(err);
    alert('결산 이미지 생성 중 오류가 발생했어요.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerText = origTxt || '✨ 선택한 버전 이미지 만들기';
    }
  }
}

function exportAnnualStatsImages() {
  openRecapStudioModal('year');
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
