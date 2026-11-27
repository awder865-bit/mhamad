(function () {
    const STORAGE_KEY = "mohamad_avan_wedding_guests_v1";

    function escapeHTML(str) {
        return String(str).replace(/[&<>"']/g, function (m) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[m];
        });
    }

    function getGuests() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (err) {
            return [];
        }
    }

    function saveGuests(list) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        } catch (err) {
            // ئەگەر localStorage بەردەست نەبوو
        }
    }

    function renderGuests() {
        const listEl = document.getElementById("guestList");
        if (!listEl) return;

        const guests = getGuests();
        listEl.innerHTML = "";

        if (guests.length === 0) {
            const emptyDiv = document.createElement("div");
            emptyDiv.className = "guest-item";
            emptyDiv.innerHTML = "<span>هێشتا هیچ ناوێک تۆمار نەکراوە. یەکەم کەس بە!</span>";
            listEl.appendChild(emptyDiv);
            return;
        }

        guests.slice().reverse().forEach(function (item) {
            const div = document.createElement("div");
            div.className = "guest-item";
            const safeName = escapeHTML(item.name || "");
            const safeWish = item.wish
                ? `<span>${escapeHTML(item.wish)}</span>`
                : "<span>ئامادەبوون تۆمار کرا</span>";
            div.innerHTML = `<strong>${safeName}</strong>${safeWish}`;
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
            nameInput.focus();
            return;
        }

        const guests = getGuests();
        guests.push({
            name: name,
            wish: wish,
            date: new Date().toISOString()
        });
        saveGuests(guests);

        nameInput.value = "";
        if (wishInput) wishInput.value = "";

        confirmBox.style.display = "block";
        confirmBox.innerText = `سوپاس ${name} گیان، ناوەکەت بە سەرکەوتوویی تۆمار کرا!`;

        renderGuests();
    }

    document.addEventListener("DOMContentLoaded", function () {
        const submitBtn = document.getElementById("submitGuestBtn");
        if (submitBtn) {
            submitBtn.addEventListener("click", addGuest);
        }
        renderGuests();
    });
})();
