
function view() {
    const r = S.me.role;
    const P = mine(S.policies);
    const C = mine(S.claims);
    const t = S.tab;

    if (t === "overview") {
        return overview(P, C, r);
    }

    if (t === "customers") {
        return custView(r);
    }

    if (t === "apps") {
        return appsView(r);
    }

    if (t === "plans") {
        return plansView(r);
    }

    if (t === "policies") {
        return `
            <div class="card wrap">

                ${
                    P.length
                    ? `
                        <table>
                            <tr>
                                <th>Policy</th>
                                <th>Holder</th>
                                <th>Plan</th>
                                <th>Sum insured</th>
                                <th>Valid till</th>
                                <th>Status</th>
                            </tr>

                            ${P.map(p => `
                                <tr>
                                    <td>${esc(p.id.toUpperCase())}</td>
                                    <td>${esc(p.holder)}</td>
                                    <td>${esc(p.plan)}</td>
                                    <td>${inr(p.sum)}</td>
                                    <td>${esc(p.end)}</td>
                                    <td>
                                        <span class="pill Active">
                                            Active
                                        </span>
                                    </td>
                                </tr>
                            `).join("")}
                        </table>
                    `
                    : `
                        <div class="empty">
                            No policies yet. Pick a plan to get covered.
                        </div>
                    `
                }

            </div>
        `;
    }

    if (t === "claims") {
        return (
            r === "policyholder"
            ? `
                <div class="card">
                    <h3>Submit a claim</h3>

                    <form id="cf"
                          class="row"
                          style="margin-top:12px">

                        <div>
                            <label>Policy</label>

                            <select id="cp" required>
                                ${P.map(p => `
                                    <option value="${p.id}">
                                        ${esc(p.id.toUpperCase())}
                                        · ${esc(p.plan)}
                                    </option>
                                `).join("")}
                            </select>
                        </div>

                        <div>
                            <label>Hospital</label>

                            <select id="ch">
                                ${HOSP.map(h => `
                                    <option>${h[0]}</option>
                                `).join("")}
                            </select>
                        </div>

                        <div>
                            <label>Diagnosis</label>
                            <input id="cx2" required>
                        </div>

                        <div>
                            <label>Admission date</label>
                            <input id="cad" type="date" required>
                        </div>

                        <div>
                            <label>Discharge date</label>
                            <input id="cdd" type="date" required>
                        </div>

                        <div>
                            <label>Type</label>

                            <select id="ct">
                                <option>Cashless</option>
                                <option>Reimbursement</option>
                            </select>
                        </div>

                        <div>
                            <label>Bill amount (₹)</label>
                            <input id="ca" type="number" min="1" required>
                        </div>

                        <div style="align-self:end">
                            <button class="btn coral"
                                ${P.length ? "" : "disabled"}
                                style="margin-bottom:14px">
                                Submit claim
                            </button>
                        </div>

                    </form>

                    ${
                        P.length
                        ? ""
                        : `<div class="note">Buy a plan first to file a claim.</div>`
                    }
                </div>

                <h3 class="sec">Your claims</h3>
            `
            : ""
        ) + claimsTable(C.slice().reverse(), true);
    }

    if (t === "hospitals") {
        return hospView();
    }

    if (t === "check") {
        return `
            <div class="card" style="max-width:460px">

                <h3>Verify patient eligibility</h3>

                <label style="display:block;margin-top:12px">
                    Policy ID
                </label>

                <input id="pq" placeholder="e.g. P1A2B3">

                <button class="btn" id="pb">
                    Check coverage
                </button>

                <div id="pr" style="margin-top:14px"></div>

            </div>
        `;
    }
}


// DASHBOARD OVERVIEW
function overview(P, C, r) {
    const due = P.reduce((a, p) => a + p.prem, 0);
    const cov = P.reduce((a, p) => a + p.sum, 0);

    const paid = S.claims
        .filter(c => c.st === "Paid")
        .reduce((a, c) => a + c.pay, 0);

    const n = s => C.filter(c => c.st === s).length;
    const tot = C.length || 1;

    const st = [
        ["Pending", "#f4b942"],
        ["Approved", "#118a5b"],
        ["Paid", "#0f8b8d"],
        ["Rejected", "#c93c3c"]
    ];

    const stats = [
        ["🛡️", P.length, "Active policies", "#0f8b8d"],
        ["💰", inr(due), "Annual premium", "#f4b942"],
        ["❤️", inr(cov), "Total cover", "#ff6f59"],
        ["🧾", n("Pending"), "Claims in review", "#6c63ff"]
    ];

    return `
        <div class="hero">

            <div>
                <h3>
                    Hello, ${esc(S.me.name.split(" ")[0])}
                </h3>

                <p>
                    ${
                        r === "policyholder"
                        ? "Your cover, claims and hospitals in one place."
                        : "Here is what is happening across the network."
                    }
                </p>
            </div>

            <div class="acts">

                ${
                    ["policyholder", "agent", "admin"].includes(r)
                    ? `
                        <button class="btn coral" data-go="plans">
                            Explore plans
                        </button>
                    `
                    : ""
                }

                ${
                    r === "policyholder"
                    ? `
                        <button class="btn coral" data-go="claims">
                            Claim after hospitalisation
                        </button>
                    `
                    : ""
                }

                <button class="btn ghost"
                        data-go="hospitals"
                        style="color:#fff;border-color:#ffffff66">
                    Find a hospital
                </button>

            </div>
        </div>

        <div class="grid g4">
            ${stats.map(s => `
                <div class="card stat" style="--c:${s[3]}">
                    <i>${s[0]}</i>
                    <b>${s[1]}</b>
                    <span>${s[2]}</span>
                </div>
            `).join("")}
        </div>

        <div class="grid g2" style="margin-top:16px">

            <div class="card">
                <h3 style="font-size:20px">Claims by status</h3>

                ${
                    st.map(s => `
                        <div class="bar">
                            <span>${s[0]}</span>

                            <div>
                                <u style="
                                    width:${n(s[0]) / tot * 100}%;
                                    background:${s[1]}">
                                </u>
                            </div>

                            <b>${n(s[0])}</b>
                        </div>
                    `).join("")
                }

                ${
                    r !== "policyholder"
                    ? `<p class="note">Paid out so far ${inr(paid)}</p>`
                    : ""
                }
            </div>

            <div class="card">
                <h3 style="font-size:20px">How a claim moves</h3>

                <ol class="steps">
                    <li>Policyholder submits a claim</li>
                    <li>Claims officer reviews the bill</li>
                    <li>Payout is worked out after deductible and co-pay</li>
                    <li>Finance releases the payment</li>
                </ol>
            </div>

        </div>

        <h3 class="sec">Recent claims</h3>

        ${claimsTable(C.slice(-4).reverse(), false)}
    `;
}
