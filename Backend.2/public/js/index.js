const deleteBtn = document.querySelector(".dlt");

deleteBtn.addEventListener("click", async () => {
  const student = document.querySelector("#studentName");
  const sid = document.querySelector("#studentSid");
  if (!student.value || !sid.value) {
    alert("Please enter student name and sid");
    return;
  }
  const res = await fetch("/delete", {
    method: "DELETE",
    headers: { "content-Type": "application/json" },
    body: JSON.stringify({
      studentName: student.value,
      studentSid: sid.value,
    }),
  });
  // take respone from backend
  const data = await res.json();
  if (!res.ok) {
    alert(`${data.message}|| user is not found`);
  } else {
    alert(`${data.message}`);
  }
});

