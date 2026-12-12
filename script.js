$(function () {
  // 1. Highlight the active page in the nav
  var page = location.pathname.split("/").pop() || "index.html";
  $(".nav a").each(function () {
    if ($(this).attr("href") === page) $(this).addClass("active");
  });

  // 2. Mobile menu toggle
  $(".nav-toggle").on("click", function () {
    $(".nav").toggleClass("open");
  });

  // 3. Dark mode (remembered across pages)
  try {
    if (localStorage.getItem("theme") === "dark") $("body").addClass("dark");
  } catch (e) {}
  $("#themeToggle").on("click", function () {
    $("body").toggleClass("dark");
    try {
      localStorage.setItem("theme", $("body").hasClass("dark") ? "dark" : "light");
    } catch (e) {}
  });

  // 4. Footer year
  $("#year").text(new Date().getFullYear());

  // 5. Typing effect on home page
  var roles = ["CSE Student at BIT", "Python Enthusiast", "Aspiring ML Developer"];
  var r = 0, c = 0, deleting = false;
  function type() {
    var $t = $("#typed");
    if (!$t.length) return;
    var word = roles[r];
    $t.text(word.substring(0, c));
    if (!deleting && c < word.length) c++;
    else if (deleting && c > 0) c--;
    else { deleting = !deleting; if (!deleting) r = (r + 1) % roles.length; }
    setTimeout(type, deleting ? 60 : 120);
  }
  type();

  // 6. Cards fade-in + animated counters
  $(".card").each(function (i) {
    var $card = $(this);
    setTimeout(function () { $card.addClass("show"); }, 200 * i);
  });
  $(".counter").each(function () {
    var $el = $(this), target = parseFloat($el.data("target"));
    var decimals = String(target).indexOf(".") > -1 ? 1 : 0;
    $({ n: 0 }).animate({ n: target }, {
      duration: 1500,
      step: function (now) { $el.text(now.toFixed(decimals)); }
    });
  });

  // 7. Skill tags pop in one after another
  $(".tags span").hide().each(function (i) {
    $(this).delay(80 * i).fadeIn(300);
  });

  // 8. Collapsible resume sections (jQuery slideToggle)
  $(".toggle-head").on("click", function () {
    var $body = $(this).next(".toggle-body");
    $body.slideToggle(250);
    $(this).find("span").html($body.is(":visible") ? "&minus;" : "+");
  });

  // 9. Print / save as PDF
  $(".print-btn").on("click", function () { window.print(); });

  // 10. Bio-data: compute age from DOB and show today's date
  var dob = $("#dob").data("dob");
  if (dob) {
    var b = new Date(dob), now = new Date();
    var age = now.getFullYear() - b.getFullYear();
    if (now < new Date(now.getFullYear(), b.getMonth(), b.getDate())) age--;
    $("#age").text(age + " years");
  }
  $("#today").text(new Date().toLocaleDateString("en-IN"));

  // 11. Contact form validation
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var ok = true;
    var name = $.trim($("#cName").val());
    var email = $.trim($("#cEmail").val());
    var msg = $.trim($("#cMsg").val());
    $(".err").text("");

    if (name.length < 3) { $("#cNameErr").text("Enter at least 3 characters."); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $("#cEmailErr").text("Enter a valid email."); ok = false; }
    if (msg.length < 10) { $("#cMsgErr").text("Message must be at least 10 characters."); ok = false; }

    if (ok) {
      $("#cSuccess").text("Thank you, " + name + "! Your message has been received.").fadeIn();
      this.reset();
    }
  });
});
