document.addEventListener("DOMContentLoaded", function () {
    const coverEl = document.getElementById("cover");
    const openCardBtn = document.getElementById("openCardBtn");
    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");
    const couplePhoto = document.getElementById("couplePhoto");
    const photoFrame = couplePhoto ? couplePhoto.parentElement : null;
    let isPlaying = false;

    // تەنها کاتێک وێنەی photo.jpg هەبێت چوارچێوەکەی پیشان دەدات
    if (couplePhoto && photoFrame) {
        couplePhoto.addEventListener("load", function () {
            photoFrame.classList.add("visible");
        });
        couplePhoto.addEventListener("error", function () {
            photoFrame.classList.remove("visible");
        });
    }

    function openInvitation() {
        if (coverEl) {
            coverEl.classList.add("hidden");
        }
        if (music) {
            music.play().then(() => {
                isPlaying = true;
                if (musicBtn) musicBtn.innerText = "⏸️ وەستاندن";
            }).catch(() => {});
        }
    }

    if (openCardBtn) {
        openCardBtn.addEventListener("click", openInvitation);
        openCardBtn.addEventListener("touchend", function (e) {
            e.preventDefault();
            openInvitation();
        }, { passive: false });
    }

    if (musicBtn && music) {
        musicBtn.addEventListener("click", function () {
            if (!isPlaying) {
                music.play().then(() => {
                    isPlaying = true;
                    musicBtn.innerText = "⏸️ وەستاندن";
                }).catch(() => {});
            } else {
                music.pause();
                isPlaying = false;
                musicBtn.innerText = "🎵 مۆسیقا";
            }
        });
    }

    // ١٨ی شوباتی ٢٠٢٧ کاتژمێر ٨:٠٠ی شەو (20:00)
    const weddingDate = new Date("2027-02-18T20:00:00").getTime();

    setInterval(function () {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance > 0) {
            const daysEl = document.getElementById("days");
            const hoursEl = document.getElementById("hours");
            const minutesEl = document.getElementById("minutes");
            const secondsEl = document.getElementById("seconds");

            if (daysEl) daysEl.innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
            if (hoursEl) hoursEl.innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            if (minutesEl) minutesEl.innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            if (secondsEl) secondsEl.innerText = Math.floor((distance % (1000 * 60)) / 1000);
        }
    }, 1000);

    // پاشەکەوتکردن و پیشاندانی ناوی میوانەکان لەناو کارتەکە
    const STORAGE_KEY = "mohamad_avan_wedding_guests";

    function escapeHTML(str) {
        return str.replace(/[&<>"']/g, m => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[m]));
    }

    function renderGuests() {
        const listEl = document.getElementById("guestList");
        if (!listEl) return;

        const guests = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        listEl.innerHTML = "";

        guests.slice().reverse().forEach(item => {
            const div = document.createElement("div");
            div.className = "guest-item";
            div.innerHTML = `<strong>${escapeHTML(item.name)}</strong>${item.wish ? `<span>${escapeHTML(item.wish)}</span>` : "<span>ئامادەبوون تۆمار کرا</span>"}`;
            listEl.appendChild(div);
        });
    }

    function addGuest() {
        const nameInput = document.getElementById("guestName");
        const wishInput = document.getElementById("guestWish");
        const confirmBox = document.getElementById("guestConfirm");

        if (!nameInput || !confirmBox) return;

        const name = nameInput.value.trim();
        const wish = wishInput ? wishInput.value.trim() : "";

        if (!name) {
            confirmBox.style.display = "block";
            confirmBox.innerText = "تکایە سەرەتا ناوەکەت بنووسە.";
            return;
        }

        const guests = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        guests.push({ name, wish });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));

        nameInput.value = "";
        if (wishInput) wishInput.value = "";

        confirmBox.style.display = "block";
        confirmBox.innerText = `سوپاس ${name} گیان، ناوەکەت بە سەرکەوتوویی تۆمار کرا!`;

        renderGuests();
    }

    const submitGuestBtn = document.getElementById("submitGuestBtn");
    if (submitGuestBtn) {
        submitGuestBtn.addEventListener("click", addGuest);
    }

    renderGuests();
});
