import React from "react";
import NavbarLayout from "@component/layout/NavbarLayout";
import {
    Typography,
    Link,
    Divider,
    List,
    ListItem,
    Box,
    Container,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Chip,
    Stack,
    IconButton,
} from "@mui/material";
import Image from "@component/Image";


// Placeholder image URLs (replace with real ones later)
const expertImages = {
    arman: "/assets/images/experts/arman_gaming_pc_expert_uae.jpg",
    mahtab: "/assets/images/experts/mahtab_motherboard_expert_uae.jpg",
    tariq: "/assets/images/experts/tariq_networking_specialist_dubai.jpg",
    osman: "/assets/images/experts/1.jpg",
    tamarah: "/assets/images/experts/1.jpg",
    ahmed: "/assets/images/experts/ahmed_laptop_specialist_dubai.jpg",
    aqib: "/assets/images/experts/aqib_gaming_cooling_expert.jpg",
};

// Expert Data
const experts = [
    {
        id: "arman",
        name: "Mr. Arman",
        title: "Gaming PC & Export Logistics Specialist",
        desc: "Expert in gaming PC builds, motherboards, GPUs, UPS systems, PC cases & cooling. Also handles export logistics across UAE and GCC.",
        whatsapp: "+971 54 743 9351",
        href: "/our-experts/arman-gaming-pc-specialist",
        alt: "Mr. Arman - gaming pc expert uae",
    },
    {
        id: "mahtab",
        name: "Mr. Mahtab",
        title: "CPU, Motherboard & Laptop Expert",
        desc: "Specializes in AMD/Intel CPUs, motherboards, RAM, GPU setups, and business/gaming laptops for office & workstation needs.",
        whatsapp: "+971 54 463 5216",
        href: "/our-experts/mahtab-gaming-cpu-motherboard-laptop-specialist",
        alt: "Mr Mahtab - motherboard expert uae",
    },
    {
        id: "tariq",
        name: "Mr. Tariq Ahmed",
        title: "Networking & Gaming PC Specialist",
        desc: "Handles network infrastructure (routers, switches) and high-performance gaming PC builds with focus on performance and reliability.",
        whatsapp: "+971 56 664 4965",
        href: "/our-experts/tariq-networking-gaming-specialist",
        alt: "Mr Tariq - Ahmed networking specialist dubai",
    },
    {
        id: "osman",
        name: "Mr. Osman",
        title: "Server, Storage & Cooling Expert",
        desc: "Dell PowerEdge, ASUS servers, data storage solutions, cooling systems, and also supports networking and export logistics.",
        whatsapp: "",
        href: "/our-experts/osman-server-cooling-networking-specialist",
        alt: "Mr. Osman server specialist dubai",
    },
    {
        id: "tamarah",
        name: "Ms. Tamarah",
        title: "Customer Service & Export Support",
        desc: "Your go-to for sales, export logistics, client support, plus expert advice on CPUs, motherboards, and gaming monitors.",
        whatsapp: "",
        href: "/our-experts/tamarah-customer-service-export-support",
        alt: "Ms. Tamarah logistic expert",
    },
    {
        id: "ahmed",
        name: "Mr. Ahmed",
        title: "Laptop & Workstation Expert",
        desc: "Specializes in business laptops, gaming laptops, office workstations, servers, and data storage solutions across Dubai, Abu Dhabi, and Sharjah.",
        whatsapp: "+971 54 724 4972",
        href: "/our-experts/ahmed-laptop-workstation-expert",
        alt: "Mr. Ahmed laptop specialist dubai",
    },
    {
        id: "aqib",
        name: "Mr. Aqib",
        title: "Cooling, Cases & Networking Specialist",
        desc: "PC case expert (micro ATX, ASUS), cooling systems, plus networking, server setup, and export logistics support.",
        whatsapp: "+971 56 461 9807",
        href: "/our-experts/aqib-gaming-pc-cooling-specialist",
        alt: "Mr. Aqib gaming cooling expert",
    },
];

