
const PLANS0 = [
    {
        id: "bronze",
        n: "Bronze Basic",
        c: "#b0713f",
        who: "Young individuals starting out",
        sum: 200000,
        prem: 5400,
        ded: 10000,
        cp: 0.20,
        f: [
            "Hospitalisation cover",
            "Ambulance charges",
            "Pre and post care for 30 days"
        ]
    },
    {
        id: "silver",
        n: "Silver Shield",
        c: "#8aa4ad",
        who: "Individuals wanting cashless care",
        sum: 300000,
        prem: 8400,
        ded: 5000,
        cp: 0.10,
        f: [
            "Hospitalisation & day care",
            "Cashless at network hospitals",
            "Annual health check-up"
        ]
    },
    {
        id: "gold",
        n: "Gold Guardian",
        tag: "Most popular",
        c: "#f4b942",
        who: "Couples and growing families",
        sum: 500000,
        prem: 12600,
        ded: 3000,
        cp: 0.05,
        f: [
            "Everything in Silver",
            "Maternity & newborn cover",
            "Restore benefit once a year"
        ]
    },
    {
        id: "plat",
        n: "Platinum Prime",
        c: "#0f8b8d",
        who: "Complete peace of mind",
        sum: 1000000,
        prem: 21000,
        ded: 0,
        cp: 0,
        f: [
            "Everything in Gold",
            "Zero deductible, zero co-pay",
            "Global emergency cover"
        ]
    },
    {
        id: "family",
        n: "Family Floater",
        tag: "Best value",
        c: "#6c63ff",
        who: "2 adults and up to 3 children",
        sum: 1500000,
        prem: 28800,
        ded: 2000,
        cp: 0.05,
        f: [
            "One shared sum insured",
            "Newborn covered from day 1",
            "Vaccination benefit for kids"
        ]
    },
    {
        id: "senior",
        n: "Senior Care",
        c: "#ff6f59",
        who: "Parents above 60",
        sum: 500000,
        prem: 24500,
        ded: 3000,
        cp: 0.10,
        f: [
            "Pre-existing cover after a 2 year wait",
            "Home care after hospital stay",
            "Domiciliary treatment"
        ]
    },
    {
        id: "critical",
        n: "Critical Illness Plus",
        c: "#c93c3c",
        who: "Extra protection on top of a base plan",
        sum: 2500000,
        prem: 16800,
        ded: 0,
        cp: 0,
        f: [
            "Lump sum on diagnosis",
            "Covers 30+ serious illnesses",
            "Income support during recovery"
        ]
    }
];

const HOSP0 = [
    ["Apollo Hospitals", "Hyderabad", "Cashless", "Cardiology, Oncology"],
    ["KIMS Hospital", "Ongole", "Cashless", "General Surgery, Maternity"],
    ["Rainbow Children’s", "Vijayawada", "Cashless", "Paediatrics, Neonatal care"],
    ["Manipal Hospital", "Vijayawada", "Cashless", "Orthopaedics, Neurology"],
    ["Sunshine Hospital", "Guntur", "Reimbursement", "Orthopaedics, Trauma"],
    ["Care Hospitals", "Visakhapatnam", "Cashless", "Cardiology, Nephrology"],
    ["Yashoda Hospitals", "Hyderabad", "Cashless", "Transplants, Gastroenterology"],
    ["Guntur Kidney Centre", "Guntur", "Cashless", "Nephrology, Dialysis"],
    ["Sankara Eye Hospital", "Guntur", "Cashless", "Ophthalmology"],
    ["Ramesh Hospitals", "Vijayawada", "Cashless", "Cardiology, Emergency"],
    ["Narayana Hrudayalaya", "Bengaluru", "Cashless", "Cardiac surgery"],
    ["Fortis Hospital", "Chennai", "Cashless", "Oncology, Neurology"],
    ["Aster Women’s Care", "Chennai", "Reimbursement", "Maternity, Gynaecology"],
    ["Medicover Hospital", "Visakhapatnam", "Cashless", "Oncology, Emergency"],
    ["Lotus Children’s", "Hyderabad", "Cashless", "Paediatrics"],
    ["Sri Sai Clinic", "Ongole", "Reimbursement", "General medicine, Diagnostics"]
];

const IC = {
    customers: "👥",
    apps: "📝",
    overview: "🏠",
    plans: "🛡️",
    policies: "📄",
    claims: "🧾",
    hospitals: "🏥",
    check: "✅"
};

const MULT = [
    ["Under 30", 1],
    ["30 to 45", 1.15],
    ["46 to 60", 1.5],
    ["Above 60", 1.9]
];

const HT = [
    ["Multi-specialty", "General Surgery, Internal Medicine"],
    ["Cardiac", "Cardiology, Cardiac surgery"],
    ["Cancer", "Oncology, Radiotherapy"],
    ["Orthopaedic", "Orthopaedics, Joint replacement"],
    ["Maternity", "Obstetrics, Gynaecology"],
    ["Paediatric", "Paediatrics, Neonatal care"],
    ["Eye", "Ophthalmology"],
    ["Neurology", "Neurology, Neurosurgery"],
    ["Government", "General medicine, Emergency"],
    ["Super-specialty", "Transplants, Critical care"]
];

