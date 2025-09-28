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


// Placeholder image URLs (replace with real ones later)
const expertImages = {
    arman: "https://via.placeholder.com/300x300?text=Arman",
    mahtab: "https://via.placeholder.com/300x300?text=Mahtab",
    tariq: "https://via.placeholder.com/300x300?text=Tariq",
    osman: "https://via.placeholder.com/300x300?text=Osman",
    tamarah: "https://via.placeholder.com/300x300?text=Tamarah",
    ahmed: "https://via.placeholder.com/300x300?text=Ahmed",
    aqib: "https://via.placeholder.com/300x300?text=Aqib",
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
    },
    {
        id: "mahtab",
        name: "Mr. Mahtab",
        title: "CPU, Motherboard & Laptop Expert",
        desc: "Specializes in AMD/Intel CPUs, motherboards, RAM, GPU setups, and business/gaming laptops for office & workstation needs.",
        whatsapp: "+971 54 463 5216",
        href: "/our-experts/mahtab-gaming-cpu-motherboard-laptop-specialist",
    },
    {
        id: "tariq",
        name: "Mr. Tariq Ahmed",
        title: "Networking & Gaming PC Specialist",
        desc: "Handles network infrastructure (routers, switches) and high-performance gaming PC builds with focus on performance and reliability.",
        whatsapp: "+971 56 664 4965",
        href: "/our-experts/tariq-networking-gaming-specialist",
    },
    {
        id: "osman",
        name: "Mr. Osman",
        title: "Server, Storage & Cooling Expert",
        desc: "Dell PowerEdge, ASUS servers, data storage solutions, cooling systems, and also supports networking and export logistics.",
        whatsapp: "+971 50 846 3523",
        href: "/our-experts/osman-server-cooling-networking-specialist",
    },
    {
        id: "tamarah",
        name: "Ms. Tamarah",
        title: "Customer Service & Export Support",
        desc: "Your go-to for sales, export logistics, client support, plus expert advice on CPUs, motherboards, and gaming monitors.",
        whatsapp: "+880 1722-053170",
        href: "/our-experts/tamarah-customer-service-export-support",
    },
    {
        id: "aqib",
        name: "Mr. Aqib",
        title: "Cooling, Cases & Networking Specialist",
        desc: "PC case expert (micro ATX, ASUS), cooling systems, plus networking, server setup, and export logistics support.",
        whatsapp: "+971 56 461 9807",
        href: "/our-experts/aqib-gaming-pc-cooling-specialist",
    },
];

const About = () => {
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h1" component="h1" gutterBottom className="">
                Meet Our Experts – Gaming PC, Server & Export Specialists in Dubai, Sharjah, Abu Dhabi UAE
            </Typography>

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

            <Typography variant="h2" component="h2" gutterBottom>
                Our Specialists
            </Typography>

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
                            <CardMedia
                                component="img"
                                height="200"
                                image={expertImages[expert.id]}
                                alt={expert.name}
                                sx={{ objectFit: "cover" }}
                            />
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
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    <strong>Speak with {expert.name.split(" ")[1]}</strong> —{" "}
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
                            </CardContent>
                            {/* Optional: Add social icons */}
                            <Box sx={{ px: 2, pb: 2 }}>

                            </Box>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Divider sx={{ my: 4 }} />

            <Typography variant="h2" component="h2" align="center" gutterBottom>
                Featured Categories We Support
            </Typography>

            <Typography variant="body1" color="text.secondary" align="center" paragraph sx={{ mb: 4 }}>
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-2 14H6v-6h12v6zm0-8H6V6h12v4z"/>
                            </svg>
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                                <path d="M17 13h-2v-2h2v2zm0-4h-2V7h2v2zm0-4h-2V3h2v2zM13 13h-2v-2h2v2zm0-4h-2V7h2v2zm0-4h-2V3h2v2zM9 13H7v-2h2v2zm0-4H7V7h2v2zm0-4H7V3h2v2zM19 15H5v-2h14v2z"/>
                            </svg>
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                            </svg>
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
                        href="/gaming-workstations-intel"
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                            </svg>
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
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
                        href="/central-gaming-hardware"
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7v2c0 .55-.45 1-1 1H5c-.55 0-1-.45-1-1v-2h7V12h2v-.01z"/>
                            </svg>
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                            </svg>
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
                        href="/expert-technical-support"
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                                <path d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-2.67 0-5.2-1.12-7.07-3.01L12 21.12l7.07-3.01C17.2 20 14.67 21 12 21z"/>
                            </svg>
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