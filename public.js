
function pub() {
    const g = S.pg || "home";

    $("#root").innerHTML = `
        <header class="pnav">
            <div class="logo"><i>+</i>CareShield</div>

            <nav>
                ${Object.keys(PL).map(k => `
                    <button class="${g === k ? "on" : ""}"
                            data-pg="${k}">
                        ${PL[k]}
                    </button>
                `).join("")}
            </nav>

            <div class="acts">
                <button class="btn ghost sm"
                        data-pg="login"
                        data-lm="in">
                    Login
                </button>

                <button class="btn sm"
                        data-pg="login"
                        data-lm="up">
                    Register
                </button>
            </div>
        </header>

        <div class="pwrap">
            ${
                g === "home" ? home() :
                g === "plans" ? plansView("pub") :
                g === "hospitals" ? hospView() :
                g === "how" ? how() :
                contact()
            }
        </div>

        <footer>
            All plans, premiums and hospital records are
            illustrative demo data, not insurer-approved quotations.
        </footer>
    `;

    document.querySelectorAll("[data-pg]").forEach(b => {
        b.onclick = () => {
            S.pg = b.dataset.pg;

            if (b.dataset.lm) {
                S.lm = b.dataset.lm;
            }

            render();
        };
    });

    wireShared();
}


// HOME PAGE
function home() {
    return `
        <section class="hh">

            <div>
                <h1>
                    Protection that moves as fast as you do.
                </h1>

                <p>
                    Buy a policy, get admitted cashless and settle claims
                    in one connected platform for customers, agents,
                    hospitals, claims and finance teams.
                </p>

                <div class="acts">
                    <button class="btn coral" data-pg="plans">
                        Compare plans
                    </button>

                    <button class="btn ghost" data-pg="hospitals">
                        Find a hospital
                    </button>
                </div>
            </div>

            <div class="card big">
                <div class="stats">
                    <div>
                        <b>25</b>
                        <span>plan categories</span>
                    </div>

                    <div>
                        <b>${PLANS.length}</b>
                        <span>sample products</span>
                    </div>

                    <div>
                        <b>${HOSP.length}</b>
                        <span>hospital records</span>
                    </div>

                    <div>
                        <b>6</b>
                        <span>role dashboards</span>
                    </div>
                </div>

                <svg class="ecg"
                     viewBox="0 0 600 90"
                     preserveAspectRatio="none">
                    <path d="M0 50 H170 L195 50 L215 12 L245 82 L270 30 L290 50 H600"/>
                </svg>
            </div>

        </section>

        <h3 class="sec">25 plan categories</h3>

        <div class="chips">
            ${CATS.map(c => `
                <span class="chip">${c[0]}</span>
            `).join("")}
        </div>
    `;
}


// HOW IT WORKS PAGE
function how() {
    const steps = [
        [
            "Register",
            "An agent or customer creates a profile with family and medical details."
        ],
        [
            "Choose a plan",
            "Compare up to 3 of 50 illustrative products across 25 categories."
        ],
        [
            "Underwriting",
            "An administrator reviews the application and records remarks."
        ],
        [
            "Pay and activate",
            "A test payment is verified and the policy is issued."
        ],
        [
            "Cashless care",
            "Hospitals verify eligibility before treatment."
        ],
        [
            "Settle the claim",
            "The claims officer decides, finance pays and the customer tracks it."
        ]
    ];

    return `
        <h2 style="font-size:38px">How it works</h2>

        <div class="grid g3" style="margin-top:18px">
            ${steps.map((x, i) => `
                <div class="card">
                    <div class="av">${i + 1}</div>

                    <h3 style="margin:12px 0 4px;font-size:20px">
                        ${x[0]}
                    </h3>

                    <p style="color:var(--mut);margin:0">
                        ${x[1]}
                    </p>
                </div>
            `).join("")}
        </div>
    `;
}


