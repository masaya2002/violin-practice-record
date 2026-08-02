import { useLocation, useNavigate } from "react-router-dom";

function RecordDetail() {

  const location = useLocation();
  const navigate = useNavigate();

  const record = location.state;
function handleDelete() {

  const savedRecords = JSON.parse(
    localStorage.getItem("records")
  );


  const updatedRecords = savedRecords.filter(
    (item) => item.date !== record.date
  );


  localStorage.setItem(
    "records",
    JSON.stringify(updatedRecords)
  );


  navigate("/");
}

  return (
    <div style={{padding:"20px"}}>

      <h1>🎻 練習詳細</h1>

      <p>📅 日付：{record.date}</p>

      <p>⏱️ 時間：{record.time} 分</p>

<p>📝 内容：{record.content}</p>

<button
  onClick={() => {
    navigate("/edit", {
      state: record
    });
  }}
>
編集
</button>
<br />

<button
  onClick={handleDelete}
>
🗑️ 削除
</button>
<br />

<button
  onClick={() => {
    navigate("/");
  }}
>
ホームへ戻る
</button>

    </div>
  );
}

export default RecordDetail;