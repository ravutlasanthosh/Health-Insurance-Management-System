
function wireShared() {
    const ag = $("#age");

    if (ag) {
        ag.onchange = () => {
            S.mult = +ag.value;
            render();
        };
    }

    const cs = $("#cat");

    if (cs) {
        cs.onchange = () => {
            S.cat = cs.value;
            render();
        };
    }

    const hq = $("#hq");

    if (hq) {
        hq.oninput = () => {
            S.q = hq.value;
            $("#hl").innerHTML = hospCards();
        };
    }

    document.querySelectorAll("[data-city]").forEach(b => {
        b.onclick = () => {
            S.city = b.dataset.city;
            render();
        };
    });

    document.querySelectorAll("[data-go]").forEach(b => {
        b.onclick = () => {
            S.tab = b.dataset.go;
            render();
        };
    });

    document.querySelectorAll("[data-nocust]").forEach(b => {
        b.onclick = () => {
            S.forCust = null;
            render();
        };
    });

    document.querySelectorAll("[data-cmp]").forEach(b => {
        b.onclick = () => {
            const i = S.cmp.indexOf(b.dataset.cmp);

            if (i < 0) {
                if (S.cmp.length < 3) {
                    S.cmp.push(b.dataset.cmp);
                }
            } else {
                S.cmp.splice(i, 1);
            }

            render();
        };
    });
}


// HOSPITAL CARDS
function hospCards() {
    const q = S.q.toLowerCase();

    const a = HOSP.filter(h =>
        (S.city === "All" || h[1] === S.city) &&
        (h[0] + h[3] + h[4]).toLowerCase().includes(q)
    );

    return a.length
        ? a.map(h => `
            <div class="card hosp">

                <div class="av">${h[0][0]}</div>

                <div>
                    <h3 style="font-size:19px">${h[0]}</h3>

                    <p style="color:var(--mut);margin:2px 0 8px">
                        📍 ${h[1]}
                    </p>

                    <span class="pill ${
                        h[2] === "Cashless" ? "Paid" : "Pending"
                    }">
                        ${h[2]}
                    </span>

                    <span class="pill Pending">
                        Demo · unverified
                    </span>

                    <div class="tags">
                        <span>${h[4]}</span>

                        ${h[3].split(", ").map(t => `
                            <span>${t}</span>
                        `).join("")}
                    </div>
                </div>

            </div>
        `).join("")
        : `
            <div class="card empty">
                No hospitals match your search.
            </div>
        `;
}


// HOSPITAL NETWORK PAGE
function hospView() {
    return `
        <div class="toolbar">

            <input
                id="hq"
                placeholder="Search by hospital or speciality"
                value="${esc(S.q)}">

            <div class="chips">
                ${CITIES.map(c => `
                    <button class="chip ${
                        S.city === c ? "on" : ""
                    }" data-city="${c}">
                        ${c}
                    </button>
                `).join("")}
            </div>

        </div>

        <div class="grid g3" id="hl">
            ${hospCards()}
        </div>

        <div class="note">
            Sample network data for this prototype,
            not a real network list.
        </div>
    `;
}