const HC = [
    "Hyderabad", "Vijayawada", "Guntur", "Ongole",
    "Visakhapatnam", "Tirupati", "Chennai", "Bengaluru",
    "Mumbai", "Delhi", "Kolkata", "Pune", "Ahmedabad",
    "Jaipur", "Lucknow", "Kochi", "Coimbatore",
    "Nagpur", "Bhopal", "Chandigarh"
];

const HOSP = [
    ...HOSP0.map(h => [...h, "Multi-specialty"]),
    ...HC.flatMap((city, i) =>
        [0, 1, 2, 3, 4, 5].map(k => {
            const type = HT[(i + k * 3) % 10];

            return [
                city + " " + type[0] + " " +
                ["Hospital", "Medical Centre", "Institute"][k % 3],
                city,
                (i + k) % 3 ? "Cashless" : "Reimbursement",
                type[1],
                type[0]
            ];
        })
    )
];

const CITIES = ["All", ...new Set(HOSP.map(h => h[1]))];

const CATS = [
    ["Individual Health", 500000, 9000],
    ["Family Floater", 1000000, 22000],
    ["Senior Citizen", 500000, 26000],
    ["Children’s Health", 300000, 5200],
    ["Parents Health", 500000, 24000],
    ["Couple Health", 700000, 15000],
    ["Critical Illness", 2500000, 16800],
    ["Cancer Care", 2000000, 14000],
    ["Cardiac Care", 1500000, 13500],
    ["Maternity", 300000, 18000],
    ["Newborn Baby", 200000, 6000],
    ["Top-Up", 1000000, 3800],
    ["Super Top-Up", 2000000, 4800],
    ["Group Health", 300000, 3200],
    ["Corporate Health", 500000, 4200],
    ["Personal Accident", 1000000, 2400],
    ["Hospital Cash", 100000, 2100],
    ["Daily Hospitalisation Cash", 150000, 2600],
    ["OPD Health", 50000, 3500],
    ["Daycare Procedure", 200000, 3000],
    ["Disease-Specific", 1000000, 8500],
    ["Preventive Healthcare", 50000, 2800],
    ["Comprehensive Health", 1500000, 19500],
    ["International Health", 5000000, 64000],
    ["Senior Family Health", 1000000, 34000]
];

const COL = [
    "#7be0c3", "#7aa7ff", "#c59bff",
    "#ff8fa3", "#ffd37a", "#5ee7ff"
];

const PLANS = CATS.flatMap((c, i) =>
    [0, 1].map(t => ({
        id: "pl" + i + t,
        cat: c[0],
        n: c[0] + (t ? " Premier" : " Essential"),
        c: COL[i % 6],
        sum: c[1] * (t ? 2 : 1),
        prem: Math.round(c[2] * (t ? 1.6 : 1)),
        ded: t ? 0 : 5000 * (1 + i % 3),
        cp: t ? 0 : [0.1, 0.05, 0.2][i % 3],
        wait: [30, 60, 90][i % 3] - (t ? 15 : 0),
        ped: t ? 24 : 48,
        room: t ? "No cap" : "1% of sum insured",
        f: [
            "Hospitalisation, ICU and ambulance",
            "Pre 30 and post 60 days cover",
            t ? "Restoration of sum insured" : "Day care procedures"
        ]
    }))
);

const CR = [
    ["Annual premium", p => inr(p.prem * S.mult)],
    ["Sum insured", p => inr(p.sum)],
    ["Hospitalisation", p => "Room, ICU, ambulance"],
    ["Initial / PED waiting", p => p.wait + " days / " + p.ped + " months"],
    ["Deductible", p => inr(p.ded)],
    ["Co-payment", p => Math.round(p.cp * 100) + "%"],
    ["Room rent limit", p => p.room],
    ["Additional benefits", p => p.f.slice(1).join(", ")],
    ["Exclusions", p => "Cosmetic, self-inflicted, war, experimental treatment"]
];

const PL = {
    home: "Home",
    plans: "Insurance plans",
    hospitals: "Hospital network",
    how: "How it works",
    contact: "Contact"
};

const ROLES = {
    policyholder: "Policyholder",
    agent: "Insurance Agent",
    claims: "Claims Officer",
    hospital: "Hospital Representative",
    finance: "Finance Officer",
    admin: "System Administrator"
};

const NAV = {
    policyholder: [
        "overview", "plans", "apps",
        "policies", "claims", "hospitals"
    ],
    agent: [
        "overview", "customers", "plans",
        "apps", "policies", "hospitals"
    ],
    claims: ["overview", "claims", "hospitals"],
    hospital: ["overview", "check", "hospitals"],
    finance: ["overview", "claims", "policies"],
    admin: [
        "overview", "customers", "plans",
        "apps", "policies", "claims", "hospitals"
    ]
};

const LBL = {
    customers: "Customers",
    apps: "Applications",
    overview: "Overview",
    plans: "Health plans",
    policies: "Policies",
    claims: "Claims",
    hospitals: "Hospital network",
    check: "Verify eligibility"
};

const $ = selector => document.querySelector(selector);

const esc = value =>
    String(value ?? "").replace(/[&<>"]/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;"
    }[char]));

const inr = amount =>
    "₹" + Math.round(amount).toLocaleString("en-IN");
