const Btn = document.querySelector(".btn");

Btn.addEventListener("click", async () => {
  const newName = document.querySelector("#studentName");
  const sid = document.querySelector("#studentSid");
  if (!newName.value || !sid.value) {
    alert("Please enter student name and sid");
    return;
  }
  const newNameValue = newName.value.trim();
  const sidValue = sid.value.trim();

  const res = await fetch("/update-file", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentSid: Number(sidValue), newName:newNameValue }),
  });
  // take respone from backend
  const data = await res.json();
  if (!res.ok) {
    alert(`${data.message}|| user is not found`);
  } else {
    alert(`${data.message} dt is update`);
  }
});
