function showWelcome() {
    alert("أهلاً بكم في تقرير أساسيات منصات التجارة الإلكترونية - إعداد الطالبة رانيا محمد عبد المولى السعيد عبدالله.");
    document.getElementById("welcome-note").innerHTML = "تم الترحيب بنجاح! أهلاً بك في عرض التقرير البحثي.";
    document.getElementById("welcome-note").style.color = "#1b5e20";
}

function toggleConclusion() {
    let box = document.getElementById("conclusion-box");
    if (box.style.display === "none") {
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
}
