import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditRecord() {

  const location = useLocation();
  const navigate = useNavigate();

  const record = location.state;

  const [time, setTime] = useState(record.time);
  const [content, setContent] = useState(record.content);


  function handleSave() {

    const savedRecords = JSON.parse(
      localStorage.getItem("records")
    );


    const updatedRecords = savedRecords.map((item) => {

      if (item.date === record.date) {
        return {
          ...item,
          time: time,
          content: content
        };
      }

      return item;
    });


    localStorage.setItem(
      "records",
      JSON.stringify(updatedRecords)
    );


    navigate("/detail", {
      state: {
        date: record.date,
        time: time,
        content: content
      }
    });

  }


  return (
    <div style={{padding:"20px"}}>

      <h1>✏️ 練習記録編集</h1>

      <p>📅 日付：{record.date}</p>


      <p>
        ⏱️ 練習時間：
        <input
          type="number"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        分
      </p>


      <p>
        📝 内容：
      </p>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="5"
        cols="40"
      />


      <br />


      <button onClick={handleSave}>
        保存
      </button>


      <br />


      <button
        onClick={() => {
          navigate("/detail", {
            state: record
          });
        }}
      >
        戻る
      </button>


    </div>
  );
}

export default EditRecord;