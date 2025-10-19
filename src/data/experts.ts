// src/data/experts.ts
export type Expert = {
    slug: string;
    name: string;
    title: string;
    metaDescription: string;
    whatsapp: string;
    whatsappLink: string;
    meetText: string;
    titleSecond: string;
    alt: string;
    content: {
        intro: string;
        specialties: string[];
        testimonials?: string;
        faq: string;
        cta: string;
    };
};

export const experts: Expert[] = [
    // === ARMAN ===
    {
        slug: "arman-gaming-pc-specialist",
        name: "Mr. Arman",
        title: "Gaming PC Specialist & Export Support | BlumenIT Dubai UAE",
        metaDescription:
            "Meet Mr. Arman, BlumenIT's gaming PC expert in Dubai UAE. Specializing in high-performance builds, cooling solutions, and export logistics to Turkey/Qatar/Sudan. Get custom advice today.",
        whatsapp: "+971 54 743 9351",
        whatsappLink: "https://wa.me/971547439351",
        meetText: "Your Gaming PC Specialist in Dubai UAE",
        titleSecond: "Gaming PCs, Custom Builds, and Expert Advice - Dubai UAE",
        alt: "Mr. Arman - gaming pc expert uae",
        content: {
            intro: `With 9+ years of building award-winning gaming rigs across Dubai, Abu Dhabi, and Sharjah, Mr. Arman leads BlumenIT's high-performance PC division. As both a <strong>Gaming PC Specialist</strong> and <strong>Export Logistics Support</strong> expert, he's designed 3,200+ custom builds including <a href="/gaming-desktop-computers-dubai">Dubai's most powerful gaming desktops</a> and compact <a href="/micro-atx-pc-case-dubai">Micro-ATX systems</a> for UAE esports athletes. His dual expertise helps clients from <a href="/szr-it-supplier">Sheikh Zayed Road</a> offices to <a href="/deira-computer-market">Deira gaming cafes</a> optimize both performance and international shipping compliance.`,
            specialties: [
                "<strong>Gaming PC Assembly</strong>: DDR5 RAM optimization and <a href='/amd-vs-intel-cpu'>Intel/AMD processor comparisons</a>",
                "<strong>Extreme Cooling Solutions</strong>: Custom loops for UAE's climate using <a href='/ups-salicru'>voltage-stable UPS systems</a>",
                "<strong>Export-Ready Builds</strong>: Configured for shipping to Turkey, Qatar, and Sudan (<a href='/turkey-computer-wholesale'>see export specs</a>)",
                "<strong>Space-Saving Rigs</strong>: <a href='/motherboards/comparison/eatx-vs-atx/'>ATX vs mATX</a> builds for Dubai apartments",
            ],
            testimonials: `"Mr. Arman built my <a href="/intel-core-i7-gaming-pc">Core i7 gaming PC</a> that survives Dubai summers - 3 years no issues!" - Ahmed, <a href="/business-bay-computer-parts">Business Bay</a> client<br><br>Recently completed a 12-PC <a href="/gaming-ram">DDR5 gaming station</a> installation for a <a href="/jlt-computer-store">JLT esports cafe</a>, optimized for <a href="/gen4-vs-gen5-ssd">Gen5 SSD speeds</a>.`,
            faq: `<strong>Q: "What's better for Dubai's climate - liquid cooling or air?"</strong><br>A: Mr. Arman recommends: <a href="/best-amd-cpu-for-gaming">AMD CPUs</a> with <a href="/gaming-pc-case-dubai">ASUS TUF cases</a> for dust resistance, plus <a href="/rack-vs-tower-servers-dubai">tower-style airflow</a> for most UAE homes.<br><br><strong>Export Support:</strong> Mr. Arman assists with:<br>- Gaming PC shipments to <a href="/qatar-gaming-components">Qatar</a> and <a href="/egypt-computer-wholesale">Egypt</a><br>- <a href="/vga-card-nvidia-vs-amd">NVIDIA vs AMD GPU</a> selection for different voltage standards<br>- Documentation for <a href="/bahrain-it-distributor">Bahrain</a> and <a href="/nigeria-computer-exporter-uae">Nigeria</a> imports`,
            cta: "Speak with Mr. Arman about your gaming PC needs.",
        },
    },

    // === MAHTAB ===
    {
        slug: "mahtab-gaming-cpu-motherboard-laptop-specialist",
        name: "Mr. Mahtab",
        title: "Gaming PC, CPU, Motherboard & Business Laptop Expert | BlumenIT Dubai UAE",
        metaDescription:
            "Meet Mr. Mahtab, BlumenIT's Gaming PC, CPU/motherboard specialist in Dubai UAE. Expert in Intel i7/AMD Ryzen gaming PCs, business laptops, and workstation setups for offices across UAE.",
        whatsapp: "+971 54 463 5216",
        whatsappLink: "https://wa.me/971544635216",
        meetText: "Your Gaming PC, CPU, Motherboard & Business Laptop Expert in Dubai UAE",
        titleSecond: "Precision Builds for Gaming & Business - Dubai UAE",
        alt: "Mr Mahtab - motherboard expert uae",
        content: {
            intro: `With 8+ years of experience optimizing performance for gaming and corporate clients, Mr. Mahtab is BlumenIT's go-to expert for <strong>high-performance CPU/motherboard configurations</strong> and <strong>business-grade laptops</strong> in Dubai, Abu Dhabi, and Sharjah. He's configured 2,500+ systems ranging from <a href="/intel-core-i7-gaming-pc">Intel Core i7 gaming rigs</a> for <a href="/computer-parts-al-quoz">Al Quoz</a> esports cafes to <a href="/hp-elitebook-dubai">HP EliteBook</a> fleets for <a href="/business-bay-computer-parts">Business Bay</a> offices. His dual expertise ensures seamless compatibility between components, whether for gaming or enterprise productivity.`,
            specialties: [
                "<strong>CPU/Motherboard Optimization</strong>: <a href='/amd-vs-intel-cpu'>Intel vs AMD</a> performance tuning for UAE climates",
                "<strong>Workstation Setups</strong>: <a href='/threadripper-7000-motherboard'>Threadripper workstations</a> for Dubai design studios",
                "<strong>Business Laptops</strong>: <a href='/lenovo-x1-carbon-dubai'>Lenovo X1 Carbon</a> deployments with <a href='/crucial-ddr5-ram-laptop'>DDR5 RAM upgrades</a>",
                "<strong>Gaming Laptops</strong>: <a href='/hp-omen-dubai'>HP OMEN</a> and <a href='/alienware-gaming-laptops-dubai'>Alienware</a> configurations for UAE gamers",
            ],
            testimonials: `"Mr. Mahtab built our <a href="/amd-ryzen-vs-intel-i5">Ryzen 9 workstation</a> that renders 4K videos 40% faster!" - Sara, <a href="/difc-computer-supplier">DIFC</a> media studio<br><br>Recently configured 50 <a href="/dell-gaming-laptops-dubai">Dell Precision laptops</a> for a <a href="/szr-it-supplier">Sheikh Zayed Road</a> architect firm, optimizing <a href="/ram-ddr4-vs-ddr5">DDR5 RAM</a> for CAD software.`,
            faq: `<strong>Q: "Intel Core i7 or AMD Ryzen for Dubai offices?"</strong><br>A: Mr. Mahtab advises: <a href="/intel-core-i7-vs-i5">Core i7</a> for single-threaded business apps, but <a href="/best-amd-cpu-for-gaming">Ryzen 9</a> for multitasking – <a href="/rack-vs-tower-servers-dubai">tower workstations</a> handle UAE heat best.<br><br><strong>Laptop Tip:</strong> For <a href="/computer-parts-bur-dubai">Bur Dubai</a> commuters, he recommends <a href="/lenovo-loq-dubai">Lenovo LOQ</a> with <a href="/samsung-990-pro-ssd">Gen4 SSDs</a> for durability against heat/sand.`,
            cta: "Consult Mr. Mahtab for your CPU, motherboard, or laptop needs.",
        },
    },

    // === TAMARAH ===
    {
        slug: "tamarah-customer-service-export-support",
        name: "Ms. Tamarah",
        title: "Customer Service & Export Support Specialist | BlumenIT Dubai UAE",
        metaDescription:
            "Meet Ms. Tamarah from BlumenIT, your trusted Customer Service & Export Support Specialist in Dubai, UAE. Expert in sales, export logistics, gaming PCs, monitors, CPUs, and motherboards.",
        whatsapp: "+880 1722-053170",
        whatsappLink: "https://wa.me/8801722053170",
        meetText: "Customer Service & Export Support Specialist in Dubai, Sharjah, Abu Dhabi UAE",
        titleSecond: "Gaming PCs, Custom Builds, and Expert Advice - Dubai UAE",
        alt: "Ms. Tamarah logistic expert",
        content: {
            intro: `Ms. Tamarah is the backbone of <strong>customer service and export support</strong> at BlumenIT, ensuring every client receives top-notch care from inquiry to delivery. With expertise spanning <strong>sales, export logistics, and client assistance</strong>, she also possesses advanced technical knowledge in <strong>Gaming PCs, monitors, CPU & motherboard setups</strong>. Her dedication helps customers build powerful systems with components like <a href="/gaming-ram">gaming RAM</a>, <a href="/curved-gaming-monitors-dubai">curved gaming monitors</a>, and <a href="/latest-amd-cpu">AMD Ryzen CPUs</a>. Tamarah serves clients across <a href="/szr-it-supplier">Dubai Sheikh Zayed Road</a>, <a href="/business-bay-computer-parts">Business Bay</a>, <a href="/computer-parts-bur-dubai">Bur Dubai</a>, <a href="/deira-computer-market">Deira</a>, <a href="/computer-parts-al-quoz">Al Quoz</a>, and <a href="/jlt-computer-store">JLT</a>.`,
            specialties: [
                "Customer Service & Export Support Specialist (sales, logistics, client care)",
                "Gaming PC and Monitor Expert (custom builds, display setups)",
                "CPU & Motherboard Expert (Intel i7, AMD Ryzen, workstation setups)",
                "Export Planning for bulk PC parts orders",
            ],
            faq: `<strong>Q: “How can I ensure safe delivery of bulk gaming PCs from Dubai to other countries?”</strong><br><strong>A:</strong> I coordinate with trusted international courier partners to provide secure packaging, real-time tracking, and customs documentation. This ensures smooth export of items like <a href="/internal-ssd">internal SSDs</a>, motherboards, and high-end GPUs to countries like <a href="/qatar-gaming-components">Qatar</a>, <a href="/egypt-computer-wholesale">Egypt</a>, <a href="/nigeria-computer-exporter-uae">Nigeria</a>, and <a href="/bahrain-it-distributor">Bahrain</a>.<br><br>Ms. Tamarah also manages logistics for exports to <a href="/ukraine-computer-supplier">Ukraine</a>, <a href="/sudan-tech-distributor">Sudan</a>, <a href="/belarus-tech-distributor">Belarus</a>, and <a href="/turkey-computer-wholesale">Turkey</a>.`,
            cta: "Speak with Ms. Tamarah about your gaming PC or export needs.",
        },
    },

    // === AQIB ===
    {
        slug: "aqib-gaming-pc-cooling-specialist",
        name: "Mr. Aqib",
        title: "Gaming PC & Cooling Specialist | BlumenIT Dubai UAE",
        metaDescription:
            "Meet Mr Aqib, BlumenIT’s Gaming PC & Cooling Specialist in Dubai, UAE. Expert in PC builds, cooling setups, network solutions, servers, and export logistics for Qatar, Egypt, and more.",
        whatsapp: "+971 56 461 9807",
        whatsappLink: "https://wa.me/971564619807",
        meetText: "Gaming PC Specialist, Cooling Specialist & PC Case Expert Specialist in UAE",
        titleSecond: "Gaming PCs, Custom Builds, and Expert Advice - Dubai UAE",
        alt: "Mr. Aqib gaming cooling expert",
        content: {
            intro: `Mr Aqib is one of BlumenIT’s most versatile computer experts, known for his deep knowledge in <strong>Gaming PC builds, cooling setups, and advanced PC case solutions</strong>. He also brings valuable experience in <strong>Networking & Office Setup</strong> (routers, switches, structured cabling) and <strong>Server & Data Storage solutions</strong> including <a href="/ups-salicru">UPS systems</a>, <a href="/gaming-pc-case-dubai">gaming PC cases</a>, and enterprise-level storage planning. Aqib serves clients across <a href="/szr-it-supplier">Dubai Sheikh Zayed Road</a>, <a href="/business-bay-computer-parts">Business Bay</a>, <a href="/computer-parts-bur-dubai">Bur Dubai</a>, <a href="/deira-computer-market">Deira</a>, <a href="/computer-parts-al-quoz">Al Quoz</a> and <a href="/jlt-computer-store">JLT</a>, delivering tailored IT solutions with a customer-first approach.`,
            specialties: [
                "Gaming PC Specialist (custom builds, GPU, RAM, <a href='/gaming-ram'>gaming RAM</a>)",
                "Cooling Specialist & PC Case Expert (micro ATX, ASUS cases, coolers)",
                "Networking & Office Setup Specialist (routers, switches, LAN setup)",
                "Server & Data Storage Specialist (Dell PowerEdge, ASUS servers)",
                "Export Logistics Support (Qatar, Egypt, Nigeria)",
            ],
            faq: `<strong>Q: “What cooling system should I use for a high-end gaming rig in Dubai’s climate?”</strong><br><strong>A:</strong> For Dubai’s warmer conditions, I recommend using high-airflow ASUS or micro ATX cases combined with liquid cooling for the CPU and multiple PWM fans for optimal thermal management. This ensures your components like <a href="/latest-amd-cpu">latest AMD CPUs</a> and powerful GPUs stay cool during heavy gaming sessions.<br><br>Mr Aqib also supports global exports to <a href="/qatar-gaming-components">Qatar</a>, <a href="/egypt-computer-wholesale">Egypt</a>, <a href="/nigeria-computer-exporter-uae">Nigeria</a>, <a href="/bahrain-it-distributor">Bahrain</a>, and <a href="/ukraine-computer-supplier">Ukraine</a>.`,
            cta: "Consult Mr. Aqib for Gaming PC builds, cooling setups, network solutions, servers.",
        },
    },

    // === AHMED ===
    {
        slug: "ahmed-laptop-workstation-expert",
        name: "Mr. Ahmed",
        title: "Laptop & Workstation Expert | BlumenIT Dubai UAE",
        metaDescription:
            "Meet Mr Ahmed, BlumenIT’s Laptop & Workstation Expert in Dubai, UAE. Specializing in business laptops, gaming PCs, servers, and data storage solutions. Serving Dubai, Abu Dhabi, Sharjah and offering export support to Turkey, Qatar, Egypt, and more.",
        whatsapp: "+971 54 724 4972",
        whatsappLink: "https://wa.me/971547244972",
        meetText: "Laptop & Workstation Expert Specialist in Dubai, Abu Dhabi, Sharjah, UAE",
        titleSecond: "Gaming PCs, Custom Builds, and Expert Advice - Dubai UAE",
        alt: "Mr. Ahmed laptop specialist dubai",
        content: {
            intro: `Mr Ahmed is one of BlumenIT’s most trusted specialists, renowned for his expertise in <strong>business laptops, gaming laptops, and office workstation solutions</strong> across the UAE. With over a decade of experience, he delivers tailor-made computing solutions for individuals and companies, from power-packed <a href="/budget-gaming-laptops-dubai">budget gaming laptops</a> to high-end workstations for creative professionals. Ahmed also provides expert advice on server infrastructure, data storage setups, and power backup systems like <a href="/ups-salicru">Salicru UPS units</a> to ensure seamless business operations.`,
            specialties: [
                "Laptop & Workstation Expert",
                "Server & Data Storage Specialist",
                "Gaming PC Setup and Performance Optimization",
                "CPU & Motherboard Expert (Intel i7, AMD Ryzen, RAM, VGA, GPU)",
                "Enterprise UPS, Dell PowerEdge & ASUS Servers",
            ],
            faq: `<strong>Q: What’s better for a high-performance workstation—Intel i7 or AMD Ryzen?</strong><br><em>A:</em> “Both are powerful, but Intel i7 processors offer slightly better single-core performance while AMD Ryzen excels in multi-core tasks. I can assess your workflow and recommend the right CPU—check our comparison here: <a href="/intel-core-i7-vs-i5">Intel Core i7 vs i5</a>.”<br><br>Ahmed has supported projects for clients in <a href="/szr-it-supplier">Dubai Sheikh Zayed Road</a>, <a href="/business-bay-computer-parts">Business Bay</a>, <a href="/computer-parts-bur-dubai">Bur Dubai</a>, <a href="/deira-computer-market">Deira</a>, <a href="/computer-parts-al-quoz">Al Quoz</a>, and <a href="/jlt-computer-store">Jumeirah Lake Towers</a>. He also assists with international export and logistics support to <a href="/turkey-computer-wholesale">Turkey</a>, <a href="/ukraine-computer-supplier">Ukraine</a>, <a href="/qatar-gaming-components">Qatar</a>, <a href="/sudan-tech-distributor">Sudan</a>, <a href="/egypt-computer-wholesale">Egypt</a>, <a href="/belarus-tech-distributor">Belarus</a>, <a href="/bahrain-it-distributor">Bahrain</a>, and <a href="/nigeria-computer-exporter-uae">Nigeria</a>.`,
            cta: "Speak with Mr Ahmed about your gaming PC needs.",
        },
    },

    // === OSMAN ===
    {
        slug: "osman-server-cooling-networking-specialist",
        name: "Mr. Osman",
        title: "Server, Cooling & Networking Expert | BlumenIT Dubai UAE",
        metaDescription:
            "Mr. Osman designs enterprise server rooms, cooling solutions, and office networks in Dubai UAE. Dell/ASUS server expert with export logistics support to Qatar/Turkey/Sudan.",
        whatsapp: "+971 50 846 3523",
        whatsappLink: "https://wa.me/971508463523",
        meetText: "Your Server & Data Storage, Cooling & Networking Expert in Dubai UAE",
        titleSecond: "Enterprise Solutions for UAE's Harsh Climate",
        alt: "Mr. Osman server specialist dubai",
        content: {
            intro: `With 10+ years of engineering mission-critical infrastructure, Mr. Osman leads BlumenIT's <strong>enterprise server & Data Storage</strong> and <strong>climate-control solutions</strong> for Dubai, Abu Dhabi, and Sharjah businesses. He's configured 400+ systems including <a href="/rack-vs-tower-servers-dubai">rack-mounted Dell PowerEdge servers</a> for <a href="/difc-computer-supplier">DIFC banks</a>, <a href="/ups-salicru">Salicru UPS</a> protected data centers, and <a href="/gaming-pc-case-dubai">liquid-cooled gaming PCs</a> for <a href="/computer-parts-al-quoz">Al Quoz</a> esports arenas. His export logistics expertise ensures seamless hardware shipments to Turkey, Qatar, and Sudan.`,
            specialties: [
                "<strong>Server Infrastructure & Data Storage</strong>: <a href='/dell-poweredge-dubai'>Dell PowerEdge</a> and <a href='/asus-rack-servers'>ASUS RS series</a> deployments",
                "<strong>Cooling Systems</strong>: Liquid cooling for <a href='/amd-ryzen-vs-intel-i5'>high-core-count CPUs</a> in UAE summers",
                "<strong>Secure Networks</strong>: <a href='/cisco-poe-switch'>Cisco PoE switches</a> for <a href='/business-bay-computer-parts'>Business Bay</a> offices",
                "<strong>Export-Ready Configs</strong>: <a href='/turkey-computer-wholesale'>Turkey-compliant</a> server racks with voltage stabilization",
            ],
            testimonials: `"Mr. Osman's <a href="/8tb-ssd-drive">8TB SSD server array</a> survives Dubai's heat with zero downtime!" - IT Director, <a href="/szr-it-supplier">Sheikh Zayed Road</a> logistics firm<br><br>Recently deployed a 30-node <a href="/threadripper-7000-motherboard">Threadripper Pro</a> render farm for a <a href="/jlt-computer-store">JLT</a> animation studio with <a href="/gen4-vs-gen5-ssd">Gen5 SSD caching</a>.`,
            faq: `<strong>Q: "Tower vs rack servers for Dubai offices?"</strong><br>A: Mr. Osman recommends: <a href="/rack-vs-tower-servers-dubai">Rack servers</a> with <a href="/ups-salicru">dual UPS</a> for <a href="/deira-computer-market">Deira's</a> power fluctuations, but tower units with <a href="/deepcool-pc-case-dubai">DeepCool cases</a> for small businesses.<br><br><strong>Export Tip:</strong> For <a href="/qatar-gaming-components">Qatar-bound</a> gaming PCs, he uses <a href="/asus-tuf-rtx4080-16g-gaming-dubai">ASUS TUF GPUs</a> for dust resistance and <a href="/samsung-990-pro-ssd">Samsung 990 Pro SSDs</a> for shipping durability.`,
            cta: "Consult Mr. Osman for servers, cooling, or export logistics.",
        },
    },

    // === TARIQ ===
    {
        slug: "tariq-networking-gaming-specialist",
        name: "Mr. Tariq Ahmed",
        title: "Networking & Gaming PC Expert | BlumenIT Dubai UAE",
        metaDescription:
            "Mr. Tariq Ahmed designs secure office networks and high-performance gaming PCs in Dubai UAE. Expert in Cisco switches, WiFi 6 setups, and RTX gaming rigs for homes/businesses.",
        whatsapp: "+971 56 664 4965",
        whatsappLink: "https://wa.me/971566644965",
        meetText: "Your Networking & Gaming PC Expert in Dubai UAE",
        titleSecond: "Secure Networks & Gaming Rigs - Dubai UAE Solutions",
        alt: "Mr Tariq - Ahmed networking specialist dubai",
        content: {
            intro: `With 7+ years of designing enterprise networks and gaming systems across Dubai, Abu Dhabi, and Sharjah, Mr. Tariq Ahmed uniquely bridges <strong>corporate IT infrastructure</strong> and <strong>high-performance gaming builds</strong>. He's deployed 80+ secure networks for <a href="/business-bay-computer-parts">Business Bay</a> and <a href="/jlt-computer-store">Jumeirah Lake Towers (JLT)</a> offices using <a href="/cisco-poe-switch">Cisco PoE switches</a>, while also building <a href="/gpu/asus-tuf-rtx4080-16g-gaming-dubai">RTX 4080 gaming PCs</a> for <a href="/computer-parts-al-quoz">Al Quoz</a> esports centers. His dual expertise ensures optimal performance whether for mission-critical servers or latency-sensitive gaming.`,
            specialties: [
                "<strong>Office Network Setup</strong>: <a href='/rack-vs-tower-servers-dubai'>Rack-mounted</a> solutions for <a href='/difc-computer-supplier'>DIFC</a> businesses",
                "<strong>WiFi 6 Optimization</strong>: Mesh systems for Dubai villas and high-rises",
                "<strong>Gaming PC Assembly</strong>: <a href='/amd-vs-nvidia-gpu'>NVIDIA/AMD GPU</a> selection for 4K gaming",
                "<strong>Hybrid Workstations</strong>: <a href='/threadripper-7000-motherboard'>Threadripper builds</a> for game dev studios",
            ],
            testimonials: `"Mr. Tariq's <a href="/poe-network-switch">PoE network</a> handles our 4K security cameras AND <a href="/gaming-desktop-computers-dubai">gaming lounge PCs</a> flawlessly!" - Khalid, <a href="/deira-computer-market">Deira</a> hotel client<br><br>Recently configured a <a href="/wifi-range-extender-vs-mesh">WiFi 6 mesh system</a> for a <a href="/jlt-computer-store">JLT</a> smart home with integrated <a href="/alienware-gaming-laptops-dubai">Alienware gaming</a> stations.`,
            faq: `<strong>Q: "Business router or gaming router for Dubai apartments?"</strong><br>A: Mr. Tariq recommends: <a href="/asus-vs-msi-motherboard">ASUS gaming routers</a> with QoS for <a href="/szr-it-supplier">Sheikh Zayed Road</a> homes or offices needing both work-from-home stability and <a href="/gaming-ram">low-latency gaming</a>.<br><br><strong>Pro Tip:</strong> For <a href="/computer-parts-bur-dubai">Bur Dubai</a> offices, pair <a href="/hp-elitebook-dubai">HP EliteBooks</a> with <a href="/samsung-gen5-ssd">Gen5 SSDs</a> and VLAN-segmented <a href="/cisco-poe-switch">Cisco switches</a>.`,
            cta: "Consult Mr. Tariq Ahmed for networks or gaming PC builds.",
        },
    },
];

export const getExpertBySlug = (slug: string) => {
    return experts.find((expert) => expert.slug === slug);
};