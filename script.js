document.getElementById("companyForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const company = {
    name: document.getElementById("companyName").value,
    jobType: document.getElementById("jobType").value,
    applicationDate: document.getElementById("applicationDate").value,
    status: document.getElementById("status").value,
    interviewDate: document.getElementById("interviewDate").value,
    memo: document.getElementById("memo").value
  };

  const stored = JSON.parse(localStorage.getItem("companies") || "[]");
  stored.push(company);
  localStorage.setItem("companies", JSON.stringify(stored));

  window.location.href = "result.html";


});