const About = () => {
    return (
        <Container>
            <h1 className="our-experts-title">
                Meet Our Experts – Gaming PC, Server & Export Specialists in Dubai, Sharjah, Abu Dhabi UAE
            </h1>

            <Typography paragraph>
                At <strong>BlumenIT Dubai</strong>, our strength lies in our people. Our team of{" "}
                <strong>IT hardware specialists</strong> brings deep expertise in{" "}
                <strong>
                    gaming PC builds, CPUs, motherboards, GPUs, servers, export logistics, and customer support
                </strong>
                . Whether you’re a gamer, business, or IT reseller, our experts provide personalized guidance, reliable product selection, and complete after-sales support across{" "}
                <strong>Dubai, Sharjah, Abu Dhabi</strong> and export to countries like{" "}
                <Link href="/qatar-gaming-components" color="inherit">Qatar</Link>,{" "}
                <Link href="/bahrain-it-distributor" color="inherit">Bahrain</Link>,{" "}
                <Link href="/nigeria-computer-exporter-uae" color="inherit">Nigeria</Link>,{" "}
                <Link href="/egypt-computer-wholesale" color="inherit">Egypt</Link>, and{" "}
                <Link href="/turkey-computer-wholesale" color="inherit">Turkey</Link>.
            </Typography>

            <Typography paragraph>
                Each expert specializes in a specific domain — from{" "}
                <Link href="/gaming-desktop-computers-dubai" color="inherit">gaming desktops</Link>,{" "}
                <Link href="/latest-amd-cpu" color="inherit">AMD Ryzen CPUs</Link>,{" "}
                <Link href="/best-budget-intel-motherboard" color="inherit">Intel motherboards</Link> to{" "}
                <Link href="/ups-salicru" color="inherit">UPS systems</Link> and{" "}
                <Link href="/gaming-pc-case-dubai" color="inherit">PC cooling & cases</Link> — ensuring that you always get the right advice and products for your needs.
            </Typography>

            <Divider sx={{ my: 4 }} />

            <h2 className="our-experts-title">
                Our Specialists
            </h2>

            <Grid container spacing={3}>
                {experts.map((expert, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card
                            sx={{
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                borderRadius: 2,
                                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                                transition: "transform 0.2s ease-in-out",
                                "&:hover": {
                                    transform: "translateY(-4px)",
                                },
                            }}
                        >
                            <Link href={expert.href} underline="none" color="inherit">
                                <CardMedia
                                    component="img"
                                    height="250"
                                    image={expertImages[expert.id]}
                                    alt={expert.alt}
                                    sx={{
                                        objectFit: "cover",
                                        cursor: "pointer",
                                        transition: "opacity 0.2s ease-in-out",
                                        "&:hover": {
                                            opacity: 0.9,
                                        },
                                    }}
                                />
                            </Link>

                            <CardContent sx={{ flexGrow: 1, p: 2 }}>
                                <Chip
                                    label={expert.title}
                                    size="small"
                                    color="primary"
                                    sx={{
                                        mb: 1,
                                        bgcolor: "rgba(66, 133, 244, 0.1)",
                                        color: "#4285F4",
                                        fontWeight: 600,
                                    }}
                                />
                                <Typography variant="h5" component="h3" gutterBottom>
                                    <Link href={expert.href} color="inherit" underline="hover">
                                        {expert.name}
                                    </Link>
                                </Typography>
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {expert.desc}
                                </Typography>
                                {expert.whatsapp && (
                                    <Typography variant="body2" sx={{ mt: 1 }}>
                                        <Link
                                            href={`https://wa.me/${expert.whatsapp.replace(/\D/g, "")}`}
                                            target="_blank"
                                            rel="noopener"
                                            color="inherit"
                                            underline="hover"
                                        >
                                            Call / WhatsApp: {expert.whatsapp}
                                        </Link>
                                    </Typography>
                                )}
                            </CardContent>
                            {/* Optional: Add social icons */}
                            <Box sx={{ px: 2, pb: 2 }}>

                            </Box>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Divider sx={{ my: 4 }} />

            <h2 className="our-experts-title">
                Featured Categories We Support
            </h2>

            <Typography variant="body1" color="text.secondary" align="left" paragraph sx={{ mb: 4 }}>
                Comprehensive technology solutions from gaming PCs to enterprise servers, delivered with expert guidance and support across Dubai, Sharjah, and Abu Dhabi.
            </Typography>

            <Grid container spacing={3}>
                {/* Row 1 */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        component={Link}
                        href="/gaming-desktop-computers-dubai"
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            p: 3,
                            borderRadius: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                            },
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                bgcolor: "primary.main",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2,
                            }}
                        >
                            <Image
                                src={`/assets/images/experts/knob.svg`}
                                alt=""
                                width={40}
                                height={40}
                                style={{ width: "100%", height: "auto", display: "block", padding: "12px" }}
                            />
                        </Box>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Gaming Desktop Computers
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            High-performance gaming rigs built for ultimate gaming experience
                        </Typography>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        component={Link}
                        href="/latest-amd-cpu"
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            p: 3,
                            borderRadius: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                            },
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                bgcolor: "primary.main",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2,
                            }}
                        >
                            <Image
                                src={`/assets/images/experts/cpu-tower.svg`}
                                alt=""
                                width={40}
                                height={40}
                                style={{ width: "100%", height: "auto", display: "block", padding: "12px" }}
                            />
                        </Box>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Latest AMD Ryzen CPUs
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Cutting-edge processors for maximum computing power
                        </Typography>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        component={Link}
                        href="/intel-core-i7-gaming-pc"
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            p: 3,
                            borderRadius: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                            },
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                bgcolor: "primary.main",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2,
                            }}
                        >
                            <Image
                                src={`/assets/images/experts/technology.svg`}
                                alt=""
                                width={40}
                                height={40}
                                style={{ width: "100%", height: "auto", display: "block", padding: "12px" }}
                            />
                        </Box>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Intel Core & Catering PCs
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Professional workstations and specialized computing solutions
                        </Typography>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        component={Link}
                        // href="/gaming-workstations-intel"
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            p: 3,
                            borderRadius: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                            },
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                bgcolor: "primary.main",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2,
                            }}
                        >
                            <Image
                                src={`/assets/images/experts/gaming.svg`}
                                alt=""
                                width={40}
                                height={40}
                                style={{ width: "100%", height: "auto", display: "block", padding: "12px" }}
                            />
                        </Box>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Gaming Workstations (Intel)
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Professional-grade systems for creators and developers
                        </Typography>
                    </Card>
                </Grid>

                {/* Row 2 */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        component={Link}
                        href="/gaming-motherboard-dubai"
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            p: 3,
                            borderRadius: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                            },
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                bgcolor: "primary.main",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2,
                            }}
                        >
                            <Image
                                src={`/assets/images/experts/motherboard.svg`}
                                alt=""
                                width={40}
                                height={40}
                                style={{ width: "100%", height: "auto", display: "block", padding: "12px" }}
                            />
                        </Box>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Gaming Motherboards
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Premium motherboards designed for gaming excellence
                        </Typography>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        component={Link}
                        // href="/central-gaming-hardware"
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            p: 3,
                            borderRadius: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                            },
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                bgcolor: "primary.main",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2,
                            }}
                        >
                            <Image
                                src={`/assets/images/experts/game-controller.svg`}
                                alt=""
                                width={40}
                                height={40}
                                style={{ width: "100%", height: "auto", display: "block", padding: "12px" }}
                            />
                        </Box>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Central Gaming Hardware
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Core components for building powerful gaming systems
                        </Typography>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        component={Link}
                        href="/gaming-pc-case-dubai"
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            p: 3,
                            borderRadius: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                            },
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                bgcolor: "primary.main",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2,
                            }}
                        >
                            <Image
                                src={`/assets/images/experts/computer-case.svg`}
                                alt=""
                                width={40}
                                height={40}
                                style={{ width: "100%", height: "auto", display: "block", padding: "12px" }}
                            />
                        </Box>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Gaming PC Cases & Cooling
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Stylish cases and advanced cooling solutions
                        </Typography>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card
                        component={Link}
                        // href="/expert-technical-support"
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            p: 3,
                            borderRadius: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                            transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                            "&:hover": {
                                transform: "translateY(-4px)",
                                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                            },
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                bgcolor: "primary.main",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2,
                            }}
                        >
                            <Image
                                src={`/assets/images/experts/support.svg`}
                                alt=""
                                width={40}
                                height={40}
                                style={{ width: "100%", height: "auto", display: "block", padding: "12px" }}
                            />
                        </Box>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            Expert Technical Support
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Professional guidance and comprehensive support services
                        </Typography>
                    </Card>
                </Grid>
            </Grid>

            <Typography paragraph sx={{ mt: 2 }}>
                Need advice on choosing between components? Our experts can also guide you with in-depth comparisons like{" "}
                <Link href="/amd-vs-intel-cpu" color="inherit">AMD vs Intel CPUs</Link>,{" "}
                <Link href="/ram-ddr4-vs-ddr5" color="inherit">DDR4 vs DDR5 RAM</Link>, and{" "}
                <Link href="/nvme-vs-ssd" color="inherit">NVMe vs SSD</Link> to ensure your build is future-proof and cost-effective.
            </Typography>

            <Typography>
                <strong>Need Help Now?</strong> Reach out to any of our experts above via call or WhatsApp and get the right advice instantly.
            </Typography>
        </Container>
    );
};

About.layout = NavbarLayout;

export default About;