
  // ا رقم الموبايل
  var companies = { "010": "فودافون", "011": "اتصالات", "012": "أورنج", "015": "WE" };

  function phone() {
    var phone = document.getElementById("phone").value.trim();
    var ok = /^01[0125]\d{8}$/.test(phone);
    var el = document.getElementById("phoneResult");
    if (ok) {
      var company = companies[phone.substr(0, 3)];
      el.innerHTML = "<b>رقم صحيح ✅</b><div>الشركة <span>" + company + "</span></div>";
      el.className = "res ok";
    } else {
      el.textContent = "رقم غلط ❌ لازم 11 رقم ويبدأ بـ 010 أو 011 أو 012 أو 015";
      el.className = "res bad";
    }
  }

  // بيانات المحافظات
  var gov = { "01": "القاهرة", "02": "الإسكندرية", "03": "بورسعيد", "04": "السويس", "11": "دمياط", "12": "الدقهلية", "13": "الشرقية", "14": "القليوبية", "15": "كفر الشيخ", "16": "الغربية", "17": "المنوفية", "18": "البحيرة", "19": "الإسماعيلية", "21": "الجيزة", "22": "بني سويف", "23": "الفيوم", "24": "المنيا", "25": "أسيوط", "26": "سوهاج", "27": "قنا", "28": "الأقصر", "29": "أسوان", "31": "البحر الأحمر", "32": "الوادي الجديد", "33": "مطروح", "34": "شمال سيناء", "35": "جنوب سيناء", "88": "خارج مصر" };

  // الرقم القومى
  function nid() {
    var id = document.getElementById("nid").value.trim();
    var el = document.getElementById("idResult");

    if (!/^\d{14}$/.test(id)) {
      el.textContent = "الرقم القومي غلط ❌ لازم يكون 14 رقم";
      el.className = "res bad";
      return;
    }

    var year = (id[0] == "2" ? 1900 : 2000) + Number(id.substr(1, 2));
    var month = id.substr(3, 2);
    var day = id.substr(5, 2);
    var govName = gov[id.substr(7, 2)];
    var order = Number(id.substr(9, 4));
    var gender = Number(id[12]) % 2 == 1 ? "ذكر" : "أنثى";

    el.innerHTML = "<b>الرقم صحيح ✅</b>"
      + "<div>تاريخ الميلاد <span>" + day + "/" + month + "/" + year + "</span></div>"
      + "<div>المحافظة <span>" + (govName ? govName : "غير معروفة") + "</span></div>"
      + "<div>النوع <span>" + gender + "</span></div>"
      + "<div>الترتيب في مواليد اليوم <span>" + order + "</span></div>";
    el.className = "res ok";

    document.getElementById("day").value = Number(day);
    document.getElementById("month").value = Number(month);
    document.getElementById("year").value = year;
    age();
  }

  // حساب العمر
  function age() {
    var d = Number(document.getElementById("day").value);
    var m = Number(document.getElementById("month").value);
    var y = Number(document.getElementById("year").value);
    var el = document.getElementById("ageResult");
    var birth = new Date(y, m - 1, d);
    var now = new Date();

    if (!d || !m || m > 12 || d > 31 || y < 1900 || birth.getDate() != d || birth > now) {
      el.textContent = "تاريخ الميلاد غلط ❌";
      el.className = "res bad";
      return;
    }

    var years = now.getFullYear() - y;
    var months = now.getMonth() - (m - 1);
    var days = now.getDate() - d;
    if (days < 0) {
      months--;
      var lastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days = now.getDate() + lastDay - Math.min(d, lastDay);
    }
    if (months < 0) { years--; months += 12; }

    var weeks = Math.floor(days / 7);
    days = days % 7;

    el.innerHTML = "<div><b>" + years + "</b>سنة</div>"
      + "<div><b>" + months + "</b>شهر</div>"
      + "<div><b>" + weeks + "</b>أسبوع</div>"
      + "<div><b>" + days + "</b>يوم</div>";
    el.className = "res ok age";
  }

  // تشغيل التطبيق من غير نت
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js");
    });
  }
