
function custView(r) {
    const L = S.customers
        .filter(c => r === "admin" || c.aid === S.uid)
        .slice()
        .reverse();

    const f = (id, l, t, x) => `
        <div>
            <label>${l}</label>
            <input id="${id}" type="${t || "text"}" ${x || ""}>
        </div>
    `;

    const s = (id, l, o) => `
        <div>
            <label>${l}</label>
            <select id="${id}">
                ${o.map(x => `<option>${x}</option>`).join("")}
            </select>
        </div>
    `;

    const h = t => `
        <h3 style="font-size:17px;margin:18px 0 4px">
            ${t}
        </h3>
    `;

    const form = r === "agent"
        ? `
            <form id="cuf" class="card">

                <h3 style="font-size:22px">
                    Register a new customer
                </h3>

                ${h("Personal information")}

                <div class="row">
                    ${f("cn", "Full name", "text", "required")}
                    ${f("cd", "Date of birth", "date", "required")}
                    ${s("cg", "Gender", ["Female", "Male", "Other"])}
                    ${f("cm", "Mobile number", "tel", 'required maxlength="10"')}
                    ${f("ce", "Email", "email")}
                    ${f("co", "Occupation")}

                    ${s("ci", "Annual income range", [
                        "Below 3 lakh",
                        "3 to 6 lakh",
                        "6 to 12 lakh",
                        "Above 12 lakh"
                    ])}

                    ${s("cs", "Marital status", [
                        "Single", "Married", "Other"
                    ])}

                    ${f("cc", "City", "text", "required")}
                    ${f("cst", "State", "text", "required")}

                    ${f(
                        "cp",
                        "PIN code",
                        "text",
                        'required pattern="[0-9]{6}" maxlength="6"'
                    )}

                    ${f(
                        "ca",
                        "Aadhaar last 4 digits (optional)",
                        "text",
                        'pattern="[0-9]{4}" maxlength="4"'
                    )}
                </div>

                ${h("Family members (optional)")}

                ${[1, 2, 3].map(i => `
                    <div class="row">
                        ${f("fn" + i, "Name")}

                        ${s("fr" + i, "Relationship", [
                            "Spouse",
                            "Son",
                            "Daughter",
                            "Father",
                            "Mother"
                        ])}

                        ${f("fd" + i, "Date of birth", "date")}
                    </div>
                `).join("")}

                ${h("Medical declaration")}

                <div class="row">
                    ${f("ch", "Height (cm)", "number")}
                    ${f("cw", "Weight (kg)", "number")}

                    ${s("cb", "Blood group", [
                        "A+", "A-", "B+", "B-",
                        "AB+", "AB-", "O+", "O-"
                    ])}
                </div>

                <div class="chips">
                    ${
                        [
                            "Diabetes",
                            "Blood pressure",
                            "Heart disease",
                            "Cancer"
                        ].map(x => `
                            <label class="chip">
                                <input
                                    type="checkbox"
                                    class="cond"
                                    value="${x}"
                                    style="width:auto;margin:0 6px 0 0">
                                ${x}
                            </label>
                        `).join("")
                    }
                </div>

                ${f(
                    "cx",
                    "Other conditions, surgeries, medications, allergies"
                )}

                <label style="
                    display:flex;
                    gap:8px;
                    align-items:center;
                    color:var(--ink)">

                    <input
                        type="checkbox"
                        id="ck"
                        required
                        style="width:auto;margin:0">

                    The customer consents to processing of personal
                    and medical information.
                </label>

                <div id="cerr" class="err"></div>

                <button class="btn">
                    Register customer
                </button>

            </form>
        `
        : "";

    const d = c => `
        <div class="row">
            <div><b>Email</b><br>${esc(c.em || "-")}</div>
            <div><b>Date of birth</b><br>${esc(c.dob)}</div>
            <div><b>Occupation</b><br>${esc(c.occ || "-")}</div>
            <div><b>Income</b><br>${esc(c.inc)}</div>

            <div>
                <b>Address</b><br>
                ${esc(c.city)}, ${esc(c.state)} ${esc(c.pin)}
            </div>

            <div>
                <b>Aadhaar</b><br>
                ${c.aad ? "XXXX XXXX " + esc(c.aad) : "-"}
            </div>

            <div>
                <b>Blood group, height, weight</b><br>
                ${esc(c.bg)} · ${esc(c.ht || "-")} cm ·
                ${esc(c.wt || "-")} kg
            </div>

            <div>
                <b>Declared conditions</b><br>
                ${c.cond.length
                    ? esc(c.cond.join(", "))
                    : "None declared"}
            </div>

            <div>
                <b>Family</b><br>
                ${c.fam.length
                    ? c.fam.map(x =>
                        esc(x.n + " (" + x.r + ")")
                      ).join(", ")
                    : "None added"}
            </div>

            <div>
                <b>Other medical notes</b><br>
                ${esc(c.med || "-")}
            </div>

            <div><b>Consent</b><br>Given</div>
            <div><b>Registered by</b><br>${esc(c.by)}</div>
        </div>
    `;

    return form + `
        <h3 class="sec">
            ${r === "agent" ? "Your customers" : "All customers"}
        </h3>
    ` + (
        L.length
        ? `
            <div class="card wrap">
                <table>
                    <tr>
                        <th>Customer ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Mobile</th>
                        <th>City</th>
                        <th>Registered</th>
                        <th></th>
                    </tr>

                    ${L.map(c => `
                        <tr>
                            <td>${esc(c.cid)}</td>
                            <td>${esc(c.name)}</td>
                            <td>${c.age}</td>
                            <td>${esc(c.mob)}</td>
                            <td>${esc(c.city)}</td>
                            <td>${esc(c.on)}</td>

                            <td>
                                <button class="btn sm ghost"
                                        data-view="${c.id}">
                                    Details
                                </button>

                                ${
                                    r === "agent"
                                    ? `
                                        <button class="btn sm"
                                                data-apply="${c.id}">
                                            Apply for plan
                                        </button>
                                    `
                                    : ""
                                }
                            </td>
                        </tr>

                        ${
                            S.view === c.id
                            ? `
                                <tr>
                                    <td colspan="7">${d(c)}</td>
                                </tr>
                            `
                            : ""
                        }
                    `).join("")}
                </table>
            </div>
        `
        : `
            <div class="card empty">
                No customers registered yet.
            </div>
        `
    );
}