// CONTACT PAGE
function contact() {
    return `
        <h2 style="font-size:38px">Contact us</h2>

        <div class="grid g2" style="margin-top:18px">

            <div class="card">
                <h3>Head office</h3>

                <p style="color:var(--mut)">
                    CareShield Health Insurance (demo)<br>
                    support@careshield.example<br>
                    1800 000 0000
                </p>
            </div>

            <div class="card">
                <h3>Claims desk</h3>

                <p style="color:var(--mut)">
                    Log in and open Claims to track every claim.
                    Cashless requests go through your hospital.
                </p>
            </div>

        </div>
    `;
}


// PLAN CARD
const planCard = (p, r) => `
    <div class="card plan" style="--c:${p.c}">

        <h3>${p.n}</h3>

        <div style="color:var(--mut);font-size:13px">
            ${p.cat}
        </div>

        <div class="price">
            ${inr(p.prem * S.mult)}
            <small>/ year</small>
        </div>

        <ul>
            <li>Sum insured ${inr(p.sum)}</li>

            <li>
                Deductible ${inr(p.ded)}
                · Co-pay ${Math.round(p.cp * 100)}%
            </li>

            ${p.f.map(f => `<li>${f}</li>`).join("")}
        </ul>

        <div class="acts">

            <button class="btn ghost sm"
                    data-cmp="${p.id}">
                ${S.cmp.includes(p.id) ? "✓ Comparing" : "Compare"}
            </button>

            ${
                r === "policyholder" ||
                (r === "agent" && S.forCust)
                ? `
                    <button class="btn sm" data-buy="${p.id}">
                        Apply
                    </button>
                `
                : r === "pub"
                ? `
                    <button class="btn sm" data-pg="login">
                        Login to apply
                    </button>
                `
                : ""
            }

        </div>
    </div>
`;


// COMPARE PLANS
function cmpTable(a) {
    return `
        <div class="card wrap" style="margin-top:16px">

            <table>
                <tr>
                    <th></th>
                    ${a.map(p => `<th>${p.n}</th>`).join("")}
                </tr>

                ${CR.map(x => `
                    <tr>
                        <td><b>${x[0]}</b></td>

                        ${a.map(p => `
                            <td>${x[1](p)}</td>
                        `).join("")}
                    </tr>
                `).join("")}
            </table>

        </div>
    `;
}


// INSURANCE PLANS PAGE
function plansView(r) {
    const L = PLANS.filter(p =>
        S.cat === "All" || p.cat === S.cat
    );

    const cm = S.cmp
        .map(i => PLANS.find(p => p.id === i))
        .filter(Boolean);

    return `
        ${
            S.forCust && r === "agent"
            ? `
                <div class="card est" style="margin-bottom:16px">
                    <span>
                        Applying on behalf of
                        <b>${esc(S.forCust.name)}</b>
                        (${esc(S.forCust.cid)})
                    </span>

                    <button class="btn ghost sm" data-nocust>
                        Cancel
                    </button>
                </div>
            `
            : ""
        }

        <div class="card est">

            <div>
                <h3 style="font-size:20px">
                    Find and compare plans
                </h3>

                <p style="margin:2px 0;color:var(--mut)">
                    Pick up to 3 plans to compare side by side.
                    Premiums are illustrative.
                </p>
            </div>

            <div class="acts">

                <select id="cat">
                    <option>All</option>

                    ${CATS.map(c => `
                        <option ${S.cat === c[0] ? "selected" : ""}>
                            ${c[0]}
                        </option>
                    `).join("")}
                </select>

                <select id="age">
                    ${MULT.map(m => `
                        <option value="${m[1]}"
                            ${m[1] === S.mult ? "selected" : ""}>
                            ${m[0]}
                        </option>
                    `).join("")}
                </select>

            </div>
        </div>

        ${cm.length > 1 ? cmpTable(cm) : ""}

        <div class="grid g3" style="margin-top:16px">
            ${L.map(p => planCard(p, r)).join("")}
        </div>
    `;
}
