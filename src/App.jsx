import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function App() {

const navigate = useNavigate();
const [records, setRecords] = useState([]);
const [isLoaded, setIsLoaded] = useState(false);

const [date, setDate] = useState("");
const [time, setTime] = useState("");
const [content, setContent] = useState("");
const [selectedMonth, setSelectedMonth] = useState("2026-08");
const [selectedRecord, setSelectedRecord] = useState(null);
const totalTime = records.reduce(
  (sum, record) => sum + Number(record.time),
  0
);

const currentMonth = selectedMonth;

const monthlyTime = records
  .filter((record) => record.date.startsWith(currentMonth))
  .reduce((sum, record) => sum + Number(record.time), 0);
const [year, month] = selectedMonth.split("-");

const daysInMonth = new Date(
  year,
  month,
  0
).getDate();

const calendarDays = [];

for (let i = 1; i <= daysInMonth; i++) {
  calendarDays.push(i);
}
const firstDay = new Date(
  Number(year),
  Number(month) - 1,
  1
).getDay();
console.log(daysInMonth);
console.log(calendarDays);
function handleSave() {
  if (!date || !time || !content) {
    alert("すべて入力してください！");
    return;
  }

  const newRecord = {
    date: date,
    time: time,
    content: content,
  };

setRecords((prevRecords) => [...prevRecords, newRecord]);

  setDate("");
  setTime("");
  setContent("");
}

// ← handleSaveが終わったあとに書く！
function handleDelete(index) {
  const newRecords = records.filter((_, i) => i !== index);
  setRecords(newRecords);
}
useEffect(() => {
  const savedRecords = localStorage.getItem("records");

  if (savedRecords) {
    setRecords(JSON.parse(savedRecords));
  }

  setIsLoaded(true);
}, []);

useEffect(() => {
  if (isLoaded) {
    localStorage.setItem("records", JSON.stringify(records));
  }
}, [records, isLoaded]);
return (
    <div style={{ padding: "20px" }}>
      <h1>🎻 バイオリン練習記録アプリ</h1>

      <h2>練習を記録する</h2>
<div>
  <label>集計する月</label>
  <br />
  <input
    type="month"
    value={selectedMonth}
    onChange={(e) => setSelectedMonth(e.target.value)}
  />
</div>

<br />
      <div>
        <label>日付</label>
        <br />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>練習時間（分）</label>
        <br />
        <input
          type="number"
          placeholder="60"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>練習内容</label>
        <br />
        <textarea
          rows="5"
          cols="40"
          placeholder="例：スケール、ビブラート、曲の練習"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <br />

<button onClick={handleSave}>
  保存
</button>

<br />

<button
  onClick={() => {
    navigate("/");
  }}
>
ホームへ戻る
</button>

<h2>⏱️ 総練習時間：{totalTime} 分</h2>

<h2>📅 {selectedMonth} の練習時間：{monthlyTime} 分</h2>


<h2>📅 カレンダー</h2>

<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: "10px"
  }}
>

<div>日</div>
<div>月</div>
<div>火</div>
<div>水</div>
<div>木</div>
<div>金</div>
<div>土</div>


{Array(firstDay).fill(null).map((_, index) => (
  <div key={"empty" + index}></div>
))}





{calendarDays.map((day) => {
  const calendarDate = `${selectedMonth}-${String(day).padStart(2,"0")}`;

const practice = records.find(
  (record) => record.date === calendarDate
);

const today = new Date();
const todayString = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;

  return (
  <div
  key={day}
onClick={() => {
  if (practice) {
    navigate("/detail", {
      state: practice
    });
  }
}}
style={{
  border: "1px solid #ccc",
  padding: "10px",
  minHeight: "60px",
  cursor: "pointer",
backgroundColor: calendarDate === todayString ? "#fff3cd" : "white"
}}
>
    
      {day}日

      {practice && (
        <div>
          🎻{practice.time}分
        </div>
      )}

    </div>
  );
})}

</div>


{selectedRecord && (
  <div>
    <h2>🎻 練習詳細</h2>

    <p>📅 {selectedRecord.date}</p>

    <p>
      ⏱️ {selectedRecord.time} 分
    </p>

    <p>
      📝 {selectedRecord.content}
    </p>

    <button onClick={() => setSelectedRecord(null)}>
      閉じる
    </button>
  </div>
)}
    </div>
  );
}

export default App;

