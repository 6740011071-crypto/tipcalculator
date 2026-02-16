
let percent = 0;
function setPercent(p) {
  percent = p;
}

async function calculateTip() {
  const bill = parseFloat(document.getElementById("bill").value) || 0;

  if (percent === 0) {
    alert("กรุณาเลือกเปอร์เซ็นต์ทิป");
    return;
  }

  try {
    const res = await fetch("/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bill, percent })
    });

    const data = await res.json();

 
    document.getElementById("tipTotal").innerText = data.tip;
    document.getElementById("billTotal").innerText = data.total;

  } catch (err) {
    console.error(err);
    alert("เกิดข้อผิดพลาด");
  }
}
